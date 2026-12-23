// Scanline rasterizer: perspective-correct varyings, 1/w depth, mipmapped
// bilinear textures, a static sun shadow map, exp2 fog and the film tone curve.
#include "tokyo.h"
#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstring>
#include <cstdio>
#include <cstdlib>
#include <array>
#include <memory>
#include <atomic>
#include <condition_variable>
#include <functional>
#include <mutex>
#include <thread>

namespace tp {

void Frame::resize(int W,int H) {
  if(W==w&&H==h)return;
  w=W;h=H;
  color.assign((size_t)w*h*3,0);
  history.clear();prev.valid=false;
  depth.assign((size_t)w*h,0);
  rgba.assign((size_t)w*h,0);
}

namespace {

float g_lodNear=getenv("TP_LOD")?(float)atof(getenv("TP_LOD")):14.f;
bool g_flat=getenv("TP_FLAT")!=nullptr;
bool g_noraster=getenv("TP_NORASTER")!=nullptr;
bool g_noshadow=getenv("TP_NOSHADOW")!=nullptr;
float g_lut[256];
struct LutInit{LutInit(){for(int i=0;i<256;i++){float c=i/255.f;g_lut[i]=c<=.04045f?c/12.92f:std::pow((c+.055f)/1.055f,2.4f);}}} g_lutInit;
float g_lin[256];
struct LinInit{LinInit(){for(int i=0;i<256;i++)g_lin[i]=i/255.f;}} g_linInit;

inline float fastLog2(float x) {
  uint32_t b;memcpy(&b,&x,4);
  float e=(float)(int)((b>>23)&255)-128;
  b=(b&0x7fffff)|0x3f800000;
  float m;memcpy(&m,&b,4);
  return e+(-0.34484843f*m+2.02466578f)*m-0.67487759f;
}

struct Sample{float r,g,b,a;};

inline Sample sampleTex(const Texture& t,float u,float v,float lod) {
  int L=std::clamp((int)(lod+.5f),0,(int)t.mips.size()-1);
  int w=t.mw[L],h=t.mh[L];
  const uint32_t* px=t.mips[L].data();
  if(t.repeatS)u-=std::floor(u);else u=std::clamp(u,0.f,1.f);
  if(t.repeatT)v-=std::floor(v);else v=std::clamp(v,0.f,1.f);
  float fy=(t.flipY?1-v:v)*h-.5f,fx=u*w-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  float ax=fx-x0,ay=fy-y0;
  int x1=x0+1,y1=y0+1;
  // u,v are in [0,1] here, so x0 is in [-1,w-1] and x1 in [0,w].
  if(t.repeatS){if(x0<0)x0+=w;if(x1>=w)x1-=w;}else{x0=std::max(x0,0);x1=std::min(x1,w-1);}
  if(t.repeatT){if(y0<0)y0+=h;if(y1>=h)y1-=h;}else{y0=std::max(y0,0);y1=std::min(y1,h-1);}
  if(x0>=w)x0=w-1;if(y0>=h)y0=h-1;
  uint32_t p00=px[y0*w+x0],p10=px[y0*w+x1],p01=px[y1*w+x0],p11=px[y1*w+x1];
  const float* lut=t.srgb?g_lut:g_lin;
  float w00=(1-ax)*(1-ay),w10=ax*(1-ay),w01=(1-ax)*ay,w11=ax*ay;
  Sample s;
  s.r=lut[p00&255]*w00+lut[p10&255]*w10+lut[p01&255]*w01+lut[p11&255]*w11;
  s.g=lut[(p00>>8)&255]*w00+lut[(p10>>8)&255]*w10+lut[(p01>>8)&255]*w01+lut[(p11>>8)&255]*w11;
  s.b=lut[(p00>>16)&255]*w00+lut[(p10>>16)&255]*w10+lut[(p01>>16)&255]*w01+lut[(p11>>16)&255]*w11;
  s.a=((p00>>24)*w00+(p10>>24)*w10+(p01>>24)*w01+(p11>>24)*w11)*(1/255.f);
  return s;
}

// Varyings, all divided by w before interpolation.
enum { A_U,A_V,A_AR,A_AG,A_AB,A_DR,A_DG,A_DB,A_EM,A_LX,A_LY,A_LZ,NA };

// Screen x,y, q=1/w and the source vertex (world position = vertex + offset).
struct SV { float x,y,q; const Vtx* v; };

const int TILE=16;

struct DrawCtx {
  Frame* f;
  const Texture* tex;   // albedo
  const Texture* etex;  // emissive (may equal tex)
  const Shadow* shadow;
  Vec3 emissive,fog,off;
  float fogDensity;
  bool blend,additive,cutout,depthWrite,basic,useShadow;
  float alphaTest,opacity;
  float shadowPerDepth;  // half a pixel's footprint in shadow texels, per metre of depth
  float texelM;          // one shadow texel in metres
  uint8_t dynamic;       // moving object (the train): no history reuse
  int y0,y1;            // band rows
  uint8_t* tileDirty;
  int tilesW;
  long long* counters;  // tested, shaded, setups
};

inline float shadowTap(const Shadow& s,float lx,float ly,float z) {
  float fx=lx-.5f,fy=ly-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  if(x0<0||y0<0||x0+1>=s.w||y0+1>=s.h)return 1;
  float ax=fx-x0,ay=fy-y0;
  const float* d=&s.depth[(size_t)y0*s.w+x0];
  float l00=z<=d[0],l10=z<=d[1],l01=z<=d[s.w],l11=z<=d[s.w+1];
  return (l00*(1-ax)+l10*ax)*(1-ay)+(l01*(1-ax)+l11*ax)*ay;
}

// Soft PCF like the original (radius 1.58 texels): four bilinear taps. The
// spread grows with the pixel's footprint so distant sun stripes are averaged
// instead of aliasing into crawling bands when the camera moves.
inline float shadowAt(const Shadow& s,float lx,float ly,float lz,float spread) {
  float z=lz-.035f;
  float r=std::max(.8f,spread);
  return .25f*(shadowTap(s,lx-r,ly-r,z)+shadowTap(s,lx+r,ly-r,z)+shadowTap(s,lx-r,ly+r,z)+shadowTap(s,lx+r,ly+r,z));
}


inline void vertexAttrs(const DrawCtx& c,const Vtx& v,float q,float* a) {
  const float k=q*(1/2048.f);
  a[A_U]=v.u*q;a[A_V]=v.v*q;
  a[A_AR]=v.amb[0]*k;a[A_AG]=v.amb[1]*k;a[A_AB]=v.amb[2]*k;
  a[A_DR]=v.dir[0]*k;a[A_DG]=v.dir[1]*k;a[A_DB]=v.dir[2]*k;
  a[A_EM]=v.em*k;
  const float* m=c.shadow->m;
  // Normal offset: lift the lookup off the surface by about the filter
  // footprint, so the soft PCF taps never land inside the receiver itself.
  Vec3 n=octDecode(v.nrm);
  float off=(1.2f+std::max(.8f,c.shadowPerDepth/q))*c.texelM;
  float x=v.x+c.off.x+n.x*off,y=v.y+c.off.y+n.y*off,z=v.z+c.off.z+n.z*off;
  a[A_LX]=(m[0]*x+m[1]*y+m[2]*z+m[3])*q;
  a[A_LY]=(m[4]*x+m[5]*y+m[6]*z+m[7])*q;
  a[A_LZ]=(m[8]*x+m[9]*y+m[10]*z+m[11])*q;
}

void rasterTri(DrawCtx& c,const SV& v0,const SV& v1,const SV& v2) {
  Frame& f=*c.f;
  const int W=f.w;
  // Plane set-up in double, anchored inside the screen: a triangle cut by the near plane can
  // have a vertex tens of thousands of pixels away, and a long thin one (a 360 m overhead wire
  // or rail) has an area that is a small difference of huge products. In float its depth plane
  // came out wrong by a factor of ten in places, and stray pixels of the wire appeared in front
  // of the platform floor as coloured dots that moved with the jitter.
  const double x0=v0.x,y0=v0.y,x1=v1.x,y1=v1.y,x2=v2.x,y2=v2.y;
  const double area=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);
  if(std::fabs(area)<1e-8)return;
  const SV* s[3]={&v0,&v1,&v2};
  if(s[0]->y>s[1]->y)std::swap(s[0],s[1]);
  if(s[1]->y>s[2]->y)std::swap(s[1],s[2]);
  if(s[0]->y>s[1]->y)std::swap(s[0],s[1]);
  int yStart=std::max(c.y0,(int)std::ceil(s[0]->y-.5f));
  int yEnd=std::min(c.y1,(int)std::ceil(s[2]->y-.5f));
  if(yStart>=yEnd)return;
  const double ia=1/area;
  // Reference point for the plane equations, near the pixels being drawn.
  const double xr=W*.5,yr=(yStart+yEnd)*.5;
  // Gradients of a and its value at the reference point. Values are then taken at the start
  // of each row span (in double) and stepped across it, so nothing cancels: across a thin
  // triangle the plane can be very steep.
  auto grad=[&](double a0,double a1,double a2,double& gx,double& gy,double& ar){
    gx=((a1-a0)*(y2-y0)-(a2-a0)*(y1-y0))*ia;
    gy=((a2-a0)*(x1-x0)-(a1-a0)*(x2-x0))*ia;
    ar=a0+gx*(xr-x0)+gy*(yr-y0);
  };
  double gqx,gqy,qr;grad(v0.q,v1.q,v2.q,gqx,gqy,qr);
  const float qdx=(float)gqx,qdy=(float)gqy;
  // Attributes only once a pixel survives the depth test: most triangles
  // behind the platform walls never get that far.
  double gax[NA],gay[NA],gar[NA];
  float adx[NA],ady[NA],aRow[NA];   // aRow: attributes at the first pixel of this row's span
  bool setup=false;
  int rowSet=-1;
  const Texture* tex=c.tex;
  const Texture* etex=c.etex;
  float tw=tex?(float)tex->w:0,th=tex?(float)tex->h:0;
  bool hasEm=c.emissive.x>0||c.emissive.y>0||c.emissive.z>0;
  float fd2=c.fogDensity*c.fogDensity;
  float* depth=f.depth.data();
  long long tested=0,shaded=0;
  for(int y=yStart;y<yEnd;y++){
    float py=y+.5f;
    auto xAt=[&](const SV* a,const SV* b){
      float t=(py-a->y)/(b->y-a->y);
      return a->x+(b->x-a->x)*t;
    };
    float xa=xAt(s[0],s[2]);
    float xb=py<s[1]->y?xAt(s[0],s[1]):xAt(s[1],s[2]);
    if(xa>xb)std::swap(xa,xb);
    int xs=std::max(0,(int)std::ceil(xa-.5f)),xe=std::min(W,(int)std::ceil(xb-.5f));
    if(xs>=xe)continue;
    const float pxs=xs+.5f;
    const float qs=(float)(qr+gqx*(pxs-xr)+gqy*(py-yr));
    size_t row=(size_t)y*W;
    uint8_t* dirtyRow=c.tileDirty+(size_t)(y/TILE)*c.tilesW;
    tested+=xe-xs;
    for(int x=xs;x<xe;x++){
      size_t i=row+x;
      float px=x+.5f;
      float q=qs+qdx*(px-pxs);
      if(!(q>depth[i]&&q>0))continue;
      shaded++;
      if(g_flat){depth[i]=q;dirtyRow[x/TILE]=1;continue;}
      if(!setup){
        float A[3][NA];
        vertexAttrs(c,*v0.v,v0.q,A[0]);vertexAttrs(c,*v1.v,v1.q,A[1]);vertexAttrs(c,*v2.v,v2.q,A[2]);
        for(int k=0;k<NA;k++){grad(A[0][k],A[1][k],A[2][k],gax[k],gay[k],gar[k]);adx[k]=(float)gax[k];ady[k]=(float)gay[k];}
        setup=true;
        c.counters[2]++;
      }
      if(rowSet!=y){
        for(int k=0;k<NA;k++)aRow[k]=(float)(gar[k]+gax[k]*(pxs-xr)+gay[k]*(py-yr));
        rowSet=y;
      }
      float a[NA];
      for(int k=0;k<NA;k++)a[k]=aRow[k]+adx[k]*(px-pxs);
      float w=1/q;
      float r=1,g=1,b=1,al=1;
      float er=1,eg=1,eb=1;
      if(tex){
        float u=a[A_U]*w,v=a[A_V]*w;
        // Screen derivatives of u,v from the plane gradients.
        float w2=w*w;
        float dudx=(adx[A_U]*q-a[A_U]*qdx)*w2*tw,dvdx=(adx[A_V]*q-a[A_V]*qdx)*w2*th;
        float dudy=(ady[A_U]*q-a[A_U]*qdy)*w2*tw,dvdy=(ady[A_V]*q-a[A_V]*qdy)*w2*th;
        float rho=std::max(dudx*dudx+dvdx*dvdx,dudy*dudy+dvdy*dvdy);
        float lod=rho>1?.5f*fastLog2(rho):0;
        Sample t=sampleTex(*tex,u,v,lod);
        r=t.r;g=t.g;b=t.b;al=t.a;
        if(etex==tex){er=r;eg=g;eb=b;}
        else if(etex){Sample e=sampleTex(*etex,u,v,lod);er=e.r;eg=e.g;eb=e.b;}
      }
      if(c.cutout&&al<c.alphaTest)continue;
      float cr,cg,cb;
      if(c.basic){cr=r*a[A_AR]*w;cg=g*a[A_AG]*w;cb=b*a[A_AB]*w;}
      else{
        float sh=c.useShadow&&!g_noshadow?shadowAt(*c.shadow,a[A_LX]*w,a[A_LY]*w,a[A_LZ]*w,w*c.shadowPerDepth):1;
        cr=r*(a[A_AR]+a[A_DR]*sh)*w;
        cg=g*(a[A_AG]+a[A_DG]*sh)*w;
        cb=b*(a[A_AB]+a[A_DB]*sh)*w;
        if(hasEm){
          float em=a[A_EM]*w;
          cr+=c.emissive.x*er*em;cg+=c.emissive.y*eg*em;cb+=c.emissive.z*eb*em;
        }
      }
      float fogF=1-std::exp(-fd2*w*w);
      cr+=(c.fog.x-cr)*fogF;cg+=(c.fog.y-cg)*fogF;cb+=(c.fog.z-cb)*fogF;
      float* o=&f.color[i*3];
      if(c.blend){
        float op=c.opacity*al;
        if(c.additive){o[0]+=cr*op;o[1]+=cg*op;o[2]+=cb*op;}
        else{o[0]+=(cr-o[0])*op;o[1]+=(cg-o[1])*op;o[2]+=(cb-o[2])*op;}
        if(c.depthWrite&&op>.5f){depth[i]=q;dirtyRow[x/TILE]=1;}
        if(c.dynamic)f.dyn[i]=1;
      }else{
        o[0]=cr;o[1]=cg;o[2]=cb;
        depth[i]=q;dirtyRow[x/TILE]=1;
        f.dyn[i]=c.dynamic;
      }
    }
  }
  c.counters[0]+=tested;c.counters[1]+=shaded;
}

} // namespace

