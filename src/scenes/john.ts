import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { ease, part, pixelText, place, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const orange = racerById('john').color;
const glowDefinitions = '<defs>' +
  '<radialGradient id="john-orange-halo"><stop offset="0" stop-color="#ffe795" stop-opacity=".94"/>' +
  '<stop offset=".49" stop-color="#fda74f" stop-opacity=".83"/><stop offset="1" stop-color="#fa6b2f" stop-opacity="0"/></radialGradient>' +
  '<clipPath id="john-earth"><circle cx="188" cy="186" r="146"/></clipPath></defs>';

function watchingDriver(side: 'left' | 'right', jacket: string): string {
  return path('M-17 1H17L22 5H-22Z', '#2f3148') +
    path('M-12-22H12L11-8H15V0H3V-7H-2V0H-16V-7H-12Z', '#272d48') +
    path('M-13-37H11L16-29V-17H-15V-28Z', '#222b4b') +
    path('M-10-35H10L12-29V-19H-11L-12-27Z', jacket) +
    path('M-9-28H-4V-25H-9ZM3-31H8V-28H3Z', '#ffedbb') +
    path('M-11-55H8L13-49V-37L5-34H-9L-13-41V-50Z', '#49364e') +
    path('M-9-52H7L10-48V-39L4-36H-7L-10-41V-48Z', '#d79471') +
    path('M-13-52H-9V-57H8V-53H13V-49H-13Z', jacket) +
    rect(-6, -45, 3, 2, '#503950') + rect(5, -45, 3, 2, '#503950') +
    part(`sunglasses-${side}`, path('M-13-3H-2L1-1 4-3H14V3H11V6H5L2 3H-1L-5 6H-11V3H-13Z', '#132746') +
      path('M-11-1H-5L-7 2H-11ZM5-1H11L9 2H5Z', '#7fa9bc'));
}

function frontRow(name: string, x: number, face: number): string {
  const tops = ['#537eaa', '#b4658c', '#5d9a8d', '#bb8e57', '#775fa2'];
  const crowd = tops.map((top, i) => {
    const left = i * 11;
    return path(`M${left} 0h8v-11h-8Z`, top) +
      rect(left + 1, -17, 6, 7, i % 2 ? '#d9a681' : '#b98163') +
      rect(left + (face > 0 ? 5 : 0), -15, 3, 2, '#eec69b') +
      rect(left + 1, -18, 6, 2, '#383850');
  }).join('');
  return place(part(name, crowd), `translate(${x} 124)`);
}

function exposureMeter(): string {
  return rect(257, 13, 112, 44, '#243458') + rect(260, 16, 106, 38, '#182d4d') +
    pixelText('EXPOSURE', 268, 29, 11, '#e0d2bc') +
    rect(268, 44, 53, 3, '#516380') +
    part('exposure-bar', rect(268, 44, 53, 3, '#f7c67e')) +
    part('exposure-low', pixelText('−2', 337, 48, 12, '#ffebbf')) +
    part('exposure-high', pixelText('−4', 337, 48, 12, '#ffebbf'));
}

function circuitShot(): string {
  return circuitBackdrop() +
    frontRow('crowd-left', 27, 1) + frontRow('crowd-right', 105, -1) +
    place(raceCar('#cb5157', '#f1957e', '#974555', '01'), 'translate(8 144) scale(.91)') +
    place(raceCar('#559aba', '#a8d9de', '#355d85', '03'), 'translate(287 135) scale(.95)') +
    part('halo', '<ellipse cx="0" cy="0" rx="100" ry="68" fill="url(#john-orange-halo)"/>') +
    part('orange-car', raceCar(orange, '#ffbc60', '#ac492c', '02')) +
    part('paint-glow', '<ellipse cx="198" cy="154" rx="112" ry="70" fill="url(#john-orange-halo)"/>') +
    place(watchingDriver('left', '#d56d60'), 'translate(66 190)') +
    place(watchingDriver('right', '#54a0ac'), 'translate(316 190)') +
    part('orange-wash', rect(0, 0, 384, 216, '#ff9135')) +
    part('exposure-meter', exposureMeter());
}

function earth(): string {
  return '<circle cx="188" cy="186" r="150" fill="#446b91"/>' +
    '<circle cx="188" cy="186" r="147" fill="#76adba"/><g clip-path="url(#john-earth)">' +
    rect(40, 38, 296, 181, '#1d5275') +
    path('M38 109L73 78 114 58 139 45 197 37 233 48 261 63 288 75 309 96 304 114 270 103 243 110 230 104 212 111 197 104 181 116 163 103 157 113 145 118 129 105 113 101 92 106 75 101 47 120Z', '#487b78') +
    path('M168 108L181 114 191 122 193 132 207 135 210 142 201 145 189 140 184 127 177 120Z', '#7e9d83') +
    path('M214 122L221 114 232 117 240 123 239 136 230 144 217 138 213 131Z', '#78a18b') +
    path('M220 150H234L246 157H257L264 164 257 169 242 165 233 161 221 159Z', '#6a9784') +
    path('M277 186L284 173 298 164 313 167 327 179 334 193 341 216H266L267 198Z', '#6e9a86') +
    path('M45 144H89L100 150H137V153H87L77 149H48ZM132 76H154L163 80H190V84H158L149 81H132ZM248 99H277L287 104H307V107H282L268 103H248ZM249 193H290L309 188H337V191H308L294 197H249Z', '#8cbdc0') +
    '</g>';
}

const satellite = path('M-18-12H15V12H-18Z', '#2a3857') +
  rect(-14, -9, 27, 18, '#a5b6bf') + rect(-5, -7, 10, 14, '#dbe5d9') +
  path('M-18-2H-27V-11H-55V12H-27V2H-18ZM15-2H24V-11H52V12H24V2H15Z', '#739bb5') +
  path('M-52-8H-30V9H-52ZM27-8H49V9H27Z', '#33538c') +
  path('M-45-8H-43V9H-45ZM-37-8H-35V9H-37ZM34-8H36V9H34ZM42-8H44V9H42ZM-52-1H-30V2H-52ZM27-1H49V2H27Z', '#6d96b4') +
  path('M-8-9V-17L-13-24H7L6-18H-2V-9Z', '#c9d3ca');

function orbitShot(): string {
  const stars = Array.from({length: 28}, (_, i) =>
    rect(5 + (i * 97) % 371, 12 + (i * 47) % 182, i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? '#9cbbcb' : '#647b9e')).join('');
  return rect(0, 0, 384, 216, '#111d3e') + stars + part('earth', earth()) +
    part('satellite', satellite) +
    part('orbital-spot', '<ellipse cx="226" cy="128" rx="32" ry="29" fill="url(#john-orange-halo)"/>' +
      path('M217 118H230V122H235V131H231V138H220V134H215V122H217Z', '#ff9c42') +
      path('M221 122H229V131H221Z', '#fff3a2')) +
    part('reticle', '<path d="M206 119V108H218 M235 108H244V119 M244 137V148H234 M217 148H206V137 M244 122L268 101H367" fill="none" stroke="#f8c88d" stroke-width="1"/>' +
      rect(264, 82, 105, 17, '#172a49') + pixelText('BANDAR CIRCUIT', 268, 94, 11, '#ffd985')) +
    rect(11, 11, 112, 19, '#203552') + pixelText('SATELLITE VIEW', 17, 24, 11, '#d1e5df');
}

export const johnScene: RacerScene = {
  id: 'john',
  scoreBreak: {beat: 1},
  location: 'CIRCUIT FEED',
  duration: 16100,
  recap: 'John’s orange car gets so bright that the marshals put on sunglasses and the camera turns its exposure down. The car is still visible as an orange glow from orbit.',
  outcome: {code: 'RACE SUSPENDED', detail: 'Excessive orange luminosity.'},
  beats: [
    {at: 0, still: 1280, label: 'John’s car is looking very orange.'},
    {at: 2390, still: 4100, label: 'And it’s getting brighter.'},
    {at: 5340, still: 6920, label: 'Sunglasses on. Adjusting exposure.'},
    {at: 8740, still: 10600, label: 'The camera can only see orange.'},
    {at: 11760, still: 14310, label: 'You can see Bandar Circuit from orbit.'},
  ],
  cues: [
    {at: 0, tone: 78, duration: 1.85, sweepTo: 142, wave: 'sawtooth', gain: .028},
    {at: 2510, tone: 126, duration: 2.11, sweepTo: 194, wave: 'triangle', gain: .031},
    {at: 5340, tone: 550, duration: .13, wave: 'square', gain: .018},
    {at: 6810, tone: 467, duration: .14, wave: 'square', gain: .019},
    {at: 8240, tone: 371, duration: .15, wave: 'square', gain: .019},
    {at: 8810, tone: 178, duration: 2.64, sweepTo: 350, wave: 'triangle', gain: .039},
    {at: 11840, tone: 764, duration: .51, sweepTo: 531, wave: 'sine', gain: .027},
    {at: 13410, tone: 610, duration: .19, wave: 'sine', gain: .02},
    {at: 14440, tone: 495, duration: .26, wave: 'sine', gain: .02},
  ],
  art: () => stage('john', glowDefinitions + part('grid-view', circuitShot()) + part('orbital-view', orbitShot())),
  layers: time => {
    const heat = ease(time, 280, 10130);
    const glasses = ease(time, 4100, 5360);
    const turning = ease(time, 2360, 4660);
    const metering = ease(time, 5170, 5660) * (1 - ease(time, 9460, 10130));
    const compensation = .026 * (1 + Math.sin(time / 269)) * metering;
    const wash = Math.max(0, .21 * heat + .79 * ease(time, 8720, 10390) - compensation);
    const orbit = time >= 11760;
    const lock = ease(time, 11880, 13410);
    const float = ease(time, 11760, 15130);
    return {
      'grid-view': {display: orbit ? 'none' : 'inline'},
      'crowd-left': {transform: translate(3 * turning, -2 * turning)},
      'crowd-right': {transform: translate(5 * turning, -turning)},
      halo: {transform: `translate(198 149) scale(${.76 + 1.32 * heat})`, opacity: .38 + .56 * heat},
      'orange-car': {transform: `${translate(102, 105 + Math.sin(time / 129) * (1 - heat))} scale(2.04)`},
      'paint-glow': {opacity: .11 + .62 * heat},
      'sunglasses-left': {transform: translate(1, -19 - 25 * glasses), opacity: glasses},
      'sunglasses-right': {transform: translate(-1, -19 - 25 * glasses), opacity: glasses},
      'orange-wash': {opacity: wash},
      'exposure-meter': {transform: translate(0, -8 * (1 - metering)), opacity: metering},
      'exposure-bar': {transform: `translate(268 0) scale(${1 - .72 * ease(time, 5350, 8410)} 1) translate(-268 0)`},
      'exposure-low': {opacity: time < 7460 ? 1 : 0},
      'exposure-high': {opacity: time < 7460 ? 0 : 1},
      'orbital-view': {display: orbit ? 'inline' : 'none'},
      earth: {transform: `translate(226 128) scale(${.91 + .09 * float}) translate(-226 -128)`},
      satellite: {transform: `${translate(68 + 31 * float, 57 - 10 * float)} rotate(-19) scale(.72)`},
      'orbital-spot': {opacity: lock},
      reticle: {opacity: lock},
    };
  },
};
