import { path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { driver, ease, laneDashes, openTrack, part, pixelText, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const colour = racerById('stephen').color;
const scale = 1.38;
const stoppedAt = 7900;

function rocketPosition(time: number) {
  const rattle = ease(time, 980, 1780) * (1 - ease(time, 6290, 7100));
  return {
    x: 52 + 130 * ease(time, 0, stoppedAt),
    y: 142 + Math.sin(time / 55) * 2.5 * rattle + 7 * ease(time, 6800, stoppedAt),
  };
}

interface LoosePart {
  readonly release: number;
  readonly land: number;
  readonly mount: readonly [number, number];
  readonly drift: readonly [number, number];
  readonly lift: number;
  readonly turn: number;
  readonly wheel?: boolean;
}

function loosePart(time: number, piece: LoosePart) {
  const ridingTime = Math.min(time, piece.release);
  const {x, y} = rocketPosition(ridingTime);
  const flight = ease(time, piece.release, piece.land);
  const [mountX, mountY] = piece.mount;
  const [driftX, driftY] = piece.drift;
  const spin = (piece.wheel ? ridingTime / 8 : 0) + piece.turn * flight;
  const arc = piece.lift * Math.sin(Math.PI * flight);
  return {
    transform: `${translate(x + mountX + driftX * flight, y + mountY + driftY * flight - arc)} rotate(${Math.round(spin)}) scale(${scale})`,
    'data-detached': String(time >= piece.release),
  };
}

const wing: LoosePart = {release: 2480, land: 3720, mount: [8, 23], drift: [-44, 27], lift: 14, turn: -74};
const bonnet: LoosePart = {release: 4060, land: 5990, mount: [87, 24], drift: [35, 19], lift: 46, turn: -38};
const front: LoosePart = {release: 5680, land: 7960, mount: [102, 44], drift: [76, 4], lift: 16, turn: 440, wheel: true};
const rear: LoosePart = {release: 6780, land: 8040, mount: [26, 44], drift: [-86, 3], lift: 11, turn: -290, wheel: true};

function chassis(): string {
  return path('M0 29H5V22H17V18H27L37 5H60L70 15H83V22H92V29H86V36H4V33H0Z', '#12152f') +
    path('M4 25H18V20H29L40 8H58L68 18H76V23H88V28H84V32H7V29H4Z', colour) +
    path('M7 28H86V31H80V34H12V32H7Z', '#4c3061') +
    path('M30 20L40 9H58L66 18H70V21Z', '#c9a8e9') +
    path('M35 18L42 11H48V18ZM51 11H58L63 18H51Z', '#20385f') +
    rect(42, 12, 5, 2, '#a6def9') + rect(52, 12, 4, 2, '#a6def9') +
    path('M65 17H81V20H86V26H63V21H65Z', '#242b43') +
    rect(68, 17, 10, 3, '#7e8799') + rect(69, 21, 2, 5, '#b4b7be') + rect(75, 21, 2, 4, '#9da2af') +
    rect(3, 27, 6, 3, '#e55254') + rect(37, 21, 14, 10, '#f4edcc') + pixelText('02', 39, 28, 7, '#202747') +
    path('M13 21H21V24H18V27H13V24H10V22H13ZM55 23H62V26H60V29H55V27H53V25H55Z', '#9f543f') +
    rect(17, 22, 4, 2, '#d78b53') + rect(57, 25, 4, 2, '#d78b53');
}

const rearWing = path('M-7 -5H13V0H8V7H2V0H-7Z', '#222741') +
  rect(-7, -5, 20, 3, '#ae79ea') + rect(6, -3, 5, 2, '#ba6747');
const bonnetPanel = path('M-1 -4H12L24 -1V5H20V8H-2V5H-4V1H-1Z', '#1a1b33') +
  path('M0 -3H13L22 0V4H-2V1H0Z', '#ad77e2') + rect(3, -2, 7, 3, '#aa5c43') + rect(18, 1, 5, 2, '#ffe5a5');
const tyre = path('M-9 -6H-6V-9H6V-6H9V6H6V9H-6V6H-9Z', '#141a31') +
  rect(-5, -5, 10, 10, '#8e93a8') + path('M-5 -1H5V1H-5ZM-1 -5H1V5H-1Z', '#d6d7de') + rect(-2, -2, 4, 4, '#394361');

export const stephenScene: RacerScene = {
  id: 'stephen',
  location: 'TURN ONE',
  duration: 11650,
  scoreBreak: {beat: 2},
  recap: 'On lap one, Stephen’s rear wing drops onto the track. The bonnet and both wheels come off, and the chassis slides to a stop. Stephen climbs out as the rest of the field carries on.',
  outcome: {code: 'DNF', detail: 'Car fell apart on lap one.'},
  beats: [
    {at: 0, still: 740, label: 'Stephen takes turn one.'},
    {at: 1450, still: 1980, label: 'The Rust Rocket has developed a rattle.'},
    {at: 2480, still: 3140, label: 'That was the rear wing.'},
    {at: 4060, still: 4810, label: 'There goes the bonnet.'},
    {at: 5680, still: 7020, label: 'The wheels are going their own way.'},
    {at: 8150, still: 9740, label: 'The car is in pieces. Stephen is out.'},
  ],
  cues: [
    {at: 280, tone: 113, sweepTo: 168, duration: .93, wave: 'sawtooth', gain: .021},
    {at: 1510, tone: 920, duration: .17, noise: true, gain: .018},
    {at: 1920, tone: 640, duration: .14, noise: true, gain: .022},
    {at: 2860, tone: 406, sweepTo: 265, duration: .2, wave: 'triangle'},
    {at: 4500, tone: 700, duration: .25, noise: true, gain: .028},
    {at: 5890, tone: 237, sweepTo: 178, duration: .26, wave: 'triangle'},
    {at: 6980, tone: 470, duration: .62, noise: true, gain: .031},
    {at: 7890, tone: 176, sweepTo: 81, duration: .38, wave: 'triangle'},
  ],
  art: () => stage('stephen', openTrack() + laneDashes() +
    part('rival-red', raceCar('#e73944', '#ff9a4c', '#99263c', '01')) +
    part('rival-gold', raceCar('#f1b82b', '#fff08a', '#b56b1b', '03')) +
    part('rust-flakes', rect(3, 7, 4, 3, '#d98a5d') + rect(16, 2, 4, 3, '#c57651') + rect(27, 15, 5, 3, '#dd9368')) +
    part('rocket', chassis()) + part('wing', rearWing) + part('bonnet', bonnetPanel) +
    part('front-wheel', tyre) + part('rear-wheel', tyre) +
    part('scrape', path('M0 11H10V8H16V10H29V13H16V15H1ZM16 5H22V7H16Z', '#ffb46a') + rect(9, 1, 4, 3, '#f0c798')) +
    part('steam', path('M0 11H6V6H11V2H21V5H27V9H19V14H10V17H1Z', '#c6d7dd')) +
    part('stephen', driver('stephen-side', colour, {facing: 'left'}))),
  layers: time => {
    const {x, y} = rocketPosition(time);
    const collapse = ease(time, 6790, 7740);
    const launch = ease(time, 0, 3690);
    const dust = ease(time, 4020, 4450) * (1 - ease(time, 5040, 5750));
    const scrape = ease(time, 6790, 7040) * (1 - ease(time, 7520, stoppedAt));
    const steam = ease(time, 7920, 8400) * (1 - ease(time, 10070, 10800));
    const step = ease(time, 8290, 9320);
    const stride = Math.round(27 * Math.sin(time / 82) * Math.sin(step * Math.PI));
    return {
      'rival-red': {transform: `${translate(194 + 202 * launch, 148)} scale(.86)`},
      'rival-gold': {transform: `${translate(282 + 125 * launch, 153)} scale(.84)`},
      rocket: {transform: `${translate(x, y)} scale(${scale}) rotate(${Math.round(collapse * 6)} 17 31)`, 'data-stopped': String(time >= stoppedAt)},
      wing: loosePart(time, wing),
      bonnet: loosePart(time, bonnet),
      'front-wheel': loosePart(time, front),
      'rear-wheel': loosePart(time, rear),
      'rust-flakes': {transform: translate(x + 39 - 30 * dust, 156 - 15 * dust), opacity: dust},
      scrape: {transform: translate(x + 41, 184), opacity: scrape},
      steam: {transform: translate(x + 100 + 9 * steam, 155 - 25 * ease(time, 7920, 10500)), opacity: .72 * steam},
      stephen: {transform: translate(x + 14 - 54 * step, 195), opacity: ease(time, 8250, 8960)},
      'leg-left': {transform: `rotate(${stride})`},
      'leg-right': {transform: `rotate(${-stride})`},
      'driver-arm': {transform: `rotate(${Math.round(-116 * ease(time, 9370, 10010))})`},
    };
  },
};
