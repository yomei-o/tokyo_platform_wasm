// Page entry: build the station with the original TypeScript, stream it into
// the WASM renderer, then run the walk. No WebGL / WebGPU anywhere.
import { buildEras } from '../bake/build'
import { walkScene, type Sink, type MeshData } from '../bake/export'
import { readTexture } from './ktx'

declare const createTokyo:(opts?:object)=>Promise<any>
declare const TOKYO_THREADS:number

// Views of the WASM memory. With threads it is a growable SharedArrayBuffer,
// so take the buffer fresh each time instead of trusting HEAPU8.
let M_:any=null
function heapBuffer():ArrayBuffer{return (M_.wasmMemory?.buffer??M_.HEAPU8.buffer) as ArrayBuffer}
let u8:Uint8Array|null=null,f32:Float32Array|null=null
function heapU8(){const b=heapBuffer();if(!u8||u8.buffer!==b)u8=new Uint8Array(b);return u8}
function heapF32(){const b=heapBuffer();if(!f32||f32.buffer!==b)f32=new Float32Array(b);return f32}

const $=(id:string)=>document.getElementById(id)!
const stage=document.getElementById('stage')!
function toggleFull(){
  const d=document as any,el=stage as any
  if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d)
  else (el.requestFullscreen||el.webkitRequestFullscreen).call(el)
}
const params=new URLSearchParams(location.search)
const startFuture=params.get('year')==='2126'
const status=$('status'),bar=$('bar') as HTMLElement

function progress(p:number,text?:string){
  bar.style.width=Math.round(p)+'%'
  if(text)status.textContent=text
}
const yieldPage=()=>new Promise<void>(r=>setTimeout(r,0))

async function fetchBytes(url:string){
  const r=await fetch(url)
  if(!r.ok)throw Error('読込エラー '+url)
  return new Uint8Array(await r.arrayBuffer())
}

class WasmSink implements Sink {
  constructor(private M:any,private extra:Record<string,{probes:Uint8Array,sky:Uint8Array}>){}
  private put(a:ArrayBufferView|null){
    if(!a)return 0
    const b=new Uint8Array(a.buffer,a.byteOffset,a.byteLength)
    const p=this.M._malloc(Math.max(4,b.length))
    heapU8().set(b,p)
    return p
  }
  begin(eras:string[]){
    this.M.ccall('tp_begin',null,['string'],[eras.join(',')])
    // Meshes are lit as they arrive, so the light data goes in first.
    eras.forEach((name,i)=>{
      const x=this.extra[name==='future'?'future':'present']
      const p=this.put(x.probes);this.M._tp_probes(i,p,x.probes.length);this.M._free(p)
      const s=this.put(x.sky);this.M._tp_sky(i,s,x.sky.length);this.M._free(s)
    })
  }
  texture(w:number,h:number,flags:number,name:string,rgba:Uint8Array){
    const p=this.put(rgba)
    this.M.ccall('tp_texture','number',['number','number','number','string','number'],[w,h,flags,name,p])
    this.M._free(p)
  }
  material(f:Float32Array,maps:Int32Array,flags:number,info:string){
    const fp=this.put(f),mp=this.put(maps)
    this.M.ccall('tp_material','number',['number','number','number','string'],[fp,mp,flags,info])
    this.M._free(fp);this.M._free(mp)
  }
  mesh(m:MeshData){
    const ptrs=[m.pos,m.nrm,m.uv,m.col,m.gain,m.idx].map(a=>this.put(a))
    this.M._tp_mesh(m.era,m.material,m.pos.length/3,m.idx.length,...ptrs)
    for(const p of ptrs)if(p)this.M._free(p)
  }
  obstacle(x:number,z:number,w:number,d:number){this.M._tp_obstacle(x,z,w,d)}
}

