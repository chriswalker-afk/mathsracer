import type { CircuitFrame } from './attract.ts';
import { sample, timeline } from './timeline.ts';
import type { Phase } from './timeline.ts';

export type RacePhase = Exclude<Phase, 'opening'>;

export function raceFrame(phase: RacePhase, elapsed: number, reduced = false) {
  const frame = sample(phase, elapsed, reduced);
  const time = reduced ? timeline(phase).beats[frame.beat].at : frame.elapsed;
  const onTrack = phase === 'scene';
  const countdown = phase === 'countdown';
  const launching = onTrack && frame.beat === 0;
  const racingTime = onTrack ? time : 0;

  const circuit: CircuitFrame = {
    cloud: -Math.floor(time / 170),
    hill: -Math.floor(time / 650),
    camera: frame.camera,
    zoom: onTrack && frame.beat > 0 ? 1.14 : 1.04,
    red: 16 + Math.round(racingTime / 45),
    blue: frame.carX,
    gold: 250 + Math.round(racingTime / 57),
    crowd: frame.flagFrame,
    flag: frame.flagFrame,
    wheel: onTrack || (phase === 'intro' && frame.beat === 0) ? frame.wheelFrame : 0,
    speed: !reduced && onTrack ? 1 : 0,
    shot: frame.beat,
    suspension: frame.suspension,
  };

  return {
    circuit,
    commentary: countdown ? 'Hold for the lights.' : frame.label,
    signal: countdown ? frame.label : launching ? 'GO!' : null,
    lamps: countdown ? 3 - frame.beat : launching ? 3 : 0,
  };
}
