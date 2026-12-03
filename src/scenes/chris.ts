import { circuitBackdrop, path, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { driver, ease, part, pixelText, place, sceneHead, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

function steeringWheel(colour: string, rim: string): string {
  return `<path fill="${colour}" fill-rule="evenodd" d="M-24-25H24L39-10V16L24 31H-24L-39 16V-10ZM-20-17H20L29-7V13L20 23H-20L-29 13V-7Z"/>` +
    path('M-36-9L-24-22H24L36-9V-4H31V-8L20-18H-20L-31-8V-4H-36Z', rim) +
    path('M-30 2H-12L-5 8H5L12 2H30V9H15L8 15V26H-8V15L-15 9H-30Z', colour) +
    rect(-9, 2, 18, 10, rim) + rect(-4, 4, 8, 4, '#cedde0');
}

function spectacles(outer: string, shine: string): string {
  return path('M-60-14H-11L-6-10H6L11-14H60L67-8V17L58 26H17L9 19V4H-9V19L-17 26H-58L-67 17V-8ZM-60-9V15L-54 21H-21L-15 15V-9ZM15-9V15L21 21H54L60 15V-9Z', outer) +
    rect(-69, -8, 8, 7, shine) + rect(61, -8, 8, 7, shine) + rect(-8, -9, 16, 3, shine) +
    '<g opacity=".32">' + path('M-59-8H-17V14L-22 20H-54L-59 14ZM17-8H59V14L54 20H22L17 14Z', '#90ddef') + '</g>' +
    path('M-54-4H-34L-41 0H-53ZM22-4H42L35 0H22Z', '#d4f9ff');
}

function cabin(): string {
  return path('M0 0H384V12H0Z', '#1a263e') +
    path('M0 0H28L62 151H46L22 98 14 45 6 30 0 30ZM384 0H357L322 151H340L362 98 371 45 378 30H384Z', '#19263e') +
    path('M18 7H28L62 150H54ZM363 7H354L322 150H331Z', '#44617d') +
    rect(163, 9, 62, 8, '#26324a') + rect(164, 16, 60, 14, '#172a45') +
    rect(169, 18, 50, 9, '#7795ac') + rect(171, 24, 46, 2, '#3d5e7b') +
    path('M0 153H61L83 146H300L325 153H384V216H0Z', '#131e35') +
    path('M0 158H70L89 151H296L320 158H384V177H0Z', '#3b536d') +
    rect(0, 177, 384, 6, '#223a56') + rect(0, 187, 384, 29, '#20324d') +
    path('M35 169H89V192H35ZM263 165H335V207H263Z', '#142640') +
    path('M40 173H83V177H40ZM40 181H83V185H40ZM271 171H327V186H271ZM282 192H316V197H282Z', '#526f8b') +
    rect(274, 174, 50, 9, '#152b43') + rect(279, 177, 13, 3, '#aecd92') +
    part('wheel', place(steeringWheel('#141e35', '#586780'), 'scale(1.56)'));
}

function map(): string {
  return path('M-91-37L-59-46H-24L-12-42H32L49-49 89-42 101-32V39L65 48H32L17 44H-26L-51 49-93 41Z', '#202d47') +
    path('M-88-33L-57-42H-27L-10-37H31L52-44 91-37 96-30V34L63 43H33L19 39H-26L-51 44-88 36Z', '#f4dfac') +
    path('M-51-42L-46 42-49 43-55-40ZM-10-37L-3 39-7 41-14-38ZM52-44L56 42 52 43 48-42Z', '#c9a772') +
    path('M-67-26H-43L-34-15H-19V-6H-32L-45-15H-67ZM37-29H51L62-14H80V-5H61L49-19H37Z', '#a9b877') +
    path('M-85 15H-61L-47 3H-32L-22 12H-3L9 1H27L41 15H66L81 10H95V18H84L70 28H38L25 12H13L1 24H-25L-35 13H-44L-57 25H-84Z', '#71aabd') +
    path('M-78 28H-51L-37 21H-19L-7 4H4L19-14H42L53-8H75V-2H52L41-8H22L8 10H-3L-15 27H-35L-50 35H-78Z', '#c75d54') +
    path('M7-15H14V-11H17V-5H13V-2H9V-6H5V-11H7Z', '#da503e') + rect(9, -12, 4, 4, '#fff0be') +
    pixelText('N', -74, -19, 9, '#65735f') + path('M-73-14L-69-8H-77Z', '#65735f') +
    rect(67, -29, 13, 2, '#9c8061') + rect(69, -25, 13, 2, '#9c8061');
}

const colour = racerById('chris').color;
const glove = path('M-8-5H0V-10H5V-7H9V-1H14V8H8V14H-4V8H-8Z', '#172844') +
  path('M-6-4H3V-8H5V-4H8V1H11V6H6V12H-3V6H-6Z', '#d3e6e8') + rect(-4, 8, 10, 5, '#4b78b9');

function parkedCar(): string {
  return '<defs><clipPath id="chris-passenger-window">' + path('M189 112H247L269 147H189Z', '#fff') + '</clipPath></defs>' +
    path('M73 188H297L314 194H60Z', '#28314f') +
    rect(81, 160, 29, 33, '#19233d') + rect(262, 160, 29, 33, '#19233d') +
    path('M72 149H87L112 105H249L276 143H296V181H287V188H82V182H72Z', '#122344') +
    path('M78 150H91L117 110H246L273 148H291V177H282V182H87V178H78Z', colour) +
    path('M94 149L116 110H246L273 149Z', '#192d4b') +
    path('M103 145L122 114H182V145ZM189 114H244L264 145H189Z', '#74abc4') +
    path('M108 142L123 115H137L121 142ZM218 115H236L248 133H241Z', '#a2cfdf') +
    path('M130 132H151L155 146H126ZM209 132H233L237 146H205Z', '#325c7b') +
    place(steeringWheel('#162541', '#536c7d'), 'translate(147 144) scale(.40)') +
    '<g clip-path="url(#chris-passenger-window)">' +
    part('passenger', path('M211 147V135L218 130H230L236 136V147Z', '#253d71') +
      path('M213 146V137L219 132H228L233 137V146Z', '#5278bf') + rect(222, 135, 2, 8, '#c7d9ef') +
      sceneHead('chris', 213, 115, 22)) + '</g>' +
    path('M245 119L258 144H254L241 119Z', '#d2e7ed50') +
    path('M90 151H277L292 156V160H77V156Z', '#a4d2f1') +
    rect(81, 160, 40, 13, '#f6e7ac') + rect(249, 160, 40, 13, '#f6e7ac') +
    rect(83, 162, 35, 4, '#fff5d1') + rect(252, 162, 35, 4, '#fff5d1') +
    path('M132 160H234V173H132Z', '#1c3554') + rect(137, 164, 92, 2, '#426284') +
    rect(87, 177, 197, 6, '#234e7a') + rect(173, 175, 26, 8, '#fff1bf') +
    pixelText('02', 181, 181, 7, '#2a435b') +
    part('passenger-door', path('M266 146H283L295 151V176H283V153H266Z', '#122844') +
      path('M269 147H285V152H291V173H285V151H269Z', '#5fa1dd') + rect(279, 152, 9, 3, '#1e4c7c'));
}

export const chrisScene: RacerScene = {
  id: 'chris',
  scoreBreak: {beat: 0},
  location: 'STARTING GRID',
  duration: 13800,
  recap: 'Chris tries two pairs of glasses and unfolds a map in the cockpit. He then gets out and climbs into the passenger seat to wait for a driver.',
  outcome: {code: 'DNS', detail: 'Driver required.'},
  beats: [
    {at: 0, still: 1420, label: 'Here’s how the grid looks to Chris.'},
    {at: 2320, still: 4300, label: 'Try the other pair, Chris.'},
    {at: 5180, still: 6970, label: 'Is that a road map?'},
    {at: 7930, still: 8920, label: 'Chris, do you actually have a driving licence?'},
    {at: 9810, still: 12250, label: 'Chris is waiting for a driver.'},
  ],
  cues: [
    {at: 0, tone: 158, duration: .18, sweepTo: 71, wave: 'triangle'},
    {at: 840, tone: 1750, duration: .27, noise: true, gain: .025},
    {at: 1630, tone: 1920, duration: .24, noise: true, gain: .021},
    {at: 2910, tone: 587, duration: .13, wave: 'triangle'},
    {at: 4050, tone: 715, duration: .14, sweepTo: 516, wave: 'sine'},
    {at: 5430, tone: 1140, duration: .38, noise: true, gain: .033},
    {at: 6090, tone: 950, duration: .38, noise: true, gain: .028},
    {at: 8050, tone: 727, duration: .2, noise: true, gain: .023},
    {at: 10340, tone: 180, duration: .12, wave: 'triangle'},
    {at: 10880, tone: 127, duration: .14, wave: 'triangle'},
    {at: 11570, tone: 404, duration: .105, noise: true, gain: .04},
    {at: 12090, tone: 648, duration: .14, wave: 'sine'},
  ],
  art: () => stage('chris',
    '<defs><filter id="chris-vision" x="-10%" y="-12%" width="120%" height="124%" color-interpolation-filters="sRGB"><feGaussianBlur data-part="focus" stdDeviation="4"/></filter></defs>' +
    part('track-art', circuitBackdrop()) +
    part('cockpit', cabin() +
      part('glasses', spectacles('#172541', '#8c9daf')) +
      part('spare-glasses', spectacles('#a1713f', '#f2cb77')) +
      part('left-glove', glove) + part('right-glove', glove) +
      part('cloth', path('M-21-11H5L22-2L11 14H-16L-23 3Z', '#daeede') + rect(-14, -5, 21, 7, '#9dd2cd')) +
      part('road-map', map()) +
      part('map-grip-left', glove) + part('map-grip-right', glove)) +
    part('curbside', parkedCar() + part('walking-chris', driver('chris-side', '#436dba', {facing: 'left'})))),
  layers: time => {
    const outside = time >= 9810;
    const raise = ease(time, 400, 1240);
    const lower = ease(time, 2840, 3560);
    const alternate = ease(time, 3540, 4140) * (1 - ease(time, 4830, 5550));
    const wiping = ease(time, 1080, 1510) * (1 - ease(time, 2300, 2730));
    const fold = ease(time, 5260, 6630) * (1 - ease(time, 7880, 8520));
    const walk = ease(time, 9840, 10990);
    const enter = ease(time, 11020, 11800);
    const doorSwing = ease(time, 10570, 11110) * (1 - ease(time, 11490, 11980));
    const step = Math.sin(time / 78) * (time > 9840 && time < 10990 ? 1 : 0);
    const look = Math.round(5 * Math.sin(time / 420)) * (1 - .82 * fold);
    return {
      focus: {stdDeviation: Math.round((4.6 + .55 * Math.sin(time / 960) - .7 * alternate + 1.1 * fold) * 10) / 10},
      'track-art': {filter: outside ? 'none' : 'url(#chris-vision)', transform: outside ? 'translate(0 0)' : `${translate(-30 + look, -16)} scale(1.17)`},
      cockpit: {display: outside ? 'none' : 'inline'},
      wheel: {transform: `${translate(190, 186)} rotate(${Math.round(4 * Math.sin(time / 640))})`},
      glasses: {transform: `${translate(190 + look, 148 - 72 * raise + 84 * lower)} rotate(${Math.round(3 * Math.sin(time / 210))})`, opacity: raise * (1 - lower)},
      'spare-glasses': {transform: `${translate(196 - look, 135 - 61 * alternate)} rotate(${Math.round(-2 * alternate)}) scale(1.06)`, opacity: alternate},
      'left-glove': {transform: `${translate(128, 169 - 78 * Math.max(raise * (1 - lower), alternate))} rotate(-10)`, opacity: Math.max(raise * (1 - lower), alternate)},
      'right-glove': {transform: `${translate(250 + 8 * look, 173 - 82 * Math.max(raise * (1 - lower), alternate))} rotate(13)`, opacity: Math.max(raise * (1 - lower), alternate)},
      cloth: {transform: `${translate(191 + 52 * Math.sin(time / 255), 79 + 6 * Math.cos(time / 240))} rotate(-12)`, opacity: wiping},
      'road-map': {transform: `${translate(194, 153 - 42 * fold)} scale(${.21 + .79 * fold} ${.28 + .72 * fold})`, opacity: fold},
      'map-grip-left': {transform: `${translate(174 - 58 * fold, 165 - 20 * fold)} rotate(-16) scale(.88)`, opacity: fold},
      'map-grip-right': {transform: `${translate(215 + 69 * fold, 166 - 18 * fold)} rotate(12) scale(-.88 .88)`, opacity: fold},
      curbside: {display: outside ? 'inline' : 'none'},
      'passenger-door': {transform: `rotate(${Math.round(-28 * doorSwing)} 276 150)`},
      'walking-chris': {transform: translate(410 - 99 * walk - 63 * enter, 183 - Math.abs(step) * 3 - 22 * enter), opacity: 1 - enter},
      'leg-left': {transform: `rotate(${Math.round(22 * step)})`},
      'leg-right': {transform: `rotate(${Math.round(-22 * step)})`},
      'driver-arm': {transform: `rotate(${Math.round(-72 * doorSwing)})`},
      passenger: {transform: translate(0, 8 - 8 * enter), opacity: ease(time, 11530, 11960)},
    };
  },
};