// Build the static sun shadow map of one era: orthographic depth from the key light.
void buildShadow(Scene& s,int ei) {
  Era& e=s.eras[ei];
  Shadow& sh=e.shadow;
  float left=-46,right=46,bottom=-22,top=24,nearZ=2,farZ=223;
  if(e.future){left=-54;right=54;bottom=-38;top=38;}
  sh.w=2048;sh.h=e.future?1440:1024;
  sh.depth.assign((size_t)sh.w*sh.h,1e9f);
  Vec3 fwd=e.sun*-1;  // light looks from sun*128 toward the origin
  Vec3 eye=e.sun*128;
  Vec3 rx=normalize(cross(fwd,{0,1,0}));
  Vec3 ry=cross(rx,fwd);
  float sx=sh.w/(right-left),sy=sh.h/(top-bottom);
  // x' = (dot(p-eye,rx)-left)*sx ; y' = (top-dot(p-eye,ry))*sy ; z' = dot(p-eye,fwd)
  sh.m[0]=rx.x*sx;sh.m[1]=rx.y*sx;sh.m[2]=rx.z*sx;sh.m[3]=(-dot(eye,rx)-left)*sx;
  sh.m[4]=-ry.x*sy;sh.m[5]=-ry.y*sy;sh.m[6]=-ry.z*sy;sh.m[7]=(top+dot(eye,ry))*sy;
  sh.m[8]=fwd.x;sh.m[9]=fwd.y;sh.m[10]=fwd.z;sh.m[11]=-dot(eye,fwd);
  (void)nearZ;(void)farZ;
  for(int ci:e.clusters){
    const Cluster& cl=s.clusters[ci];
    const Material& m=s.materials[cl.material];
    if(m.blend())continue;
    const Texture* tex=(m.cutout()&&m.map>=0)?&s.textures[m.map]:nullptr;
    size_t nv=cl.v.size();
    std::vector<float> P(nv*3);
    for(size_t i=0;i<nv;i++){
      const Vtx& v=cl.v[i];
      P[i*3]=sh.m[0]*v.x+sh.m[1]*v.y+sh.m[2]*v.z+sh.m[3];
      P[i*3+1]=sh.m[4]*v.x+sh.m[5]*v.y+sh.m[6]*v.z+sh.m[7];
      P[i*3+2]=sh.m[8]*v.x+sh.m[9]*v.y+sh.m[10]*v.z+sh.m[11];
    }
    for(size_t t=0;t+2<cl.idx.size();t+=3){
      uint32_t id[3]={cl.idx[t],cl.idx[t+1],cl.idx[t+2]};
      const float* p[3]={&P[id[0]*3],&P[id[1]*3],&P[id[2]*3]};
      float area=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[2][0]-p[0][0])*(p[1][1]-p[0][1]);
      if(std::fabs(area)<1e-9f)continue;
      float ia=1/area;
      auto grad=[&](float a0,float a1,float a2,float& dx,float& dy){
        dx=((a1-a0)*(p[2][1]-p[0][1])-(a2-a0)*(p[1][1]-p[0][1]))*ia;
        dy=((a2-a0)*(p[1][0]-p[0][0])-(a1-a0)*(p[2][0]-p[0][0]))*ia;
      };
      float zdx,zdy,udx=0,udy=0,vdx=0,vdy=0;
      grad(p[0][2],p[1][2],p[2][2],zdx,zdy);
      if(tex){grad(cl.v[id[0]].u,cl.v[id[1]].u,cl.v[id[2]].u,udx,udy);grad(cl.v[id[0]].v,cl.v[id[1]].v,cl.v[id[2]].v,vdx,vdy);}
      // Scanline spans: the low sun stretches floors into long thin slivers,
      // whose bounding boxes would be almost entirely empty.
      const float* sp[3]={p[0],p[1],p[2]};
      if(sp[0][1]>sp[1][1])std::swap(sp[0],sp[1]);
      if(sp[1][1]>sp[2][1])std::swap(sp[1],sp[2]);
      if(sp[0][1]>sp[1][1])std::swap(sp[0],sp[1]);
      int y0=std::max(0,(int)std::ceil(sp[0][1]-.5f)),y1=std::min(sh.h,(int)std::ceil(sp[2][1]-.5f));
      for(int y=y0;y<y1;y++){
        float py=y+.5f;
        auto xAt=[&](const float* a,const float* b){return a[0]+(b[0]-a[0])*((py-a[1])/(b[1]-a[1]));};
        float xa=xAt(sp[0],sp[2]);
        float xb=py<sp[1][1]?xAt(sp[0],sp[1]):xAt(sp[1],sp[2]);
        if(xa>xb)std::swap(xa,xb);
        int x0=std::max(0,(int)std::ceil(xa-.5f)),x1=std::min(sh.w,(int)std::ceil(xb-.5f));
        // Thin slivers still cast: widen sub-texel spans to one texel.
        if(x0>=x1){x0=std::max(0,std::min(sh.w-1,(int)std::floor(xa)));x1=x0+1;}
        float dy=py-p[0][1];
        float* row=&sh.depth[(size_t)y*sh.w];
        for(int x=x0;x<x1;x++){
          float dx=x+.5f-p[0][0];
          float z=p[0][2]+zdx*dx+zdy*dy;
          if(z>=row[x])continue;
          if(tex){
            float u=cl.v[id[0]].u+udx*dx+udy*dy,v=cl.v[id[0]].v+vdx*dx+vdy*dy;
            if(sampleTex(*tex,u,v,2).a<m.alphaTest)continue;
          }
          row[x]=z;
        }
      }
    }
  }
}

