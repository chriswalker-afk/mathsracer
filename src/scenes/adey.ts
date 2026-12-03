import { palm, path, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { ease, part, place, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

function parkingLot(): string {
  const gravel = Array.from({length: 78}, (_, i) => rect((i * 67 + 23) % 384, 43 + (i * 31) % 172,
    2 + i % 3, 1, i % 2 ? '#65718a' : '#474e66')).join('');
  const bays = Array.from({length: 8}, (_, i) => {
    const x = 10 + i * 51;
    return path(`M${x} 53h4l26 70h-4z`, '#b5c0c9') + rect(x, 51, 17, 3, '#f2dc93');
  }).join('');
  const fence = Array.from({length: 18}, (_, i) => rect(i * 23, 11, 2, 18, '#45756d')).join('');
  const curb = Array.from({length: 24}, (_, i) => rect(i * 16, 33, 15, 6, i % 2 ? '#eacc80' : '#fff2ba')).join('');
  return rect(0, 0, 384, 216, '#545d75') + gravel +
    rect(0, 0, 384, 19, '#36827e') + rect(0, 7, 384, 12, '#326c6c') +
    rect(0, 18, 384, 11, '#24535e') + fence + rect(0, 15, 384, 2, '#60a088') +
    rect(0, 29, 384, 17, '#9b9c97') + curb + rect(0, 42, 384, 4, '#3f4b62') +
    bays + rect(0, 122, 384, 2, '#8a96ac') +
    path('M0 190H384V193H0ZM20 166H47V158L62 174 47 187V178H20Z', '#969eb0') +
    Array.from({length: 14}, (_, i) => rect(i * 30 + 2, 203, 16, 2, '#9da5b8')).join('') +
    path('M307 194H335V184L355 199 335 213V204H307Z', '#c1ccce') +
    palm(19, 3, 1.15) + palm(347, 0, 1.1) +
    rect(48, 9, 4, 32, '#182747') + rect(28, 3, 42, 24, '#172447') +
    rect(30, 5, 38, 20, '#2b78a4') + path('M38 8H48V15H42V21H38ZM42 10V13H45V10ZM51 12H57V9L64 15 57 20V17H51Z', '#fff4d1') +
    rect(313, 42, 38, 5, '#f3964d') + rect(315, 43, 33, 2, '#ffe1a5');
}

function parkedCar(colour: string, light: string, shadow: string, number: string): string {
  return path('M-39-12H-34V-20H31V-16H41V18H33V22H-36V18H-43V-7H-39Z', '#202845') +
    path('M-26-18H-16V-13H-26ZM17-18H27V-13H17ZM-26 14H-16V19H-26ZM17 14H27V19H17Z', '#10172b') +
    path('M-36-11H-30V-15H31V-11H38V12H32V16H-31V12H-37Z', colour) +
    path('M-34-8H34V-4H-34ZM-34 10H34V14H-34Z', shadow) +
    path('M-23-12H16L23-7V8L16 12H-23L-28 7V-7Z', '#152540') +
    path('M-22-10H-15V10H-22L-26 5V-5ZM10-10H16L20-6V7L16 10H10Z', '#87bfda') +
    rect(-12, -9, 20, 18, colour) + rect(-10, -9, 17, 2, light) +
    rect(-11, -5, 17, 11, '#f9f0c8') +
    `<text x="-2" y="3" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" fill="#1a2946">${number}</text>` +
    rect(27, -7, 7, 14, light) + rect(34, -9, 4, 5, '#fff4b7') + rect(34, 6, 4, 5, '#fff4b7') +
    rect(-37, -9, 4, 5, '#f9585e') + rect(-37, 6, 4, 5, '#f9585e');
}

function mobilityScooter(): string {
  return path('M-17 8H14V12H-16L-20 10Z', '#25304b') +
    rect(-15, 3, 30, 5, '#9b4c25') + rect(-14, 1, 26, 4, '#ffd35c') +
    rect(-14, 6, 7, 7, '#111729') + rect(8, 5, 7, 7, '#111729') +
    rect(-12, 8, 3, 3, '#a9b9be') + rect(10, 7, 3, 3, '#a9b9be') +
    rect(-9, -5, 5, 10, '#81483a') + path('M-16-13H-11V-8H-3V-1H-16Z', '#192d4c') +
    path('M-3-13H4V-5H0V1H-8V-5Z', '#a05bc1') + rect(-1, -21, 7, 8, '#e2a264') +
    path('M-3-22H6V-20H8V-17H-4V-19H-3Z', '#fff2be') +
    path('M0-12H5V-5H11V-3H2Z', '#efb789') +
    rect(10, -8, 2, 11, '#223b56') + rect(5, -10, 8, 3, '#273654') +
    path('M13-5H20V1H17V3H13Z', '#713d30') + rect(14, -4, 6, 4, '#e9aa65') +
    rect(15, -3, 1, 3, '#985932') + rect(18, -3, 1, 3, '#985932');
}

const colour = racerById('adey').color;

export const adeyScene: RacerScene = {
  id: 'adey',
  scoreBreak: {beat: 0},
  location: 'CAR PARK',
  duration: 12500,
  recap: 'Adey tries to manoeuvre through a packed car park. He stops with one space left, just in time for a scooter to take it.',
  outcome: {code: 'DNF', detail: 'Still attempting to leave the car park.'},
  beats: [
    {at: 0, still: 1200, label: 'We’ve found Adey in the car park.'},
    {at: 2650, still: 5050, label: 'That gap looked bigger a second ago.'},
    {at: 5400, still: 7450, label: 'Just a little more room…'},
    {at: 8980, still: 9340, label: 'There’s one space left.'},
    {at: 10910, still: 11380, label: 'A scooter takes the last space.'},
  ],
  cues: [
    {at: 0, tone: 145, duration: .21, sweepTo: 72, wave: 'sawtooth'},
    {at: 2650, tone: 81, duration: .65, sweepTo: 105, wave: 'triangle'},
    {at: 4210, tone: 102, duration: .35, sweepTo: 63, wave: 'triangle'},
    ...[5470, 6180, 6780, 7260, 7620, 7940, 8240, 8470, 8650, 8810].map((at, i) =>
      ({at, tone: i < 4 ? 740 : 988, duration: .075, wave: 'square' as const, gain: .022})),
    {at: 9730, tone: 217, duration: .58, sweepTo: 331, wave: 'triangle', gain: .026},
    {at: 10910, tone: 494, duration: .12, wave: 'square', gain: .02},
    {at: 11270, tone: 349, duration: .18, wave: 'triangle'},
    {at: 11500, tone: 262, duration: .31, wave: 'triangle'},
  ],
  art: () => stage('adey', part('camera', parkingLot() +
    place(parkedCar('#e5a744', '#ffde8d', '#a86738', '07'), 'translate(327 65) rotate(68)') +
    part('north-car', parkedCar('#5c87df', '#b5e1ff', '#45598f', '04')) +
    part('left-car', parkedCar('#e35356', '#ffa788', '#9e4053', '01')) +
    part('right-car', parkedCar('#b86de2', '#e7a7f2', '#704fa5', '05')) +
    part('adey-car', parkedCar(colour, '#b0f16e', '#3c864b', '02') +
      part('brake-lights', rect(-38, -9, 4, 6, '#ff8a77') + rect(-38, 8, 4, 6, '#ff8a77'))) +
    part('parking-sensors', path('M0-10H3V-5H6V5H3V10H0V5H3V-5H0ZM6-14H9V-9H12V9H9V14H6V9H9V-9H6Z', '#ffe57a') +
      path('M13-18H16V-13H19V13H16V18H13V13H16V-13H13Z', '#ffa85e')) +
    part('scooter', mobilityScooter()))),
  layers: time => {
    const left = ease(time, 2350, 4360);
    const right = ease(time, 3040, 5300);
    const north = ease(time, 3500, 5120);
    const wiggle = ease(time, 5370, 5800) * (1 - ease(time, 8710, 8980));
    const angle = Math.sin((time - 5370) / 215) * wiggle;
    const brake = ease(time, 8790, 8990) * (1 - ease(time, 9680, 10160));
    const scooter = ease(time, 9680, 10910);
    const stop = ease(time, 10770, 10910) * (1 - ease(time, 10910, 11140));
    const pan = ease(time, 490, 2700);
    const tighten = ease(time, 10030, 10910);
    return {
      camera: {transform: `${translate(-2 - 6 * pan - 8 * tighten, -1 - 6 * tighten)} scale(${1.03 + .04 * tighten})`},
      'north-car': {transform: `${translate(255 - 61 * north, -37 + 108 * north)} rotate(${Math.round(67 - 55 * north)})`},
      'left-car': {transform: `${translate(-56 + 165 * left, 162 - 26 * left)} rotate(${Math.round(5 - 8 * left)})`},
      'right-car': {transform: `${translate(431 - 151 * right, 136 - 27 * right)} rotate(${Math.round(-3 + 12 * right)})`},
      'adey-car': {transform: `${translate(190 + 10 * angle, 122 - 6 * angle)} rotate(${Math.round(-30 + 4 * angle)})`},
      'brake-lights': {opacity: brake},
      'parking-sensors': {
        transform: `${translate(226 + 8 * angle, 101 - 6 * angle)} rotate(-28)`,
        opacity: Math.round(wiggle * (0.62 + .31 * Math.sin(time / 78)) * 100) / 100,
      },
      scooter: {
        transform: `${translate(358 - 115 * scooter, 244 - 97 * scooter + 2 * stop)} rotate(${Math.round(-6 - 11 * scooter + 4 * stop)}) scale(${1.1 + .035 * stop} ${1.1 - .055 * stop})`,
        opacity: time >= 9680 ? 1 : 0,
      },
    };
  },
};
