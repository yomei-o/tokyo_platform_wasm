// Scanline rasterizer: perspective-correct varyings, 1/w depth, mipmapped
// bilinear textures, a static sun shadow map, exp2 fog and the film tone curve.
#include "tokyo.h"
#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstring>

namespace tp {

void Frame::resize(int W,int H) {
  if(W==w&&H==h)return;
  w=W;h=H;
  color.assign((size_t)w*h*3,0);
  depth.assign((size_t)w*h,0);
  rgba.assign((size_t)w*h,0);
}

namespace {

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
  if(t.repeatS){x0=(x0%w+w)%w;x1=(x1%w+w)%w;}else{x0=std::clamp(x0,0,w-1);x1=std::clamp(x1,0,w-1);}
  if(t.repeatT){y0=(y0%h+h)%h;y1=(y1%h+h)%h;}else{y0=std::clamp(y0,0,h-1);y1=std::clamp(y1,0,h-1);}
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

struct SV { float x,y,q; float a[NA]; };  // screen x,y, q=1/w, a = attr*q

struct DrawCtx {
  Frame* f;
  const Material* mat;
  const Texture* tex;   // albedo
  const Texture* etex;  // emissive (may equal tex)
  const Shadow* shadow;
  Vec3 emissive;
  Vec3 fog;
  float fogDensity;
  bool blend,additive,cutout,depthWrite,basic,useShadow;
  float alphaTest,opacity;
};

inline float shadowAt(const Shadow& s,float lx,float ly,float lz) {
  float fx=lx-.5f,fy=ly-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  if(x0<0||y0<0||x0+1>=s.w||y0+1>=s.h)return 1;
  float ax=fx-x0,ay=fy-y0;
  const float* d=&s.depth[(size_t)y0*s.w+x0];
  float z=lz-.035f;
  float l00=z<=d[0],l10=z<=d[1],l01=z<=d[s.w],l11=z<=d[s.w+1];
  return (l00*(1-ax)+l10*ax)*(1-ay)+(l01*(1-ax)+l11*ax)*ay;
}

void rasterTri(DrawCtx& c,const SV& v0,const SV& v1,const SV& v2) {
  Frame& f=*c.f;
  const int W=f.w,H=f.h;
  // Plane equations for q and every attribute.
  float x0=v0.x,y0=v0.y,x1=v1.x,y1=v1.y,x2=v2.x,y2=v2.y;
  float area=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);
  if(std::fabs(area)<1e-8f)return;
  float ia=1/area;
  auto grad=[&](float a0,float a1,float a2,float& dx,float& dy){
    dx=((a1-a0)*(y2-y0)-(a2-a0)*(y1-y0))*ia;
    dy=((a2-a0)*(x1-x0)-(a1-a0)*(x2-x0))*ia;
  };
  float qdx,qdy;grad(v0.q,v1.q,v2.q,qdx,qdy);
  float adx[NA],ady[NA];
  for(int k=0;k<NA;k++)grad(v0.a[k],v1.a[k],v2.a[k],adx[k],ady[k]);
  // Sort by y for the scanline walk.
  const SV* s[3]={&v0,&v1,&v2};
  if(s[0]->y>s[1]->y)std::swap(s[0],s[1]);
  if(s[1]->y>s[2]->y)std::swap(s[1],s[2]);
  if(s[0]->y>s[1]->y)std::swap(s[0],s[1]);
  int yStart=std::max(0,(int)std::ceil(s[0]->y-.5f));
  int yEnd=std::min(H,(int)std::ceil(s[2]->y-.5f));
  if(yStart>=yEnd)return;
  const Texture* tex=c.tex;
  const Texture* etex=c.etex;
  float tw=tex?(float)tex->w:0,th=tex?(float)tex->h:0;
  bool hasEm=c.emissive.x>0||c.emissive.y>0||c.emissive.z>0;
  float fd2=c.fogDensity*c.fogDensity;
  for(int y=yStart;y<yEnd;y++){
    float py=y+.5f;
    // x where the long edge (0-2) and the short edge cross this row.
    auto xAt=[&](const SV* a,const SV* b){
      float t=(py-a->y)/(b->y-a->y);
      return a->x+(b->x-a->x)*t;
    };
    float xa=xAt(s[0],s[2]);
    float xb=py<s[1]->y?xAt(s[0],s[1]):xAt(s[1],s[2]);
    if(xa>xb)std::swap(xa,xb);
    int xs=std::max(0,(int)std::ceil(xa-.5f)),xe=std::min(W,(int)std::ceil(xb-.5f));
    if(xs>=xe)continue;
    float px=xs+.5f;
    float ddx=px-x0,ddy=py-y0;
    float q=v0.q+qdx*ddx+qdy*ddy;
    float a[NA];
    for(int k=0;k<NA;k++)a[k]=v0.a[k]+adx[k]*ddx+ady[k]*ddy;
    size_t row=(size_t)y*W;
    for(int x=xs;x<xe;x++){
      size_t i=row+x;
      if(q>f.depth[i]&&q>0){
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
        if(c.cutout&&al<c.alphaTest)goto next;
        {
          float cr,cg,cb;
          if(c.basic){cr=r*a[A_AR]*w;cg=g*a[A_AG]*w;cb=b*a[A_AB]*w;}
          else{
            float sh=c.useShadow?shadowAt(*c.shadow,a[A_LX]*w,a[A_LY]*w,a[A_LZ]*w):1;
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
            if(c.depthWrite&&op>.5f)f.depth[i]=q;
          }else{
            o[0]=cr;o[1]=cg;o[2]=cb;
            f.depth[i]=q;
          }
        }
      }
      next:
      q+=qdx;
      for(int k=0;k<NA;k++)a[k]+=adx[k];
    }
  }
}

struct ClipV { float cx,cy,cw; float a[NA]; };  // camera-space x,y (pre-projection) and depth w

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
      float minx=std::min({p[0][0],p[1][0],p[2][0]}),maxx=std::max({p[0][0],p[1][0],p[2][0]});
      float miny=std::min({p[0][1],p[1][1],p[2][1]}),maxy=std::max({p[0][1],p[1][1],p[2][1]});
      int x0=std::max(0,(int)std::ceil(minx-.5f)),x1=std::min(sh.w,(int)std::ceil(maxx-.5f));
      int y0=std::max(0,(int)std::ceil(miny-.5f)),y1=std::min(sh.h,(int)std::ceil(maxy-.5f));
      // Thin slivers still cast: widen sub-texel triangles to the nearest texel.
      if(x0>=x1&&x0<sh.w&&maxx>0){x1=x0+1;} if(y0>=y1&&y0<sh.h&&maxy>0){y1=y0+1;}
      for(int y=y0;y<y1;y++){
        float py=y+.5f;
        for(int x=x0;x<x1;x++){
          float px=x+.5f;
          float e0=(p[1][0]-p[0][0])*(py-p[0][1])-(p[1][1]-p[0][1])*(px-p[0][0]);
          float e1=(p[2][0]-p[1][0])*(py-p[1][1])-(p[2][1]-p[1][1])*(px-p[1][0]);
          float e2=(p[0][0]-p[2][0])*(py-p[2][1])-(p[0][1]-p[2][1])*(px-p[2][0]);
          bool in=area>0?(e0>=0&&e1>=0&&e2>=0):(e0<=0&&e1<=0&&e2<=0);
          if(!in)continue;
          float dx=px-p[0][0],dy=py-p[0][1];
          float z=p[0][2]+zdx*dx+zdy*dy;
          float& d=sh.depth[(size_t)y*sh.w+x];
          if(z>=d)continue;
          if(tex){
            float u=cl.v[id[0]].u+udx*dx+udy*dy,v=cl.v[id[0]].v+vdx*dx+vdy*dy;
            if(sampleTex(*tex,u,v,2).a<m.alphaTest)continue;
          }
          d=z;
        }
      }
    }
  }
}

