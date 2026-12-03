import type { OutcomeCode } from './scenes/scene.ts';
import type { Cue, Playback } from './timeline.ts';

type Bar = readonly [bass: number, ...melody: number[]];
const frequency = (note: number) => 440 * 2 ** ((note - 69) / 12);
const bassPattern = [0, 0, 7, 0, 12, 7, 0, 10];

function arrange(tempo: number, bars: readonly Bar[], level: number): Playback {
  const stepMs = 30000 / tempo;
  const stepSeconds = stepMs / 1000;
  const cues: Cue[] = [];
  for (const [bar, [bass, ...melody]] of bars.entries()) {
    for (const [step, interval] of bassPattern.entries()) {
      const at = (bar * 8 + step) * stepMs;
      cues.push({at, tone: frequency(bass + interval), duration: .79 * stepSeconds, wave: 'triangle', gain: .038 * level});
      cues.push({at, tone: 5200, duration: .038, noise: true, attack: .003, gain: (step % 2 ? .011 : .007) * level});
      if (step % 4 === 0 || (bar % 2 === 1 && step === 7)) {
        cues.push({at, tone: 112, sweepTo: 45, duration: .115, wave: 'sine', gain: .051 * level});
      }
      if (step % 4 === 2) {
        cues.push({at, tone: 1540, sweepTo: 830, duration: .098, noise: true, attack: .005, gain: .027 * level});
      }
      if (step === 0 || step === 3 || step === 5) {
        for (const interval of [12, 19]) {
          cues.push({at, tone: frequency(bass + interval), duration: 1.3 * stepSeconds, wave: 'sawtooth', gain: .011 * level});
        }
      }
      const lead = melody[step];
      if (lead) cues.push({at, tone: frequency(lead), duration: .88 * stepSeconds, wave: 'square', gain: .021 * level});
    }
  }
  return {duration: bars.length * 8 * stepMs, cues};
}

export const titleMusic = arrange(146, [
  [40, 76, 0, 79, 81, 79, 76, 74, 0],
  [43, 79, 0, 83, 81, 79, 74, 76, 0],
  [38, 74, 74, 76, 0, 78, 81, 78, 0],
  [45, 81, 0, 84, 83, 81, 79, 76, 74],
  [40, 76, 79, 81, 0, 83, 81, 79, 76],
  [43, 79, 83, 86, 0, 83, 81, 79, 0],
  [38, 78, 81, 78, 76, 74, 0, 76, 78],
  [47, 83, 81, 78, 0, 75, 78, 74, 0],
], 1);

export const raceMusic = arrange(166, [
  [40, 64, 0, 67, 0, 71, 0, 67, 64],
  [40, 64, 0, 69, 0, 71, 0, 74, 71],
  [36, 67, 0, 64, 0, 72, 0, 67, 0],
  [38, 69, 0, 66, 0, 74, 0, 71, 66],
], .48);

export function musicWindow(score: Playback, from: number, until: number) {
  const notes: {at: number; cue: Cue}[] = [];
  for (let offset = Math.floor(from / score.duration) * score.duration; offset < until; offset += score.duration) {
    for (const cue of score.cues) {
      const at = offset + cue.at;
      if (at >= from && at < until) notes.push({at, cue});
    }
  }
  return notes;
}

export const selectionTick: Cue = {at: 0, tone: 566, sweepTo: 794, duration: .075, wave: 'triangle', gain: .026};
export const confirmRacer: readonly Cue[] = [
  {at: 0, tone: 622.25, duration: .085, wave: 'square', gain: .022},
  {at: 78, tone: 932.33, duration: .145, wave: 'triangle', gain: .033},
];

export const recordScratch: readonly Cue[] = [
  {at: 0, tone: 2530, sweepTo: 330, duration: .218, noise: true, attack: .008, gain: .055},
  {at: 31, tone: 210, sweepTo: 63, duration: .156, wave: 'triangle', gain: .029},
];

const lostRace: readonly Cue[] = [
  {at: 0, tone: 587.33, duration: .14, wave: 'triangle', gain: .035},
  {at: 142, tone: 493.88, duration: .14, wave: 'triangle', gain: .032},
  {at: 285, tone: 392, duration: .16, wave: 'triangle', gain: .029},
  {at: 473, tone: 293.66, duration: .3, wave: 'triangle', gain: .032},
];

const wonRace: readonly Cue[] = [
  {at: 0, tone: 523.25, duration: .16, wave: 'triangle', gain: .035},
  {at: 142, tone: 659.25, duration: .16, wave: 'triangle', gain: .035},
  {at: 285, tone: 783.99, duration: .17, wave: 'triangle', gain: .033},
  {at: 468, tone: 1046.5, duration: .46, wave: 'square', gain: .027},
  {at: 468, tone: 523.25, duration: .36, wave: 'triangle', gain: .022},
];

export function resultJingle(code: OutcomeCode): readonly Cue[] {
  return code === '1ST PLACE' ? wonRace : lostRace;
}