namespace {

struct Item { int c; float d; Vec3 off; int slot; };

// Camera-space position of a vertex (x,y pre-scaled by the focal lengths,
// w = depth) and, when in front of the near plane, its screen position.
struct CV { float x,y,w,sx,sy,q; };

struct View {
  const Scene* s;
  const Era* e;
  Camera cam;
  Vec3 right,up,back,fwd;
  float fx,fy,jx=0,jy=0;
  int W,H;
  std::vector<Item> opaque,blended;
  // Vertices are transformed once per frame, by the first band that needs a
  // cluster; other bands wait for it. state: 0 none, 1 busy, 2 ready.
  std::vector<size_t> base;
  CV* cv=nullptr;
  std::unique_ptr<std::atomic<int>[]> state;
};

// Draw rows [y0,y1) of the frame: opaque front to back, sky, then glass back to front.
void drawBand(const View& V,Frame& f,int y0,int y1,DrawStats& st,long long* counters) {
  const Scene& s=*V.s;
  const Era& e=*V.e;
  const int W=V.W,H=V.H;
  const Camera& cam=V.cam;
  for(int y=y0;y<y1;y++)std::fill(f.depth.begin()+(size_t)y*W,f.depth.begin()+(size_t)(y+1)*W,0.f);
  std::fill(f.dyn.begin()+(size_t)y0*W,f.dyn.begin()+(size_t)y1*W,(uint8_t)0);
  // Coarse depth: the farthest (smallest q) value in each tile, recomputed when dirty.
  int tilesW=(W+TILE-1)/TILE,tilesH=(H+TILE-1)/TILE;
  std::vector<uint8_t> dirty((size_t)tilesW*tilesH,0);
  std::vector<float> tileMin((size_t)tilesW*tilesH,0);
  auto tileFar=[&](int tx,int ty)->float{
    size_t t=(size_t)ty*tilesW+tx;
    if(dirty[t]){
      float m=1e30f;
      int ya=std::max(y0,ty*TILE),yb=std::min(y1,ty*TILE+TILE),xa=tx*TILE,xb=std::min(W,xa+TILE);
      for(int y=ya;y<yb&&m>0;y++)for(int x=xa;x<xb;x++)m=std::min(m,f.depth[(size_t)y*W+x]);
      tileMin[t]=m;dirty[t]=0;
    }
    return tileMin[t];
  };
  const float nearZ=cam.nearZ;
  std::vector<Vtx> extra;
  extra.reserve(8);
  auto toCam=[&](float x,float y,float z,CV& o){
    float dx=x-cam.pos.x,dy=y-cam.pos.y,dz=z-cam.pos.z;
    o.x=(dx*V.right.x+dy*V.right.y+dz*V.right.z)*V.fx;
    o.y=(dx*V.up.x+dy*V.up.y+dz*V.up.z)*V.fy;
    o.w=-(dx*V.back.x+dy*V.back.y+dz*V.back.z);
  };
  auto drawItem=[&](const Item& it){
    const Cluster& cl=s.clusters[it.c];
    const Material& m=s.materials[cl.material];
    // Screen rectangle and nearest depth of the bounds: skip clusters that are
    // off this band or entirely behind what is already drawn.
    {
      float minx=1e30f,maxx=-1e30f,miny=1e30f,maxy=-1e30f,qmax=0;
      bool crosses=false;
      for(int k=0;k<8;k++){
        CV p;
        toCam(k&1?cl.bmax.x+it.off.x:cl.bmin.x+it.off.x,k&2?cl.bmax.y+it.off.y:cl.bmin.y+it.off.y,
              k&4?cl.bmax.z+it.off.z:cl.bmin.z+it.off.z,p);
        if(p.w<=nearZ){crosses=true;break;}
        float q=1/p.w;
        float sx=(p.x*q*.5f+.5f)*W+V.jx,sy=(.5f-p.y*q*.5f)*H+V.jy;
        minx=std::min(minx,sx);maxx=std::max(maxx,sx);miny=std::min(miny,sy);maxy=std::max(maxy,sy);
        qmax=std::max(qmax,q);
      }
      if(!crosses){
        int xa=std::max(0,(int)minx),xb=std::min(W-1,(int)maxx);
        int ya=std::max(y0,(int)miny),yb=std::min(y1-1,(int)maxy);
        if(xa>xb||ya>yb)return;
        if(!m.blend()){
          bool hidden=true;
          for(int ty=ya/TILE;ty<=yb/TILE&&hidden;ty++)
            for(int tx=xa/TILE;tx<=xb/TILE;tx++)
              if(qmax>=tileFar(tx,ty)){hidden=false;break;}
          if(hidden){st.occluded++;return;}
        }
      }
    }
    DrawCtx c;
    c.f=&f;
    c.tex=m.map>=0?&s.textures[m.map]:nullptr;
    c.etex=m.emap>=0?&s.textures[m.emap]:nullptr;
    if(c.etex&&!c.tex)c.tex=c.etex;
    c.shadow=&e.shadow;
    c.emissive=m.emissive;
    c.fog=e.fog;c.fogDensity=e.fogDensity;c.off=it.off;
    c.blend=m.blend();c.additive=(m.flags&M_ADDITIVE)!=0;
    c.cutout=m.cutout()||(c.tex&&c.tex->hasAlpha&&!c.blend&&m.organic);
    c.alphaTest=m.alphaTest>0?m.alphaTest:.5f;
    c.depthWrite=!(m.flags&M_NODEPTHWRITE);
    c.basic=(m.flags&M_BASIC)!=0;
    c.useShadow=!e.shadow.depth.empty();
    c.opacity=m.opacity;
    {
      // m[0..2] scales metres to shadow texels; one pixel spans 2/(fy*H) m per metre of depth.
      float texPerM=std::sqrt(e.shadow.m[0]*e.shadow.m[0]+e.shadow.m[1]*e.shadow.m[1]+e.shadow.m[2]*e.shadow.m[2]);
      c.shadowPerDepth=texPerM*2/(V.fy*H)*.5f;
      c.texelM=1/texPerM;
    }
    c.dynamic=(it.off.x!=0||it.off.y!=0||it.off.z!=0)?1:0;
    c.y0=y0;c.y1=y1;c.tileDirty=dirty.data();c.tilesW=tilesW;c.counters=counters;
    bool cullBack=!(m.flags&M_DOUBLE);
    size_t nv=cl.v.size();
    CV* cv=V.cv+V.base[it.slot];
    {
      std::atomic<int>& stt=V.state[it.slot];
      int expect=0;
      if(stt.load(std::memory_order_acquire)!=2){
        if(stt.compare_exchange_strong(expect,1)){
          for(size_t i=0;i<nv;i++){
            const Vtx& v=cl.v[i];CV& o=cv[i];
            toCam(v.x+it.off.x,v.y+it.off.y,v.z+it.off.z,o);
            if(o.w>nearZ){o.q=1/o.w;o.sx=(o.x*o.q*.5f+.5f)*W+V.jx;o.sy=(.5f-o.y*o.q*.5f)*H+V.jy;}
          }
          counters[3]+=nv;
          stt.store(2,std::memory_order_release);
        }else while(stt.load(std::memory_order_acquire)!=2)std::this_thread::yield();
      }
    }
    size_t nIdx=cl.idx.size();
    if(m.thin&&!c.blend){
      // Far grass and pond weed: draw a leading share of the blades only.
      Vec3 n{std::clamp(cam.pos.x,cl.bmin.x+it.off.x,cl.bmax.x+it.off.x),std::clamp(cam.pos.y,cl.bmin.y+it.off.y,cl.bmax.y+it.off.y),
             std::clamp(cam.pos.z,cl.bmin.z+it.off.z,cl.bmax.z+it.off.z)};
      Vec3 d=n-cam.pos;
      float dist=std::sqrt(dot(d,d));
      if(dist>g_lodNear){
        float frac=std::max(.2f,(g_lodNear/dist)*(g_lodNear/dist));
        nIdx=std::min(nIdx,(size_t)(nIdx/3*frac+1)*3);
      }
    }
    auto toScreen=[&](const CV& p,const Vtx* v,SV& o){
      float q=1/p.w;
      o.x=(p.x*q*.5f+.5f)*W+V.jx;o.y=(.5f-p.y*q*.5f)*H+V.jy;o.q=q;o.v=v;
    };
    for(size_t t=0;t+2<nIdx;t+=3){
      uint32_t i0=cl.idx[t],i1=cl.idx[t+1],i2=cl.idx[t+2];
      const CV &p0=cv[i0],&p1=cv[i1],&p2=cv[i2];
      int inside=(p0.w>nearZ)+(p1.w>nearZ)+(p2.w>nearZ);
      if(!inside)continue;
      if(p0.x>p0.w&&p1.x>p1.w&&p2.x>p2.w)continue;
      if(p0.x<-p0.w&&p1.x<-p1.w&&p2.x<-p2.w)continue;
      if(p0.y>p0.w&&p1.y>p1.w&&p2.y>p2.w)continue;
      if(p0.y<-p0.w&&p1.y<-p1.w&&p2.y<-p2.w)continue;
      SV sv[4];int n=0;
      if(inside==3){
        // Rows of this band only.
        if(std::max({p0.sy,p1.sy,p2.sy})<y0-.5f||std::min({p0.sy,p1.sy,p2.sy})>y1+.5f)continue;
        sv[0]={p0.sx,p0.sy,p0.q,&cl.v[i0]};sv[1]={p1.sx,p1.sy,p1.q,&cl.v[i1]};sv[2]={p2.sx,p2.sy,p2.q,&cl.v[i2]};n=3;
      }else{
        // Near-plane clip: new vertices interpolate the source vertices.
        extra.clear();
        const CV* P[3]={&p0,&p1,&p2};
        const Vtx* S[3]={&cl.v[i0],&cl.v[i1],&cl.v[i2]};
        CV pc[4];const Vtx* vc[4];
        for(int k=0;k<3;k++){
          int j=(k+1)%3;
          bool ain=P[k]->w>nearZ,bin=P[j]->w>nearZ;
          if(ain){pc[n]=*P[k];vc[n]=S[k];n++;}
          if(ain!=bin){
            float u=(nearZ-P[k]->w)/(P[j]->w-P[k]->w);
            pc[n]={P[k]->x+(P[j]->x-P[k]->x)*u,P[k]->y+(P[j]->y-P[k]->y)*u,nearZ};
            const Vtx &a=*S[k],&b=*S[j];
            Vtx r;
            r.x=a.x+(b.x-a.x)*u;r.y=a.y+(b.y-a.y)*u;r.z=a.z+(b.z-a.z)*u;
            r.u=a.u+(b.u-a.u)*u;r.v=a.v+(b.v-a.v)*u;
            for(int q=0;q<3;q++){r.amb[q]=(uint16_t)(a.amb[q]+(b.amb[q]-a.amb[q])*u+.5f);r.dir[q]=(uint16_t)(a.dir[q]+(b.dir[q]-a.dir[q])*u+.5f);}
            r.em=(uint16_t)(a.em+(b.em-a.em)*u+.5f);r.nrm=a.nrm;
            extra.push_back(r);
            vc[n]=&extra.back();n++;
          }
        }
        for(int k=0;k<n;k++)toScreen(pc[k],vc[k],sv[k]);
      }
      // Counter-clockwise in three.js = clockwise on our y-down screen.
      float area=(sv[1].x-sv[0].x)*(sv[2].y-sv[0].y)-(sv[2].x-sv[0].x)*(sv[1].y-sv[0].y);
      if(cullBack&&area>=0)continue;
      st.triangles++;
      if(g_noraster)continue;
      rasterTri(c,sv[0],sv[1],sv[2]);
      if(n==4)rasterTri(c,sv[0],sv[2],sv[3]);
    }
    st.clusters++;
  };
  for(auto& it:V.opaque)drawItem(it);
  // Sky behind everything that is still empty. The panorama is smooth, so
  // evaluate rays on a 4-pixel lattice and interpolate between them.
  {
    const int G=4;
    int gx0=0,gx1=W/G+1,gy0=y0/G,gy1=(y1-1)/G+1;
    int gw=gx1-gx0+1;
    std::vector<Vec3> grid((size_t)gw*(gy1-gy0+1));
    for(int gy=gy0;gy<=gy1;gy++)for(int gx=gx0;gx<=gx1;gx++){
      float nx=2*(gx*G+.5f)/W-1,ny=1-2*(gy*G+.5f)/H;
      Vec3 ray=normalize(V.right*(nx/V.fx)+V.up*(ny/V.fy)-V.back);
      grid[(size_t)(gy-gy0)*gw+gx]=e.sky.at(ray,e.sun,e.future);
    }
    for(int y=y0;y<y1;y++){
      int gy=y/G-gy0;float ty=(y%G)/(float)G;
      for(int x=0;x<W;x++){
        size_t i=(size_t)y*W+x;
        if(f.depth[i]>0)continue;
        int gx=x/G;float tx=(x%G)/(float)G;
        const Vec3& a=grid[(size_t)gy*gw+gx];const Vec3& b=grid[(size_t)gy*gw+gx+1];
        const Vec3& c2=grid[(size_t)(gy+1)*gw+gx];const Vec3& d=grid[(size_t)(gy+1)*gw+gx+1];
        Vec3 v=(a*(1-tx)+b*tx)*(1-ty)+(c2*(1-tx)+d*tx)*ty;
        float* o=&f.color[i*3];
        o[0]=v.x;o[1]=v.y;o[2]=v.z;
      }
    }
  }
  for(auto& it:V.blended)drawItem(it);
}

} // namespace


