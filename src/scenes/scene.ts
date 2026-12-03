import type { Beat, Playback } from '../timeline.ts';

export type SceneLayers = Readonly<Record<string, Readonly<Record<string, string | number>>>>;
export type OutcomeCode = 'DNF' | 'DNS' | '1ST PLACE' | 'RACE SUSPENDED';

export interface AnimatedScene extends Playback {
  readonly beats: readonly (Beat & { readonly still: number })[];
  readonly art: () => string;
  readonly layers: (time: number) => SceneLayers;
}

export interface RacerScene extends AnimatedScene {
  readonly id: string;
  readonly location: string;
  readonly recap: string;
  readonly startsBeforeCountdown?: boolean;
  readonly scoreBreak: { readonly beat: number; readonly scratch?: boolean };
  readonly outcome: { readonly code: OutcomeCode; readonly detail: string; readonly lapTime?: string };
}

export function sampleScene(scene: AnimatedScene, time: number, reduced = false) {
  const elapsed = Math.min(scene.duration, Math.max(0, Number.isFinite(time) ? time : 0));
  let shot = 0;
  for (let i = 1; i < scene.beats.length; i++) {
    if (scene.beats[i].at <= elapsed) shot = i;
  }
  const beat = scene.beats[shot];
  return { shot, label: beat.label, layers: scene.layers(reduced ? beat.still : elapsed) };
}

export function scenePainter(root: SVGSVGElement) {
  const parts = new Map(Array.from(root.querySelectorAll<SVGElement>('[data-part]'), part => [part.dataset.part, part]));
  return (frame: ReturnType<typeof sampleScene>) => {
    root.dataset.shot = String(frame.shot);
    for (const [name, attributes] of Object.entries(frame.layers)) {
      const part = parts.get(name);
      if (!part) throw new Error('Missing scene art layer ' + name);
      for (const [attribute, value] of Object.entries(attributes)) {
        const text = String(value);
        if (part.getAttribute(attribute) !== text) part.setAttribute(attribute, text);
      }
    }
  };
}
