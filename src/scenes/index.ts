import { adeyScene } from './adey.ts';
import { asafScene } from './asaf.ts';
import { philScene } from './phil.ts';
import type { RacerScene } from './scene.ts';

const scenes = new Map([adeyScene, asafScene, philScene].map(scene => [scene.id, scene]));

export function sceneForRacer(id: string): RacerScene | undefined {
  return scenes.get(id);
}
