import { path, rect } from '../arcade-art.ts';
import { ease, part, pixelText, place, stage, translate } from './art.ts';
import { podiumTrophy, rachelGPodiumPose } from './rachel-g.ts';
import type { AnimatedScene } from './scene.ts';

function flag(): string {
  const checks = Array.from({length: 24}, (_, i) => {
    const row = Math.floor(i / 4);
    return rect(i % 4 * 7, row * 7, 7, 7, (i % 2 + row) % 2 ? '#b0c9dd' : '#283e63');
  }).join('');
  return rect(-3, 0, 34, 46, '#19294a') + checks + rect(-4, -4, 36, 4, '#6f8ba9');
}

function backdrop(): string {
  return rect(0, 0, 384, 216, '#101b39') +
    rect(16, 0, 352, 141, '#17274b') +
    path('M25 0H31V142H25ZM74 0H79V139H74ZM305 0H310V139H305ZM353 0H359V142H353Z', '#20385b') +
    path('M0 128H384V143H0ZM0 147H384V153H0Z', '#24395d') +
    path('M0 153H384V216H0Z', '#223050') +
    path('M0 182H384V184H0ZM0 205H384V207H0ZM89 153H94L56 216H51ZM290 153H295L333 216H328Z', '#344467') +
    place(flag(), 'translate(48 30)') + place(flag(), 'translate(308 30)');
}

function podium(): string {
  return path('M53 205H331L349 213H36Z', '#111b39') +
    path('M68 186H126V169H254V188H316V207H68Z', '#172841') +
    rect(71, 187, 57, 18, '#556f93') + rect(253, 189, 60, 16, '#556f93') +
    rect(71, 187, 57, 3, '#9db6ca') + rect(253, 189, 60, 3, '#9db6ca') +
    rect(126, 169, 128, 37, '#714638') + rect(129, 173, 122, 30, '#aa7549') +
    rect(126, 168, 128, 5, '#ffd973') +
    pixelText('2', 95, 202, 12, '#e4edf0') +
    pixelText('1', 183, 196, 22, '#fff2b6') +
    pixelText('3', 279, 202, 12, '#e4edf0');
}

const nameboard = rect(115, 14, 154, 46, '#0f1a33') + rect(118, 17, 148, 40, '#5b6f8b') +
  rect(121, 20, 142, 34, '#15254b') + rect(121, 20, 142, 4, '#cba564') +
  part('winner-name', pixelText('RACHEL G', 148, 43, 18, '#ffe797'));

function confetti(offset: number): string {
  const colours = ['#e798bd', '#86cce2', '#ffdb6b', '#a99ce3'];
  return Array.from({length: 13}, (_, i) => {
    const x = offset + (i * 83) % 111;
    const y = 7 + (i * 31) % 118;
    return rect(x, y, 2 + i % 3, 2 + (i + 1) % 3, colours[i % colours.length]);
  }).join('');
}

export const ceremonyScene: AnimatedScene = {
  duration: 10800,
  beats: [
    {at: 0, still: 760, label: 'The championship results are in.'},
    {at: 1900, still: 3480, label: 'Please welcome your champion.'},
    {at: 4550, still: 7380, label: 'After an exhaustive championship featuring fifteen entrants, we are delighted to confirm that one participant has successfully operated a motor vehicle.'},
  ],
  cues: [
    {at: 0, tone: 530, duration: .8, noise: true, gain: .018},
    {at: 1980, tone: 523.25, duration: .26, wave: 'triangle', gain: .027},
    {at: 2240, tone: 659.25, duration: .24, wave: 'triangle', gain: .028},
    {at: 2500, tone: 783.99, duration: .25, wave: 'triangle', gain: .032},
    {at: 2810, tone: 1046.5, duration: .56, wave: 'triangle', gain: .035},
    {at: 4510, tone: 612, duration: .72, noise: true, gain: .021},
    {at: 6050, tone: 417, duration: .31, sweepTo: 310, wave: 'sine', gain: .018},
  ],
  art: () => stage('ceremony', part('ceremony-camera',
    backdrop() +
    part('spotlight', path('M157 0H227L279 167H105Z', '#e5c47a3c') +
      path('M170 0H214L252 167H132Z', '#f5da892e') +
      '<ellipse cx="192" cy="174" rx="97" ry="21" fill="#edc36538"/>') +
    part('confetti-left', confetti(12)) + part('confetti-right', confetti(268)) +
    nameboard + podium() + part('solo-winner',
      part('winner-pose', rachelGPodiumPose()) + part('winner-trophy', podiumTrophy())))),
  layers: time => {
    const reveal = ease(time, 1900, 2720);
    const camera = ease(time, 120, 3000);
    const fall = ease(time, 4550, 10020);
    const applause = ease(time, 4550, 5240) * (1 - ease(time, 8720, 10500));
    const nod = ease(time, 4700, 5270) * (1 - ease(time, 5510, 6120));
    return {
      'ceremony-camera': {transform: `translate(192 107) scale(${1 + .065 * camera}) translate(-192 -107)`},
      spotlight: {opacity: .16 + .84 * reveal},
      'winner-name': {opacity: reveal},
      'solo-winner': {opacity: reveal},
      'winner-pose': {transform: `${translate(173, 166 + 8 * (1 - reveal))} scale(1.02)`},
      'champion-face': {transform: `rotate(${Math.round(7 * nod)} 0 -59)`},
      'winner-trophy': {transform: `${translate(225, 135 - 7 * nod)} rotate(${Math.round(5 * nod)}) scale(.8)`},
      'trophy-glint': {opacity: .48 + .3 * Math.sin(time / 635)},
      'confetti-left': {transform: translate(13 * fall, -24 + 112 * fall), opacity: applause},
      'confetti-right': {transform: translate(-13 * fall, -33 + 117 * fall), opacity: applause},
    };
  },
};
