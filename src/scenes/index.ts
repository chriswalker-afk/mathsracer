import { adeyScene } from './adey.ts';
import { asafScene } from './asaf.ts';
import { chrisScene } from './chris.ts';
import { edScene } from './ed.ts';
import { jancesScene } from './jances.ts';
import { kaifaScene } from './kaifa.ts';
import { millieSyazaScene } from './millie-syaza.ts';
import { naomiScene } from './naomi.ts';
import { paulScene } from './paul-a.ts';
import { paulGScene } from './paul-g.ts';
import { philScene } from './phil.ts';
import { rachelScene } from './rachel-b.ts';
import type { RacerScene } from './scene.ts';

const scenes = new Map([
  adeyScene, asafScene, chrisScene, edScene, jancesScene, kaifaScene, millieSyazaScene,
  naomiScene, paulScene, paulGScene, philScene, rachelScene,
].map(scene => [scene.id, scene]));

export function sceneForRacer(id: string): RacerScene | undefined {
  return scenes.get(id);
}