// ---- a small pool: run(n, f) calls f(0..n-1) on the workers and the caller.
namespace {
class Pool {
 public:
  void setThreads(int n){
    stop();
    for(int i=0;i<n-1;i++)workers.emplace_back([this]{loop();});
  }
  int threads() const { return (int)workers.size()+1; }
  void run(int n,const std::function<void(int)>& f){
    if(workers.empty()||n<=1){for(int i=0;i<n;i++)f(i);return;}
    // Each run has its own batch (job, counter, pending), held by every worker that takes
    // part. With one shared counter a worker still leaving the last run could take an index
    // of this one against the old count, run an item twice and bring pending to 0 early:
    // run() then returned while items were still running on the caller's dead stack frame.
    // (Bands, the TAA resolve and the tone map all use different item counts.)
    auto bt=std::make_shared<Batch>();
    bt->job=&f;bt->count=n;bt->pending=n;
    {
      std::lock_guard<std::mutex> l(m);
      cur=bt;gen++;
    }
    wake.notify_all();
    work(*bt);
    std::unique_lock<std::mutex> l(m);
    done.wait(l,[&]{return bt->pending==0;});
    cur.reset();
  }
  ~Pool(){stop();}
 private:
  struct Batch{
    const std::function<void(int)>* job=nullptr;
    int count=0,pending=0;          // pending: under m
    std::atomic<int> next{0};
  };
  void work(Batch& bt){
    for(;;){
      int i=bt.next.fetch_add(1);
      if(i>=bt.count)break;
      (*bt.job)(i);
      std::lock_guard<std::mutex> l(m);
      if(--bt.pending==0)done.notify_all();
    }
  }
  void loop(){
    int seen=0;
    for(;;){
      std::shared_ptr<Batch> bt;
      {
        std::unique_lock<std::mutex> l(m);
        wake.wait(l,[&]{return quit||gen!=seen;});
        if(quit)return;
        seen=gen;bt=cur;
      }
      if(bt)work(*bt);
    }
  }
  void stop(){
    {std::lock_guard<std::mutex> l(m);quit=true;}
    wake.notify_all();
    for(auto& t:workers)t.join();
    workers.clear();
    quit=false;
  }
  std::vector<std::thread> workers;
  std::mutex m;
  std::condition_variable wake,done;
  std::shared_ptr<Batch> cur;
  int gen=0;
  bool quit=false;
};
Pool g_pool;
}

