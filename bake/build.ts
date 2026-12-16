// Build both eras of the station with the original TypeScript (upstream/src).
// No GPU is involved: the result is plain three.js meshes and canvases.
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

export async function buildEras(readTexture:(name:string)=>Promise<T.Texture>,
  step:(what:string)=>Promise<void>|void=()=>{}) {
  await ageMaps(loadSurfaces(readTexture))
  await step('surfaces')
  const raw=await buildModel()
  await step('present model')
  const model=await batchScene(raw)
  await step('present batched')
  const ruins=await futureModel(raw)
  await step('future batched')
  pondPlants(ruins)
  await riverGrass(ruins)
  shoals(ruins)
  windfall(ruins)
  await step('future plants')
  const scene=new T.Scene()
  await passingTrain(scene,null as unknown as T.Data3DTexture)
  const train=scene.children[0] as T.Group
  await step('train')
  return {eras:{present:model,future:ruins,train} as Record<string,T.Object3D>,obstacles}
}
