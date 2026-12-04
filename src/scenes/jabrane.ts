import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { ease, part, pixelText, place, sceneHead, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const colour = racerById('jabrane').color;
const contactAt = 4330;

function kicker(): string {
  const boot = path('M-4 10H4V13H8V20H-5V15H-4Z', '#17243d') + rect(-4, 17, 11, 2, '#f4e3bc');
  const shin = path('M-4-2H5V9H4V14H-4Z', '#25283f') + rect(-2, 1, 3, 9, '#738aaf') + boot;
  const thigh = path('M-5-3H5L6 7 4 16H-4L-6 7Z', '#25283f') + rect(-2, 3, 4, 10, '#738aaf');
  const sleeve = path('M-4-3H4L7 6L11 3L16 6L14 11L7 13 2 9-3 5Z', '#2c233c') +
    path('M-2-1H2L5 8H8V10H5L1 6Z', colour) + rect(10, 5, 5, 5, '#df9d73');
  return path('M-17 0H17L23 5H-24Z', '#202940') +
    place(part('plant-leg', thigh + place(shin, 'translate(0 13)')), 'translate(-6 -28)') +
    place(part('kick-thigh', thigh + place(part('kick-shin', shin), 'translate(0 14)')), 'translate(6 -28)') +
    part('upper-body',
      place(sleeve, 'translate(-10 -44) scale(-1 1)') +
      path('M-14-44L-7-51H9L15-44 15-28 10-24H-10L-15-30Z', '#27233a') +
      path('M-12-42L-6-48H8L12-42 12-29 8-26H-8L-12-30Z', colour) +
      path('M-11-44H-5V-39H-11ZM7-44H12V-39H7ZM-1-45H2V-29H-1Z', '#f4e3bc') +
      rect(-8, -28, 16, 3, '#493445') + sceneHead('jabrane', -13, -75, 27) +
      place(part('guard-arm', sleeve), 'translate(11 -42)'));
}

const impact = path('M-26-3H-14L-21-15-11-10-9-24-2-11 9-21 10-10 23-14 18-5H32L21 3 29 12 14 10 9 22 3 13-10 23-10 11-24 12-17 4Z', '#f69c55') +
  path('M-14-3L-5-5-5-13 1-6 10-13 8-3 18-2 10 4 15 9 5 7 4 14-2 7-10 13-8 5-17 4Z', '#fff1ae');

const dust = path('M-27 9V5H-18V0H-9V-4H1V-1H9V3H17V8H9V11H-24Z', '#d8bba3') +
  path('M-22 7H-12V3H0V6H8V9H-22Z', '#fff0ca');

const driverNotice = path('M0 0H110V27H0Z', '#182745') + rect(2, 2, 106, 23, '#425076') +
  rect(5, 5, 100, 17, '#242c48') + rect(10, 10, 7, 7, '#ff836d') +
  pixelText('NO DRIVER', 23, 18, 12, '#ffedb3');

export const jabraneScene: RacerScene = {
  id: 'jabrane',
  location: 'STARTING GRID',
  duration: 11750,
  scoreBreak: {beat: 2, scratch: false},
  recap: 'Jabrane walks up to his car and takes a stance. He karate-kicks the car, which skids across the start line with nobody inside. Jabrane gives a small bow and never gets in.',
  outcome: {code: 'DNS', detail: 'Kicked the car. Never took the wheel.'},
  beats: [
    {at: 0, still: 1650, label: 'Jabrane’s on the starting grid.'},
    {at: 2060, still: 3510, label: 'He’s taking up a stance.'},
    {at: contactAt, still: 4470, label: 'He karate-kicks the car!'},
    {at: 7180, still: 8940, label: 'The car moved. Jabrane’s still here.'},
  ],
  cues: [
    {at: 600, tone: 178, duration: .075, noise: true, gain: .019},
    {at: 1210, tone: 156, duration: .08, noise: true, gain: .019},
    {at: 1820, tone: 193, duration: .10, noise: true, gain: .02},
    {at: 4120, tone: 390, duration: .24, sweepTo: 720, noise: true, gain: .042},
    {at: contactAt, tone: 112, duration: .32, sweepTo: 62, wave: 'triangle', gain: .072},
    {at: 4550, tone: 1200, duration: .45, sweepTo: 560, noise: true, gain: .037},
    {at: 6110, tone: 280, duration: .26, sweepTo: 146, noise: true, gain: .024},
    {at: 7510, tone: 268, duration: .14, wave: 'square', gain: .02},
    {at: 7820, tone: 200, duration: .21, wave: 'triangle', gain: .024},
  ],
  art: () => stage('jabrane', circuitBackdrop() +
    part('skid-marks', path('M193 185H260L265 189H190ZM237 192H300L305 196H234Z', '#202840')) +
    part('tire-dust', dust) + part('car', raceCar(colour, '#efa2a2', '#6c314b', '02')) +
    part('kick-sweep', path('M142 169H150V166H166V169H157V173H148V176H136V173H142Z', '#ffcb76')) +
    part('kick-impact', impact) + part('jabrane', kicker()) + part('no-driver', driverNotice)),
  layers: time => {
    const walk = ease(time, 190, 1840);
    const step = Math.sin(time / 109) * ease(time, 190, 470) * (1 - ease(time, 1540, 1840));
    const chamber = ease(time, 2470, 3540) * (1 - ease(time, 4610, 5060));
    const strike = ease(time, 4140, contactAt) * (1 - ease(time, 4680, 5290));
    const tuck = chamber * (1 - strike);
    const roll = ease(time, contactAt, 6820);
    const jolt = ease(time, contactAt, 4510) * (1 - ease(time, 4570, 5050));
    const burst = ease(time, contactAt, 4390) * (1 - ease(time, 4510, 4870));
    const trail = ease(time, 4500, 5060) * (1 - ease(time, 5910, 6810));
    const sign = ease(time, 7180, 7610);
    const bow = ease(time, 8200, 8860) * (1 - ease(time, 9300, 10000));
    return {
      'skid-marks': {opacity: .72 * roll},
      'tire-dust': {transform: `${translate(200 + 31 * roll, 181 - 9 * trail)} scale(${.65 + .32 * trail})`, opacity: .72 * trail},
      car: {transform: `${translate(177 + 67 * roll, 143 - 2 * jolt)} rotate(${Math.round(4 * jolt)} 19 34) scale(1.4)`},
      'kick-sweep': {opacity: .65 * strike * (1 - ease(time, 4510, 4690))},
      jabrane: {transform: translate(52 + 80 * walk + 12 * strike, 188 - 2 * Math.abs(step) - 2 * tuck)},
      'plant-leg': {transform: `rotate(${Math.round(21 * step + 6 * strike)})`},
      'kick-thigh': {transform: `rotate(${Math.round(-22 * step - 118 * tuck - 59 * strike)})`},
      'kick-shin': {transform: `rotate(${Math.round(144 * tuck - 9 * strike)})`},
      'upper-body': {transform: `rotate(${Math.round(-12 * strike + 19 * bow)} 0 -28)`},
      'guard-arm': {transform: `rotate(${Math.round(21 * step - 43 * chamber + 39 * strike)})`},
      'kick-impact': {transform: `${translate(184 + 5 * roll, 178)} scale(${.26 + .44 * burst})`, opacity: burst},
      'no-driver': {transform: translate(243, 28 - 12 * (1 - sign)), opacity: sign},
    };
  },
};
