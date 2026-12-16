// Build both eras of the station with the original TypeScript (upstream/src),
// without any GPU, and hand every mesh to export.ts.
import * as T from 'three'
import { buildModel, futureModel } from '../upstream/src/model'
import { batchScene } from '../upstream/src/batch'
import { loadSurfaces } from '../upstream/src/surface'
import { ageMaps } from '../upstream/src/patina'
import { pondPlants } from '../upstream/src/pond'
import { riverGrass } from '../upstream/src/rivergrass'
import { shoals } from '../upstream/src/fish'
import { windfall } from '../upstream/src/windfall'
import { passingTrain } from '../upstream/src/train'
import { obstacles } from '../upstream/src/parts'
import { readTexture } from './stubs/ktx'
import { writeScene } from './export'

export async function bake(out:string) {
  const t0=Date.now()
  const log=(s:string)=>console.log(((Date.now()-t0)/1000).toFixed(1)+'s',s)
  await ageMaps(loadSurfaces(readTexture))
  log('surfaces')
  const raw=await buildModel()
  log('present model')
  const model=await batchScene(raw)
  log('present batched')
  const ruins=await futureModel(raw)
  log('future batched')
  pondPlants(ruins)
  await riverGrass(ruins)
  shoals(ruins)
  windfall(ruins)
  log('future extras')
  const scene=new T.Scene()
  await passingTrain(scene,null as unknown as T.Data3DTexture)
  const train=scene.children[0] as T.Group
  log('train')
  writeScene(out,{present:model,future:ruins,train},obstacles)
  log('written')
}
