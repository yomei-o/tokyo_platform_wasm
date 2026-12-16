// Walk the built three.js scene and hand every texture, material and mesh to
// a sink: FileSink writes a TKPS file (Node bake), the web build feeds WASM.
// The TKPS layout is read by src/scene.cpp (parseScene).
import * as T from 'three'

export type MeshData={
  era:number,material:number,
  pos:Float32Array,nrm:Float32Array,uv:Float32Array|null,col:Float32Array|null,gain:Float32Array|null,
  idx:Uint32Array
}
export interface Sink {
  begin(eras:string[]):void
  texture(w:number,h:number,flags:number,name:string,rgba:Uint8Array):void
  material(f:Float32Array,maps:Int32Array,flags:number,info:string):void
  mesh(m:MeshData):void|Promise<void>
  obstacle(x:number,z:number,w:number,d:number):void
}

const MAX_TEX=Number((globalThis as any).process?.env?.MAX_TEX??2048)

type Pixels={w:number,h:number,data:Uint8Array}

function canvas(w:number,h:number):any{
  const c=document.createElement('canvas') as any
  c.width=w;c.height=h
  return c
}

function readPixels(tex:T.Texture):Pixels|null{
  const img=tex.image as any
  if(!img)return null
  const w=img.width,h=img.height
  if(!w||!h)return null
  if(img.getContext){
    // A canvas. Shrink large ones with the 2D context's own filtering.
    let s=1
    while(Math.max(w*s,h*s)>MAX_TEX)s/=2
    const tw=Math.max(1,Math.round(w*s)),th=Math.max(1,Math.round(h*s))
    let c=img
    if(s<1){
      c=canvas(tw,th)
      const x=c.getContext('2d')
      x.imageSmoothingQuality='high'
      x.drawImage(img,0,0,tw,th)
    }
    const d=c.getContext('2d').getImageData(0,0,tw,th).data
    return {w:tw,h:th,data:new Uint8Array(d.buffer,d.byteOffset,d.byteLength)}
  }
  if(img.data){
    const d=img.data
    const n=w*h
    const ch=d.length/n
    const src=new Uint8Array(n*4)
    const f=d instanceof Uint8Array||d instanceof Uint8ClampedArray?1:255
    for(let i=0;i<n;i++){
      for(let k=0;k<4;k++){
        const v=k<ch?d[i*ch+k]*f:(k===3?255:(ch===1?d[i*ch]*f:0))
        src[i*4+k]=Math.max(0,Math.min(255,Math.round(v)))
      }
    }
    // DataTextures are stored bottom row first (flipY has no effect on them).
    const flipped=new Uint8Array(n*4)
    for(let y=0;y<h;y++)flipped.set(src.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4)
    return {w,h,data:flipped}
  }
  console.warn('unreadable texture',tex.name)
  return null
}

