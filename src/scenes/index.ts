import { adeyScene } from './adey.ts';
import { asafScene } from './asaf.ts';
import { chrisScene } from './chris.ts';
import { paulScene } from './paul-a.ts';
import { philScene } from './phil.ts';
import { rachelScene } from './rachel-b.ts';
import type { RacerScene } from './scene.ts';

const scenes = new Map([adeyScene, asafScene, chrisScene, paulScene, philScene, rachelScene].map(scene => [scene.id, scene]));

export function sceneForRacer(id: string): RacerScene | undefined {
  return scenes.get(id);
}
