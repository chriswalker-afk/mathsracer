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

export function portraitSprite(id: string, x: number, y: number, width: number, height: number): string {
  const face = new URL(`../portraits/${id}.png`, import.meta.url).href;
  return `<image href="${face}" x="${x}" y="${y}" width="${width}" height="${height}" style="image-rendering:pixelated"/>`;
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

export function driver(id: string, colour: string): string {
  const leg = path('M-4 0H3V11H5V16H-6V13H-4Z', '#142037') + rect(-5, 13, 10, 2, '#c3d3db');
  return path('M-16 -1H13L17 2V5H-17V2Z', '#131933') +
    place(part('leg-left', leg), 'translate(-5 -15)') +
    place(part('leg-right', leg), 'translate(6 -15)') +
    path('M-12 -34H11L13 -17L9 -12H-9L-13 -17Z', '#151b36') +
    path('M-10 -32H9L10 -17H-10Z', colour) + rect(-1, -29, 2, 11, '#f5f2df') +
    place(part('driver-arm', path('M-2 -2H4L6 8L3 13H-1V8L1 6Z', colour) + rect(0, 10, 4, 4, '#ffba80')),
      'translate(10 -29)') +
    portraitSprite(id, -17, -52, 34, 33);
}
