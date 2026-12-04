import { circuitBackdrop, path, rect } from '../arcade-art.ts';

export function stage(id: string, art: string): string {
  return `<svg class="circuit-art" data-cutscene="${id}" aria-hidden="true" viewBox="0 0 384 216" shape-rendering="crispEdges">${art}</svg>`;
}

export function part(name: string, art: string): string {
  return `<g data-part="${name}">${art}</g>`;
}

export function place(art: string, transform: string): string {
  return `<g transform="${transform}">${art}</g>`;
}

export function translate(x: number, y: number): string {
  return `translate(${Math.round(x)} ${Math.round(y)})`;
}

export function ease(time: number, from: number, to: number): number {
  const t = Math.min(1, Math.max(0, (time - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

type SceneHead = 'asaf' | 'chris' | 'chris-side' | 'jabrane' | 'jances' | 'kaifa' | 'millie' | 'millie-side' |
  'naomi' | 'paul-a' | 'paul-g' | 'phil' | 'rachel-b' | 'rachel-g' | 'rachel-g-side' |
  'rachel-n' | 'stephen-side' | 'syaza' | 'syaza-side';

export function sceneHead(id: SceneHead, x: number, y: number, size: number): string {
  const url = new URL(`./sprites/${id}.png`, import.meta.url).href;
  return `<image data-sprite="${id}" href="${url}" x="${x}" y="${y}" width="${size}" height="${size}" style="image-rendering:pixelated"/>`;
}

export function pixelText(text: string, x: number, y: number, size: number, fill: string): string {
  return `<text x="${x}" y="${y}" font-family="monospace" font-weight="bold" font-size="${size}" fill="${fill}">${text}</text>`;
}

export function openTrack(): string {
  return circuitBackdrop() + rect(0, 154, 384, 49, '#343a58') + rect(0, 184, 384, 2, '#262b48');
}

export function laneDashes(): string {
  return Array.from({length: 16}, (_, i) => rect(i * 28 - 4, 175, 17, 2, '#b5b8c6')).join('');
}

interface DriverPose {
  facing?: 'left';
  running?: boolean;
  headTilt?: number;
  nearArm?: string;
}

export function driver(id: SceneHead, colour: string, {facing, running, headTilt, nearArm}: DriverPose = {}): string {
  const leg = path('M-4-1H4L3 9H4V12H7V16H-5V12H-4Z', '#19263e') +
    rect(-1, 1, 2, 9, '#415675') + rect(-4, 14, 10, 2, '#bdc9ce');
  const arm = path('M-4-4H3L6 4L4 7L7 10L4 14H0L-2 9L0 6L-3 3Z', '#23243d') +
    path('M-2-2H2L4 4 2 7 4 9 1 11-1 8 1 5-1 2Z', colour) + rect(1, 10, 4, 3, '#e1a07b');
  const head = sceneHead(id, -13, -56, 26);
  const body =
    place(part('leg-left', leg), 'translate(-5 -16)') +
    place(part('leg-right', leg), 'translate(5 -16)') +
    place(running ? part('driver-far-arm', arm) : arm, 'translate(-9 -30) scale(-1 1)') +
    path('M-12-30L-7-35H7L12-30 13-20 9-13H-9L-13-18Z', '#25233d') +
    path('M-10-29L-6-33H6L10-29 11-20 8-16H-7L-11-19Z', colour) +
    path('M-11-25H-7V-20H-3V-17H-8L-11-20ZM-9-15H8V-13H-9Z', '#242940') +
    path('M-7-30H-4V-27H-7ZM6-30H9V-27H6ZM0-31H2V-21H0Z', '#f5dfc5') +
    (headTilt ? place(head, `rotate(${headTilt} 0 -31)`) : head) +
    place(part('driver-arm', nearArm ?? arm), 'translate(10 -29)');
  const shadow = path('M-16-1H13L17 2V4H-17V2Z', '#171c32');
  const pose = facing === 'left' ? place(body, 'scale(-1 1)') : body;
  return running ? part('driver-shadow', shadow) + part('driver-pose', pose) : shadow + pose;
}