DrawStats render(const Scene& s,int ei,const Camera& cam,Frame& f,float trainZ,bool train) {
  auto t0=std::chrono::steady_clock::now();
  DrawStats st;
  const Era& e=s.eras[ei];
  const int W=f.w,H=f.h;
  std::fill(f.depth.begin(),f.depth.end(),0.f);
  // Camera basis, rotation order YXZ like three.js.
  float cy=std::cos(cam.yaw),sy=std::sin(cam.yaw),cp=std::cos(cam.pitch),sp=std::sin(cam.pitch);
  float cr=std::cos(cam.roll),sr=std::sin(cam.roll);
  // R = Ry * Rx * Rz ; columns are the camera axes in world space.
  Vec3 X0{cr,sr,0},Y0{-sr,cr,0};          // Rz
  auto rx=[&](Vec3 v){return Vec3(v.x,v.y*cp-v.z*sp,v.y*sp+v.z*cp);};
  auto ry=[&](Vec3 v){return Vec3(v.x*cy+v.z*sy,v.y,-v.x*sy+v.z*cy);};
  Vec3 right=ry(rx(X0)),up=ry(rx(Y0)),back=ry(rx({0,0,1}));
  float aspect=(float)W/H;
  float fy=1/std::tan(cam.fovY*3.14159265f/360);
  float fx=fy/aspect;
  // Sky for every pixel first (cheap enough at this resolution, and blended glass needs it).
  {
    for(int y=0;y<H;y++){
      float ny=1-2*(y+.5f)/H;
      for(int x=0;x<W;x++){
        float nx=2*(x+.5f)/W-1;
        Vec3 ray=normalize(right*(nx/fx)+up*(ny/fy)-back);
        Vec3 c=e.sky.at(ray,e.sun,e.future);
        float* o=&f.color[((size_t)y*W+x)*3];
        o[0]=c.x;o[1]=c.y;o[2]=c.z;
      }
    }
  }
  // Frustum planes (inward normals through the eye) and near plane.
  Vec3 fwd=back*-1;
  Vec3 planes[4]={
    normalize(fwd*(1/fx)+right),normalize(fwd*(1/fx)-right),
    normalize(fwd*(1/fy)+up),normalize(fwd*(1/fy)-up)};
  auto visible=[&](Vec3 mn,Vec3 mx)->bool{
    for(const Vec3& n:planes){
      Vec3 pv{n.x>0?mx.x:mn.x,n.y>0?mx.y:mn.y,n.z>0?mx.z:mn.z};
      if(dot(pv-cam.pos,n)<0)return false;
    }
    Vec3 pv{fwd.x>0?mx.x:mn.x,fwd.y>0?mx.y:mn.y,fwd.z>0?mx.z:mn.z};
    if(dot(pv-cam.pos,fwd)<cam.nearZ)return false;
    Vec3 nv{fwd.x>0?mn.x:mx.x,fwd.y>0?mn.y:mx.y,fwd.z>0?mn.z:mx.z};
    if(dot(nv-cam.pos,fwd)>cam.farZ)return false;
    return true;
  };
  struct Item{int c;float d;Vec3 off;};
  std::vector<Item> opaque,blended;
  auto collect=[&](const std::vector<int>& list,Vec3 off){
    for(int ci:list){
      const Cluster& cl=s.clusters[ci];
      Vec3 mn=cl.bmin+off,mx=cl.bmax+off;
      if(!visible(mn,mx))continue;
      Vec3 c=(mn+mx)*.5f-cam.pos;
      float d=dot(c,c);
      if(s.materials[cl.material].blend())blended.push_back({ci,d,off});
      else opaque.push_back({ci,d,off});
    }
  };
  collect(e.clusters,{0,0,0});
  if(train&&s.trainEra>=0&&!e.future)collect(s.eras[s.trainEra].clusters,{-5.99f,0,trainZ});
  std::sort(opaque.begin(),opaque.end(),[](const Item& a,const Item& b){return a.d<b.d;});
  std::sort(blended.begin(),blended.end(),[](const Item& a,const Item& b){return a.d>b.d;});

  std::vector<ClipV> cv;
  const Shadow& sh=e.shadow;
  auto drawItem=[&](const Item& it){
    const Cluster& cl=s.clusters[it.c];
    const Material& m=s.materials[cl.material];
    DrawCtx c;
    c.f=&f;c.mat=&m;
    c.tex=m.map>=0?&s.textures[m.map]:nullptr;
    c.etex=m.emap>=0?&s.textures[m.emap]:nullptr;
    if(c.etex&&!c.tex)c.tex=c.etex,c.etex=c.tex;
    c.shadow=&sh;
    c.emissive=m.emissive;
    c.fog=e.fog;c.fogDensity=e.fogDensity;
    c.blend=m.blend();c.additive=(m.flags&M_ADDITIVE)!=0;
    c.cutout=m.cutout()||(c.tex&&c.tex->hasAlpha&&!c.blend&&m.organic);
    c.alphaTest=m.alphaTest>0?m.alphaTest:.5f;
    c.depthWrite=!(m.flags&M_NODEPTHWRITE);
    c.basic=(m.flags&M_BASIC)!=0;
    c.useShadow=!sh.depth.empty();
    c.opacity=m.opacity;
    bool cullBack=!(m.flags&(M_DOUBLE));
    size_t nv=cl.v.size();
    cv.resize(nv);
    for(size_t i=0;i<nv;i++){
      const Vtx& v=cl.v[i];
      Vec3 p{v.x+it.off.x,v.y+it.off.y,v.z+it.off.z};
      Vec3 d=p-cam.pos;
      ClipV& o=cv[i];
      o.cx=dot(d,right)*fx;o.cy=dot(d,up)*fy;o.cw=-dot(d,back);
      o.a[A_U]=v.u;o.a[A_V]=v.v;
      const float k=1/2048.f;
      o.a[A_AR]=v.amb[0]*k;o.a[A_AG]=v.amb[1]*k;o.a[A_AB]=v.amb[2]*k;
      o.a[A_DR]=v.dir[0]*k;o.a[A_DG]=v.dir[1]*k;o.a[A_DB]=v.dir[2]*k;
      o.a[A_EM]=v.em*k;
      o.a[A_LX]=sh.m[0]*p.x+sh.m[1]*p.y+sh.m[2]*p.z+sh.m[3];
      o.a[A_LY]=sh.m[4]*p.x+sh.m[5]*p.y+sh.m[6]*p.z+sh.m[7];
      o.a[A_LZ]=sh.m[8]*p.x+sh.m[9]*p.y+sh.m[10]*p.z+sh.m[11];
    }
    const float nearZ=cam.nearZ;
    auto toScreen=[&](const ClipV& v,SV& o){
      float q=1/v.cw;
      o.x=(v.cx*q*.5f+.5f)*W;
      o.y=(.5f-v.cy*q*.5f)*H;
      o.q=q;
      for(int k=0;k<NA;k++)o.a[k]=v.a[k]*q;
    };
    auto lerpV=[&](const ClipV& a,const ClipV& b,float t){
      ClipV r;
      r.cx=a.cx+(b.cx-a.cx)*t;r.cy=a.cy+(b.cy-a.cy)*t;r.cw=a.cw+(b.cw-a.cw)*t;
      for(int k=0;k<NA;k++)r.a[k]=a.a[k]+(b.a[k]-a.a[k])*t;
      return r;
    };
    for(size_t t=0;t+2<cl.idx.size();t+=3){
      const ClipV* tv[3]={&cv[cl.idx[t]],&cv[cl.idx[t+1]],&cv[cl.idx[t+2]]};
      int inside=(tv[0]->cw>nearZ)+(tv[1]->cw>nearZ)+(tv[2]->cw>nearZ);
      if(!inside)continue;
      // Reject whole triangles outside one side of the view.
      if(tv[0]->cx>tv[0]->cw&&tv[1]->cx>tv[1]->cw&&tv[2]->cx>tv[2]->cw)continue;
      if(tv[0]->cx<-tv[0]->cw&&tv[1]->cx<-tv[1]->cw&&tv[2]->cx<-tv[2]->cw)continue;
      if(tv[0]->cy>tv[0]->cw&&tv[1]->cy>tv[1]->cw&&tv[2]->cy>tv[2]->cw)continue;
      if(tv[0]->cy<-tv[0]->cw&&tv[1]->cy<-tv[1]->cw&&tv[2]->cy<-tv[2]->cw)continue;
      ClipV poly[4];int n=0;
      if(inside==3){poly[0]=*tv[0];poly[1]=*tv[1];poly[2]=*tv[2];n=3;}
      else{
        for(int k=0;k<3;k++){
          const ClipV& a=*tv[k];const ClipV& b=*tv[(k+1)%3];
          bool ain=a.cw>nearZ,bin=b.cw>nearZ;
          if(ain)poly[n++]=a;
          if(ain!=bin)poly[n++]=lerpV(a,b,(nearZ-a.cw)/(b.cw-a.cw));
        }
      }
      SV sv[4];
      for(int k=0;k<n;k++)toScreen(poly[k],sv[k]);
      // Counter-clockwise in three.js = clockwise on our y-down screen.
      float area=(sv[1].x-sv[0].x)*(sv[2].y-sv[0].y)-(sv[2].x-sv[0].x)*(sv[1].y-sv[0].y);
      if(cullBack&&area>=0)continue;
      st.triangles++;
      rasterTri(c,sv[0],sv[1],sv[2]);
      if(n==4)rasterTri(c,sv[0],sv[2],sv[3]);
    }
    st.clusters++;
  };
  for(auto& it:opaque)drawItem(it);
  for(auto& it:blended)drawItem(it);
  st.ms=std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-t0).count();
  return st;
}

// optics.ts: vignette, exposure, the "shoulder" curve, saturation and sRGB.
void tonemap(const Scene& s,int ei,Frame& f,float ab) {
  float exposure=s.eras[ei].exposure;
  const int W=f.w,H=f.h;
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){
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
}

} // namespace tp