void setThreads(int n){ g_pool.setThreads(std::max(1,n)); }
int threadCount(){ return g_pool.threads(); }

// Blend this frame with the previous one, reprojected through the depth buffer.
// The station does not move, so where the previous frame saw the same surface
// (its depth there matches) the history is kept as is: sub-pixel slivers such
// as a sunlit flange edge then settle into a faint steady line instead of
// blinking. Elsewhere (disocclusion, the passing train) the history is
// clipped to this frame's 3x3 neighbourhood so nothing smears.
static void resolveTemporal(Frame& f) {
  const int W=f.w,H=f.h;
  size_t n=(size_t)W*H*3;
  if(f.history.size()!=n||!f.prev.valid||f.histW.size()!=(size_t)W*H){
    f.history=f.color;
    f.histW.resize((size_t)W*H);
    for(size_t i=0;i<(size_t)W*H;i++)f.histW[i]=f.depth[i]>0?1/f.depth[i]:0;
    f.histDyn=f.dyn;
    f.histN.assign((size_t)W*H,1);
    return;
  }
  f.scratch.resize(n);
  std::vector<float> newW((size_t)W*H);
  std::vector<uint8_t> newN((size_t)W*H,1);
  const Frame::View& c=f.cur;const Frame::View& p=f.prev;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
    for(int y=H*b/nb;y<H*(b+1)/nb;y++)for(int x=0;x<W;x++){
      size_t i=(size_t)y*W+x;
      const float* cc=&f.color[i*3];
      float* out=&f.scratch[i*3];
      float q=f.depth[i];
      newW[i]=q>0?1/q:0;
      auto keep=[&]{out[0]=cc[0];out[1]=cc[1];out[2]=cc[2];};
      // World point (or direction, for the sky) under this pixel's unjittered centre: the history
      // is the average of the jittered samples, centred on the pixel. (Starting from the jittered
      // sample point fetched the history half a pixel off, a different way each frame: the whole
      // picture swam by the jitter and fine detail -- rails, wires, edges, signs -- flickered.)
      float nx=(2*(x+.5f)/W-1)/c.fx,ny=(1-2*(y+.5f)/H)/c.fy;
      Vec3 dir=c.right*nx+c.up*ny-c.back;
      float px,py,pw;
      if(q>0){
        Vec3 d=c.pos+dir*(1/q)-p.pos;
        pw=-dot(d,p.back);
        if(pw<=1e-4f){keep();continue;}
        px=(dot(d,p.right)*p.fx/pw*.5f+.5f)*W-.5f;py=(.5f-dot(d,p.up)*p.fy/pw*.5f)*H-.5f;
      }else{
        float dw=-dot(dir,p.back);
        if(dw<=1e-4f){keep();continue;}
        pw=0;
        px=(dot(dir,p.right)*p.fx/dw*.5f+.5f)*W-.5f;py=(.5f-dot(dir,p.up)*p.fy/dw*.5f)*H-.5f;
      }
      // Half a pixel of slack at the borders: with the camera still, the top row reprojects to
      // py = -1e-6 or so, and dropping its history made the whole row blink.
      if(px<-.5f||py<-.5f||px>W-.5f||py>H-.5f){keep();continue;}
      px=std::clamp(px,0.f,(float)(W-1));py=std::clamp(py,0.f,(float)(H-1));
      int xi=(int)px,yi=(int)py;
      // Did the previous frame see this same surface here?
      // How far the picture moved here since the last frame, in pixels.
      float mx=px-x,my=py-y,motion=std::sqrt(mx*mx+my*my);
      float moving=std::clamp((motion-.25f)*2.f,0.f,1.f);
      bool same=!f.dyn[i];
      if(same){
        // Any of the 3x3 history pixels around the reprojected point: with the sub-pixel jitter a
        // rail or a wire a pixel wide lands on the neighbour as often as on the nearest pixel, and
        // testing only that one threw its history away every other frame (it flickered).
        int xr=std::min(W-1,(int)(px+.5f)),yr=std::min(H-1,(int)(py+.5f));
        bool depthOk=false,train=false;
        for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){
          int xx=std::clamp(xr+dx,0,W-1),yy=std::clamp(yr+dy,0,H-1);
          size_t h=(size_t)yy*W+xx;
          float hw=f.histW[h];
          train|=f.histDyn[h]!=0;
          depthOk|=!f.histDyn[h]&&(pw==0?hw==0:(hw>0&&std::fabs(hw-pw)<.02f*pw+.02f));
        }
        // Standing still (the breathing sway moves the picture by a twentieth of a pixel a frame)
        // nothing can be uncovered, so the history here is this same spot whatever depth the
        // last jittered sample happened to hit. Fine structure seen edge-on -- the purlins under
        // the far platform roof, a grazing roof face -- samples a different member at a
        // different depth on every frame, failed the depth test and blinked.
        same=depthOk||(motion<.2f&&!train);
      }
      // History weight. Walking or looking around: a fixed 0.94 as before. Standing still: a
      // running average of the frames seen so far, up to 32 (one whole jitter cycle), so a
      // sub-pixel wire or edge that one sample in many hits settles instead of jumping by a
      // sixteenth of its contrast each time (never below 0.94, so it settles as fast as before).
      float keepW=.86f;
      if(same){
        if(motion<.2f){
          int xr=std::min(W-1,(int)(px+.5f)),yr=std::min(H-1,(int)(py+.5f));
          int n=std::min(31,(int)f.histN[(size_t)yr*W+xr]);
          keepW=std::max(.94f,n/(n+1.f));
          newN[i]=(uint8_t)(n+1);
        }else{keepW=.94f;newN[i]=16;}
      }
      // Catmull-Rom history fetch: bilinear would soften the picture a
      // little more on every frame while walking.
      float tx=px-xi,ty=py-yi;
      auto cr=[](float t,float* w){
        float t2=t*t,t3=t2*t;
        w[0]=-.5f*t3+t2-.5f*t;w[1]=1.5f*t3-2.5f*t2+1;w[2]=-1.5f*t3+2*t2+.5f*t;w[3]=.5f*t3-.5f*t2;
      };
      float wx[4],wy[4];cr(tx,wx);cr(ty,wy);
      float hs[3]={0,0,0};
      float hlo[3]={1e30f,1e30f,1e30f},hhi[3]={-1e30f,-1e30f,-1e30f};   // the 2x2 nearest taps
      for(int j=0;j<4;j++){
        int yy=std::clamp(yi-1+j,0,H-1);
        for(int k2=0;k2<4;k2++){
          int xx=std::clamp(xi-1+k2,0,W-1);
          const float* hv=&f.history[((size_t)yy*W+xx)*3];
          float wgt=wx[k2]*wy[j];
          hs[0]+=hv[0]*wgt;hs[1]+=hv[1]*wgt;hs[2]+=hv[2]*wgt;
          if((j==1||j==2)&&(k2==1||k2==2))
            for(int k=0;k<3;k++){hlo[k]=std::min(hlo[k],hv[k]);hhi[k]=std::max(hhi[k],hv[k]);}
        }
      }
      float lo[3]={1e30f,1e30f,1e30f},hi[3]={-1e30f,-1e30f,-1e30f};
      for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){
        int xx=std::clamp(x+dx,0,W-1),yy=std::clamp(y+dy,0,H-1);
        const float* v=&f.color[((size_t)yy*W+xx)*3];
        for(int k=0;k<3;k++){lo[k]=std::min(lo[k],v[k]);hi[k]=std::max(hi[k],v[k]);}
      }
      for(int k=0;k<3;k++){
        float h=std::max(0.f,hs[k]);
        if(same){
          // Same surface. Bound the history by the four history pixels it was interpolated from
          // (against Catmull-Rom overshoot) and, once the picture moves by more than about half a
          // pixel (walking, looking around), also loosely by this frame's 3x3 neighbourhood so
          // nothing trails. Standing still (the breathing sway is a fraction of a pixel) the
          // neighbourhood bound is left out: the lighting does not depend on the view (baked into
          // the vertices, plus the static sun shadow), so the history stays valid, and the bound
          // threw it away wherever a whole patch changed at once with the jitter -- two faces
          // meeting at almost the same depth, sub-pixel rafters, a grazing roof face. Those
          // patches blinked between the two colours.
          h=std::clamp(h,hlo[k],hhi[k]);
          float r=hi[k]-lo[k];
          h+=(std::clamp(h,lo[k]-r,hi[k]+r)-h)*moving;
          out[k]=cc[k]+(h-cc[k])*keepW;
        }else{
          h=std::clamp(h,lo[k],hi[k]);
          out[k]=cc[k]+(h-cc[k])*.86f;
        }
      }
    }
  });
  f.color.swap(f.scratch);
  f.history=f.color;
  f.histW.swap(newW);
  f.histDyn=f.dyn;
  f.histN.swap(newN);
}

