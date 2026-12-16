// node assets.mjs — copy what the page fetches into docs/: surface textures
// (JPEG sources, at most 1024 px), the two poster photos and the probe fields.
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here=dirname(fileURLToPath(import.meta.url))
const up=resolve(here,'../upstream'),docs=resolve(here,'../docs')
const MAX=1024
for(const dir of ['surfaces','rails']){
  mkdirSync(resolve(docs,'textures',dir),{recursive:true})
  for(const f of readdirSync(resolve(up,'texture-sources',dir))){
    // Normal maps are not used by the software renderer (lighting is per vertex).
    if(!f.endsWith('.jpg')||f.includes('nor_gl'))continue
    const img=await loadImage(readFileSync(resolve(up,'texture-sources',dir,f)))
    const s=Math.min(1,MAX/Math.max(img.width,img.height))
    const c=createCanvas(Math.round(img.width*s),Math.round(img.height*s))
    const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,c.width,c.height)
    writeFileSync(resolve(docs,'textures',dir,f),c.toBuffer('image/jpeg',88))
    console.log(dir+'/'+f,c.width,c.height)
  }
}
mkdirSync(resolve(docs,'station'),{recursive:true})
for(const f of ['ramen.webp','train.webp'])copyFileSync(resolve(up,'public/station',f),resolve(docs,'station',f))
for(const f of ['daylight.bin','afterlight.bin'])copyFileSync(resolve(up,'public',f),resolve(docs,f))
