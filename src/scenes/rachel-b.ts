import { palm, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { ease, part, pixelText, place, sceneHead, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

function serviceBay(): string {
  const door = Array.from({length: 8}, (_, i) => rect(11, 43 + i * 10, 202, 2, '#3e5975')).join('');
  const pegboard = Array.from({length: 63}, (_, i) => rect(229 + (i % 9) * 6, 47 + Math.floor(i / 9) * 6, 1, 1, '#98775e')).join('');
  return rect(0, 0, 384, 216, '#233b58') +
    rect(0, 21, 384, 130, '#536983') + rect(0, 22, 384, 13, '#667c8f') +
    rect(12, 42, 201, 105, '#244565') + door +
    rect(30, 54, 164, 39, '#3a8cb9') + rect(30, 76, 164, 17, '#90cad3') +
    path('M30 89L68 65 84 65 103 81 120 72 144 88 166 71 194 83V94H30Z', '#497d91') +
    rect(26, 91, 172, 5, '#173a5a') + rect(84, 54, 3, 37, '#284c69') + rect(140, 54, 3, 37, '#284c69') +
    palm(173, 65, .7) + rect(25, 53, 172, 2, '#a8d3df') +
    rect(0, 102, 214, 10, '#adcbd2') + rect(0, 113, 215, 3, '#2b4d69') +
    rect(4, 38, 11, 115, '#213b59') + rect(207, 38, 7, 115, '#132d4c') +
    rect(0, 149, 384, 67, '#596779') + rect(0, 151, 384, 5, '#99a8b1') +
    path('M15 216L64 149H67L20 216ZM142 216L160 149H163L147 216ZM271 216L252 149H255L276 216Z', '#415165') +
    path('M0 193H384V196H0Z', '#3e4c65') + path('M7 213L181 213 180 209H10ZM223 213H378V209H221Z', '#af9c74') +
    rect(0, 0, 384, 19, '#17243f') + rect(0, 18, 384, 5, '#415c7b') +
    rect(44, 8, 108, 7, '#56708b') + rect(46, 10, 104, 4, '#dbf4df') +
    rect(251, 8, 83, 7, '#56708b') + rect(253, 10, 79, 4, '#dbf4df') +
    rect(220, 42, 68, 55, '#362f42') + rect(223, 45, 62, 49, '#a48769') + pegboard +
    path('M233 51H239V55H237V65H240V69H232V65H234V55H233ZM247 55H250V76H254V81H243V76H247ZM272 51H279V56H277V74H274V56H272Z', '#dce2d0') +
    path('M221 169H380V180H372V203H355V181H239V203H226V179H221Z', '#293c54') +
    rect(219, 158, 162, 13, '#20324e') + rect(221, 156, 161, 5, '#e1ba75') +
    rect(224, 161, 152, 6, '#a87853') + rect(243, 178, 107, 16, '#3c5670');
}

const colour = racerById('rachel-b').color;
const waitingCar = '<defs><clipPath id="rachel-window">' + path('M77 152L94 134H124L143 152Z', '#fff') + '</clipPath></defs>' +
  place(raceCar(colour, '#96d6ff', '#274b8e', '02'), 'translate(14 113) scale(2.07)') +
  '<g clip-path="url(#rachel-window)">' +
  path('M94 152V147L102 141H112L118 147H125V152Z', '#315696') +
  sceneHead('rachel-b', 98, 133, 20) +
  path('M118 147H127V150H121V153H118ZM119 134L129 151H126L116 134Z', '#a7cbd16b') + '</g>';

function mechanic(): string {
  return path('M-21 1H22V5H-21Z', '#26344f') +
    path('M-13-22H15L13-6H18V0H3V-8H-1V0H-18V-6H-12Z', '#202c48') +
    path('M-15-40H12L17-34V-20H-15Z', '#a97855') + rect(-11, -37, 21, 16, '#daab60') +
    path('M-11-34H-7V-28H7V-34H11V-20H-11Z', '#47778a') + rect(-8, -25, 15, 3, '#31566e') +
    part('mechanic-head', path('M-10-52H9V-49H12V-36H7V-33H-8L-12-39V-48H-10Z', '#9b634e') +
      path('M-9-50H9V-39H6V-35H-7V-39H-9Z', '#e0a67b') +
      path('M-12-54H1V-56H10V-52H13V-48H-12Z', '#395d7a') + rect(-11, -54, 18, 2, '#759aab') +
      rect(3, -45, 3, 2, '#1a314e') +
      part('beard', path('M-10 0H-5V4H7V1H12V14H9V21H4V25H-2V22H-7V17H-10Z', '#f1d7b0') +
        path('M-7 2H-3V10H0V20H-3V16H-6ZM3 5H7V17H4Z', '#bfa996'))) +
    part('tool-arm', path('M10-36H16L24-29H29V-23H21L15-27H10Z', '#ba8759') +
      rect(24, -29, 6, 5, '#ecb88b'));
}

function monitor(): string {
  return rect(268, 83, 108, 64, '#1d314d') + rect(271, 85, 102, 57, '#819ba7') +
    rect(275, 90, 94, 45, '#142d48') + rect(283, 137, 4, 2, '#cbe8ba') +
    rect(318, 144, 9, 11, '#1b344e') + rect(309, 152, 28, 4, '#263b50') +
    pixelText('PARTS', 280, 100, 8, '#99cad1') +
    part('june-eta', pixelText('ETA 04 JUN', 280, 121, 11, '#e5f5a8')) +
    part('october-eta', pixelText('ETA 17 OCT', 280, 121, 11, '#f7dfa2')) +
    part('delay-alert', rect(276, 91, 92, 43, '#722a49') + rect(277, 92, 90, 3, '#f58a7a') +
      rect(280, 101, 7, 24, '#a64159') + pixelText('!', 281, 119, 13, '#ffe9a5') +
      pixelText('ORDER', 293, 111, 11, '#fff4be') + pixelText('DELAYED', 293, 125, 11, '#fff4be'));
}

function calendar(): string {
  return rect(315, 25, 52, 49, '#2d415a') + rect(317, 29, 47, 42, '#e0d2a9') +
    rect(320, 27, 3, 7, '#6f8295') + rect(358, 27, 3, 7, '#6f8295') +
    part('calendar-month', pixelText('JUN', 325, 42, 12, '#36516d') +
      pixelText('04', 327, 63, 16, '#9d4860')) +
    part('calendar-late', pixelText('OCT', 325, 42, 12, '#36516d') +
      pixelText('17', 327, 63, 16, '#9d4860')) +
    part('flying-page', rect(0, 0, 34, 26, '#f7e5bd') + rect(0, 0, 34, 5, '#d18a76') +
      path('M25 26V18H34Z', '#a48e7a') + rect(6, 10, 15, 2, '#a58f84') + rect(6, 14, 19, 2, '#a58f84'));
}

const cobweb = path('M0 0H36V1H25V8H19V15H12V24H7V33H0V0ZM1 1V31H6V23H11V14H18V7H24V1Z', '#d3d3c3') +
  path('M0 0H2L21 19H19ZM0 12H17V13H0ZM0 5H26V6H0ZM7 0H8V23H7ZM14 0H15V16H14Z', '#c1c7c8');
const component = path('M-8-6H7V-3H10V5H-9V-3H-8Z', '#1c2841') +
  rect(-6, -5, 11, 3, '#e2d4a6') + rect(-4, -2, 11, 5, '#8eaabb') + rect(7, -1, 3, 4, '#e3bd96');

export const rachelScene: RacerScene = {
  id: 'rachel-b',
  scoreBreak: {beat: 1},
  location: 'SERVICE BAY',
  duration: 13800,
  recap: 'A part drops out of Rachel B’s car when she turns the ignition. The parts desk checks its catalogue, the calendar changes, and the order is delayed again.',
  outcome: {code: 'DNS', detail: 'Estimated start date: 4–6 months.'},
  beats: [
    {at: 0, still: 730, label: 'Rachel turns the ignition.'},
    {at: 1530, still: 2420, label: 'Something just fell out.'},
    {at: 3710, still: 5450, label: 'The parts desk has an estimate.'},
    {at: 6840, still: 9370, label: 'We may be here a while.'},
    {at: 10520, still: 11950, label: 'Your order has been delayed.'},
  ],
  cues: [
    {at: 0, tone: 162, duration: .22, sweepTo: 74, wave: 'triangle'},
    {at: 580, tone: 63, duration: .65, sweepTo: 117, wave: 'sawtooth', gain: .034},
    {at: 1285, tone: 740, duration: .14, sweepTo: 410, wave: 'sine'},
    {at: 1590, tone: 546, duration: .1, wave: 'triangle'},
    {at: 1760, tone: 326, duration: .13, wave: 'triangle'},
    {at: 3810, tone: 1300, duration: .27, noise: true, gain: .027},
    {at: 4670, tone: 466, duration: .18, wave: 'triangle'},
    ...[7030, 7410, 7810, 8230, 8610, 9020, 9410, 9810, 10210].map(at =>
      ({at, tone: 1620, duration: .095, noise: true, gain: .017})),
    {at: 10520, tone: 783, duration: .16, wave: 'square', gain: .021},
    {at: 10720, tone: 494, duration: .23, wave: 'triangle'},
    {at: 11020, tone: 349, duration: .29, wave: 'triangle'},
  ],
  art: () => stage('rachel-b', serviceBay() + calendar() + monitor() +
    part('corner-web', place(cobweb, 'translate(214 23)')) +
    part('desk-web', place(cobweb, 'translate(383 23) scale(-1 1)')) +
    part('car', waitingCar) +
    part('spark', path('M-8 2H-2V-2H3V-6H7V-1H11V2H4V5H-3V7H-8Z', '#ffe3ab')) +
    part('component', component) +
    part('mechanic', mechanic()) +
    place(part('catalogue', path('M-42-11H-29L-3-3L14-8H36V7H30L2 13H-3L-34 7H-43Z', '#433243') +
      path('M-39-10H-28L-2-2V9L-30 4H-39ZM1-1L15-6H34V4H26L1 9Z', '#fff1c7') +
      path('M-34-6L-7 0V2L-34-4ZM-34-2L-7 4V6L-34 0ZM6 0L29-3V-1L6 2ZM6 4L29 1V3L6 6Z', '#9a7c71')),
    'translate(270 154)')),
  layers: time => {
    const ignition = ease(time, 560, 640) * (1 - ease(time, 1130, 1290));
    const falling = ease(time, 1210, 1710);
    const bounce = Math.max(0, Math.sin((time - 1620) / 120)) * (1 - ease(time, 1680, 2100));
    const inspect = ease(time, 1920, 2920) * (1 - ease(time, 3290, 4030));
    const carry = ease(time, 2750, 3880);
    const open = ease(time, 3640, 4390);
    const wait = ease(time, 6840, 10220);
    const late = time >= 8660;
    const alert = time >= 10520;
    const page = Math.max(0, time - 6840) % 400 / 400;
    const flipping = time >= 6840 && time < 10340;
    return {
      car: {transform: translate(2 * Math.sin(time / 32) * ignition, -ignition)},
      spark: {transform: translate(187, 152 - Math.round(4 * ignition)), opacity: ignition * (.72 + .28 * Math.sin(time / 43))},
      component: {
        transform: `${translate(122 + 17 * falling + 87 * carry, 171 + 25 * falling - 9 * bounce - 33 * carry)} rotate(${Math.round(75 * falling - 62 * carry)})`,
        opacity: time >= 1210 ? 1 : 0,
      },
      mechanic: {transform: translate(219 - 31 * inspect, 176 + 12 * inspect)},
      'mechanic-head': {transform: `rotate(${Math.round(-9 * inspect + 5 * Math.sin(time / 130) * inspect)} -1 -42)`},
      'tool-arm': {transform: `rotate(${Math.round(30 * inspect - 18 * open)} 11 -34)`},
      beard: {transform: `translate(0 -36) scale(1 ${.2 + 1.37 * wait})`, opacity: wait},
      catalogue: {transform: `scale(${.15 + .85 * open} 1)`, opacity: open},
      'june-eta': {opacity: open * (late ? 0 : 1)},
      'october-eta': {opacity: late ? 1 : 0},
      'delay-alert': {opacity: alert ? 1 : 0},
      'calendar-month': {opacity: late ? 0 : 1},
      'calendar-late': {opacity: late ? 1 : 0},
      'flying-page': {transform: `${translate(320 - 56 * page, 34 + 38 * page)} rotate(${Math.round(-74 * page)})`, opacity: flipping ? 1 - page : 0},
      'corner-web': {transform: `translate(214 23) scale(${.32 + .68 * wait}) translate(-214 -23)`, opacity: wait},
      'desk-web': {transform: `translate(384 23) scale(${.25 + .75 * wait}) translate(-384 -23)`, opacity: wait},
    };
  },
};