async function boot(){
  progress(1,'WASM を読み込み中')
  const [M,dayP,afterP,skyA,skyB]=await Promise.all([
    createTokyo(),fetchBytes('daylight.bin'),fetchBytes('afterlight.bin'),
    fetchBytes('sky_sunrise.bin'),fetchBytes('sky_summer.bin')
  ])
  M_=M
  M._tp_threads(TOKYO_THREADS)
  progress(5,'駅を組み立て中（元の TypeScript をそのまま実行）')
  await yieldPage()
  const steps=['surfaces','present model','present batched','future batched','future plants','train']
  const {eras,obstacles}=await buildEras(readTexture,async what=>{
    const i=steps.indexOf(what)
    progress(5+(i+1)*7,'駅を組み立て中: '+what)
    await yieldPage()
  })
  progress(48,'光を当てて WASM に渡しています')
  await yieldPage()
  const sink=new WasmSink(M,{present:{probes:dayP,sky:skyA},future:{probes:afterP,sky:skyB}})
  let last=performance.now()
  await walkScene(eras,obstacles,sink,async(done,total)=>{
    if(performance.now()-last>60){
      progress(48+40*done/total)
      last=performance.now()
      await yieldPage()
    }
  })
  progress(90,'影を計算中')
  await yieldPage()
  M._tp_finish(startFuture?1:0)
  progress(100,'')
  run(M)
}

const KEYS:Record<string,number>={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,
  ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9}

