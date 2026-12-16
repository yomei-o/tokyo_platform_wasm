// The WASM entry points: the page streams the scene in, then calls tp_frame
// once per animation frame with the input it collected. Walking follows
// upstream/src/walk.ts (speeds, damping, head bob, obstacle push-out).
#include "tokyo.h"
#include <algorithm>
#include <cmath>
#include <cstring>
#include <string>
#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#define API extern "C" EMSCRIPTEN_KEEPALIVE
#else
#define API extern "C"
#endif

using namespace tp;

namespace {

struct Walk {
  float px=2.36f,pz=10.26f;
  float vx=0,vz=0;
  float yaw=.046f,pitch=-.036f,aim=.046f,tilt=-.036f;
  float height=1.564f,roll=0,cycle=0,weight=0,crouch=0;
  bool keys[16]={};
  bool crouchToggle=false;
};

struct App {
  Scene scene;
  Frame frame;
  Camera cam;
  Walk walk;
  int era=0;         // index into scene.eras
  int target=0;      // era being travelled to
  float fade=0;      // 0..1..0 white-out while crossing years
  bool crossing=false;
  double time=0,rail=0;
  float scale=1;
  DrawStats stats;
  float info[16];
} *app=nullptr;

float damp(float x,float y,float lambda,float dt){return x+(y-x)*(1-std::exp(-lambda*dt));}

int eraIndex(const char* name){
  for(size_t i=0;i<app->scene.eras.size();i++)if(app->scene.eras[i].name==name)return (int)i;
  return 0;
}

void constrain(float& x,float& z){
  const float r=.248f;
  x=std::clamp(x,-3.433f,3.433f);
  z=std::clamp(z,-53.34f,53.34f);
  for(const Obstacle& o:app->scene.obstacles){
    float dx=x-std::clamp(x,o.x-o.w,o.x+o.w);
    float dz=z-std::clamp(z,o.z-o.d,o.z+o.d);
    float d2=dx*dx+dz*dz;
    if(d2>=r*r||d2==0)continue;
    float push=r/std::sqrt(d2)-1;
    x+=dx*push;z+=dz*push;
  }
}

enum Key { K_W,K_A,K_S,K_D,K_SHIFT,K_C,K_LEFT,K_RIGHT,K_UP,K_DOWN };

void step(float dt){
  Walk& w=app->walk;
  float t=(float)app->time;
  auto down=[&](int k){return w.keys[k]?1.f:0.f;};
  // Arrow keys turn like the mouse (walk.ts move()).
  float dx=857*dt*(down(K_RIGHT)-down(K_LEFT)),dy=631*dt*(down(K_DOWN)-down(K_UP));
  w.aim-=std::clamp(dx,-350.f,350.f)*.00192f;
  w.tilt=std::clamp(w.tilt-std::clamp(dy,-350.f,350.f)*.00192f,-1.42f,1.42f);
  float strafe=std::clamp(down(K_D)-down(K_A),-1.f,1.f);
  float forward=std::clamp(down(K_W)-down(K_S),-1.f,1.f);
  w.yaw=damp(w.yaw,w.aim,26,dt);
  w.pitch=damp(w.pitch,w.tilt,25,dt);
  w.crouch=damp(w.crouch,std::max(down(K_C),w.crouchToggle?1.f:0.f),10,dt);
  bool fast=w.keys[K_SHIFT];
  float pace=(fast?3.12f:1.69f)*(1-w.crouch*.58f);
  float mag=std::min(1.f,std::sqrt(strafe*strafe+forward*forward));
  float sn=std::sin(w.yaw),cs=std::cos(w.yaw);
  float tx=strafe*cs-forward*sn,tz=-forward*cs-strafe*sn;
  float tl=std::sqrt(tx*tx+tz*tz);
  if(tl>0){tx*=pace*mag/tl;tz*=pace*mag/tl;}
  float k=1-std::exp(-dt*(tl>0?10.f:14.f));
  w.vx+=(tx-w.vx)*k;w.vz+=(tz-w.vz)*k;
  float lx=w.px,lz=w.pz;
  w.px+=w.vx*dt;w.pz+=w.vz*dt;
  constrain(w.px,w.pz);
  float traveled=std::sqrt((w.px-lx)*(w.px-lx)+(w.pz-lz)*(w.pz-lz));
  float speed=traveled/std::max(.0001f,dt);
  float stride=.632f+.086f*speed;
  w.cycle+=traveled*3.14159265f/stride;
  w.weight=damp(w.weight,std::clamp(speed/1.67f,0.f,1.39f),12,dt);
  float shift=std::sin(w.cycle),bob=-std::cos(w.cycle*2);
  float sway=w.weight*.04f*shift+.002f*std::sin(t*1.4f);
  float breath=.0039f*std::sin(t*1.74f);
  float y=1.563f-.603f*w.crouch+w.weight*(bob*.026f+std::sin(w.cycle*4)*.004f)+breath;
  w.height=damp(w.height,y,39,dt);
  w.roll=damp(w.roll,std::clamp((w.yaw-w.aim)*.087f,-.048f,.048f)-.013f*strafe-.014f*w.weight*shift,12,dt);
  Camera& c=app->cam;
  c.pitch=w.pitch+w.weight*(bob*.005f+.0037f*std::sin(w.cycle*4))+breath*.41f;
  c.yaw=w.yaw+.007f*shift*w.weight+.0014f*std::sin(t*1.22f);
  c.roll=w.roll+.0018f*std::cos(t*.84f);
  c.pos={w.px+cs*sway,w.height,w.pz-sn*sway};
}

} // namespace

