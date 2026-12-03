import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { driver, ease, laneDashes, openTrack, part, pixelText, place, sceneHead, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const colour = racerById('rachel-g').color;
const gold = '#ffc955';
const lapTime = '00:00.004';

function parkedCar(): string {
  return raceCar(colour, '#ffb5e1', '#8b2b6a', '02') +
    part('door-gap', path('M34 19H57V26H34Z', '#15233f')) +
    part('open-door', path('M34 19H57V28L50 31H34Z', '#51224c') +
      path('M35 20H55V27L50 29H35Z', colour) + rect(37, 22, 5, 2, '#e7a7d0'));
}

function finishLine(): string {
  const checks = Array.from({length: 24}, (_, i) => {
    const row = Math.floor(i / 2);
    return rect(i % 2 * 4, 155 + row * 4, 4, 4, (i % 2 + row) % 2 ? '#f6ebd2' : '#1d2647');
  }).join('');
  return rect(4, 115, 2, 38, '#d2dceb') + rect(-21, 117, 53, 16, '#192f52') +
    pixelText('FINISH', -15, 129, 11, '#ffe58b') + checks;
}

function timingBoard(): string {
  return rect(91, 19, 206, 75, '#203053') + rect(94, 21, 200, 69, '#89a8af') +
    rect(98, 25, 192, 62, '#102745') +
    pixelText('TIMING', 107, 39, 12, '#bee3df') +
    part('pending-time', pixelText('--:--.---', 107, 73, 25, '#7397a9')) +
    part('lap-record', rect(176, 29, 105, 13, '#5f433a') +
      pixelText('LAP RECORD', 184, 39, 11, '#ffeb91') +
      pixelText(lapTime, 107, 68, 25, '#ffe179') +
      pixelText('RACHEL G', 107, 81, 10, '#badde4'));
}

export function podiumTrophy(): string {
  return path('M-29-45H29V-35H40V-21L31-11H19L11-1H5V14H18V26H-19V14H-6V1L-16-4-21-12H-32L-41-22V-35H-29ZM-32-30V-24L-26-18H-23L-27-30ZM27-30L23-18H26L33-24V-30Z', '#5b443f') +
    path('M-25-41H25V-25L18-11 9-4H3V17H14V22H-15V17H-2V-3H-8L-18-11-25-25Z', gold) +
    path('M-22-39H-11L-7-13-16-17-21-27ZM18-39H24V-26L17-13 9-9 17-22Z', '#ffed98') +
    path('M-38-32H-28V-28H-34V-22L-28-16H-21V-13H-32L-38-21ZM36-32H28V-28H33V-22L27-16H20V-13H31L36-21Z', '#eaa23f') +
    rect(-13, 17, 26, 5, '#a96b38') +
    part('trophy-glint', path('M15-42H18V-47H21V-42H26V-39H21V-34H18V-39H15Z', '#fff8ce'));
}

export function rachelGPodiumPose(): string {
  return path('M-19 1H19L23 5H-23Z', '#233051') +
    path('M-14-24H14L12-7H16V0H2V-8H-2V0H-17V-7H-13Z', '#242a46') +
    path('M-12-20H-7V-6H-11ZM6-20H11L9-7H5Z', '#566481') +
    path('M-16-4H-4V-1H-16ZM4-4H15V-1H4Z', '#d7c7ce') +
    part('shoulders', path('M-19-44L-11-51H11L20-42 16-20H-16Z', '#422844') +
      path('M-16-43L-9-48H10L16-41 12-22H-12Z', colour) +
      path('M-16-41H-7V-37H-2V-32H-15ZM7-44H14V-41H18V-35H7Z', '#492a55') +
      path('M-14-41H-9V-37H-14ZM-9-37H-4V-33H-9ZM9-43H13V-39H9ZM13-39H17V-36H13Z', '#ffedda') +
      path('M-9-28H-5V-25H-9ZM-1-44H2V-27H-1Z', '#f7bfd2') +
      place(part('shrug-arm', path('M-2-5H7L9 9 5 17H-10L-14 10H-3Z', '#563462') +
        path('M-2-3H4L7 9 4 14H-9L-11 10H0Z', colour) +
        rect(-15, 8, 8, 5, '#e9ad80')), 'translate(-15 -36)') +
      path('M14-37H22L27-24H36V-17H23L16-26Z', '#b83580') +
      rect(31, -24, 7, 7, '#e9ad80')) +
    part('champion-face', sceneHead('rachel-g', -18, -82, 36));
}

function podium(): string {
  const checks = Array.from({length: 32}, (_, i) =>
    rect(90 + i % 16 * 13, 24 + Math.floor(i / 16) * 13, 13, 13, i % 2 + Math.floor(i / 16) === 1 ? '#adc1d2' : '#293a62')).join('');
  return circuitBackdrop() +
    place(raceCar('#e85051', '#ffa674', '#9c3046', '01'), 'translate(20 122) scale(.81)') +
    place(raceCar('#dea83a', '#ffe68b', '#a6652e', '03'), 'translate(288 119) scale(.82)') +
    rect(88, 22, 212, 77, '#202b50') + checks + rect(91, 51, 206, 44, '#20375c') +
    pixelText('WINNER’S PODIUM', 116, 76, 16, '#ffdf92') +
    path('M65 211H321L337 216H52Z', '#242b48') +
    path('M69 180H129V160H251V185H316V211H69Z', '#2b3557') +
    rect(73, 181, 61, 28, '#607b96') + rect(249, 186, 63, 23, '#607b96') +
    rect(133, 159, 117, 50, '#705149') + rect(133, 159, 117, 5, '#ffd779') +
    rect(137, 165, 109, 41, '#9b714a') +
    pixelText('2', 96, 202, 18, '#d8e9df') + pixelText('1', 182, 199, 28, '#fff0b2') +
    pixelText('3', 275, 204, 18, '#d8e9df') +
    part('champion', rachelGPodiumPose()) +
    part('trophy', podiumTrophy());
}

const paceLines = path('M-58 8H-23V10H-58ZM-75 19H-30V21H-75ZM-49 34H-14V36H-49Z', '#f4b5dc') +
  rect(-61, 43, 37, 2, '#b6cee3');

export const rachelGScene: RacerScene = {
  id: 'rachel-g',
  scoreBreak: {beat: 2, scratch: false},
  location: 'ON TRACK',
  duration: 13600,
  recap: 'After the green light, Rachel G steps out of her car and runs the race on foot. She passes the cars, crosses the finish line first, and sets a four-millisecond lap record. On the winner’s podium, she gives a shrug.',
  outcome: {code: '1ST PLACE', detail: 'Won the race on foot.', lapTime},
  beats: [
    {at: 0, still: 1120, label: 'Rachel G steps out of her car.'},
    {at: 1350, still: 2220, label: 'She’s taking this one on foot.'},
    {at: 2540, still: 4830, label: 'She’s sprinting past the field.'},
    {at: 6840, still: 7660, label: 'Four milliseconds. A lap record on foot.'},
    {at: 8750, still: 9860, label: 'Rachel G wins on foot.'},
    {at: 10900, still: 12180, label: 'Just a shrug from the winner.'},
  ],
  cues: [
    {at: 540, tone: 760, duration: .21, noise: true, gain: .019},
    {at: 1680, tone: 310, duration: .13, wave: 'triangle'},
    {at: 2550, tone: 640, duration: .35, sweepTo: 1180, noise: true, gain: .026},
    ...[2640, 2930, 3190, 3430, 3660, 3880, 4090, 4290, 4490, 4690, 4890, 5090, 5290, 5490, 5690, 5890, 6090, 6290, 6490, 6690]
      .map((at, i) => ({at, tone: i % 2 ? 285 : 360, duration: .072, noise: true, gain: .018})),
    {at: 6860, tone: 784, duration: .17, wave: 'square', gain: .024},
    {at: 7100, tone: 988, duration: .22, wave: 'triangle', gain: .03},
    {at: 8780, tone: 597, duration: .59, noise: true, gain: .019},
    {at: 9040, tone: 523, duration: .26, wave: 'triangle', gain: .03},
    {at: 9300, tone: 659, duration: .28, wave: 'triangle', gain: .029},
    {at: 9560, tone: 784, duration: .45, wave: 'sine', gain: .032},
    {at: 11940, tone: 790, duration: .2, sweepTo: 564, wave: 'sine', gain: .02},
  ],
  art: () => stage('rachel-g', part('footrace', openTrack() + part('lane-dashes', laneDashes()) +
    part('finish-line', finishLine()) +
    part('red-rival', raceCar('#e85051', '#ffa674', '#9c3046', '01')) +
    part('gold-rival', raceCar('#dea83a', '#ffe68b', '#a6652e', '03')) +
    part('parked-car', parkedCar()) + part('pace-lines', paceLines) +
    part('runner', driver('rachel-g-side', colour, {running: true})) + part('timing-board', timingBoard())) + part('podium', podium())),
  layers: time => {
    const door = ease(time, 220, 600) * (1 - ease(time, 1370, 2070));
    const exit = ease(time, 320, 1560);
    const lead = ease(time, 0, 2510);
    const chase = ease(time, 2460, 6530);
    const coast = ease(time, 6530, 7550);
    const pace = ease(time, 2460, 3020) * (1 - ease(time, 6940, 7570));
    const stride = Math.sin((time - 2460) / 68) * pace;
    const runnerX = 108 + 43 * exit + 109 * chase + 50 * coast;
    const lift = 7 * Math.abs(stride);
    const runnerY = 166 + 28 * exit - lift;
    const timing = ease(time, 6600, 6930);
    const record = ease(time, 6840, 7220);
    const winner = time >= 8750;
    const shrug = ease(time, 10900, 12030) * (1 - ease(time, 12580, 13340));
    return {
      footrace: {display: winner ? 'none' : 'inline'},
      'lane-dashes': {transform: translate(-(Math.floor(528 * chase + 56 * coast) % 28), 0)},
      'finish-line': {transform: translate(303 - 62 * ease(time, 6000, 7650), 0), opacity: ease(time, 5880, 6360)},
      'red-rival': {transform: `${translate(197 + 71 * lead - 311 * chase, 145)} scale(.86)`},
      'gold-rival': {transform: `${translate(282 + 61 * lead - 341 * chase, 154)} scale(.84)`},
      'parked-car': {transform: `${translate(32 - 153 * chase, 145)} scale(1.29)`},
      'door-gap': {opacity: door},
      'open-door': {transform: `rotate(${Math.round(38 * door)} 34 19)`, opacity: door},
      runner: {transform: `${translate(runnerX, runnerY)} scale(1.12)`, opacity: ease(time, 380, 1050)},
      'driver-pose': {transform: `rotate(${Math.round(11 * pace)})`},
      'driver-shadow': {transform: translate(0, lift / 1.12)},
      'leg-left': {transform: `rotate(${Math.round(59 * stride)})`},
      'leg-right': {transform: `rotate(${Math.round(-59 * stride)})`},
      'driver-arm': {transform: `rotate(${Math.round(-26 * pace - 61 * stride)})`},
      'driver-far-arm': {transform: `rotate(${Math.round(-24 * pace - 54 * stride)})`},
      'pace-lines': {transform: translate(runnerX, 150), opacity: .74 * pace},
      'timing-board': {transform: translate(0, -15 * (1 - timing)), opacity: timing},
      'pending-time': {opacity: 1 - record},
      'lap-record': {opacity: record},
      podium: {display: winner ? 'inline' : 'none'},
      champion: {transform: translate(179, 158)},
      shoulders: {transform: translate(0, -5 * shrug)},
      'champion-face': {transform: `${translate(0, -4 * shrug)} rotate(${Math.round(-6 * shrug)} 0 -49)`},
      'shrug-arm': {transform: `rotate(${Math.round(66 * shrug)})`},
      trophy: {transform: `${translate(231 + 4 * shrug, 128 - 5 * shrug)} rotate(${Math.round(6 * shrug)})`, opacity: winner ? 1 : 0},
      'trophy-glint': {opacity: .55 + .29 * Math.sin(time / 1090)},
    };
  },
};
