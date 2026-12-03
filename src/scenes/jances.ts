import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { ease, part, pixelText, place, sceneHead, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const colour = racerById('jances').color;
const chalk = '#f0edc8';

function classroom(): string {
  const floorboards = Array.from({length: 5}, (_, i) => rect(0, 169 + i * 10, 384, 1, '#8a685c')).join('');
  return rect(0, 0, 384, 216, '#ac9e99') + rect(0, 0, 384, 14, '#665d72') +
    rect(0, 14, 384, 3, '#e0bd9d') + rect(0, 128, 384, 23, '#a18783') +
    rect(0, 150, 384, 10, '#766375') + rect(0, 158, 384, 58, '#bd9a7e') + floorboards +
    rect(10, 29, 85, 82, '#675b70') + rect(14, 34, 77, 70, '#87b9bd') +
    path('M14 88L38 71 54 82 71 69 91 79V104H14Z', '#649e9b') +
    path('M20 36H43L20 82H14V63ZM62 36H77L47 94H34Z', '#b5d9c7') +
    rect(47, 34, 3, 70, '#726785') + rect(14, 67, 77, 3, '#726785') +
    rect(6, 108, 93, 6, '#d5b794') + path('M14 160H62L136 204H76Z', '#d8b88f') +
    rect(110, 24, 263, 143, '#6c5155') + rect(114, 27, 255, 134, '#c59b77') +
    rect(120, 32, 244, 123, '#2c544e') + rect(122, 35, 240, 116, '#325e57') +
    path('M132 53H190V54H132ZM238 40H249V42H238ZM143 107H164V108H143ZM265 138H293V139H265Z', '#53786b') +
    rect(112, 157, 260, 6, '#9c785e') + rect(221, 156, 24, 3, '#dbcda5') +
    rect(253, 155, 8, 2, '#f3ebc5');
}

function workOnBoard(): string {
  return pixelText('F = ma', 131, 56, 18, chalk) +
    part('acceleration', pixelText('a = F/m', 132, 80, 17, chalk)) +
    part('velocity', pixelText('v = u + at', 131, 103, 16, '#d1e9b5')) +
    part('diagram',
      path('M246 101H348V103H244V54H246ZM241 57L245 49 249 57ZM344 97L353 102 344 107Z', '#b1d0a7') +
      path('M249 93L337 58V61L249 96Z', chalk) +
      path('M253 90H259V95H253ZM280 79H286V84H280ZM306 69H312V74H306ZM331 59H337V64H331Z', '#e7c37e') +
      pixelText('v', 235, 49, 10, chalk) + pixelText('t', 351, 111, 10, chalk)) +
    part('integral', pixelText('s = ∫ v dt', 133, 124, 15, chalk)) +
    part('motion-equation', rect(125, 128, 233, 22, '#babc89') +
      rect(127, 130, 229, 18, '#2e544c') +
      pixelText('s = ut + ½at²', 135, 144, 16, '#fff2bb')) +
    part('chalk-dust', path('M-6-4H-4V-2H-6ZM1-6H3V-4H1ZM6 2H9V4H6ZM0 2H2V5H0Z', '#e9debc'));
}

function gridCall(): string {
  return rect(268, 40, 88, 61, '#24324f') +
    rect(271, 43, 82, 55, '#5c6f8a') +
    rect(274, 46, 76, 49, '#172b46') +
    pixelText('GRID CALL', 284, 59, 10, '#c9e2dd') +
    part('call-three', rect(289, 65, 9, 3, '#f58268') + rect(307, 65, 9, 3, '#f58268') +
      rect(325, 65, 9, 3, '#f58268') + pixelText('3', 307, 89, 22, '#ffe18c')) +
    part('call-two', rect(289, 65, 9, 3, '#f58268') + rect(307, 65, 9, 3, '#f58268') +
      rect(325, 65, 9, 3, '#45516a') + pixelText('2', 307, 89, 22, '#ffe18c')) +
    part('call-one', rect(289, 65, 9, 3, '#f58268') + rect(307, 65, 9, 3, '#45516a') +
      rect(325, 65, 9, 3, '#45516a') + pixelText('1', 307, 89, 22, '#ffe18c'));
}

function lecturer(): string {
  const hand = path('M-7-4H7L30-5 46-12H56V-5L48 2 24 7H-7Z', '#44395b') +
    path('M0-3H9L29-2 44-9H48V-3L45 0 25 5H0Z', '#916caa') +
    path('M46-10H56L60-7V-3H52L48 0H46Z', '#da9b78') + rect(55, -10, 8, 2, '#f6e9c6');
  return path('M59 118H91L109 128 120 174H45L47 137Z', '#3d3552') +
    path('M60 121H92L104 130 113 172H50L51 139Z', colour) +
    path('M59 125L80 135 87 128 96 130 84 141 80 172H73L75 140Z', '#ead7c4') +
    path('M59 145L72 156 64 162 49 153Z', '#72558e') +
    part('lecturer-head', sceneHead('jances', 58, 78, 48)) +
    place(part('gesture', hand), 'translate(101 128)') +
    path('M22 161H113L129 171V179H118V198H108V180H39V200H28V179H19V170Z', '#704f60') +
    path('M23 168L32 163H112L123 170H23Z', '#dda97b') +
    rect(24, 173, 101, 4, '#aa785e') + rect(37, 181, 75, 4, '#8f6165') +
    path('M33 163L48 159H65L74 164 57 169 37 167Z', '#57465d') +
    path('M36 162L48 160H64L71 164 57 167 38 165Z', '#eadab5') +
    rect(96, 157, 12, 6, '#49546d') + part('desk-signal', rect(99, 158, 5, 3, '#f39074'));
}

export const jancesScene: RacerScene = {
  id: 'jances',
  scoreBreak: {beat: 1},
  location: 'CIRCUIT FEED',
  duration: 16850,
  recap: 'Race control calls Jances to the grid while she is teaching. She keeps working at the board and finishes the equations of motion instead of racing.',
  outcome: {code: 'DNS', detail: 'Theoretical race completed. Practical race pending.'},
  beats: [
    {at: 0, still: 1110, label: 'Jances, report to the starting grid.'},
    {at: 2110, still: 3610, label: 'Class is already in session.'},
    {at: 4450, still: 5530, label: 'Race control would like a word.'},
    {at: 7110, still: 9440, label: 'Jances carries on with the calculation.'},
    {at: 12460, still: 14770, label: 'The race has equations of motion.'},
  ],
  cues: [
    {at: 670, tone: 571, duration: .14, wave: 'square', gain: .02},
    {at: 950, tone: 392, duration: .18, wave: 'triangle'},
    {at: 2110, tone: 643, duration: .35, wave: 'sine'},
    {at: 3100, tone: 1980, duration: .22, noise: true, gain: .018},
    {at: 4450, tone: 618, duration: .16, wave: 'square', gain: .022},
    {at: 5330, tone: 618, duration: .16, wave: 'square', gain: .022},
    {at: 6210, tone: 618, duration: .16, wave: 'square', gain: .022},
    {at: 6770, tone: 234, duration: .13, sweepTo: 151, wave: 'triangle', gain: .022},
    ...[7360, 8190, 9160, 10140, 11370, 12320].map(at => ({at, tone: 2050, duration: .29, noise: true, gain: .021})),
    {at: 13520, tone: 523, duration: .29, wave: 'triangle', gain: .028},
    {at: 13990, tone: 698, duration: .41, wave: 'sine'},
  ],
  art: () => stage('jances',
    part('grid', circuitBackdrop() +
      place(raceCar(colour, '#efc8ff', '#704895', '02'), 'translate(106 109) scale(1.98)')) +
    part('classroom', classroom() + workOnBoard() + part('grid-call', gridCall()) + lecturer())),
  layers: time => {
    const inClass = time >= 2110;
    const alert = ease(time, 4450, 4690) * (1 - ease(time, 6710, 7090));
    const waveOff = ease(time, 6360, 6720) * (1 - ease(time, 6980, 7410));
    const explain = Math.sin(time / 310) * (1 - alert) * (1 - ease(time, 13700, 16100));
    const write = ease(time, 7340, 11240);
    const chalking = ease(time, 7310, 7910) * (1 - ease(time, 12700, 13980));
    const finalPose = ease(time, 12690, 13740);
    return {
      grid: {display: inClass ? 'none' : 'inline'},
      classroom: {display: inClass ? 'inline' : 'none'},
      acceleration: {opacity: ease(time, 3180, 3950)},
      velocity: {opacity: ease(time, 7380, 8400)},
      diagram: {opacity: ease(time, 8560, 9830)},
      integral: {opacity: ease(time, 10470, 11760)},
      'motion-equation': {opacity: ease(time, 12690, 13670)},
      'chalk-dust': {transform: translate(146 + 76 * write, 81 + 32 * write + 2 * Math.sin(time / 70)), opacity: chalking * .85},
      'grid-call': {transform: translate(0, -9 * (1 - alert)), opacity: alert},
      'call-three': {opacity: time < 5330 ? 1 : 0},
      'call-two': {opacity: time >= 5330 && time < 6210 ? 1 : 0},
      'call-one': {opacity: time >= 6210 ? 1 : 0},
      'lecturer-head': {transform: `rotate(${Math.round(-5 * chalking + 7 * waveOff)} 82 123)`},
      gesture: {transform: `rotate(${Math.round(-32 - 16 * explain + 94 * waveOff - 43 * finalPose)})`},
      'desk-signal': {opacity: alert},
    };
  },
};