// ---- loading

API void tp_begin(const char* names) {
  delete app;
  app=new App();
  std::vector<std::string> list;
  std::string s=names;
  size_t a=0;
  while(a<=s.size()){
    size_t b=s.find(',',a);
    if(b==std::string::npos)b=s.size();
    if(b>a)list.push_back(s.substr(a,b-a));
    a=b+1;
  }
  beginScene(app->scene,list);
}
API int tp_probes(int era,const uint8_t* data,int size) {
  return loadProbes(data,size,app->scene.eras[era].probes);
}
API int tp_sky(int era,const uint8_t* data,int size) {
  return loadSky(data,size,app->scene.eras[era].sky);
}
API int tp_texture(int w,int h,int flags,const char* name,const uint32_t* rgba) {
  return addTexture(app->scene,w,h,flags,name,rgba);
}
API int tp_material(const float* f,const int* maps,int flags,const char* info) {
  return addMaterial(app->scene,f,maps,flags,info);
}
API void tp_mesh(int era,int material,int nv,int ni,const float* pos,const float* nrm,const float* uv,
                 const float* col,const float* gain,const uint32_t* idx) {
  addMesh(app->scene,era,material,nv,ni,pos,nrm,uv,col,gain,idx);
}
API void tp_obstacle(float x,float z,float w,float d) {
  app->scene.obstacles.push_back({x,z,w,d});
}
API void tp_finish(int startFuture) {
  finishScene(app->scene);
  app->era=app->target=eraIndex(startFuture?"future":"present");
}

// ---- running

API void tp_threads(int n) { setThreads(n); }

API void tp_key(int key,int down) {
  if(!app||key<0||key>=16)return;
  app->walk.keys[key]=down!=0;
}
API void tp_look(float dx,float dy) {
  if(!app)return;
  Walk& w=app->walk;
  w.aim-=std::clamp(dx,-350.f,350.f)*.00192f;
  w.tilt=std::clamp(w.tilt-std::clamp(dy,-350.f,350.f)*.00192f,-1.42f,1.42f);
}
API void tp_crouch_toggle() { if(app)app->walk.crouchToggle=!app->walk.crouchToggle; }
API void tp_travel() {
  if(!app||app->crossing)return;
  app->crossing=true;
  app->target=app->scene.eras[app->era].future?eraIndex("present"):eraIndex("future");
}
API void tp_restart() {
  if(!app)return;
  bool c=app->walk.crouchToggle;
  app->walk=Walk();
  app->walk.crouchToggle=c;
}

// Advance by dt seconds and render a w x h frame. Returns the RGBA pixels.
API uint32_t* tp_frame(float dt,int w,int h) {
  if(!app)return nullptr;
  dt=std::clamp(dt,0.f,.072f);
  app->time+=dt;
  app->rail+=dt;
  step(dt);
  if(app->crossing){
    // White-out over 0.45 s, switch, back over 0.6 s.
    if(app->era!=app->target){
      app->fade=std::min(1.f,app->fade+dt/.45f);
      if(app->fade>=1)app->era=app->target;
    }else{
      app->fade=std::max(0.f,app->fade-dt/.6f);
      if(app->fade<=0)app->crossing=false;
    }
  }
  Frame& f=app->frame;
  f.resize(w,h);
  Camera& c=app->cam;
  float aspect=(float)w/h;
  c.fovY=aspect<1?std::clamp(68+(1-aspect)*28,67.f,84.f):std::clamp(68-(aspect-1)*9,52.f,67.f);
  // train.ts: a 240 m train passes every 58 s at 14.85 m/s.
  float front=(float)std::fmod(app->rail+7,58.0)*14.85f-180;
  bool train=front<240+180;
  const Era& e=app->scene.eras[app->era];
  app->stats=render(app->scene,app->era,c,f,front,train);
  tonemap(app->scene,app->era,f,e.future?1.f:0.f);
  if(app->fade>0){
    float a=app->fade*app->fade*(3-2*app->fade);
    int add=(int)(a*255);
    for(auto& p:f.rgba){
      uint32_t r=p&255,g=(p>>8)&255,b=(p>>16)&255;
      r+=((255-r)*add)>>8;g+=((255-g)*add)>>8;b+=((255-b)*add)>>8;
      p=0xff000000u|r|(g<<8)|(b<<16);
    }
  }
  return f.rgba.data();
}

// [ms, clusters, triangles, pixels, x, z, era(0/1 future), crossing, vertices(M), tris in scene(M)]
API float* tp_info() {
  if(!app)return nullptr;
  float* i=app->info;
  i[0]=(float)app->stats.ms;i[1]=(float)app->stats.clusters;i[2]=(float)app->stats.triangles;
  i[3]=(float)app->stats.pixels;i[4]=app->walk.px;i[5]=app->walk.pz;
  i[6]=app->scene.eras[app->era].future?1.f:0.f;i[7]=app->crossing?1.f:0.f;
  i[8]=app->scene.vertices/1e6f;i[9]=app->scene.triangles/1e6f;
  return i;
}
