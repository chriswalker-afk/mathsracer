import { circuitBackdrop, path, rect } from '../arcade-art.ts';
import { driver, ease, part, place, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

function crowd(): string {
  const shirts = ['#e9699c', '#ffe790', '#63bed7', '#81b85a', '#faf2d4', '#e6864a'];
  return Array.from({length: 6 * 22}, (_, i) => {
    const row = Math.floor(i / 22);
    const x = (i % 22) * 7 + (row % 2) * 3;
    const y = 84 + row * 7;
    return rect(x + 2, y, 2, 2, i % 3 ? '#efc496' : '#a05749') +
      rect(x + 1, y + 2, 4, 3, shirts[(i * 11 + row) % shirts.length]);
  }).join('');
}

function trackClock(): string {
  const ticks = Array.from({length: 12}, (_, i) => place(rect(-1, -15, 2, 3, '#243b54'), `rotate(${i * 30})`)).join('');
  return rect(-3, 17, 6, 57, '#192d4b') + rect(-1, 18, 2, 54, '#557392') +
    path('M-19-17H-12V-22H13V-17H19V-12H23V12H18V17H12V22H-12V18H-18V12H-23V-12H-19Z', '#13254b') +
    path('M-16-12H-11V-17H11V-13H16V-9H18V9H14V14H9V17H-10V14H-15V10H-18V-9H-16Z', '#fff0ba') +
    ticks + part('hour-hand', rect(-1, -8, 3, 10, '#25314d')) +
    part('minute-hand', rect(-1, -13, 2, 15, '#a53254')) + rect(-2, -2, 4, 4, '#293b55');
}

function caretaker(): string {
  return path('M-12 1H14L17 5H-15Z', '#11192e') +
    path('M-10-18H11V-5H14V0H3V-9H-2V0H-14V-5H-10Z', '#172843') +
    path('M-12-36H11L13-18H-13Z', '#ac6a3d') + rect(-10, -36, 16, 16, '#f0ad54') +
    rect(-12, -28, 22, 4, '#fef3b3') + rect(-9, -49, 15, 15, '#bb815b') +
    rect(0, -44, 9, 7, '#eabb83') + rect(5, -43, 2, 2, '#21324c') +
    path('M-13-53H7V-49H12V-45H-14V-48H-13Z', '#375c81') + rect(-11, -53, 15, 2, '#7ca4b0') +
    place(part('switch-arm', path('M-2-3H7L11 1L8 5H1L-2 2Z', '#eb9c52') +
      rect(8, -1, 6, 5, '#e7a879')), 'translate(9 -31)');
}

const tumbleweed = path('M-12-5H-8V-10H5V-7H11V-3H14V5H8V9H-5V7H-11V3H-14V-3H-12Z', '#91593e') +
  path('M-10-4H-6V-8H4V-5H10V0H6V-3H0V0H-4V4H-10ZM6 0H11V4H7V7H-4V4H3V2H6Z', '#dba86a') +
  path('M-12-1H-7V1H-2V4H-6V5H-10V3H-12ZM-5-6H1V-3H-5ZM3 1H8V3H4V5H0V3H3Z', '#f5d086');

export const philScene: RacerScene = {
  id: 'phil',
  scoreBreak: {beat: 0},
  location: 'STARTING GRID',
  duration: 13700,
  recap: 'Phil’s grid slot stays empty as the sun sets and the crowd leaves. When Phil finally arrives, a caretaker switches off the circuit lights.',
  outcome: {code: 'DNS', detail: 'Estimated arrival: eventually.'},
  beats: [
    {at: 0, still: 1500, label: 'Phil’s grid slot is still empty.'},
    {at: 3200, still: 6890, label: 'Plenty of time. Surely.'},
    {at: 7550, still: 9830, label: 'Wait. Here he comes!'},
    {at: 10700, still: 12150, label: 'And that’s the lights off.'},
  ],
  cues: [
    {at: 0, tone: 155, duration: .24, sweepTo: 62, wave: 'sawtooth'},
    ...[420, 1320, 2220, 3120, 3790, 4320, 4780, 5180, 5520, 5810, 6050, 6260, 6440, 6600, 6760, 6920].map((at, i) =>
      ({at, tone: i % 2 ? 440 : 495, duration: .046, wave: 'triangle' as const, gain: .023})),
    {at: 7130, tone: 1860, duration: .32, sweepTo: 1530, wave: 'sine', gain: .015},
    {at: 7680, tone: 1710, duration: .29, sweepTo: 1980, wave: 'sine', gain: .015},
    {at: 8240, tone: 160, duration: .08, wave: 'triangle'},
    {at: 8520, tone: 147, duration: .075, wave: 'triangle'},
    {at: 8810, tone: 160, duration: .075, wave: 'triangle'},
    {at: 9090, tone: 147, duration: .075, wave: 'triangle'},
    {at: 9760, tone: 587, duration: .18, wave: 'triangle'},
    {at: 10700, tone: 250, duration: .085, noise: true, gain: .056},
    {at: 10730, tone: 118, sweepTo: 46, duration: .24, wave: 'triangle'},
    {at: 11970, tone: 1730, duration: .36, sweepTo: 1400, wave: 'sine', gain: .015},
  ],
  art: () => stage('phil', circuitBackdrop(false) +
    part('sun', path('M-9-14H9V-10H14V-5H17V5H14V10H9V14H-9V10H-14V5H-17V-5H-14V-10H-9Z', '#ffee9c') +
      path('M-13 1H13V6H10V9H5V12H-7V9H-12Z', '#faab58')) +
    part('crowd', crowd()) +
    part('leaving', Array.from({length: 7}, (_, i) => place(rect(1, 0, 3, 3, '#ffd6a1') +
      rect(0, 3, 5, 6, ['#ef83b4','#85d0df','#e5bd61'][i % 3]) +
      rect(1, 9, 1, 3, '#263e65') + rect(3, 9, 1, 3, '#263e65'), translate(i * 10, i % 2 * 2))).join('')) +
    path('M127 181H172V192H127ZM130 183V190H169V183Z', '#b5c5d8') +
    `<text x="149" y="189" font-family="monospace" font-size="6" font-weight="bold" fill="#d1e5e5" text-anchor="middle">02</text>` +
    part('sunset', rect(0, 0, 384, 216, '#f0845c')) +
    part('night', rect(0, 0, 384, 216, '#0c194b')) +
    part('stars', Array.from({length: 21}, (_, i) => rect((i * 71 + 17) % 382, 4 + (i * 27) % 42, 1 + i % 2, 1, '#d1e6ee')).join('')) +
    part('moon', path('M-3-12H6V-10H9V-7H12V5H9V9H5V12H-6V9H-9V6H-12V-4H-8V-6H-5V-9H-3Z', '#d7f2e6') +
      path('M4-8H8V-4H10V4H7V8H2V10H-4V8H1V5H3V1H5V-4H4Z', '#99b9d1')) +
    place(trackClock(), 'translate(315 41)') +
    rect(45, 57, 4, 76, '#26334e') + rect(332, 69, 4, 67, '#26334e') +
    path('M34 56H59V62H34ZM322 68H348V74H322Z', '#202f4f') +
    part('track-lights', rect(36, 59, 21, 3, '#fff2be') + rect(324, 71, 22, 3, '#fff2be') +
      path('M39 62H54L113 204H-5Z', '#eac791') +
      path('M327 74H343L390 202H269Z', '#eac791')) +
    part('tumbleweed', tumbleweed) +
    rect(355, 118, 4, 44, '#203250') + rect(349, 106, 18, 25, '#24344e') +
    rect(351, 108, 14, 21, '#7997b1') + rect(353, 111, 9, 15, '#142643') +
    part('switch', path('M355 117H359V111H362V117H364V121H355Z', '#f4c274')) +
    part('driver', driver('phil', '#824aca')) +
    part('caretaker', caretaker()) +
    part('blackout', rect(0, 0, 384, 216, '#080f2b'))),
  layers: time => {
    const dusk = ease(time, 3310, 5340);
    const night = ease(time, 5120, 7140);
    const departure = ease(time, 3450, 6990);
    const tumble = ease(time, 6340, 8210);
    const arrival = ease(time, 7660, 9630);
    const wave = ease(time, 9650, 10050) * (1 - ease(time, 10550, 10950));
    const keeper = ease(time, 9860, 10560);
    const lightsOff = ease(time, 10685, 10810);
    const stride = Math.sin(time / 77) * (time > 7660 && time < 9630 ? 1 : 0);
    const minute = Math.floor((time + 1.24 * Math.max(0, Math.min(6960, time) - 3190)) / 160);
    return {
      sun: {transform: translate(246 + dusk * 88, 23 + dusk * 54), opacity: 1 - night},
      crowd: {opacity: 1 - departure},
      leaving: {transform: translate(101 + 87 * departure, 111 - 7 * departure), opacity: departure > 0 && departure < 1 ? 1 - departure : 0},
      sunset: {opacity: .38 * dusk * (1 - night)},
      night: {opacity: .69 * night},
      stars: {opacity: night},
      moon: {transform: translate(72 + 16 * night, 78 - 54 * night), opacity: night},
      'hour-hand': {transform: `rotate(${130 + minute * 4})`},
      'minute-hand': {transform: `rotate(${minute * 16})`},
      'track-lights': {opacity: .31 * night * (1 - lightsOff)},
      tumbleweed: {transform: `${translate(-21 + 433 * tumble, 188 - Math.abs(7 * Math.sin(time / 95)))} rotate(${Math.round(tumble * 880)})`},
      driver: {transform: translate(408 - 176 * arrival, 185 - Math.abs(stride) * 4)},
      'leg-left': {transform: `rotate(${Math.round(27 * stride)})`},
      'leg-right': {transform: `rotate(${Math.round(-27 * stride)})`},
      'driver-arm': {transform: `rotate(${Math.round((-142 + 22 * Math.sin(time / 125)) * wave)})`},
      caretaker: {transform: translate(411 - 79 * keeper, 153)},
      'switch-arm': {transform: `rotate(${Math.round(-28 * keeper + 40 * lightsOff)})`},
      switch: {transform: translate(0, 5 * lightsOff), opacity: 1 - .42 * lightsOff},
      blackout: {opacity: .29 * lightsOff},
    };
  },
};