function run(M:any){
  const view=$('view') as HTMLCanvasElement
  const ctx=view.getContext('2d')!
  // Say plainly how the picture is made: the view canvas is a plain 2D
  // canvas fed by the C++ rasterizer; WebGL/WebGPU are never requested.
  const probe=document.createElement('canvas')
  const glAvail=!!(probe.getContext('webgl2')||probe.getContext('webgl'))
  let gpuAvail=false
  ;(navigator as any).gpu?.requestAdapter().then((a:any)=>{gpuAvail=!!a},()=>{})
  const kind=ctx instanceof CanvasRenderingContext2D?'Canvas 2D':'?'
  const engine=$('engine')
  let engineAt=0
  document.body.classList.add('ready')
  const info=$('info')
  const STEPS=[.25,.33,.4,.5,.6,.75,1]
  let scale=Number(params.get('scale')??0)||.5
  let lastScale=0
  const adaptive=!params.get('scale')
  // Two modes (as in kamakura_crossing_wasm). Resolution (the default; G or the
  // button): draw every device pixel (up to 2x) while standing still, dropping
  // to the speed resolution only while walking or looking around. Speed
  // (?quality=0): the resolution steps down to keep a frame near 30 ms.
  const saved=(()=>{try{return localStorage.getItem('tokyo_quality')}catch{return null}})()
  let quality=params.has('quality')?params.get('quality')!=='0':saved!=='0'
  const fullRes=()=>Math.min(2,window.devicePixelRatio||1)
  let lastInput=-1e9,moveScale=.5
  const held=new Set<string>()
  function setQuality(on:boolean){
    quality=on
    scale=on?fullRes():moveScale
    lastScale=performance.now()
    try{localStorage.setItem('tokyo_quality',on?'1':'0')}catch{}
    $('quality').textContent=on?'速度優先にする (G)':'画質優先にする (G)'
  }
  setQuality(quality)
  $('quality').addEventListener('click',e=>{e.stopPropagation();setQuality(!quality)})
  // Only movement keys count as moving (Shift alone, e.g. for Cmd+Shift+4
  // screenshots, must not drop the resolution).
  const MOVE=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'])
  window.addEventListener('keydown',e=>{if(MOVE.has(e.code)&&!e.metaKey&&!e.ctrlKey&&!e.altKey)held.add(e.code)})
  window.addEventListener('keyup',e=>held.delete(e.code))
  window.addEventListener('blur',()=>held.clear())
  window.addEventListener('mousemove',()=>{if(document.pointerLockElement===view)lastInput=performance.now()})
  window.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')lastInput=performance.now()})
  let showInfo=params.get('perf')==='1'
  info.hidden=!showInfo

  const start=()=>{
    document.body.classList.remove('help')
    // Chrome returns a promise that rejects when the lock is refused (too soon
    // after Esc, or a headless page): not an error worth reporting.
    ;(view.requestPointerLock?.() as any)?.catch?.(()=>{})
  }
  view.addEventListener('click',start)
  $('help').addEventListener('click',start)
  window.addEventListener('mousemove',e=>{
    if(document.pointerLockElement===view)M._tp_look(e.movementX,e.movementY)
  })
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey)return
    if(e.code in KEYS){e.preventDefault();M._tp_key(KEYS[e.code],1);return}
    if(e.repeat)return
    if(e.code==='KeyT')M._tp_travel()
    else if(e.code==='KeyR')M._tp_restart()
    else if(e.code==='KeyH')document.body.classList.toggle('help')
    else if(e.code==='KeyF')toggleFull()
    else if(e.code==='KeyP'){showInfo=!showInfo;info.hidden=!showInfo}
    else if(e.code==='KeyG')setQuality(!quality)
    else if(e.code==='Escape')document.body.classList.add('help')
  })
  window.addEventListener('keyup',e=>{if(e.code in KEYS)M._tp_key(KEYS[e.code],0)})
  window.addEventListener('blur',()=>{for(const k of Object.values(KEYS))M._tp_key(k,0)})
  $('cross').addEventListener('click',e=>{e.stopPropagation();M._tp_travel()})
  $('full').addEventListener('click',e=>{e.stopPropagation();toggleFull()})

  // Touch: drag to look, hold a second finger to walk forward.
  const touches=new Map<number,{x:number,y:number}>()
  view.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse')return
    touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
    document.body.classList.remove('help')
    if(touches.size>=2)M._tp_key(0,1)
  })
  view.addEventListener('pointermove',e=>{
    const t=touches.get(e.pointerId)
    if(!t)return
    M._tp_look((e.clientX-t.x)*1.6,(e.clientY-t.y)*1.6)
    t.x=e.clientX;t.y=e.clientY
  })
  const end=(e:PointerEvent)=>{touches.delete(e.pointerId);if(touches.size<2)M._tp_key(0,0)}
  view.addEventListener('pointerup',end)
  view.addEventListener('pointercancel',end)

  let prev=performance.now(),avg=40
  let img:ImageData|null=null
  function frame(now:number){
    const dt=Math.min(.072,(now-prev)/1000)
    prev=now
    if(held.size)lastInput=now
    if(quality)scale=now-lastInput<400?moveScale:fullRes()
    const cw=Math.max(1,Math.round(stage.clientWidth*scale)),ch=Math.max(1,Math.round(stage.clientHeight*scale))
    if(view.width!==cw||view.height!==ch){view.width=cw;view.height=ch}
    const t0=performance.now()
    const ptr=M._tp_frame(dt,cw,ch)
    // ImageData cannot wrap shared memory: copy the frame out.
    if(!img||img.width!==cw||img.height!==ch)img=new ImageData(cw,ch)
    img.data.set(heapU8().subarray(ptr,ptr+cw*ch*4))
    ctx.putImageData(img,0,0)
    const ms=performance.now()-t0
    avg=avg*.9+ms*.1
    if(adaptive&&!quality&&now-lastScale>1500){
      // Keep the frame near 30 ms with a few fixed resolution steps, changed
      // at most every 1.5 s. Rescaling every frame made the picture shimmer.
      const i=STEPS.indexOf(scale)
      if(avg>42&&i>0){scale=STEPS[i-1];lastScale=now}
      else if(avg<20&&i<STEPS.length-1){scale=STEPS[i+1];lastScale=now}
    }
    if(showInfo){
      const p=M._tp_info()>>2,f=heapF32()
      info.textContent=`${cw}x${ch}  ${avg.toFixed(1)} ms  ${TOKYO_THREADS} threads  `+
        `${f[p+1]} clusters  ${f[p+2]} tris  ${(f[p+3]/1000).toFixed(0)}k px  `+
        `x ${f[p+4].toFixed(2)} z ${f[p+5].toFixed(2)}  scene ${f[p+9].toFixed(2)}M tris`
    }
    if(now-engineAt>500){
      engineAt=now
      engine.innerHTML=`描画: <b>WebGL・WebGPU なし</b> — CPU（C++→WASM, ${TOKYO_THREADS} スレッド）で描いて ${kind} に転送 · `+
        `${quality?'画質優先':'速度優先'} ${cw}×${ch} ${avg.toFixed(0)} ms · このブラウザの WebGL ${glAvail?'あり':'なし'} / WebGPU ${gpuAvail?'あり':'なし'}（どちらも未使用）`
    }
    $('year').textContent=heapF32()[(M._tp_info()>>2)+6]?'2126':'2026'
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

boot().catch(e=>{
  console.error(e)
  status.textContent='エラー: '+(e?.message??e)
  document.body.classList.add('failed')
})
