import { circuitBackdrop, path, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { driver, ease, part, pixelText, place, stage, translate } from './art.ts';
import type { RacerScene, SceneLayers } from './scene.ts';

const tent = path('M-21-10H18L24-6V7H20V10H-22V-7Z', '#163c4d') +
  path('M-20-7H18L22-4V6H18V8H-20Z', '#6aaf63') + rect(-17, -7, 35, 3, '#b3db80') +
  rect(-14, -8, 4, 17, '#e5c776') + rect(11, -8, 4, 17, '#e5c776') +
  rect(-20, 3, 41, 4, '#3b7d60');

const water = path('M-16-6H-13V-10H-8V-13H-1V-10H3V-5H6V10H-16ZM8-10H10V-14H16V-10H20V10H8Z', '#192e48') +
  path('M-14-6H-8V-10H-2V-6H3V8H-14ZM10-9H12V-12H15V-9H18V8H10Z', '#64bfdc') +
  rect(-13, -3, 14, 3, '#c3f2ed') + rect(11, -5, 5, 3, '#a1e6ed') + rect(-7, -12, 5, 2, '#ffdc77');

const rope = path('M-17-5H-12V-8H12V-5H17V5H12V8H-12V5H-17Z', '#594555') +
  path('M-15-4H-10V-6H10V-4H14V4H10V6H-10V4H-15ZM-9-2H9V2H-9Z', '#f0bb6f') +
  path('M-13-2H-10V-4H10V-2H13V2H10V4H-10V2H-13ZM-9-1H9V1H-9Z', '#ae754d') +
  path('M9 6H14V13H10V10H9Z', '#ffd08a');

function rucksack(body: string, light: string): string {
  return path('M-17-8H-13V-17H-8V-21H9V-17H13V-8H17V12H13V16H-13V12H-17Z', '#222842') +
    path('M-14-7H-10V-15H-6V-18H7V-15H10V-8H14V11H10V14H-10V11H-14Z', body) +
    path('M-11-7V-14H-7V-16H7V-14H10V-6H-11Z', light) +
    rect(-11, 5, 22, 7, light) + rect(-10, -7, 3, 18, '#483e4b') + rect(7, -7, 3, 18, '#483e4b') +
    rect(-11, 0, 5, 3, '#ffeea0') + rect(6, 0, 5, 3, '#ffeea0') +
    rect(-5, -24, 11, 3, '#43384a') + rect(-5, -23, 3, 5, '#43384a') + rect(4, -23, 2, 5, '#43384a');
}

const cargo = [
  {name: 'tent', art: tent, start: [57, 155], roof: [193, 93], begin: 360, land: 1630, drop: 2},
  {name: 'water', art: water, start: [81, 175], roof: [248, 91], begin: 1820, land: 3090, drop: 2},
  {name: 'rope', art: rope, start: [56, 172], roof: [225, 86], begin: 3310, land: 4510, drop: 2},
  {name: 'trail-pack', art: rucksack('#aa694e', '#ec9e66'), start: [98, 161], roof: [201, 71], begin: 4570, land: 5870, drop: 2},
  {name: 'bedroll', art: tent, start: [49, 144], roof: [239, 67], begin: 6010, land: 6990, drop: 3},
] as const;

function tyre(): string {
  return path('M-17-10H-12V-15H11V-11H17V11H11V16H-11V12H-17Z', '#111832') +
    rect(-10, -10, 20, 20, '#597894') + rect(-8, -8, 16, 16, '#a0bbc7') +
    rect(-3, -10, 6, 20, '#263c56') + rect(-10, -3, 20, 6, '#263c56') + rect(-3, -3, 6, 6, '#eaf5da');
}

function wagon(): string {
  const colour = racerById('paul-a').color;
  return path('M109 145H120V132H145L170 103H251L278 127H311L344 143V169H336V178H116V171H109Z', '#172744') +
    path('M114 145H126V135H150L174 107H248L273 132H311L340 146V169H329V174H120V168H114Z', colour) +
    path('M120 160H340V170H327V175H122Z', '#285987') +
    path('M125 143H337V146H125ZM162 127L175 110H245L265 128H253L240 114H181L169 130Z', '#9ce1e2') +
    path('M157 133L178 111H245L266 132Z', '#213954') +
    path('M163 129L180 113H205V129ZM212 113H244L257 129H212Z', '#58a0be') +
    rect(187, 116, 11, 3, '#a4e4e4') + path('M231 114H242L251 122H235Z', '#a4e4e4') +
    rect(205, 135, 2, 28, '#1d466b') + rect(249, 137, 11, 3, '#163554') +
    rect(330, 149, 10, 6, '#fff3b0') + rect(113, 149, 9, 6, '#ef6778') +
    rect(205, 148, 24, 16, '#fff1c1') + pixelText('02', 209, 159, 11, '#183754') +
    path('M166 100H259V104H252V108H245V104H180V108H173V104H166Z', '#19253c');
}

const equipment = cargo.map(item => part(item.name, item.art)).join('');
const dust = path('M-31 1H-23V-3H-16V-8H-3V-12H9V-8H16V-4H24V0H31V4H-31Z', '#b6bec7') +
  path('M-25 2H-12V-2H-5V-6H7V-4H14V0H23V3H-25Z', '#e4ddb8');

export const paulScene: RacerScene = {
  id: 'paul-a',
  scoreBreak: {beat: 1},
  location: 'STARTING GRID',
  duration: 13400,
  recap: 'Paul A loads camping gear onto his racing wagon. The engine strains under the weight, and Paul adds one more rucksack.',
  outcome: {code: 'DNF', detail: 'Power-to-weight ratio approaching zero.'},
  beats: [
    {at: 0, still: 1530, label: 'Paul’s just finishing his packing.'},
    {at: 3600, still: 6860, label: 'Only the essentials, apparently.'},
    {at: 7240, still: 8450, label: 'That engine is giving it everything.'},
    {at: 10170, still: 11820, label: 'He remembered one more rucksack.'},
  ],
  cues: [
    {at: 0, tone: 168, duration: .22, sweepTo: 70, wave: 'triangle'},
    ...cargo.map(item => ({at: item.land, tone: 120 - item.drop * 15, duration: .12, wave: 'triangle' as const})),
    {at: 7360, tone: 63, duration: .82, sweepTo: 118, wave: 'sawtooth', gain: .033},
    {at: 8240, tone: 80, duration: 1.07, sweepTo: 149, wave: 'sawtooth', gain: .034},
    {at: 9370, tone: 92, duration: .46, sweepTo: 47, wave: 'sawtooth', gain: .03},
    {at: 10280, tone: 523, duration: .22, sweepTo: 740, wave: 'triangle'},
    {at: 11420, tone: 105, duration: .38, sweepTo: 47, wave: 'triangle', gain: .046},
    {at: 11465, tone: 370, duration: .39, noise: true, gain: .03},
    {at: 12175, tone: 233, duration: .21, sweepTo: 165, wave: 'triangle'},
  ],
  art: () => stage('paul-a', circuitBackdrop() +
    path('M102 190H341L352 196H101Z', '#1c2742') +
    part('exhaust', path('M-26-8H-18V-12H-7V-15H3V-10H11V-5H17V2H-26Z', '#8197b0') +
      rect(-22, -6, 16, 5, '#b4ccd3') + rect(-10, -11, 10, 4, '#b4ccd3')) +
    part('wagon', wagon()) +
    place(part('rear-wheel', tyre()), 'translate(149 178)') +
    place(part('front-wheel', tyre()), 'translate(307 178)') +
    part('grounded-sill', path('M116 176H338V190H330V198H119V192H116Z', '#285987') +
      rect(121, 177, 209, 4, '#397eca') + rect(121, 193, 207, 4, '#1d3e66')) +
    part('chassis-dust', dust) +
    part('paul', driver('paul-a', '#326fc6')) + equipment +
    part('last-rucksack', rucksack('#b8494d', '#ef8768'))),
  layers: time => {
    const effort = ease(time, 7330, 7670) * (1 - ease(time, 9600, 9900));
    const compression = cargo.reduce((drop, item) => drop + item.drop * ease(time, item.land - 70, item.land + 290), 0);
    const lastPack = ease(time, 10290, 11420);
    const bottom = ease(time, 11410, 11710);
    const nudge = Math.sin(time / 72) * effort;
    const drop = Math.round(compression + 10 * bottom + nudge);
    const spin = Math.floor((time - 7350) / 74) * 90;
    const smoke = Math.max(0, time - 7400) % 1050 / 1050;
    const dustLife = ease(time, 11420, 11570) * (1 - ease(time, 11770, 12500));
    const reach = Math.sin(time / 170) * (1 - ease(time, 6810, 7200));
    const loadedCargo: SceneLayers = Object.fromEntries(cargo.map(item => {
      const progress = ease(time, item.begin, item.land);
      const x = item.start[0] + (item.roof[0] - item.start[0] + 2 * nudge) * progress;
      const y = item.start[1] + (item.roof[1] - item.start[1] + drop) * progress - 32 * Math.sin(progress * Math.PI);
      return [item.name, {transform: `${translate(x, y)} rotate(${Math.round(-19 * Math.sin(progress * Math.PI))})`}];
    }));
    return {
      ...loadedCargo,
      wagon: {transform: translate(nudge * 2, drop)},
      'rear-wheel': {transform: `rotate(${effort > .12 ? spin : 0})`},
      'front-wheel': {transform: `rotate(${effort > .12 ? spin : 0})`},
      'grounded-sill': {opacity: bottom},
      paul: {transform: translate(76 + 11 * reach + 16 * lastPack, 188 - Math.abs(reach) * 3)},
      'leg-left': {transform: `rotate(${Math.round(12 * reach)})`},
      'leg-right': {transform: `rotate(${Math.round(-12 * reach)})`},
      'driver-arm': {transform: `rotate(${Math.round(-38 - 39 * reach - 19 * Math.sin(lastPack * Math.PI))})`},
      exhaust: {transform: `${translate(112 - 68 * smoke, 172 - 36 * smoke)} scale(${.45 + .57 * smoke})`, opacity: effort * (1 - smoke)},
      'last-rucksack': {
        transform: `${translate(75 + 154 * lastPack, 151 + (42 + drop - 151) * lastPack - 30 * Math.sin(lastPack * Math.PI))} scale(1.24)`,
        opacity: time >= 10170 ? 1 : 0,
      },
      'chassis-dust': {transform: `translate(226 194) scale(${1 + 2.2 * bottom} 1)`, opacity: .72 * dustLife},
    };
  },
};
