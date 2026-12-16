// node web.mjs — bundle web/main.ts (with the original sources) into docs/app.js.
import { build } from 'esbuild'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here=dirname(fileURLToPath(import.meta.url))
const stub=name=>resolve(here,'stubs',name+'.ts')
const replaced={compress:stub('compress'),materials:stub('materials')}
await build({
  entryPoints:[resolve(here,'../web/main.ts')],
  bundle:true,format:'iife',platform:'browser',target:'es2020',
  outfile:resolve(here,'../docs/app.js'),
  nodePaths:[resolve(here,'node_modules')],
  define:{'import.meta.env.BASE_URL':'"./"','process.env.MAX_TEX':'"2048"'},
  minify:true,sourcemap:false,legalComments:'none',
  logLevel:'warning',
  plugins:[{name:'stubs',setup(b){
    b.onResolve({filter:/^\.\/(compress|materials)$/},a=>
      a.importer.includes('upstream')?{path:replaced[a.path.slice(2)]}:undefined)
  }}]
})
console.log('built docs/app.js')
