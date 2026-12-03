import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { ease, part, pixelText, place, portraitSprite, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const colour = racerById('rachel-g').color;
const gold = '#ffc955';
const lapTime = '00:00.004';

function waitingGrid(): string {
  return circuitBackdrop() +
    place(raceCar('#e85051', '#ffa674', '#9c3046', '01'), 'translate(23 144) scale(1.15)') +
    place(raceCar('#dea83a', '#ffe68b', '#a6652e', '03'), 'translate(260 135) scale(1.18)') +
    path('M124 171H248V198H124Z', '#303153') +
    '<path d="M125 173H246V197H125Z" stroke="#f4acd2" stroke-width="2" stroke-dasharray="6 4" fill="none"/>' +
    pixelText('02', 177, 189, 12, '#efadd2');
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
    path('M-14-24H14L12-7H16V0H2V-8H-2V0H-17V-7H-13Z', '#263050') +
    part('shoulders', path('M-18-43L-11-49H11L20-40 16-20H-16Z', '#442a5b') +
      path('M-15-42L-9-46H10L16-39 12-22H-12Z', colour) +
      path('M-13-37H-8V-33H-13ZM-7-41H-2V-37H-7ZM7-42H12V-37H7ZM2-36H7V-32H2Z', '#f5edd2') +
      rect(-1, -34, 3, 11, '#f09abb') +
      place(part('shrug-arm', path('M-2-5H7L9 9 5 17H-10L-14 10H-3Z', '#563462') +
        path('M-2-3H4L7 9 4 14H-9L-11 10H0Z', colour) +
        rect(-15, 8, 8, 5, '#e9ad80')), 'translate(-15 -36)') +
      path('M14-37H22L27-24H36V-17H23L16-26Z', '#b83580') +
      rect(31, -24, 7, 7, '#e9ad80')) +
    part('champion-face', portraitSprite('rachel-g', -31, -99, 62, 60));
}

function podium(): string {
  const checks = Array.from({length: 32}, (_, i) =>
    rect(90 + i % 16 * 13, 24 + Math.floor(i / 16) * 13, 13, 13, i % 2 + Math.floor(i / 16) === 1 ? '#adc1d2' : '#293a62')).join('');
  return circuitBackdrop() +
    place(raceCar('#e85051', '#ffa674', '#9c3046', '01'), 'translate(20 122) scale(.81)') +
    place(raceCar('#dea83a', '#ffe68b', '#a6652e', '03'), 'translate(288 119) scale(.82)') +
    rect(88, 22, 212, 77, '#202b50') + checks + rect(91, 51, 206, 44, '#20375c') +
    pixelText('WINNER’S PODIUM', 116, 76, 16, '#ffdf92') +
    rect(19, 37, 58, 28, '#182c49') + pixelText('GRID', 27, 49, 10, '#bcd0df') +
    path('M27 54H38V60H27ZM42 54H53V60H42ZM57 54H68V60H57Z', '#687787') +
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

const shockwave = '<path d="M-29 0H29M-51 8H49M-37 16H33" stroke="#f9d4ce" stroke-width="2" fill="none"/>' +
  path('M-70 6H-61V11H-70ZM-47 20H-37V25H-47ZM46 22H58V26H46ZM62 3H71V7H62Z', '#fff1be');

export const rachelGScene: RacerScene = {
  id: 'rachel-g',
  scoreBreak: {beat: 2, scratch: false},
  location: 'STARTING GRID',
  startsBeforeCountdown: true,
  duration: 15400,
  recap: 'Rachel G’s grid slot is empty. A sonic boom and a four-millisecond lap record reveal she has already raced. She shrugs on the winner’s podium as the grid waits.',
  outcome: {code: '1ST PLACE', detail: 'Race completed before countdown.', lapTime},
  beats: [
    {at: 0, still: 1510, label: 'We’re coming up to Rachel G’s slot.'},
    {at: 2160, still: 2510, label: 'The slot is empty. Where is she?'},
    {at: 3450, still: 3720, label: 'Was that a sonic boom?'},
    {at: 5050, still: 6390, label: 'Four milliseconds. A new lap record.'},
    {at: 7830, still: 9670, label: 'She’s already on the podium.'},
    {at: 11220, still: 13760, label: 'Just a shrug. The grid is still waiting.'},
  ],
  cues: [
    {at: 0, tone: 1050, duration: .55, noise: true, gain: .025},
    {at: 2220, tone: 410, duration: .17, wave: 'triangle'},
    {at: 3450, tone: 570, duration: .36, noise: true, gain: .049},
    {at: 3480, tone: 76, duration: .57, sweepTo: 38, wave: 'sine', gain: .042},
    {at: 5050, tone: 784, duration: .17, wave: 'square', gain: .024},
    {at: 5290, tone: 988, duration: .22, wave: 'triangle', gain: .03},
    {at: 7830, tone: 597, duration: .59, noise: true, gain: .019},
    {at: 9100, tone: 523, duration: .26, wave: 'triangle', gain: .03},
    {at: 9360, tone: 659, duration: .28, wave: 'triangle', gain: .029},
    {at: 9630, tone: 784, duration: .45, wave: 'sine', gain: .032},
    {at: 12740, tone: 790, duration: .2, sweepTo: 564, wave: 'sine', gain: .02},
  ],
  art: () => stage('rachel-g', part('grid-view',
    part('grid-camera', waitingGrid()) + part('shockwave', shockwave) +
    part('timing-board', timingBoard())) + part('podium', podium())),
  layers: time => {
    const zoom = ease(time, 120, 2890);
    const boom = ease(time, 3450, 3690) * (1 - ease(time, 3790, 4700));
    const timing = ease(time, 4190, 4840);
    const record = ease(time, 5050, 5580);
    const winner = time >= 7830;
    const shrug = ease(time, 11220, 12310) * (1 - ease(time, 13880, 14860));
    return {
      'grid-view': {display: winner ? 'none' : 'inline'},
      'grid-camera': {transform: `${translate(-23 * zoom, -17 * zoom)} scale(${1 + .13 * zoom})`},
      shockwave: {transform: `${translate(197 + 39 * boom, 166)} scale(${.4 + 1.1 * boom} 1)`, opacity: boom},
      'timing-board': {transform: translate(0, -22 * (1 - timing)), opacity: timing},
      'pending-time': {opacity: 1 - record},
      'lap-record': {opacity: record},
      podium: {display: winner ? 'inline' : 'none'},
      champion: {transform: translate(179, 158)},
      shoulders: {transform: translate(0, -5 * shrug)},
      'champion-face': {transform: `${translate(0, -3 * shrug)} rotate(${Math.round(-6 * shrug)} 0 -56)`},
      'shrug-arm': {transform: `rotate(${Math.round(66 * shrug)})`},
      trophy: {transform: `${translate(231 + 4 * shrug, 128 - 5 * shrug)} rotate(${Math.round(6 * shrug)})`, opacity: winner ? 1 : 0},
      'trophy-glint': {opacity: .55 + .29 * Math.sin(time / 1090)},
    };
  },
};