DrawStats render(const Scene& s,int ei,const Camera& cam,Frame& f,float trainZ,bool train) {
  auto t0=std::chrono::steady_clock::now();
  DrawStats st;
  View V;
  V.s=&s;V.e=&s.eras[ei];V.cam=cam;V.W=f.w;V.H=f.h;
  // Camera basis, rotation order YXZ like three.js: R = Ry * Rx * Rz.
  float cy=std::cos(cam.yaw),sy=std::sin(cam.yaw),cp=std::cos(cam.pitch),sp=std::sin(cam.pitch);
  float cr=std::cos(cam.roll),sr=std::sin(cam.roll);
  auto rx=[&](Vec3 v){return Vec3(v.x,v.y*cp-v.z*sp,v.y*sp+v.z*cp);};
  auto ry=[&](Vec3 v){return Vec3(v.x*cy+v.z*sy,v.y,-v.x*sy+v.z*cy);};
  V.right=ry(rx({cr,sr,0}));V.up=ry(rx({-sr,cr,0}));V.back=ry(rx({0,0,1}));V.fwd=V.back*-1;
  V.fy=1/std::tan(cam.fovY*3.14159265f/360);
  V.fx=V.fy/((float)f.w/f.h);
  if(f.taa){
    // Halton (2,3) sub-pixel offsets, in pixels.
    auto halton=[](unsigned i,unsigned b){float r=0,fr=1;while(i){fr/=b;r+=fr*(i%b);i/=b;}return r;};
    unsigned n=f.frameNo%32+1;
    V.jx=halton(n,2)-.5f;V.jy=halton(n,3)-.5f;
  }
  f.cur={cam.pos,V.right,V.up,V.back,V.fx,V.fy,V.jx,V.jy,true};
  if(f.era!=ei){f.prev.valid=false;f.era=ei;}
  f.dyn.resize((size_t)f.w*f.h);
  // Frustum planes (inward normals through the eye).
  Vec3 planes[4]={
    normalize(V.fwd*(1/V.fx)+V.right),normalize(V.fwd*(1/V.fx)-V.right),
    normalize(V.fwd*(1/V.fy)+V.up),normalize(V.fwd*(1/V.fy)-V.up)};
  auto visible=[&](Vec3 mn,Vec3 mx)->bool{
    for(const Vec3& n:planes){
      Vec3 pv{n.x>0?mx.x:mn.x,n.y>0?mx.y:mn.y,n.z>0?mx.z:mn.z};
      if(dot(pv-cam.pos,n)<0)return false;
    }
    Vec3 nv{V.fwd.x>0?mn.x:mx.x,V.fwd.y>0?mn.y:mx.y,V.fwd.z>0?mn.z:mx.z};
    return dot(nv-cam.pos,V.fwd)<=cam.farZ;
  };
  size_t total=0;
  auto collect=[&](const std::vector<int>& list,Vec3 off){
    for(int ci:list){
      const Cluster& cl=s.clusters[ci];
      Vec3 mn=cl.bmin+off,mx=cl.bmax+off;
      if(!visible(mn,mx))continue;
      Vec3 n{std::clamp(cam.pos.x,mn.x,mx.x),std::clamp(cam.pos.y,mn.y,mx.y),std::clamp(cam.pos.z,mn.z,mx.z)};
      Vec3 c=n-cam.pos;
      float d=dot(c,c);
      int slot=(int)V.base.size();
      V.base.push_back(total);total+=cl.v.size();
      if(s.materials[cl.material].blend()){Vec3 m=(mn+mx)*.5f-cam.pos;V.blended.push_back({ci,dot(m,m),off,slot});}
      else V.opaque.push_back({ci,d,off,slot});
    }
  };
  collect(V.e->clusters,{0,0,0});
  if(train&&s.trainEra>=0&&!V.e->future)collect(s.eras[s.trainEra].clusters,{-5.99f,0,trainZ});
  std::sort(V.opaque.begin(),V.opaque.end(),[](const Item& a,const Item& b){return a.d<b.d;});
  static std::vector<CV> cvStore;   // kept between frames: tens of MB
  if(cvStore.size()<total)cvStore.resize(total+total/4);
  V.cv=cvStore.data();
  V.state.reset(new std::atomic<int>[V.base.size()]);
  for(size_t i=0;i<V.base.size();i++)V.state[i].store(0);
  std::sort(V.blended.begin(),V.blended.end(),[](const Item& a,const Item& b){return a.d>b.d;});
  // Horizontal bands, a few per thread so that busy rows (the platform) and
  // empty ones (sky) even out. Band edges sit on tile rows.
  int nb=g_pool.threads()==1?1:std::min(g_pool.threads()*3,(f.h+TILE-1)/TILE);
  int rows=((f.h+TILE-1)/TILE+nb-1)/nb*TILE;
  nb=(f.h+rows-1)/rows;
  std::vector<DrawStats> bs(nb);
  std::vector<std::array<long long,4>> bc(nb,{0,0,0,0});
  g_pool.run(nb,[&](int b){
    drawBand(V,f,b*rows,std::min(f.h,(b+1)*rows),bs[b],bc[b].data());
  });
  if(f.taa)resolveTemporal(f);
  f.prev=f.cur;f.frameNo++;
  for(int b=0;b<nb;b++){
    st.clusters+=bs[b].clusters;st.triangles+=bs[b].triangles;st.occluded+=bs[b].occluded;
    st.tested+=bc[b][0];st.pixels+=bc[b][1];st.setup+=(int)bc[b][2];st.vertices+=bc[b][3];
  }
  st.ms=std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-t0).count();
  return st;
}

