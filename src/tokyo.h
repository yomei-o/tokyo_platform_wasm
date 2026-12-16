// tokyo_platform_wasm — software renderer for the Kōenji Station scene.
// The scene itself is built by the original TypeScript (upstream/src) and
// arrives as one TKPS buffer (bake/export.ts). Nothing here needs a GPU.
#pragma once
#include <cstdint>
#include <string>
#include <vector>

namespace tp {

struct Vec3 {
  float x=0,y=0,z=0;
  Vec3() {}
  Vec3(float a,float b,float c):x(a),y(b),z(c) {}
  Vec3 operator+(Vec3 o) const { return {x+o.x,y+o.y,z+o.z}; }
  Vec3 operator-(Vec3 o) const { return {x-o.x,y-o.y,z-o.z}; }
  Vec3 operator*(float s) const { return {x*s,y*s,z*s}; }
  Vec3 operator*(Vec3 o) const { return {x*o.x,y*o.y,z*o.z}; }
};
inline float dot(Vec3 a,Vec3 b) { return a.x*b.x+a.y*b.y+a.z*b.z; }
inline Vec3 cross(Vec3 a,Vec3 b) { return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x}; }
Vec3 normalize(Vec3 v);

// Texture: RGBA8, row 0 = top of the image, with a full mip chain.
struct Texture {
  int w=0,h=0;
  bool repeatS=false,repeatT=false,srgb=true,flipY=true;
  std::string name;
  std::vector<std::vector<uint32_t>> mips;  // mips[0] is w*h
  std::vector<int> mw,mh;
  bool hasAlpha=false;
  void buildMips();
};

enum MatFlags : uint32_t {
  M_TRANSPARENT=1, M_DOUBLE=2, M_BACK=4, M_VCOLOR=8, M_BASIC=16, M_NODEPTHWRITE=32, M_ADDITIVE=64
};

struct Material {
  Vec3 color{1,1,1},emissive{0,0,0};
  int map=-1,emap=-1,amap=-1;
  float rough=1,metal=0,opacity=1,alphaTest=0;
  uint32_t flags=0;
  std::string info,finish;
  bool organic=false;
  bool cutout() const { return alphaTest>0; }
  bool blend() const { return (flags&M_TRANSPARENT)!=0; }
};

// Run-time vertex: everything static about lighting is folded in at load.
struct Vtx {
  float x,y,z;
  float u,v;
  uint16_t amb[3];   // indirect light * albedo, fixed point 1/2048
  uint16_t dir[3];   // sun irradiance * albedo / pi (before shadow), 1/2048
  uint16_t em;       // emissive gain, 1/2048
  uint16_t pad;
};
static_assert(sizeof(Vtx)==36,"Vtx layout");

struct Cluster {
  int material=0;
  int era=0;          // index into Scene::eras
  Vec3 bmin,bmax;
  std::vector<Vtx> v;
  std::vector<uint32_t> idx;
};

struct Obstacle { float x,z,w,d; };

struct Probes {
  // Six-axis irradiance cells, as daylight.bin / afterlight.bin (half floats).
  std::vector<float> rgb;  // [z][y][face][x] * 3
  bool ok=false;
  Vec3 sample(Vec3 p,Vec3 n,bool future) const;
};

struct Sky {
  int w=0,h=0;
  std::vector<float> rgb;
  Vec3 at(Vec3 ray,Vec3 sun,bool summer) const;
};

struct Shadow {
  int w=0,h=0;
  float m[12];            // world -> light (x,y in [0,w)x[0,h), z depth)
  std::vector<float> depth;
};

struct Era {
  std::string name;
  bool future=false;
  Vec3 sun,sunPower,fog;
  float fogDensity=.0076f,exposure=1.08f;
  Probes probes;
  Sky sky;
  Shadow shadow;
  std::vector<int> clusters;
};

struct Scene {
  std::vector<Texture> textures;
  std::vector<Material> materials;
  std::vector<Cluster> clusters;
  std::vector<Era> eras;
  std::vector<Obstacle> obstacles;
  int trainEra=-1;
  std::string error;
  size_t triangles=0,vertices=0;
};

// Raw meshes as read from the TKPS buffer, before lighting.
struct RawMesh {
  int era,material;
  std::vector<float> pos,nrm,uv,col,gain;
  std::vector<uint32_t> idx;
};

bool parseScene(const uint8_t* data,size_t size,Scene& s,std::vector<RawMesh>& raw);
bool loadProbes(const uint8_t* data,size_t size,Probes& p);
bool loadSky(const uint8_t* data,size_t size,Sky& sky);
// Light the raw meshes of every era and cut them into culling clusters.
void buildClusters(Scene& s,std::vector<RawMesh>& raw);
void buildShadow(Scene& s,int era);

struct Camera {
  Vec3 pos{2.36f,1.564f,10.26f};
  float yaw=.046f,pitch=-.036f,roll=0;
  float fovY=61;  // degrees
  float nearZ=.045f,farZ=420;
};

struct Frame {
  int w=0,h=0;
  std::vector<float> color;   // linear RGB
  std::vector<float> depth;   // 1/w, 0 = empty
  std::vector<uint32_t> rgba; // final, for the canvas
  void resize(int W,int H);
};

struct DrawStats { int clusters=0,triangles=0; double ms=0; };

// Render one era (and the train when trainZ is given) into f.color, then tone map into f.rgba.
DrawStats render(const Scene& s,int era,const Camera& cam,Frame& f,float trainZ,bool train);
void tonemap(const Scene& s,int era,Frame& f,float mixFuture);

} // namespace tp
