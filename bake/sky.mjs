// node sky.mjs — the two HDR sky panoramas, box-filtered to 1024x512, as RGBE.
// File: 'TKSK' u32 w u32 h, then w*h*4 bytes (R,G,B,E; value = m/256 * 2^(E-128)), row 0 = top.
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import * as T from 'three'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here=dirname(fileURLToPath(import.meta.url))
const src=resolve(here,'../upstream/texture-sources')
const out=resolve(here,process.argv[2]??'../docs')
mkdirSync(out,{recursive:true})
for(const [name,file] of [['sunrise','qwantani_sunrise_puresky.hdr'],['summer','kloofendal_48d_partly_cloudy_puresky_4k.hdr']]){
  const b=readFileSync(resolve(src,file))
  const loader=new HDRLoader(); loader.setDataType(T.FloatType)
  const t=loader.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))
  const {width:w,height:h,data}=t
  const W=1024,H=512,fx=w/W,fy=h/H
  const o=new Uint8Array(8+4+W*H*4)
  o.set([84,75,83,75]);const dv=new DataView(o.buffer);dv.setUint32(4,W,true);dv.setUint32(8,H,true)
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    let r=0,g=0,bl=0,n=0
    // HDRLoader keeps the file order (top row first) and sets flipY.
    for(let sy=Math.floor(y*fy);sy<Math.floor((y+1)*fy);sy++)for(let sx=Math.floor(x*fx);sx<Math.floor((x+1)*fx);sx++){
      const i=(sy*w+sx)*4;r+=data[i];g+=data[i+1];bl+=data[i+2];n++
    }
    r/=n;g/=n;bl/=n
    const m=Math.max(r,g,bl),i=12+(y*W+x)*4
    if(m<1e-32){o[i]=o[i+1]=o[i+2]=o[i+3]=0;continue}
    const e=Math.ceil(Math.log2(m)+1e-9),s=256/Math.pow(2,e)
    o[i]=Math.min(255,Math.floor(r*s));o[i+1]=Math.min(255,Math.floor(g*s));o[i+2]=Math.min(255,Math.floor(bl*s));o[i+3]=e+128
  }
  writeFileSync(resolve(out,'sky_'+name+'.bin'),o)
  console.log(name,w,h,'->',W,H)
}
