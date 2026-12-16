// Just enough of a browser for the scene builders: 2D canvases and timers.
import { createCanvas, Image } from '@napi-rs/canvas'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
const publicDir=resolve(__dirname,'../../upstream/public') // __dirname is bake/.cache
// three's ImageLoader: an <img> whose src is a path under upstream/public.
function imageElement(){
  const img=new Image()
  const proto=Object.getPrototypeOf(img)
  const desc=Object.getOwnPropertyDescriptor(proto,'src')
  img.addEventListener=(type,f)=>{if(type==='load')img.onload=()=>f.call(img,{});else if(type==='error')img.onerror=e=>f.call(img,e)}
  img.removeEventListener=()=>{}
  Object.defineProperty(img,'src',{set(url){desc.set.call(img,readFileSync(resolve(publicDir,String(url))))},get(){return ''}})
  return img
}
globalThis.self=globalThis
globalThis.window=globalThis
if(!globalThis.navigator)globalThis.navigator={userAgent:'node'}
globalThis.innerWidth=1920
globalThis.innerHeight=1080
globalThis.devicePixelRatio=1
globalThis.document={
  createElement(tag){
    if(tag!=='canvas')throw Error('createElement '+tag)
    return createCanvas(300,150)
  },
  createElementNS(_ns,tag){
    if(tag==='img')return imageElement()
    return this.createElement(tag)
  },
  querySelector(){return null},
  addEventListener(){},
  hidden:false,
}
globalThis.HTMLCanvasElement=class{}
globalThis.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16)
