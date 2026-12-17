// Read the TKPS scene, light every vertex once, and cut meshes into clusters.
#include "tokyo.h"
#include <algorithm>
#include <cmath>
#include <cstring>
#include <chrono>
#include <cstdio>
#include <map>
#include <unordered_map>

namespace tp {

static void setupEra(Era& e);

Vec3 normalize(Vec3 v) {
  float l=std::sqrt(dot(v,v));
  return l>0?v*(1/l):Vec3(0,1,0);
}

static float halfToFloat(uint16_t h) {
  uint32_t s=(h>>15)&1,e=(h>>10)&31,m=h&1023;
  float v;
  if(e==0)v=std::ldexp((float)m,-24);
  else if(e==31)v=65504;  // no Inf/NaN in the probe data
  else v=std::ldexp((float)(m|1024),(int)e-25);
  return s?-v:v;
}

static inline float srgbToLinear(float c) {
  return c<=.04045f?c/12.92f:std::pow((c+.055f)/1.055f,2.4f);
}

void Texture::buildMips() {
  mw={w};mh={h};
  hasAlpha=false;
  for(uint32_t p:mips[0])if((p>>24)<250){hasAlpha=true;break;}
  // Average in linear light for colour, plain for alpha and data maps.
  float lut[256];
  for(int i=0;i<256;i++)lut[i]=srgb?srgbToLinear(i/255.f):i/255.f;
  while(mw.back()>1||mh.back()>1){
    int pw=mw.back(),ph=mh.back();
    int nw=std::max(1,pw/2),nh=std::max(1,ph/2);
    const std::vector<uint32_t>& src=mips.back();
    std::vector<uint32_t> dst(nw*nh);
    for(int y=0;y<nh;y++)for(int x=0;x<nw;x++){
      float c[4]={0,0,0,0};
      int n=0;
      for(int dy=0;dy<2;dy++)for(int dx=0;dx<2;dx++){
        int sx=std::min(pw-1,x*2+dx),sy=std::min(ph-1,y*2+dy);
        uint32_t p=src[sy*pw+sx];
        for(int k=0;k<3;k++)c[k]+=lut[(p>>(8*k))&255];
        c[3]+=(p>>24)/255.f;n++;
      }
      uint32_t out=0;
      for(int k=0;k<4;k++){
        float v=c[k]/n;
        if(k<3&&srgb)v=v<=.0031308f?v*12.92f:1.055f*std::pow(v,1/2.4f)-.055f;
        int q=(int)std::lround(std::clamp(v,0.f,1.f)*255);
        out|=(uint32_t)q<<(8*k);
      }
      dst[y*nw+x]=out;
    }
    mips.push_back(std::move(dst));
    mw.push_back(nw);mh.push_back(nh);
  }
}

namespace {
struct Reader {
  const uint8_t* p;const uint8_t* end;bool bad=false;
  bool need(size_t n){if((size_t)(end-p)<n){bad=true;return false;}return true;}
  uint32_t u32(){if(!need(4))return 0;uint32_t v;memcpy(&v,p,4);p+=4;return v;}
  int32_t i32(){return (int32_t)u32();}
  float f32(){if(!need(4))return 0;float v;memcpy(&v,p,4);p+=4;return v;}
  std::string str(){uint32_t n=u32();if(!need(n))return "";std::string s((const char*)p,n);p+=n;p+=(4-n%4)%4;return s;}
  template<class T> void arr(std::vector<T>& v,size_t n){if(!need(n*sizeof(T)))return;v.resize(n);memcpy(v.data(),p,n*sizeof(T));p+=n*sizeof(T);}
};

std::string jsonString(const std::string& js,const char* key) {
  std::string k=std::string("\"")+key+"\":\"";
  size_t a=js.find(k);
  if(a==std::string::npos)return "";
  a+=k.size();
  size_t b=js.find('"',a);
  return js.substr(a,b-a);
}
bool jsonTrue(const std::string& js,const char* key) {
  return js.find(std::string("\"")+key+"\":true")!=std::string::npos;
}
}

bool parseScene(const uint8_t* data,size_t size,Scene& s,void (*onEras)(Scene&,void*),void* user) {
  Reader r{data,data+size};
  if(size<8||memcmp(data,"TKPS",4)){s.error="not a TKPS scene";return false;}
  r.p+=4;
  uint32_t ver=r.u32(),nEra=r.u32(),nTex=r.u32(),nMat=r.u32(),nMesh=r.u32();
  if(ver!=1){s.error="TKPS version";return false;}
  std::vector<std::string> eraNames;
  for(uint32_t i=0;i<nEra;i++)eraNames.push_back(r.str());
  beginScene(s,eraNames);
  if(onEras)onEras(s,user);
  for(uint32_t i=0;i<nTex&&!r.bad;i++){
    uint32_t w=r.u32(),h=r.u32(),f=r.u32();
    std::string name=r.str();
    std::vector<uint32_t> px;
    r.arr(px,(size_t)w*h);
    if(!r.bad)addTexture(s,w,h,f,name,px.data());
  }
  for(uint32_t i=0;i<nMat&&!r.bad;i++){
    float f[10];int maps[3];
    for(int k=0;k<6;k++)f[k]=r.f32();
    for(int k=0;k<3;k++)maps[k]=r.i32();
    for(int k=6;k<10;k++)f[k]=r.f32();
    uint32_t flags=r.u32();
    std::string info=r.str();
    addMaterial(s,f,maps,flags,info);
  }
  for(uint32_t i=0;i<nMesh&&!r.bad;i++){
    uint32_t era=r.u32(),mat=r.u32(),nv=r.u32(),ni=r.u32(),flags=r.u32();
    std::vector<float> pos,nrm,uv,col,gain;
    std::vector<uint32_t> idx;
    r.arr(pos,(size_t)nv*3);r.arr(nrm,(size_t)nv*3);
    if(flags&1)r.arr(uv,(size_t)nv*2);
    if(flags&2)r.arr(col,(size_t)nv*3);
    if(flags&4)r.arr(gain,nv);
    r.arr(idx,ni);
    if(r.bad)break;
    addMesh(s,era,mat,nv,ni,pos.data(),nrm.data(),uv.empty()?nullptr:uv.data(),col.empty()?nullptr:col.data(),
            gain.empty()?nullptr:gain.data(),idx.data());
  }
  uint32_t nObs=r.u32();
  for(uint32_t i=0;i<nObs&&!r.bad;i++){
    Obstacle o;o.x=r.f32();o.z=r.f32();o.w=r.f32();o.d=r.f32();
    s.obstacles.push_back(o);
  }
  if(r.bad){s.error="truncated scene";return false;}
  return true;
}

void beginScene(Scene& s,const std::vector<std::string>& eraNames) {
  s=Scene();
  for(auto& n:eraNames){
    Era e;e.name=n;e.future=(n=="future");
    if(n=="train")s.trainEra=(int)s.eras.size();
    setupEra(e);
    s.eras.push_back(e);
  }
}

int addTexture(Scene& s,int w,int h,uint32_t f,const std::string& name,const uint32_t* rgba) {
  Texture t;
  t.w=w;t.h=h;
  t.repeatS=f&1;t.repeatT=f&2;t.srgb=(f&4)!=0;t.flipY=(f&8)!=0;
  t.name=name;
  t.mips.emplace_back(rgba,rgba+(size_t)w*h);
  t.buildMips();
  s.textures.push_back(std::move(t));
  return (int)s.textures.size()-1;
}

int addMaterial(Scene& s,const float f[10],const int maps[3],uint32_t flags,const std::string& info) {
  Material m;
  m.color={f[0],f[1],f[2]};
  m.emissive={f[3],f[4],f[5]};
  m.map=maps[0];m.emap=maps[1];m.amap=maps[2];
  m.rough=f[6];m.metal=f[7];m.opacity=f[8];m.alphaTest=f[9];
  m.flags=flags;
  m.info=info;
  m.finish=jsonString(info,"finish");
  m.organic=jsonTrue(info,"organic");
  m.thin=m.organic&&(m.finish=="groundcover"||m.finish=="riverGrass"||m.finish=="pond");
  s.materials.push_back(m);
  return (int)s.materials.size()-1;
}

// ---- probe field (upstream/src/daylight.ts, materials.ts stationLightPairTSL)
static const int CX=32,CY=12,CZ=224;
static const Vec3 ORIGIN{-7.75f,-.75f,-55.75f};
static const float PITCH=.5f;

bool loadProbes(const uint8_t* data,size_t size,Probes& p) {
  size_t n=(size_t)CX*CY*CZ*24;
  if(size!=n*2)return false;
  p.rgb.resize((size_t)CX*CY*CZ*6*3);
  const uint16_t* h=(const uint16_t*)data;
  // texel (x', y, z) of a 192-wide 3D texture; x'=face*32+x; RGBA halves.
  for(size_t t=0;t<(size_t)CX*6*CY*CZ;t++)
    for(int k=0;k<3;k++)p.rgb[t*3+k]=halfToFloat(h[t*4+k]);
  p.ok=true;
  return true;
}

static float smoothstep(float a,float b,float x) {
  float t=std::clamp((x-a)/(b-a),0.f,1.f);
  return t*t*(3-2*t);
}
static Vec3 mixv(Vec3 a,Vec3 b,float t){return a+(b-a)*t;}

Vec3 Probes::sample(Vec3 p,Vec3 n,bool future) const {
  float outdoors=smoothstep(6.4f,8,std::fabs(p.x))+smoothstep(51,56,std::fabs(p.z))
    +smoothstep(3.9f,5,p.y)+smoothstep(.3f,1.8f,-p.y);
  float ny=n.y*.5f+.5f;
  Vec3 ext=mixv({.125f,.098f,.082f},{.48f,.57f,.73f},ny);
  Vec3 out=ext;
  if(outdoors<1&&ok){
    Vec3 q=(p+n*.185f-ORIGIN)*(1/PITCH);
    float qx=std::clamp(q.x,0.f,(float)CX-1),qy=std::clamp(q.y,0.f,(float)CY-1),qz=std::clamp(q.z,0.f,(float)CZ-1);
    int x0=std::min((int)qx,CX-2),y0=std::min((int)qy,CY-2),z0=std::min((int)qz,CZ-2);
    float fx=qx-x0,fy=qy-y0,fz=qz-z0;
    int faces[3]={n.x>=0?0:1,n.y>=0?2:3,n.z>=0?4:5};
    float w3[3]={n.x*n.x,n.y*n.y,n.z*n.z};
    Vec3 rad;
    for(int a=0;a<3;a++){
      if(w3[a]<=0)continue;
      float acc[3]={0,0,0};
      for(int c=0;c<8;c++){
        int dx=c&1,dy=(c>>1)&1,dz=(c>>2)&1;
        float wt=(dx?fx:1-fx)*(dy?fy:1-fy)*(dz?fz:1-fz);
        size_t t=(((size_t)(z0+dz)*CY+(y0+dy))*CX*6+faces[a]*CX+(x0+dx))*3;
        for(int k=0;k<3;k++)acc[k]+=wt*rgb[t+k];
      }
      rad=rad+Vec3(acc[0],acc[1],acc[2])*w3[a];
    }
    out=mixv(rad,ext,outdoors);
  }
  return future?out*1.28f:out;
}

// ---- sky (daylight.ts skyRadianceTSL)
bool loadSky(const uint8_t* data,size_t size,Sky& sky) {
  if(size<12||memcmp(data,"TKSK",4))return false;
  uint32_t w,h;memcpy(&w,data+4,4);memcpy(&h,data+8,4);
  if(size!=12+(size_t)w*h*4)return false;
  sky.w=w;sky.h=h;sky.rgb.resize((size_t)w*h*3);
  for(size_t i=0;i<(size_t)w*h;i++){
    const uint8_t* q=data+12+i*4;
    float sc=q[3]?std::ldexp(1.f,(int)q[3]-128-8):0;
    for(int k=0;k<3;k++)sky.rgb[i*3+k]=(q[k]+.5f)*sc;
  }
  return true;
}

Vec3 Sky::at(Vec3 ray,Vec3 sun,bool summer) const {
  if(!w)return {.5f,.5f,.5f};
  float elev=std::asin(std::clamp(ray.y,-1.f,1.f));
  float azi=std::atan2(ray.z,ray.x)-std::atan2(sun.z,sun.x);
  float u,v;
  if(summer){u=.595f+azi*.15915494f;v=.5f+elev*.31830989f;}
  else{
    float sh=std::asin(sun.y);
    float tilt=(sh-.0399f)*(1-smoothstep(sh,1.55f,elev));
    u=.60034f+azi*.15915494f;v=.5f+(elev-tilt)*.31830989f;
  }
  u-=std::floor(u);
  v=std::clamp(v,0.f,1.f);
  // v=1 is the zenith; row 0 is the top of the panorama.
  float fx=u*w-.5f,fy=(1-v)*h-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  float ax=fx-x0,ay=fy-y0;
  Vec3 c;
  for(int k=0;k<4;k++){
    int dx=k&1,dy=k>>1;
    int x=((x0+dx)%w+w)%w,y=std::clamp(y0+dy,0,h-1);
    float wt=(dx?ax:1-ax)*(dy?ay:1-ay);
    const float* p=&rgb[((size_t)y*w+x)*3];
    c=c+Vec3(p[0],p[1],p[2])*wt;
  }
  return c;
}

// ---- per-vertex lighting and clustering

static uint16_t fix(float v){return (uint16_t)std::clamp((int)std::lround(v*2048),0,65535);}

static void setupEra(Era& e) {
  if(e.future){
    e.sun=normalize({.729f,1,.534f});e.sunPower={9.6f,9.26f,8.12f};
    e.fog={.255f,.529f,.83f};e.fogDensity=.0079f;e.exposure=1.15f;
  }else{
    e.sun=normalize({.55f,.245f,-.8f});e.sunPower={15.8f,9.18f,4.77f};
    e.fog={.65f,.556f,.46f};e.fogDensity=.0076f;e.exposure=1.08f;
  }
}

void addMesh(Scene& s,int era,int material,size_t nv,size_t ni,const float* pos,const float* nrm,
             const float* uv,const float* col,const float* gain,const uint32_t* idx) {
  if(era<0||era>=(int)s.eras.size()||material<0||material>=(int)s.materials.size())return;
  // Grid of 6 m along the platform and across it; the train is cut per car.
  const float CELL=6;
  bool isTrain=era==s.trainEra;
  Era& e=s.eras[isTrain?0:era];
  const Material& mat=s.materials[material];
  std::vector<Vtx> lit(nv);
  bool dbl=(mat.flags&M_DOUBLE)!=0;
  bool basic=(mat.flags&M_BASIC)!=0;
  for(size_t i=0;i<nv;i++){
    Vtx& v=lit[i];
    Vec3 p{pos[i*3],pos[i*3+1],pos[i*3+2]};
    Vec3 n=normalize({nrm[i*3],nrm[i*3+1],nrm[i*3+2]});
    if(mat.flags&M_BACK)n=n*-1;
    v.x=p.x;v.y=p.y;v.z=p.z;
    v.u=uv?uv[i*2]:0;
    v.v=uv?uv[i*2+1]:0;
    // The train moves; light it once where it stands at the platform.
    if(isTrain)p={p.x-5.99f,p.y,-20};
    Vec3 albedo=mat.color;
    if(col)albedo=albedo*Vec3(col[i*3],col[i*3+1],col[i*3+2]);
    Vec3 amb,dir;
    if(basic){amb=albedo;}
    else{
      Vec3 diffuse=albedo*(1-mat.metal);
      Vec3 f0=mixv({.04f,.04f,.04f},albedo,mat.metal);
      Vec3 rad=e.probes.sample(p,n,e.future);
      if(dbl){
        // Leaves and cloth: light from both faces, thin-sheet transmission.
        Vec3 back=e.probes.sample(p,n*-1,e.future);
        rad=(rad+back)*.5f;
      }
      float gloss=1-mat.rough*.75f;
      amb=diffuse*rad+f0*rad*gloss;
      float ndl=dot(n,e.sun);
      if(dbl)ndl=std::fabs(ndl)*(ndl>0?1:.55f);
      ndl=std::max(0.f,ndl);
      dir=e.sunPower*diffuse*(ndl/3.14159265f);
    }
    v.amb[0]=fix(amb.x);v.amb[1]=fix(amb.y);v.amb[2]=fix(amb.z);
    v.dir[0]=fix(dir.x);v.dir[1]=fix(dir.y);v.dir[2]=fix(dir.z);
    v.em=fix(gain?gain[i]:1);
    // Shadow lookups are pushed off the surface along this normal. A two-sided
    // sheet is lit on whichever face looks at the sun.
    Vec3 sn=n;
    if(dbl&&dot(sn,e.sun)<0)sn=sn*-1;
    v.nrm=octEncode(sn);
  }
  // Cut into clusters by triangle centroid.
  std::map<std::pair<int,int>,int> cells;
  std::vector<std::unordered_map<uint32_t,uint32_t>> remap;
  size_t first=s.clusters.size();
  for(size_t t=0;t+2<ni;t+=3){
    uint32_t a=idx[t],b=idx[t+1],c=idx[t+2];
    if(a>=nv||b>=nv||c>=nv)continue;
    float cx=(lit[a].x+lit[b].x+lit[c].x)/3,cz=(lit[a].z+lit[b].z+lit[c].z)/3;
    std::pair<int,int> key{(int)std::floor(cx/CELL),(int)std::floor(cz/(isTrain?20.f:CELL))};
    auto it=cells.find(key);
    int ci;
    if(it==cells.end()){
      ci=(int)s.clusters.size();
      cells[key]=ci;
      Cluster cl;cl.material=material;cl.era=era;
      cl.bmin={1e9f,1e9f,1e9f};cl.bmax={-1e9f,-1e9f,-1e9f};
      s.clusters.push_back(std::move(cl));
      remap.emplace_back();
    }else ci=it->second;
    Cluster& cl=s.clusters[ci];
    auto& rm=remap[ci-first];
    for(uint32_t vi:{a,b,c}){
      auto f=rm.find(vi);
      uint32_t nIdx;
      if(f==rm.end()){
        nIdx=(uint32_t)cl.v.size();
        rm[vi]=nIdx;
        cl.v.push_back(lit[vi]);
        const Vtx& q=lit[vi];
        cl.bmin={std::min(cl.bmin.x,q.x),std::min(cl.bmin.y,q.y),std::min(cl.bmin.z,q.z)};
        cl.bmax={std::max(cl.bmax.x,q.x),std::max(cl.bmax.y,q.y),std::max(cl.bmax.z,q.z)};
      }else nIdx=f->second;
      cl.idx.push_back(nIdx);
    }
  }
  for(size_t c=first;c<s.clusters.size();c++){
    s.clusters[c].v.shrink_to_fit();
    s.clusters[c].idx.shrink_to_fit();
    s.eras[s.clusters[c].era].clusters.push_back((int)c);
    s.triangles+=s.clusters[c].idx.size()/3;
    s.vertices+=s.clusters[c].v.size();
  }
}

void finishScene(Scene& s) {
  for(auto& e:s.eras)
    std::stable_sort(e.clusters.begin(),e.clusters.end(),[&](int a,int b){
      return s.materials[s.clusters[a].material].blend()<s.materials[s.clusters[b].material].blend();
    });
  for(size_t i=0;i<s.eras.size();i++)if((int)i!=s.trainEra){
    auto t0=std::chrono::steady_clock::now();
    buildShadow(s,(int)i);
    fprintf(stderr,"shadow %s %.0f ms\n",s.eras[i].name.c_str(),std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-t0).count());
  }
}

} // namespace tp
