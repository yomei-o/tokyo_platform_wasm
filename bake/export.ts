// Write the baked scene as one little-endian binary file for the C++ renderer.
// Layout is documented in src/scene.h (SceneFile).
import * as T from 'three'
import { createCanvas } from '@napi-rs/canvas'
import { writeFileSync } from 'node:fs'

const MAX_TEX=Number(process.env.MAX_TEX??2048)

class Out {
  parts:Uint8Array[]=[]
  size=0
  bytes(a:ArrayBufferView){const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);this.parts.push(u.slice());this.size+=u.length}
  u32(...v:number[]){this.bytes(new Uint32Array(v))}
  i32(...v:number[]){this.bytes(new Int32Array(v))}
  f32(...v:number[]){this.bytes(new Float32Array(v))}
  str(s:string){const b=new TextEncoder().encode(s);this.u32(b.length);this.bytes(b);this.pad()}
  pad(){const r=this.size%4;if(r)this.bytes(new Uint8Array(4-r))}
  join(){const r=new Uint8Array(this.size);let o=0;for(const p of this.parts){r.set(p,o);o+=p.length}return r}
}

type Pixels={w:number,h:number,data:Uint8Array}

function readPixels(tex:T.Texture):Pixels|null{
  const img=tex.image as any
  if(!img)return null
  let w=img.width,h=img.height
  if(!w||!h)return null
  let src:Uint8Array
  if(img.getContext){
    // A canvas. Shrink large ones with the 2D context's own filtering.
    let s=1
    while(Math.max(w*s,h*s)>MAX_TEX)s/=2
    const tw=Math.max(1,Math.round(w*s)),th=Math.max(1,Math.round(h*s))
    let c=img
    if(s<1){
      c=createCanvas(tw,th)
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
    src=new Uint8Array(n*4)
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
  console.warn('unreadable texture',tex.name,Object.keys(img))
  return null
}

export function writeScene(path:string,eras:Record<string,T.Object3D>,
  obstacles:{x:number,z:number,w:number,d:number}[]=[]){
  const textures=new Map<T.Texture,number>()
  const texList:{tex:T.Texture,px:Pixels}[]=[]
  const materials=new Map<T.Material,number>()
  const matList:T.Material[]=[]
  const meshes:{era:number,mesh:T.Mesh,instance:number}[]=[]
  const eraIds=Object.keys(eras)
  const unknown=new Set<string>()

  function texId(t:T.Texture|null|undefined){
    if(!t)return -1
    if(textures.has(t))return textures.get(t)!
    const px=readPixels(t)
    if(!px){textures.set(t,-1);return -1}
    textures.set(t,texList.length)
    texList.push({tex:t,px})
    return texList.length-1
  }
  function matId(m:T.Material){
    if(!materials.has(m)){materials.set(m,matList.length);matList.push(m)}
    return materials.get(m)!
  }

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
  if(process.env.STATS){
    const st=new Map<string,{n:number,v:number,t:number}>()
    for(const {era,mesh,instance} of meshes){
      const g=mesh.geometry as T.BufferGeometry
      const k=eraIds[era]+' '+(instance>=0?'inst ':'')+(mesh.material as T.Material).type+' '+JSON.stringify((mesh.material as T.Material).userData).slice(0,60)
      const e=st.get(k)??{n:0,v:0,t:0}
      e.n++;e.v+=g.attributes.position.count;e.t+=(g.index?g.index.count:g.attributes.position.count)/3
      st.set(k,e)
    }
    for(const [k,e] of [...st].sort((a,b)=>b[1].t-a[1].t).slice(0,40))console.log(String(e.t).padStart(9),String(e.n).padStart(6),k)
  }

  const objs=new Out()
  let verts=0,tris=0
  const m4=new T.Matrix4(),im=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3()
  const ic=new T.Color()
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
    const mat=mesh.material as T.Material
    objs.u32(era,matId(mat),nv,ni)
    const flags=(uv?1:0)|(col||tint?2:0)|(gain?4:0)
    objs.u32(flags)
    const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3)
    for(let j=0;j<nv;j++){
      v.fromBufferAttribute(p,j).applyMatrix4(m4).toArray(pos,j*3)
      v.fromBufferAttribute(n,j).applyNormalMatrix(nm).toArray(nor,j*3)
    }
    objs.bytes(pos);objs.bytes(nor)
    if(uv){
      const a=new Float32Array(nv*2)
      for(let j=0;j<nv;j++){a[j*2]=uv.getX(j);a[j*2+1]=uv.getY(j)}
      objs.bytes(a)
    }
    if(col||tint){
      const a=new Float32Array(nv*3)
      for(let j=0;j<nv;j++){
        a[j*3]=col?col.getX(j):1;a[j*3+1]=col?col.getY(j):1;a[j*3+2]=col?col.getZ(j):1
        if(tint){a[j*3]*=tint.r;a[j*3+1]*=tint.g;a[j*3+2]*=tint.b}
      }
      objs.bytes(a)
    }
    if(gain){
      const a=new Float32Array(nv)
      for(let j=0;j<nv;j++)a[j]=gain.getX(j)
      objs.bytes(a)
    }
    const ia=new Uint32Array(ni)
    for(let j=0;j<ni;j++)ia[j]=idx?idx.getX(j):j
    if(m4.determinant()<0)for(let j=0;j<ni;j+=3){const t=ia[j+1];ia[j+1]=ia[j+2];ia[j+2]=t}
    objs.bytes(ia)
    verts+=nv;tris+=ni/3
  }

  const mats=new Out()
  for(const m of matList){
    const s=m as T.MeshStandardMaterial
    const c=s.color??new T.Color(1,1,1)
    const e=s.emissive?s.emissive.clone().multiplyScalar(s.emissiveIntensity??1):new T.Color(0,0,0)
    mats.f32(c.r,c.g,c.b,e.r,e.g,e.b)
    mats.i32(texId(s.map),texId(s.emissiveMap),texId(s.alphaMap))
    mats.f32(s.roughness??1,s.metalness??0,s.opacity??1,s.alphaTest??0)
    const flags=(s.transparent?1:0)|(s.side===T.DoubleSide?2:0)|(s.side===T.BackSide?4:0)|
      (s.vertexColors?8:0)|(m instanceof T.MeshBasicMaterial?16:0)|(s.depthWrite===false?32:0)|
      (s.blending===T.AdditiveBlending?64:0)
    mats.u32(flags)
    mats.str(JSON.stringify({type:m.type,name:m.name,...m.userData}))
  }

  const texs=new Out()
  for(const {tex,px} of texList){
    const flags=(tex.wrapS===T.RepeatWrapping?1:0)|(tex.wrapT===T.RepeatWrapping?2:0)|
      (tex.colorSpace===T.SRGBColorSpace?4:0)|((tex.image as any).getContext?(tex.flipY?8:0):8)
    texs.u32(px.w,px.h,flags)
    texs.str(tex.name||tex.userData.surface||'')
    texs.bytes(px.data)
  }

  const head=new Out()
  head.bytes(new TextEncoder().encode('TKPS'))
  head.u32(1,eraIds.length,texList.length,matList.length,meshes.length)
  for(const n of eraIds)head.str(n)
  const tail=new Out()
  tail.u32(obstacles.length)
  for(const o of obstacles)tail.f32(o.x,o.z,o.w,o.d)
  const all=[head,texs,mats,objs,tail].map(o=>o.join())
  const total=all.reduce((a,b)=>a+b.length,0)
  const file=new Uint8Array(total)
  let o=0
  for(const a of all){file.set(a,o);o+=a.length}
  writeFileSync(path,file)
  console.log(`${meshes.length} meshes, ${verts} vertices, ${tris} triangles, ${texList.length} textures, `+
    `${matList.length} materials, ${(total/1048576).toFixed(1)} MiB`)
}
