// Bake-time replacement for upstream/src/ktx.ts: read the JPEG sources the
// KTX2 files were made from (scripts/textures.py) instead of BC blocks.
import * as T from 'three'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { resolve } from 'node:path'
import { readFileSync } from 'node:fs'

const root=resolve(__dirname,'../../upstream/texture-sources') // __dirname is bake/.cache
const surfaces:Record<string,[string,string|null]>={
  'ballast':['rails/Diffuse.jpg','rails/AO.jpg'],
  'ballast-normal':['rails/nor_gl.jpg',null],
}
for(const [key,res] of [['asphalt_02','1k'],['concrete_floor','2k'],['concrete_floor_worn_001','2k'],['corrugated_iron','1k']]){
  surfaces[key]=[`surfaces/${key}_diff_${res}.jpg`,`surfaces/${key}_rough_${res}.jpg`]
  surfaces[key+'-normal']=[`surfaces/${key}_nor_gl_${res}.jpg`,null]
}
for(const key of ['concrete_moss','forest_floor','rusty_metal_04'])surfaces[key]=[`surfaces/${key}_diff_2k.jpg`,null]

export async function readTexture(name:string):Promise<T.Texture>{
  const src=surfaces[name]
  if(!src)throw Error('no source for '+name)
  const img=await loadImage(readFileSync(resolve(root,src[0])))
  const c=createCanvas(img.width,img.height)
  const ctx=c.getContext('2d')
  ctx.drawImage(img,0,0)
  if(src[1]){
    // Alpha carries the roughness / AO mask's green channel, like textures.py.
    const m=await loadImage(readFileSync(resolve(root,src[1])))
    const mc=createCanvas(img.width,img.height)
    const mx=mc.getContext('2d')
    mx.drawImage(m,0,0,img.width,img.height)
    const a=mx.getImageData(0,0,img.width,img.height).data
    const d=ctx.getImageData(0,0,img.width,img.height)
    for(let i=0;i<a.length;i+=4)d.data[i+3]=a[i+1]
    ctx.putImageData(d,0,0)
  }
  const map=new T.Texture(c as unknown as HTMLCanvasElement)
  map.name=name
  map.colorSpace=name.endsWith('-normal')?T.NoColorSpace:T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.userData.surface=name
  return map
}
export function checkTextureSupport(){}
