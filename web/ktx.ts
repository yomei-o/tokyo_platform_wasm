// Browser replacement for upstream/src/ktx.ts: the surfaces come from the
// JPEG sources (docs/textures, made by bake/assets.mjs) instead of BC blocks.
import * as T from 'three'

const surfaces:Record<string,[string,string|null]>={
  'ballast':['rails/Diffuse.jpg','rails/AO.jpg'],
  'ballast-normal':['rails/nor_gl.jpg',null],
}
for(const [key,res] of [['asphalt_02','1k'],['concrete_floor','2k'],['concrete_floor_worn_001','2k'],['corrugated_iron','1k']]){
  surfaces[key]=[`surfaces/${key}_diff_${res}.jpg`,`surfaces/${key}_rough_${res}.jpg`]
  surfaces[key+'-normal']=[`surfaces/${key}_nor_gl_${res}.jpg`,null]
}
for(const key of ['concrete_moss','forest_floor','rusty_metal_04'])surfaces[key]=[`surfaces/${key}_diff_2k.jpg`,null]

async function image(path:string){
  const r=await fetch('textures/'+path)
  if(!r.ok)throw Error('読込エラー textures/'+path)
  return createImageBitmap(await r.blob())
}

export async function readTexture(name:string):Promise<T.Texture>{
  const src=surfaces[name]
  if(!src)throw Error('no source for '+name)
  if(name.endsWith('-normal')){
    // The software renderer lights per vertex: normal maps are never sampled.
    const t=new T.Texture(document.createElement('canvas'))
    t.name=name;t.colorSpace=T.NoColorSpace
    return t
  }
  const img=await image(src[0])
  const c=document.createElement('canvas')
  c.width=img.width;c.height=img.height
  const ctx=c.getContext('2d',{willReadFrequently:true})!
  ctx.drawImage(img,0,0)
  if(src[1]){
    // Alpha carries the roughness / AO mask's green channel, like textures.py.
    const m=await image(src[1])
    const mc=document.createElement('canvas')
    mc.width=img.width;mc.height=img.height
    const mx=mc.getContext('2d',{willReadFrequently:true})!
    mx.drawImage(m,0,0,img.width,img.height)
    const a=mx.getImageData(0,0,img.width,img.height).data
    const d=ctx.getImageData(0,0,img.width,img.height)
    for(let i=0;i<a.length;i+=4)d.data[i+3]=a[i+1]
    ctx.putImageData(d,0,0)
  }
  const map=new T.Texture(c)
  map.name=name
  map.colorSpace=name.endsWith('-normal')?T.NoColorSpace:T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.userData.surface=name
  return map
}
export function checkTextureSupport(){}
