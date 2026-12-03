import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import type { Cue } from '../timeline.ts';
import { ease, part, place, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const outline = '#32263c';
const orange = '#e6813b';
const shadow = '#aa4d3b';
const light = '#ffb455';

function costume(): string {
  const foot = path('M-7-27H9L8-9H20V0H-10V-8H-7Z', outline) +
    path('M-4-25H6L4-7H17V-3H-7V-7H-4Z', orange) +
    path('M7-6H12V-3H7ZM14-6H17V-3H14Z', '#ffe3a1');
  return part('tail', path('M-16-50H-25L-37-42H-45L-52-47H-65V-41L-53-30-43-23H-29L-14-28-5-42Z', outline) +
    path('M-16-46H-25L-37-37H-46L-55-43H-60L-49-32-41-27H-29L-16-31-11-41Z', shadow) +
    path('M-16-44H-25L-38-34H-48L-54-38-47-31H-37L-18-36Z', light)) +
    place(part('far-foot', foot), 'translate(7 -1)') +
    path('M-20-70L-5-83H13L28-71 32-52 27-30 16-14H-11L-25-27-29-44-26-61Z', outline) +
    path('M-18-66L-4-79H12L24-67 28-51 24-31 13-18H-10L-21-29-25-45Z', orange) +
    path('M-18-65L-7-74-3-63-9-58-22-59ZM-23-53H-14V-47H-24ZM-22-42H-14V-36H-20Z', shadow) +
    path('M6-66L18-63 23-55 22-33 12-22H3L-3-31-4-50Z', '#f4c47d') +
    path('M0-52H17V-49H0ZM0-41H18V-38H0ZM4-31H15V-28H4Z', '#d09a65') +
    place(part('near-foot', foot), 'translate(-12 1)') +
    part('head', path('M-25-86L-15-104H9L21-99H41L52-89V-71L43-63H23L19-52H-6L-17-62-27-77Z', outline) +
      path('M-21-86L-13-100H7L20-95H39L47-87V-74L40-68H21L16-56H-5L-14-65-23-77Z', orange) +
      path('M-18-87L-10-97H5L10-94H37L44-88H23L17-91H-13Z', light) +
      path('M-20-83H-11L-10-76-17-73-22-77ZM-13-68H-7V-63H-11Z', shadow) +
      path('M3-90H14V-80H3Z', '#fff6dc') + rect(9, -88, 4, 6, outline) +
      rect(35, -86, 6, 3, '#8b463c') +
      path('M14-76H45V-71H40V-66H23L16-62H2V-67H11Z', '#592f3d') +
      path('M17-76H23L20-70ZM26-76H32L29-71ZM35-76H41L38-72Z', '#fff1ce') +
      path('M-10-71H-4L1-64H-4Z', light)) +
    place(part('arm', path('M-3-4H3L11 3H18V9H9L2 5H-3Z', outline) +
      path('M-1-2H2L12 5H16V7H10L1 3H-1Z', light) +
      rect(16, 3, 2, 2, '#ffe3a1')), 'translate(13 -52)') +
    rect(-7, -33, 4, 9, '#88493f') + rect(-6, -32, 2, 6, light);
}

function gridCar(): string {
  const colour = racerById('ed').color;
  return place(raceCar(colour, '#fff1a4', '#b0732a', '02'), 'translate(217 115) scale(1.7)') +
    path('M276 133H307L322 151V171H273V151Z', '#172844') +
    path('M277 152H285L293 143H299V160H314V169H275Z', '#5a4d55') +
    path('M299 144H309L317 151V154H310L306 149H300Z', '#d3b17c') +
    part('door', path('M-48-20H-15L0-1V21H-48Z', '#372b40') +
      path('M-45-17H-17L-4-2V2H-45Z', '#6dabc3') +
      path('M-37-16H-32L-40 0H-44ZM-27-16H-24L-32 0H-36Z', '#a6d0d6') +
      path('M-45 4H-3V18H-45Z', colour) + rect(-45, 16, 42, 3, '#b0752b') +
      rect(-38, 6, 11, 3, '#fff3b2')) +
    path('M219 185H367L375 189H209Z', '#252943');
}

const caughtTail = path('M-76-11H-62L-43-3H-21L-14-13H-4L3-8V-2H-9L-15 6H-48L-65 0H-76Z', outline) +
  path('M-74-8H-61L-42 0H-20L-12-10H-5L-1-6H-11L-16 3H-46L-65-3H-74Z', orange) +
  path('M-43 0H-20L-12-10H-5L-16 1H-40Z', light);
const air = path('M-18 0H-9V-4H3V-2H11V1H20V5H8V8H-9V6H-18Z', '#d4edf1') +
  rect(-9, 0, 18, 2, '#f9f8dd') + rect(16, -5, 6, 2, '#c4ecf1');

export const edScene: RacerScene = {
  id: 'ed',
  scoreBreak: {beat: 0, scratch: false},
  location: 'STARTING GRID',
  duration: 16500,
  recap: 'Ed arrives in an inflatable T. rex costume. He tries the car head first, backwards and sideways. His tail catches and the costume slowly deflates.',
  outcome: {code: 'DNS', detail: 'Incompatible driver dimensions.'},
  beats: [
    {at: 0, still: 1910, label: 'Something Jurassic is approaching.'},
    {at: 2980, still: 4050, label: 'Head-first seems ambitious.'},
    {at: 5050, still: 6310, label: 'Maybe backwards?'},
    {at: 7330, still: 8570, label: 'Sideways. Worth a try.'},
    {at: 9730, still: 10890, label: 'Tail trapped. Steering wheel out of reach.'},
    {at: 11920, still: 14740, label: 'That sounds like a slow puncture.'},
  ],
  cues: ([
    ...[98, 98, 116, 98, 147, 131, 98, 87].map((tone, i) =>
      ({at: i * 360, tone, duration: .32, wave: 'triangle' as const, gain: .046})),
    {at: 820, tone: 59, duration: .31, sweepTo: 38, wave: 'sine', gain: .051},
    {at: 1650, tone: 57, duration: .32, sweepTo: 35, wave: 'sine', gain: .051},
    {at: 2560, tone: 54, duration: .32, sweepTo: 33, wave: 'sine', gain: .051},
    {at: 3910, tone: 173, duration: .21, sweepTo: 96, wave: 'triangle'},
    {at: 6150, tone: 144, duration: .18, sweepTo: 79, wave: 'triangle'},
    {at: 8400, tone: 215, duration: .25, sweepTo: 108, wave: 'triangle'},
    {at: 9730, tone: 260, duration: .15, noise: true, gain: .036},
    {at: 10470, tone: 580, duration: .18, sweepTo: 350, wave: 'triangle', gain: .03},
    {at: 11190, tone: 710, duration: .16, sweepTo: 392, wave: 'triangle', gain: .027},
    {at: 11920, tone: 2060, duration: 2.65, sweepTo: 270, wave: 'sine', gain: .043},
    {at: 12110, tone: 1160, duration: 2.21, sweepTo: 430, noise: true, gain: .021},
    {at: 14710, tone: 77, duration: .31, sweepTo: 44, wave: 'triangle'},
  ] satisfies Cue[]).sort((a, b) => a.at - b.at),
  art: () => stage('ed', circuitBackdrop() + gridCar() +
    part('shadow', path('M-29 0H35L44 7H-38Z', '#222942')) +
    part('caught-tail', caughtTail) +
    part('costume', costume()) +
    part('escaping-air', air)),
  layers: time => {
    const walk = ease(time, 0, 2890);
    const stride = Math.sin(time / 117) * (1 - walk);
    const headFirst = ease(time, 3000, 4090) * (1 - ease(time, 4460, 5030));
    const backwards = ease(time, 5050, 6310) * (1 - ease(time, 6710, 7320));
    const sideways = ease(time, 7330, 8520) * (1 - ease(time, 8990, 9690));
    const atDoor = ease(time, 7370, 9610);
    const open = ease(time, 2200, 3330) * (1 - ease(time, 9380, 9740));
    const pinned = time >= 9730;
    const pull = ease(time, 10130, 10470) * (1 - ease(time, 10470, 10730)) +
      ease(time, 10830, 11190) * (1 - ease(time, 11190, 11380));
    const reach = pinned ? pull : headFirst;
    const leak = .27 * ease(time, 11920, 12440) + .43 * ease(time, 12680, 13880) + .3 * ease(time, 14010, 14640);
    const wobble = Math.sin(time / 143) * (pinned ? 2.1 * leak * (1 - leak) : 1);
    const facing = time >= 5050 && time < 7330 ? -1 : 1;
    const x = 69 + 81 * walk + 23 * headFirst + 44 * backwards + 73 * atDoor - 7 * pull - 11 * leak;
    const y = 189 - 4 * Math.abs(stride) - 9 * headFirst - 7 * sideways;
    const tilt = 37 * headFirst - 18 * backwards + 12 * sideways + 5 * wobble * (1 - walk) - 8 * pull + 19 * leak;
    const width = .57 + .43 * (1 - sideways) - .055 * pull + .17 * leak;
    const showAir = ease(time, 11920, 12410) * (1 - ease(time, 14830, 16020));
    return {
      door: {transform: `translate(321 151) skewY(${Math.round(-17 * open)}) scale(${1 - .49 * open} 1)`},
      shadow: {transform: `${translate(x, 186)} scale(${1 + .35 * leak} 1)`, opacity: .8},
      costume: {transform: `${translate(x, y)} rotate(${Math.round(tilt)}) scale(${facing * width} ${1 + .115 * pull - .75 * leak})`},
      tail: {transform: `rotate(${Math.round(9 * wobble)} -17 -39)`, opacity: pinned ? 0 : 1},
      'near-foot': {transform: `rotate(${Math.round(32 * stride + 19 * sideways)} -5 -23)`},
      'far-foot': {transform: `rotate(${Math.round(-31 * stride - 16 * backwards)} 0 -21)`},
      head: {transform: `rotate(${Math.round(7 * wobble - 11 * headFirst - 19 * leak)} -7 -64)`},
      arm: {transform: `rotate(${Math.round(-32 * reach * (1 - leak) + 8 * wobble)} 0 0)`},
      'caught-tail': {transform: `translate(277 164) skewY(${Math.round(7 * pull - 13 * leak)})`, opacity: pinned ? 1 : 0},
      'escaping-air': {transform: `${translate(274 + 26 * leak, 151 - 22 * leak + 2 * wobble)} scale(${.72 + .78 * leak})`, opacity: showAir},
    };
  },
};
