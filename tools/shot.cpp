// Native check of the renderer: load a baked scene and write PNG views.
//   shot <scene.bin> <docs dir> <out.png> [era] [x z yaw pitch] [w h]
// era: present | future.  docs dir holds daylight.bin, afterlight.bin and sky_*.bin.
#include "tokyo.h"
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <fstream>
#include <string>
#include <thread>
#define STB_IMAGE_WRITE_IMPLEMENTATION
#include "stb_image_write.h"

static std::vector<uint8_t> readFile(const std::string& p) {
  std::ifstream f(p,std::ios::binary);
  return std::vector<uint8_t>((std::istreambuf_iterator<char>(f)),std::istreambuf_iterator<char>());
}

int main(int argc,char** argv) {
  if(argc<4){fprintf(stderr,"shot <scene.bin> <docs> <out.png> [era] [x z yaw pitch] [w h]\n");return 1;}
  std::string docs=argv[2];
  std::string era=argc>4?argv[4]:"present";
  tp::Camera cam;
  if(argc>8){cam.pos.x=(float)atof(argv[5]);cam.pos.z=(float)atof(argv[6]);cam.yaw=(float)atof(argv[7]);cam.pitch=(float)atof(argv[8]);}
  int W=argc>10?atoi(argv[9]):960,H=argc>10?atoi(argv[10]):540;
  auto t0=std::chrono::steady_clock::now();
  auto lap=[&](const char* what){
    double s=std::chrono::duration<double>(std::chrono::steady_clock::now()-t0).count();
    printf("%6.2fs %s\n",s,what);fflush(stdout);
  };
  std::vector<uint8_t> data=readFile(argv[1]);
  tp::Scene scene;
  struct Ctx{std::string docs;} ctx{docs};
  auto onEras=[](tp::Scene& sc,void* u){
    const std::string& d=((Ctx*)u)->docs;
    for(auto& e:sc.eras){
      bool fut=e.name=="future";
      auto pr=readFile(d+(fut?"/afterlight.bin":"/daylight.bin"));
      if(!tp::loadProbes(pr.data(),pr.size(),e.probes))fprintf(stderr,"probes?\n");
      auto sk=readFile(d+(fut?"/sky_summer.bin":"/sky_sunrise.bin"));
      if(!tp::loadSky(sk.data(),sk.size(),e.sky))fprintf(stderr,"sky?\n");
    }
  };
  if(!tp::parseScene(data.data(),data.size(),scene,onEras,&ctx)){fprintf(stderr,"%s\n",scene.error.c_str());return 1;}
  data.clear();data.shrink_to_fit();
  lap("parsed, lit, clustered");
  printf("%zu clusters, %zu triangles, %zu vertices (%.0f MiB)\n",scene.clusters.size(),scene.triangles,
    scene.vertices,scene.vertices*sizeof(tp::Vtx)/1048576.0);
  tp::finishScene(scene);
  lap("shadows");
  int ei=0;
  for(size_t i=0;i<scene.eras.size();i++)if(scene.eras[i].name==era)ei=(int)i;
  tp::setThreads(getenv("TP_THREADS")?atoi(getenv("TP_THREADS")):(int)std::thread::hardware_concurrency());
  printf("%d threads\n",tp::threadCount());
  tp::Frame f;f.resize(W,H);
  tp::DrawStats st;
  for(int k=0;k<3;k++)st=tp::render(scene,ei,cam,f,-20,true);
  tp::tonemap(scene,ei,f,scene.eras[ei].future?1.f:0.f);
  if(getenv("FRAMES")){
    // FRAMES=n: n more frames as the page draws them (TAA jitter), out_0.png .. out_<n-1>.png,
    // to look for flicker between frames.
    int n=atoi(getenv("FRAMES"));std::string base=argv[3];base=base.substr(0,base.rfind('.'));
    for(int k=0;k<n;k++){
      tp::render(scene,ei,cam,f,-20,true);tp::tonemap(scene,ei,f,scene.eras[ei].future?1.f:0.f);
      std::vector<uint8_t> px((size_t)W*H*3);
      for(size_t i=0;i<(size_t)W*H;i++){px[i*3]=f.rgba[i]&255;px[i*3+1]=(f.rgba[i]>>8)&255;px[i*3+2]=(f.rgba[i]>>16)&255;}
      stbi_write_png((base+"_"+std::to_string(k)+".png").c_str(),W,H,3,px.data(),W*3);
    }
  }
  if(getenv("TP_JITTER")){
    // Walk forward slowly for 24 frames (30 fps) and diff the last two final
    // frames: what still flickers once the history has settled.
    f.taa=!getenv("TP_NOTAA");
    std::vector<uint32_t> a;
    tp::Camera c2=cam;
    for(int k=0;k<48;k++){
      if(!getenv("TP_STILL")){c2.pos.z-=.04f;c2.pitch=cam.pitch+.004f*std::sin(k*.5f);c2.pos.y=cam.pos.y+.01f*std::sin(k*.7f);}
      a=f.rgba;
      tp::render(scene,ei,c2,f,-20,true);
      tp::tonemap(scene,ei,f,scene.eras[ei].future?1.f:0.f);
    }
    std::vector<uint8_t> d((size_t)W*H*3);
    double sum=0;
    for(size_t i=0;i<(size_t)W*H;i++)for(int k=0;k<3;k++){
      int v=std::abs((int)((a[i]>>(8*k))&255)-(int)((f.rgba[i]>>(8*k))&255));
      d[i*3+k]=(uint8_t)std::min(255,v*3);sum+=v;
    }
    std::string dn=std::string(argv[3])+".diff.png";
    stbi_write_png(dn.c_str(),W,H,3,d.data(),W*3);
    printf("mean abs diff between the last two frames %.2f\n",sum/(W*H*3.0));
  }
  printf("render %.1f ms: %d clusters (%d occluded), %lld vertices, %d triangles, %d set up, %lld px tested, %lld shaded\n",
    st.ms,st.clusters,st.occluded,st.vertices,st.triangles,st.setup,st.tested,st.pixels);
  std::vector<uint8_t> px((size_t)W*H*3);
  for(size_t i=0;i<(size_t)W*H;i++){px[i*3]=f.rgba[i]&255;px[i*3+1]=(f.rgba[i]>>8)&255;px[i*3+2]=(f.rgba[i]>>16)&255;}
  stbi_write_png(argv[3],W,H,3,px.data(),W*3);
  lap("written");
  return 0;
}