export async function walkScene(eras:Record<string,T.Object3D>,
  obstacles:{x:number,z:number,w:number,d:number}[],sink:Sink,
  progress?:(done:number,total:number)=>Promise<void>|void){
  const textures=new Map<T.Texture,number>()
  const materials=new Map<T.Material,number>()
  const meshes:{era:number,mesh:T.Mesh,instance:number}[]=[]
  const eraIds=Object.keys(eras)
  sink.begin(eraIds)

  let nTex=0,nMat=0
  function texId(t:T.Texture|null|undefined){
    if(!t)return -1
    if(textures.has(t))return textures.get(t)!
    const px=readPixels(t)
    if(!px){textures.set(t,-1);return -1}
    const img=t.image as any
    const flags=(t.wrapS===T.RepeatWrapping?1:0)|(t.wrapT===T.RepeatWrapping?2:0)|
      (t.colorSpace===T.SRGBColorSpace?4:0)|(img.getContext?(t.flipY?8:0):8)
    sink.texture(px.w,px.h,flags,t.name||t.userData.surface||'',px.data)
    textures.set(t,nTex)
    return nTex++
  }
  function matId(m:T.Material){
    if(materials.has(m))return materials.get(m)!
    const s=m as T.MeshStandardMaterial
    const c=s.color??new T.Color(1,1,1)
    const e=s.emissive?s.emissive.clone().multiplyScalar(s.emissiveIntensity??1):new T.Color(0,0,0)
    const maps=new Int32Array([texId(s.map),texId(s.emissiveMap),texId(s.alphaMap)])
    const f=new Float32Array([c.r,c.g,c.b,e.r,e.g,e.b,s.roughness??1,s.metalness??0,s.opacity??1,s.alphaTest??0])
    const flags=(s.transparent?1:0)|(s.side===T.DoubleSide?2:0)|(s.side===T.BackSide?4:0)|
      (s.vertexColors?8:0)|(m instanceof T.MeshBasicMaterial?16:0)|(s.depthWrite===false?32:0)|
      (s.blending===T.AdditiveBlending?64:0)
    sink.material(f,maps,flags,JSON.stringify({type:m.type,name:m.name,...m.userData}))
    materials.set(m,nMat)
    return nMat++
  }

  const unknown=new Set<string>()
  eraIds.forEach((name,era)=>{
    const root=eras[name]
    root.updateMatrixWorld(true)
    root.traverseVisible(o=>{
      if(!(o instanceof T.Mesh)||o instanceof T.SkinnedMesh)return
      if(Array.isArray(o.material)){unknown.add('multi-material '+o.name);return}
      if(!(o.material instanceof T.MeshStandardMaterial)&&!(o.material instanceof T.MeshBasicMaterial)){
        unknown.add(o.material.type+' '+(o.material.name||o.name))
      }
      // Tactile studs: 1.5M triangles of 5 mm bumps. The tile under them stays.
      if(o.userData.studs)return
      const count=o instanceof T.InstancedMesh?o.count:1
      for(let i=0;i<count;i++)meshes.push({era,mesh:o,instance:o instanceof T.InstancedMesh?i:-1})
    })
  })
  for(const u of unknown)console.warn('material kept as plain colour:',u)

  const m4=new T.Matrix4(),im=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3()
  const ic=new T.Color()
  let done=0
  for(const {era,mesh,instance} of meshes){
    const g=mesh.geometry as T.BufferGeometry
    const p=g.attributes.position
    if(!p)continue
    if(!g.attributes.normal)g.computeVertexNormals()
    const n=g.attributes.normal,uv=g.attributes.uv,col=g.attributes.color
    const gain=g.attributes.emissiveGain
    m4.copy(mesh.matrixWorld)
    let tint:T.Color|null=null
    if(instance>=0){
      const inst=mesh as T.InstancedMesh
      inst.getMatrixAt(instance,im)
      m4.multiply(im)
      if(inst.instanceColor){inst.getColorAt(instance,ic);tint=ic}
    }
    nm.getNormalMatrix(m4)
    const nv=p.count
    const idx=g.index
    const ni=idx?idx.count:nv
    const material=matId(mesh.material as T.Material)
    const pos=new Float32Array(nv*3),nrm=new Float32Array(nv*3)
    for(let j=0;j<nv;j++){
      v.fromBufferAttribute(p,j).applyMatrix4(m4).toArray(pos,j*3)
      v.fromBufferAttribute(n,j).applyNormalMatrix(nm).toArray(nrm,j*3)
    }
    let uvA:Float32Array|null=null,colA:Float32Array|null=null,gainA:Float32Array|null=null
    if(uv){
      uvA=new Float32Array(nv*2)
      for(let j=0;j<nv;j++){uvA[j*2]=uv.getX(j);uvA[j*2+1]=uv.getY(j)}
    }
    if(col||tint){
      colA=new Float32Array(nv*3)
      for(let j=0;j<nv;j++){
        colA[j*3]=col?col.getX(j):1;colA[j*3+1]=col?col.getY(j):1;colA[j*3+2]=col?col.getZ(j):1
        if(tint){colA[j*3]*=tint.r;colA[j*3+1]*=tint.g;colA[j*3+2]*=tint.b}
      }
    }
    if(gain){
      gainA=new Float32Array(nv)
      for(let j=0;j<nv;j++)gainA[j]=gain.getX(j)
    }
    const ia=new Uint32Array(ni)
    for(let j=0;j<ni;j++)ia[j]=idx?idx.getX(j):j
    if(m4.determinant()<0)for(let j=0;j<ni;j+=3){const t=ia[j+1];ia[j+1]=ia[j+2];ia[j+2]=t}
    await sink.mesh({era,material,pos,nrm,uv:uvA,col:colA,gain:gainA,idx:ia})
    if(progress)await progress(++done,meshes.length)
  }
  for(const o of obstacles)sink.obstacle(o.x,o.z,o.w,o.d)
}

// Node: collect everything into one TKPS file image.
export class FileSink implements Sink {
  eras:string[]=[]
  nTex=0;nMat=0;nMesh=0
  tex:Uint8Array[]=[];mat:Uint8Array[]=[];meshes:Uint8Array[]=[];obs:number[]=[]
  stats={vertices:0,triangles:0}
  private static enc(parts:(ArrayBufferView|string|number[])[]){
    const chunks:Uint8Array[]=[]
    for(const p of parts){
      if(typeof p==='string'){
        const b=new TextEncoder().encode(p)
        chunks.push(new Uint8Array(new Uint32Array([b.length]).buffer),b,new Uint8Array((4-b.length%4)%4))
      }else if(Array.isArray(p))chunks.push(new Uint8Array(new Uint32Array(p).buffer))
      else chunks.push(new Uint8Array(p.buffer,p.byteOffset,p.byteLength).slice())
    }
    return FileSink.join(chunks)
  }
  private static join(a:Uint8Array[]){
    const r=new Uint8Array(a.reduce((s,b)=>s+b.length,0))
    let o=0
    for(const b of a){r.set(b,o);o+=b.length}
    return r
  }
  begin(eras:string[]){this.eras=eras}
  texture(w:number,h:number,flags:number,name:string,rgba:Uint8Array){
    this.tex.push(FileSink.enc([[w,h,flags],name,rgba]));this.nTex++
  }
  material(f:Float32Array,maps:Int32Array,flags:number,info:string){
    this.mat.push(FileSink.enc([f.subarray(0,6),maps,f.subarray(6),[flags],info]));this.nMat++
  }
  mesh(m:MeshData){
    const nv=m.pos.length/3
    const flags=(m.uv?1:0)|(m.col?2:0)|(m.gain?4:0)
    const parts:(ArrayBufferView|number[])[]=[[m.era,m.material,nv,m.idx.length,flags],m.pos,m.nrm]
    if(m.uv)parts.push(m.uv)
    if(m.col)parts.push(m.col)
    if(m.gain)parts.push(m.gain)
    parts.push(m.idx)
    this.meshes.push(FileSink.enc(parts));this.nMesh++
    this.stats.vertices+=nv;this.stats.triangles+=m.idx.length/3
  }
  obstacle(x:number,z:number,w:number,d:number){this.obs.push(x,z,w,d)}
  bytes(){
    const head=FileSink.enc([new TextEncoder().encode('TKPS'),[1,this.eras.length,this.nTex,this.nMat,this.nMesh],...this.eras])
    const tail=FileSink.enc([[this.obs.length/4],new Float32Array(this.obs)])
    return FileSink.join([head,...this.tex,...this.mat,...this.meshes,tail])
  }
}