// optics.ts: vignette, exposure, the "shoulder" curve, saturation and sRGB.
void tonemap(const Scene& s,int ei,Frame& f,float ab) {
  float exposure=s.eras[ei].exposure;
  const int W=f.w,H=f.h;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
  for(int y=H*b/nb;y<H*(b+1)/nb;y++)for(int x=0;x<W;x++){
    size_t i=(size_t)y*W+x;
    float lx=2*(x+.5f)/W-1,ly=2*(y+.5f)/H-1;
    float r2=lx*lx+ly*ly;
    float vig=1-(.204f-ab*.095f)*r2;
    float c[3];
    for(int k=0;k<3;k++)c[k]=std::max(0.f,f.color[i*3+k]*vig*exposure-.004f);
    float Y=c[0]*.24f+c[1]*.68f+c[2]*.08f;
    float t=std::clamp((Y-1)/3,0.f,1.f);t=t*t*(3-2*t)*.09f;
    float o[3];
    for(int k=0;k<3;k++){
      float v=c[k]+(Y-c[k])*t;
      v=v*(v*2.46f+.04f)/(v*(v*2.43f+.76f)+.147f);
      o[k]=std::clamp(v,0.f,1.f);
    }
    float luma=o[0]*.23f+o[1]*.69f+o[2]*.08f;
    float sat=.868f+(1.086f-.868f)*ab;
    for(int k=0;k<3;k++)o[k]=luma+(o[k]-luma)*sat;
    if(ab>0){
      float sm=std::clamp((luma-.03f)/.52f,0.f,1.f);sm=sm*sm*(3-2*sm);
      const float lo[3]={.78f,.996f,1.17f},hi[3]={1.014f,1.005f,.978f};
      for(int k=0;k<3;k++)o[k]*=1+((lo[k]+(hi[k]-lo[k])*sm)-1)*ab;
    }
    float dark=std::clamp(luma/.32f,0.f,1.f);dark=1-dark*dark*(3-2*dark);
    const float lift[3]={.0015f+.006f*ab,.006f+.012f*ab,.012f+.013f*ab};
    uint32_t px=0xff000000u;
    for(int k=0;k<3;k++){
      float v=std::max(0.f,o[k]+lift[k]*dark);
      v=v<=.0031308f?v*12.92f:1.055f*std::pow(v,1/2.4f)-.055f;
      px|=(uint32_t)std::clamp((int)(v*255+.5f),0,255)<<(8*k);
    }
    f.rgba[i]=px;
  }
  });
}

} // namespace tp
