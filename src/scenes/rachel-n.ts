import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { driver, ease, part, pixelText, place, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const colour = racerById('rachel-n').color;

function student(top: string, hair: string, skin: string): string {
  return path('M-12 0H14L17 4H-15Z', '#28324c') +
    path('M-9-18H10L8-5H12V0H1V-6H-2V0H-12V-5H-9Z', '#253553') +
    path('M-10-31H9L13-25V-13H-10L-13-18Z', '#2d3753') +
    path('M-8-29H8L10-24V-16H-8L-10-20Z', top) +
    rect(-10, -26, 4, 10, '#735b76') +
    path('M-9-45H7L10-40V-32L4-29H-7L-10-35V-42Z', hair) +
    path('M-7-41H6L8-38V-33L3-31H-6L-8-35Z', skin) +
    path('M-11-43L-7-47H7L10-42H4V-39H-3V-37H-8V-34H-11Z', hair) +
    rect(4, -36, 2, 2, '#4a374d') +
    path('M5-24L12-25 14-21 9-19H4Z', top) +
    path('M10-27H21V-17H10Z', '#756576') +
    rect(11, -27, 9, 8, '#f0e2b9') + rect(13, -24, 5, 1, '#aaa185') +
    rect(9, -21, 4, 3, skin);
}

function marshal(): string {
  return path('M-9-17H9L8-5H12V0H1V-5H-1V0H-12V-5H-9Z', '#283c54') +
    path('M-10-24H8L11-19V-12H-11V-20Z', '#e7b554') +
    rect(-8, -18, 16, 2, '#f2edc1') +
    path('M-7-35H5L9-31V-23H-6L-8-27Z', '#d4a078') +
    path('M-9-34H-5V-37H5V-34H10V-31H-9Z', '#425d75') +
    rect(4, -28, 2, 2, '#25394d') +
    rect(-1, -24, 9, 11, '#3d4e64') + rect(1, -23, 5, 8, '#f0dfb6');
}

function whiteboard(): string {
  return path('M204 102H277V143H271V167H269L265 147H215L211 168H207V147H204Z', '#68505c') +
    rect(207, 105, 67, 37, '#ebedce') +
    pixelText('x + 2 = 5', 211, 118, 10, '#3d6577') +
    rect(211, 124, 56, 1, '#b2c6ad') +
    part('answer', pixelText('x = 3', 213, 136, 12, '#37766a')) +
    rect(238, 143, 16, 2, '#ecd0a3');
}

function classroomDesks(): string {
  const desk = path('M-19-7H21L26-2V3H20V16H17V5H-14V16H-18V4H-22V-2Z', '#523e54') +
    path('M-19-5H20L23-2H-20Z', '#d4a373') + rect(-18, 0, 40, 3, '#aa765d') +
    path('M-11-7L-3-9 5-7 14-9 18-6 5-4-11-5Z', '#f4dcad');
  return part('lesson-desk', place(desk, 'translate(118 188)') + place(desk, 'translate(180 196)')) +
    part('whiteboard', whiteboard());
}

function trafficAssessment(): string {
  return rect(92, 19, 202, 63, '#182844') + rect(95, 21, 196, 58, '#688391') +
    rect(98, 24, 190, 52, '#1d354c') +
    pixelText('QUICK CHECK', 105, 36, 11, '#d2e5de') +
    path('M108 41H155V68H108ZM170 41H217V68H170ZM232 41H280V68H232Z', '#354861') +
    part('help-lamp', rect(125, 44, 13, 9, '#ef8068')) +
    part('try-lamp', rect(187, 44, 13, 9, '#ffe081')) +
    part('ready-lamp', rect(249, 44, 13, 9, '#a5e28a')) +
    pixelText('HELP', 119, 65, 10, '#f7d3c6') +
    pixelText('TRY', 184, 65, 10, '#f5e3ab') +
    pixelText('GOT IT', 238, 65, 10, '#d2edb5');
}

const waitPanel = rect(139, 23, 106, 38, '#182c4b') + rect(142, 26, 100, 32, '#4b657c') +
  rect(146, 30, 92, 24, '#1b314c') + pixelText('START LIGHTS', 152, 40, 10, '#d2e2de') +
  path('M155 44H172V51H155ZM183 44H200V51H183ZM211 44H228V51H211Z', '#69798a');

export const rachelNScene: RacerScene = {
  id: 'rachel-n',
  scoreBreak: {beat: 1},
  location: 'STARTING GRID',
  duration: 17100,
  recap: 'A quick question for Rachel N turns into a queue and an improvised classroom on the grid. The starting lights go green when the students understand the lesson.',
  outcome: {code: 'DNS', detail: 'More important things to do.'},
  beats: [
    {at: 0, still: 1020, label: 'Rachel N is heading for her car.'},
    {at: 1980, still: 3330, label: 'One quick question before the race.'},
    {at: 4360, still: 6410, label: 'There’s a queue at the grid.'},
    {at: 7460, still: 9420, label: 'The marshals are still waiting.'},
    {at: 11780, still: 13210, label: 'The start lights are now for learning.'},
    {at: 14380, still: 15580, label: 'Green. They’ve got it.'},
  ],
  cues: [
    {at: 1050, tone: 260, duration: .12, wave: 'triangle'},
    {at: 2070, tone: 500, duration: .17, wave: 'sine'},
    {at: 3290, tone: 1400, duration: .24, noise: true, gain: .017},
    {at: 4770, tone: 612, duration: .16, wave: 'triangle'},
    {at: 5810, tone: 671, duration: .13, wave: 'triangle'},
    {at: 7270, tone: 485, duration: .25, noise: true, gain: .024},
    {at: 8180, tone: 1440, duration: .28, noise: true, gain: .02},
    {at: 9250, tone: 1300, duration: .23, noise: true, gain: .017},
    {at: 11880, tone: 392, duration: .22, wave: 'square', gain: .022},
    {at: 13150, tone: 520, duration: .23, wave: 'triangle', gain: .025},
    {at: 14380, tone: 659, duration: .27, wave: 'triangle', gain: .029},
    {at: 14670, tone: 784, duration: .33, wave: 'sine', gain: .03},
  ],
  art: () => stage('rachel-n', circuitBackdrop() +
    part('marshals', place(marshal(), 'translate(319 149)') +
      place(marshal(), 'translate(351 151)') +
      place(part('waiting-flag', rect(-1, -26, 2, 28, '#869fa5') +
        path('M1-26H15V-16H1Z', '#ebbd77') + rect(4, -24, 7, 3, '#fff0b4')), 'translate(361 152)')) +
    place(raceCar(colour, '#9be4d8', '#276673', '02'), 'translate(216 114) scale(1.73)') +
    part('start-panel', waitPanel) +
    part('traffic-assessment', trafficAssessment()) +
    part('classroom', classroomDesks()) +
    part('student-three', student('#b76ca8', '#513851', '#a66b55')) +
    part('student-two', student('#d99b61', '#755246', '#d39b70')) +
    part('student-one', student('#5d92b1', '#403752', '#ebbb8c')) +
    part('rachel', driver('rachel-n', colour))),
  layers: time => {
    const enter = ease(time, 0, 1660);
    const help = ease(time, 2340, 3350);
    const one = ease(time, 1660, 3290);
    const two = ease(time, 3930, 5390);
    const three = ease(time, 4910, 6550);
    const setup = ease(time, 7100, 8640);
    const study = ease(time, 11780, 12550);
    const signal = time >= 14380 ? 'ready' : time >= 13150 ? 'try' : 'help';
    const stride = Math.sin(time / 98) * (Math.sin(enter * Math.PI) + Math.sin(help * Math.PI));
    const explain = help * (.58 + .42 * Math.sin(time / 279)) + .28 * study;
    return {
      marshals: {transform: translate(0, -1 + Math.sin(time / 486))},
      'waiting-flag': {transform: `rotate(${Math.round(31 * setup - 3 * Math.sin(time / 440))} 0 0)`},
      'start-panel': {opacity: 1 - study},
      'traffic-assessment': {transform: translate(0, -14 * (1 - study)), opacity: study, 'data-signal': signal},
      'help-lamp': {opacity: signal === 'help' ? 1 : .28},
      'try-lamp': {opacity: signal === 'try' ? 1 : .28},
      'ready-lamp': {opacity: signal === 'ready' ? 1 : .28},
      classroom: {opacity: setup},
      'lesson-desk': {transform: translate(-99 * (1 - setup), 12 * (1 - setup))},
      whiteboard: {transform: `translate(0 ${Math.round(46 * (1 - setup))})`},
      answer: {opacity: ease(time, 14060, 14560)},
      'student-one': {transform: translate(-34 + 157 * one, 179 - 3 * Math.sin(one * Math.PI) * Math.abs(Math.sin(time / 87))), opacity: one},
      'student-two': {transform: translate(-32 + 111 * two, 181 - 3 * Math.sin(two * Math.PI) * Math.abs(Math.sin(time / 94))), opacity: two},
      'student-three': {transform: translate(-29 + 64 * three, 181 - 3 * Math.sin(three * Math.PI) * Math.abs(Math.sin(time / 101))), opacity: three},
      rachel: {transform: `${translate(201 + 74 * enter - 102 * help, 181 - 3 * Math.abs(stride))} rotate(${Math.round(-5 * help)}) scale(1.3)`},
      'leg-left': {transform: `rotate(${Math.round(29 * stride)})`},
      'leg-right': {transform: `rotate(${Math.round(-29 * stride)})`},
      'driver-arm': {transform: `rotate(${Math.round(-96 * explain)})`},
    };
  },
};
