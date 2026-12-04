import { ROSTER } from './roster.ts';
import { sceneForRacer } from './scenes/index.ts';

export const championshipEntries = ROSTER.flatMap(racer => {
  const scene = sceneForRacer(racer.id);
  return scene ? [{racer, outcome: scene.outcome}] : [];
});

const bonusRacers = new Set(['stephen', 'jabrane']);
export const requiredEndings = championshipEntries.filter(({racer}) => !bonusRacers.has(racer.id));

export const ENDING_KEY_PREFIX = 'faculty-grand-prix.endings.v1.';

export function discoverEnding(endings: readonly string[], id: string): readonly string[] {
  return sceneForRacer(id) && !endings.includes(id) ? [...endings, id] : endings;
}

export function championshipComplete(endings: readonly string[]): boolean {
  return requiredEndings.every(({racer}) => endings.includes(racer.id));
}

export function readEndings(storage: Pick<Storage, 'getItem'> | undefined): string[] {
  try {
    return championshipEntries.flatMap(({racer}) => storage?.getItem(ENDING_KEY_PREFIX + racer.id) === '1' ? [racer.id] : []);
  } catch {
    return [];
  }
}

export function writeEnding(storage: Pick<Storage, 'setItem'> | undefined, id: string): boolean {
  if (!storage || !sceneForRacer(id)) return false;
  try {
    // Each discovery has its own key so results recorded in separate tabs accumulate.
    storage.setItem(ENDING_KEY_PREFIX + id, '1');
    return true;
  } catch {
    return false;
  }
}
