// node bake.mjs [out]  — bundle entry.ts with the original sources and run it.
import { build } from 'esbuild'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'

const here=dirname(fileURLToPath(import.meta.url))
const stub=name=>resolve(here,'stubs',name+'.ts')
const replaced={ktx:stub('ktx'),compress:stub('compress'),materials:stub('materials')}
mkdirSync(resolve(here,'.cache'),{recursive:true})
const bundle=resolve(here,'.cache/bake.cjs')
await build({
  entryPoints:[resolve(here,'entry.ts')],
  bundle:true,platform:'node',format:'cjs',outfile:bundle,
  external:['@napi-rs/canvas'],
  nodePaths:[resolve(here,'node_modules')],
  define:{'import.meta.env.BASE_URL':'"./"'},
  inject:[resolve(here,'stubs/globals.js')],
  logLevel:'warning',
  plugins:[{name:'stubs',setup(b){
    b.onResolve({filter:/^\.\/(ktx|compress|materials)$/},a=>
      a.importer.includes('upstream')?{path:replaced[a.path.slice(2)]}:undefined)
  }}]
})
const out=resolve(process.argv[2]??resolve(here,'../docs/scene.bin'))
mkdirSync(dirname(out),{recursive:true})
const {bake}=await import(pathToFileURL(bundle).href)
await bake(out)
