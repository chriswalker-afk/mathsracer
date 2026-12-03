import { circuitBackdrop, path, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { driver, ease, part, place, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const cabin = 'M168 137L193 103H253L283 137Z';
const colour = racerById('asaf').color;
const suit = '#bd3156';

function aquaCar(): string {
  const tyres = [165, 307].map(x => place(
    path('M-16-10H-11V-15H10V-11H16V11H11V16H-10V11H-16Z', '#111933') +
    rect(-9, -9, 18, 18, '#7d9aad') + rect(-6, -6, 12, 12, '#c1dee2') +
    rect(-7, -2, 14, 4, '#406078') + rect(-2, -7, 4, 14, '#406078'),
    translate(x, 179))).join('');
  return '<defs><clipPath id="asaf-cabin">' + path(cabin, '#fff') + '</clipPath></defs>' +
    path('M124 184H349L358 190H117Z', '#24304b') +
    path('M125 151H136V141H155L185 95H259L293 136H334L349 150V179H336V185H137V179H125Z', '#132440') +
    path('M130 151H143V144H159L189 99H257L288 140H332L345 152V174H330V178H142V173H130Z', colour) +
    path('M132 164H346V176H329V181H140V176H131Z', '#137384') +
    path('M143 146H329V151H143ZM181 114L190 103H252L255 106H191Z', '#b0f3e5') +
    path(cabin, '#1b3a54') +
    path('M173 134L195 106H244L241 115H202L189 134Z', '#436985') +
    '<g clip-path="url(#asaf-cabin)">' +
    part('cabin-water', rect(164, 104, 125, 35, '#3ca9dc') + path('M164 107H178V110H203V106H226V110H253V105H287V112H164Z', '#a1f5ff') +
      rect(167, 124, 113, 15, '#276dba') + rect(175, 118, 44, 2, '#5ed9f4') + rect(223, 129, 57, 2, '#78e9f4')) +
    part('cabin-bubbles', rect(209, 113, 3, 3, '#ccfdff') + rect(218, 125, 2, 2, '#d4fdff') +
      rect(232, 119, 4, 3, '#8defef') + rect(260, 120, 3, 3, '#c4fbff') + rect(186, 127, 3, 3, '#aef5f8')) +
    '</g>' +
    path('M243 103H248L246 137H240ZM279 128L289 139H280Z', '#121e3b') +
    rect(249, 133, 22, 3, '#101d36') + path('M256 127H268V129H271V135H267V132H257V135H253V130H256Z', '#121e37') +
    path('M193 143H263V174H195L190 168V147Z', '#15324b') +
    rect(197, 150, 13, 18, '#2b4b66') + rect(242, 152, 14, 18, '#25475b') +
    place(part('door', path('M-65 0H0V29H-62L-68 24V5Z', '#111c38') +
      path('M-64 3H-3V23H-61L-65 21V6Z', colour) + rect(-59, 6, 53, 3, '#9feadf') +
      rect(-22, 11, 12, 3, '#1a3654') + rect(-58, 17, 52, 5, '#168790')), 'translate(263 143)') +
    rect(329, 149, 14, 7, '#fff7c3') + rect(130, 153, 10, 7, '#ff6b73') +
    rect(137, 170, 194, 4, '#4aafae') + tyres;
}

function gecko(colour: string): string {
  return path('M-17 4H-11V0H-6V-3H2V-6H11V-4H15V3H12V7H8V10H3V7H-2V9H-7V7H-13V6H-17Z', '#193752') +
    path('M-16 3H-10V-1H-5V-4H5V-7H12V-5H15V1H12V5H8V7H5V4H1V6H-3V4H-8V3H-13V5H-16Z', colour) +
    path('M-5 3H-1V7H-8V5H-5ZM5 3H9V7H14V9H7V7H4Z', '#c6ec80') +
    rect(6, -9, 5, 5, '#c9f77d') + rect(8, -8, 2, 3, '#122641') +
    rect(11, -4, 2, 2, '#e3ffc0') + rect(10, 1, 4, 1, '#356340');
}

function tide(): string {
  return path('M-119 19H-100V13H-86V5H-70V-7H-55V-16H-38V-24H-13V-18H4V-7H13V-2H26V6H55V12H87V26H-119Z', '#2366bf') +
    path('M-119 15H-99V11H-85V3H-70V-8H-54V-17H-38V-24H-13V-17H2V-8H12V-2H24V5H54V10H87V18H45V14H19V10H6V3H-3V-3H-17V-9H-35V-6H-46V2H-63V8H-81V15H-99V20H-119Z', '#51cff0') +
    path('M-100 10H-85V2H-70V-9H-54V-18H-37V-25H-12V-22H-2V-16H-18V-19H-35V-13H-48V-5H-61V4H-79V12H-100Z', '#dffbff') +
    path('M-55 12H-38V4H-24V1H-14V5H-26V9H-34V15H-55ZM13 14H35V17H13ZM57 17H84V19H57Z', '#95ecff');
}

function phoneArm(): string {
  const messages = Array.from({length: 5}, (_, index) => {
    const y = -13 + 6 * index;
    return rect(-4, y, 8, 4, '#315971') + rect(-3, y + 1, 2, 2, '#6fe3ca') +
      rect(0, y + 1, 3, 1, '#cef9ee');
  }).join('');
  const phone = path('M-6-14H6L8-12V12L6 14H-6L-8 12V-12Z', '#18243a') +
    path('M-5-12H5L6-11V11H-6V-11Z', '#85c7d7') + rect(-5, -9, 10, 18, '#18354b') +
    '<defs><clipPath id="asaf-phone-display">' + rect(-5, -9, 10, 18, '#fff') + '</clipPath></defs>' +
    '<g clip-path="url(#asaf-phone-display)">' + part('phone-feed', messages) + '</g>' +
    rect(-2, -11, 4, 1, '#254c67') + rect(-2, 10, 4, 1, '#d4f9e8') +
    path('M-9 3H-6V6H-4V9H-6V12H-10V6Z', '#d18b68') +
    part('phone-thumb', path('M7 6H5V4H3V2H6V3H8L10 6V10H7Z', '#f5bd92') + rect(4, 3, 2, 1, '#ffe2b4'));
  return path('M-4-3H3L8 4H14L17 0H23V6L18 11H8L1 7H-2Z', '#25233d') +
    path('M-2 0H3L7 6H13V9H8L2 5H0Z', suit) + rect(15, 3, 6, 5, '#d99471') +
    place(part('phone', phone), 'translate(22 -6) rotate(7)');
}

const freeArm = path('M-1-4H7L16-2H28L35-5H42L46-2V4H38L30 7H16L8 5H-1Z', '#302740') +
  path('M1-2H7L17 1H32V4H16L7 3H1Z', suit) + rect(36, -3, 8, 5, '#e6a982');

export const asafScene: RacerScene = {
  id: 'asaf',
  scoreBreak: {beat: 1},
  location: 'STARTING GRID',
  duration: 12700,
  recap: 'Asaf scrolls on his phone as he opens the car door with his free hand. He lifts the phone above the wave that spills onto the grid. A gecko climbs behind the wheel and honks, and Asaf keeps scrolling.',
  outcome: {code: 'DNF', detail: 'Still scrolling when the gecko took over.'},
  beats: [
    {at: 0, still: 1950, label: 'Asaf is busy on his phone.'},
    {at: 3100, still: 4270, label: 'That is a lot of water.'},
    {at: 5950, still: 7780, label: 'Asaf keeps scrolling. The dashboard is moving.'},
    {at: 9450, still: 10660, label: 'The gecko honks. Asaf keeps scrolling.'},
  ],
  cues: [
    {at: 0, tone: 184, duration: .19, sweepTo: 65, wave: 'sawtooth'},
    {at: 525, tone: 866, duration: .08, sweepTo: 1050, wave: 'sine', gain: .021},
    {at: 1865, tone: 1020, duration: .08, sweepTo: 820, wave: 'sine', gain: .018},
    {at: 3190, tone: 123, duration: .12, wave: 'triangle'},
    {at: 3400, tone: 1550, duration: 1.25, noise: true, gain: .064},
    {at: 3510, tone: 392, duration: .8, sweepTo: 77, wave: 'sine', gain: .041},
    {at: 4510, tone: 630, duration: .69, noise: true, gain: .048},
    {at: 5610, tone: 230, duration: .22, sweepTo: 419, wave: 'sine'},
    {at: 6350, tone: 978, duration: .115, sweepTo: 664, wave: 'triangle'},
    {at: 7290, tone: 1046, duration: .115, sweepTo: 784, wave: 'triangle'},
    {at: 8190, tone: 783, duration: .14, sweepTo: 988, wave: 'triangle'},
    {at: 10230, tone: 392, duration: .39, wave: 'square', gain: .042},
    {at: 10480, tone: 330, duration: .43, wave: 'sawtooth', gain: .027},
    {at: 11070, tone: 392, duration: .23, wave: 'square', gain: .034},
    {at: 11640, tone: 294, duration: .28, sweepTo: 196, wave: 'triangle'},
  ],
  art: () => stage('asaf', part('camera', circuitBackdrop() +
    part('puddle', path('M13 193H44V187H90V182H171V187H212V191H251V203H222V209H100V207H55V202H13Z', '#2e7eb4') +
      path('M37 194H108V191H152V194H193V198H162V201H87V198H37ZM172 204H218V206H172Z', '#72deec')) +
    aquaCar() +
    part('gecko-left', gecko('#8ecf5b')) + part('gecko-right', gecko('#a8e959')) +
    part('driver', part('door-hand', freeArm) + driver('asaf', suit, {headTilt: 13, nearArm: phoneArm()})) + part('wave', tide()) +
    part('spray', Array.from({length: 17}, (_, i) => rect((i * 41) % 163, (i * 19) % 51, 2 + i % 4, 2 + i % 5, i % 2 ? '#e5fcff' : '#78d9ec')).join('')) +
    part('gecko-driver', gecko('#b3ed67')) +
    part('horn', path('M-3-1H1V-7H5V-11H9V-7H5V-2H1V1H-3ZM4 3H17V6H4ZM1 9H5V11H10V14H5V12H1Z', '#fff099')))),
  layers: time => {
    const walk = ease(time, 140, 2630);
    const reach = ease(time, 2930, 3430);
    const retreat = ease(time, 3460, 4870);
    const open = ease(time, 3160, 3720);
    const wave = ease(time, 3300, 4670);
    const draining = ease(time, 4370, 5940);
    const geckos = ease(time, 5950, 8100);
    const seat = ease(time, 8650, 10140);
    const closeUp = 1 - ease(time, 2730, 3170);
    const protect = ease(time, 3330, 3970) * (1 - ease(time, 4800, 5580));
    const swipeTime = time % 1340;
    const swipe = ease(swipeTime, 420, 740);
    const thumb = swipe * (1 - ease(swipeTime, 800, 1040));
    const stride = Math.sin((time - 140) / 75) * ((time > 140 && time < 2630) || (time > 3460 && time < 4870) ? 1 : 0);
    const horn = (time >= 10230 && time < 10910) || (time >= 11070 && time < 11510);
    const tideVisible = time >= 3310 && time < 5900;
    return {
      camera: {transform: `${translate(-(76 + 45 * walk) * closeUp, -154 * closeUp)} scale(${1 + 1.16 * closeUp})`},
      'cabin-water': {transform: `translate(0 139) scale(1 ${1 - .91 * draining}) translate(0 -139)`},
      'cabin-bubbles': {transform: translate(0, -Math.floor(time / 155) % 9), opacity: 1 - draining},
      door: {transform: `rotate(${Math.round(-24 * open)}) scale(${1 - .28 * open} 1)`},
      driver: {transform: `${translate(103 + 36 * walk + 64 * reach - 88 * retreat, 181 - Math.abs(stride) * 3)} rotate(${Math.round(-9 * protect)})`},
      'leg-left': {transform: `rotate(${Math.round(20 * stride)})`},
      'leg-right': {transform: `rotate(${Math.round(-22 * stride)})`},
      'driver-arm': {transform: `rotate(${Math.round(-34 * protect + 3 * Math.sin(time / 215))})`},
      'door-hand': {transform: `translate(-8 -28) scale(${.18 + .82 * reach} 1)`, opacity: reach * (1 - retreat)},
      phone: {transform: `rotate(${Math.round(9 * protect + 4 * thumb)})`},
      'phone-feed': {transform: translate(0, -6 * swipe)},
      'phone-thumb': {transform: translate(0, -5 * thumb)},
      puddle: {transform: `translate(218 203) scale(${.12 + .88 * wave} ${.34 + .66 * draining}) translate(-218 -203)`, opacity: wave},
      wave: {
        transform: `${translate(198 - 91 * wave, 160 + 28 * draining)} scale(${.2 + 1.04 * wave} ${(.22 + 1.13 * wave) * (1 - .91 * draining)})`,
        opacity: tideVisible ? 1 - .7 * draining : 0,
      },
      spray: {transform: `${translate(123 - 64 * wave, 132 - 31 * wave + 59 * draining)} rotate(-7)`, opacity: tideVisible ? .95 - draining * .9 : 0},
      'gecko-left': {transform: `${translate(245 - 50 * geckos, 142 + 5 * Math.sin(time / 190) * (1 - geckos))} scale(-.76 .76)`, opacity: ease(time, 5930, 6220)},
      'gecko-right': {transform: `${translate(248 + 42 * geckos, 145 - 14 * geckos + 2 * Math.sin(time / 160))} scale(.76)`, opacity: ease(time, 6190, 6550)},
      'gecko-driver': {transform: `${translate(198 + 61 * seat, 155 - 30 * seat - (horn ? 2 : 0))} scale(1.1)`, opacity: ease(time, 6850, 7350)},
      horn: {transform: 'translate(350 132) scale(1.55)', opacity: horn ? 1 : 0},
    };
  },
};
