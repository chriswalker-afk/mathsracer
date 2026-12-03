import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { driver, ease, part, pixelText, place, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const colour = racerById('paul-g').color;

function puddle(x: number, y: number, scale: number, sauce: string, shine: string): string {
  return place(path('M-47 1H-36L-27-4H-12L-9-8H9L14-4H29L37 0H48V5H33L24 9H-16L-26 6H-45Z', sauce) +
    path('M-37 1H-24L-15-3H6L13 0H26V2H10L2 0H-14L-22 4H-37ZM16 5H27V7H16Z', shine),
    `translate(${x} ${y}) scale(${scale})`);
}

function bottle(sauce: string, shine: string, cap: string): string {
  return path('M-8-84H8V-65L15-58 21-47V-5L15 0H-15L-21-5V-47L-15-58-8-65Z', '#542c39') +
    path('M-5-80H5V-63L13-54 17-46V-8L13-5H-12L-17-8V-46L-10-58-5-63Z', sauce) +
    path('M-12-49L-7-56-3-58V-49L-7-44V-13H-12Z', shine) +
    rect(-10, -89, 20, 12, '#683440') + rect(-8, -87, 16, 8, cap) +
    rect(-6, -87, 3, 8, '#f0cd88') + rect(3, -87, 2, 8, '#f0cd88');
}

function condiments(): string {
  const bowl = path('M-16-7H16V0L9 7H-9L-16 0Z', '#715b60') +
    rect(-16, -8, 32, 4, '#eee1bc') + rect(-11, -7, 22, 2, '#c87e48') +
    path('M-13-3H13V-1L7 4H-7Z', '#a4a19c');
  return puddle(132, 185, .72, '#b06038', '#e29b55') +
    puddle(199, 189, .96, '#e79141', '#f5c066') +
    puddle(287, 186, .55, '#b96732', '#f0ae57') +
    puddle(321, 198, .71, '#b97639', '#efaf5d') +
    place(bottle('#d79949', '#f9c16b', '#e59853'), 'translate(145 171) rotate(-9) scale(.40)') +
    place(bottle('#8b9f56', '#b9bd70', '#9f6348'), 'translate(163 177) rotate(11) scale(.32)') +
    place(bowl, 'translate(124 180) scale(.8)') + place(bowl, 'translate(228 184) scale(.86)') +
    place(bowl, 'translate(300 184) scale(.74)');
}

function crew(shirt: string): string {
  return path('M-18-1H18L22 4H-23Z', '#282c43') +
    path('M-13-24H13L11-8H15V0H3V-8H-1V0H-16V-8H-12Z', '#283b53') +
    path('M-13-38H10L17-30V-17L8-15H-12L-17-23Z', '#293c50') +
    path('M-11-35H9L14-29 12-20H-11L-14-25Z', shirt) +
    rect(-12, -25, 24, 3, '#edf0ae') +
    path('M-12-53H7L11-47V-35H-8L-12-41Z', '#e5a578') +
    path('M-16-51H-11V-56H8V-51H14V-47H-16Z', '#344f68') +
    rect(-10, -55, 16, 2, '#88b1ac') + rect(5, -44, 3, 2, '#283b50') +
    path('M11-32H16L24-26H30V-20H21L12-25Z', shirt) +
    rect(24, -25, 7, 5, '#e5a578');
}

const mop = path('M-2-30H2V3H-2Z', '#d2a772') +
  path('M-12 1H12L15 6H-15Z', '#ece0bb') + rect(-12, 6, 24, 3, '#7a8996');

function barrier(): string {
  const stripes = Array.from({length: 11}, (_, i) => {
    const x = 100 + 22 * i;
    return path(`M${x} 179h10l7 9h-10Z`, '#352d43');
  }).join('');
  return rect(96, 177, 254, 13, '#815449') +
    rect(99, 179, 247, 9, '#ffd069') + stripes +
    path('M101 169H109V204H116V208H94V204H101ZM338 169H346V204H353V208H331V204H338Z', '#2c374b') +
    path('M102 171H106V203H102ZM339 171H343V203H339Z', '#adc9c2') +
    rect(124, 170, 102, 26, '#623e4f') + rect(127, 173, 96, 20, '#ffda87') +
    pixelText('SAUCE ZONE', 135, 187, 13, '#4f364a');
}

const sauceFlow = path('M235 143L242 144 241 150 227 156 220 168 205 174 199 187H172L176 179 190 171 195 163 214 153Z', '#c3583d') +
  path('M235 145L231 151 211 157 201 172 181 184H192L204 175 221 169 227 155 239 147Z', '#f39245') +
  path('M232 146L212 154 200 162 203 159 222 151ZM191 172H197L189 177H185Z', '#ffd071');

export const paulGScene: RacerScene = {
  id: 'paul-g',
  scoreBreak: {beat: 1},
  location: 'STARTING GRID',
  duration: 16800,
  recap: 'Paul G spots hot sauce on the grid and the pit crew tries to mop it up. A crew member slips, tipping the bottle. A barrier goes up around the much larger spill.',
  outcome: {code: 'DNS', detail: 'Sauce exclusion zone established.'},
  beats: [
    {at: 0, still: 1050, label: 'Paul G to the grid.'},
    {at: 2110, still: 2980, label: 'He’s spotted the sauce.'},
    {at: 4410, still: 6060, label: 'The pit crew will handle it.'},
    {at: 7110, still: 8280, label: 'Mind that bottle!'},
    {at: 9150, still: 10490, label: 'That made things worse.'},
    {at: 12880, still: 14920, label: 'Paul is staying outside the sauce zone.'},
  ],
  cues: [
    {at: 630, tone: 424, duration: .15, wave: 'triangle'},
    {at: 2520, tone: 380, duration: .33, sweepTo: 157, wave: 'triangle', gain: .032},
    {at: 3310, tone: 818, duration: .15, noise: true, gain: .021},
    ...[4750, 5280, 5810, 6340, 6870].map(at => ({at, tone: 980, duration: .24, noise: true, gain: .015})),
    {at: 7470, tone: 420, duration: .48, sweepTo: 1105, wave: 'sine', gain: .035},
    {at: 8140, tone: 200, duration: .32, sweepTo: 65, wave: 'triangle', gain: .041},
    {at: 8590, tone: 670, duration: 1.2, noise: true, gain: .035},
    {at: 9220, tone: 167, duration: .53, sweepTo: 70, wave: 'sine'},
    {at: 11960, tone: 2260, duration: .065, sweepTo: 2090, wave: 'sine', gain: .014},
    {at: 12055, tone: 2320, duration: .083, sweepTo: 2160, wave: 'sine', gain: .012},
    {at: 12640, tone: 310, duration: .16, noise: true, gain: .028},
    {at: 13120, tone: 346, duration: .13, wave: 'triangle'},
    {at: 13940, tone: 524, duration: .21, wave: 'triangle'},
  ],
  art: () => stage('paul-g', circuitBackdrop() +
    place(raceCar(colour, '#ffa185', '#9d3847', '02'), 'translate(166 109) scale(2.06)') +
    condiments() +
    part('cleaner', crew('#549a91')) + part('mop', mop) +
    part('bottle', bottle('#cc5636', '#f28b4c', '#df8657') +
      rect(-16, -43, 32, 30, '#f5dfad') +
      pixelText('HOT', -10, -31, 10, '#9e4140') + pixelText('SAUCE', -14, -19, 9, '#9e4140')) +
    part('skid-marks', path('M245 183H257V185H245ZM250 174H261V176H250ZM239 178H248V180H239Z', '#e8cd9c')) +
    part('slipping-crew', crew('#c9a751')) +
    part('spill', puddle(245, 195, 2.32, '#c8533c', '#ef934b') +
      puddle(198, 189, 1.35, '#e47b41', '#f7b761') +
      puddle(300, 202, .88, '#e79444', '#ffc877')) +
    part('sauce-stream', sauceFlow) +
    part('splatter', path('M187 162H193V169H187ZM215 153H222V159H215ZM244 170H251V176H244ZM181 178H186V182H181Z', '#ffae59')) +
    part('paul', driver('paul-g', colour)) +
    part('barrier', barrier())),
  layers: time => {
    const enter = ease(time, 1220, 2730);
    const retreat = ease(time, 3070, 4340);
    const secondRetreat = ease(time, 12450, 13930);
    const stride = Math.sin(time / 118) * (Math.sin(enter * Math.PI) + Math.sin(retreat * Math.PI) + Math.sin(secondRetreat * Math.PI));
    const callOut = ease(time, 2560, 3050) * (1 - ease(time, 3560, 4210));
    const clean = ease(time, 4320, 5100);
    const sweep = Math.sin(time / 180) * clean * (1 - ease(time, 7180, 8080));
    const helper = ease(time, 4800, 6120);
    const slip = ease(time, 7280, 8170);
    const recover = ease(time, 9110, 10620);
    const skid = ease(time, 7400, 8040) * (1 - ease(time, 8570, 8930));
    const tip = ease(time, 7980, 9250);
    const spill = ease(time, 8390, 10270);
    const pouring = ease(time, 8420, 9090) * (1 - ease(time, 10550, 11720));
    const inspect = ease(time, 11580, 11870) * (1 - ease(time, 12310, 12710));
    const block = ease(time, 12880, 13910);
    const bounce = ease(time, 13840, 13955) * (1 - ease(time, 13955, 14240));
    return {
      cleaner: {transform: `${translate(89 + 46 * clean + 7 * sweep - 12 * tip, 177)} rotate(${Math.round(-7 * sweep - 10 * tip)})`, opacity: clean},
      mop: {transform: `${translate(161 + 13 * sweep - 7 * tip, 188)} rotate(${Math.round(21 * sweep - 33 * tip)})`, opacity: clean},
      'skid-marks': {opacity: skid},
      'slipping-crew': {transform: `${translate(397 - 138 * helper + 14 * slip - 29 * recover, 180 + 6 * slip - 7 * recover)} rotate(${Math.round(60 * slip - 45 * recover + 8 * inspect)})`, opacity: helper},
      bottle: {transform: `${translate(329 - 7 * tip, 178 - 7 * tip)} rotate(${Math.round(-72 * tip)})`},
      spill: {transform: `translate(245 195) scale(${.1 + .9 * spill} ${.55 + .45 * spill}) translate(-245 -195)`, opacity: spill},
      'sauce-stream': {transform: `translate(238 144) scale(${.37 + .63 * pouring}) translate(-238 -144)`, opacity: pouring},
      splatter: {transform: translate(-11 * pouring, -4 - Math.sin(time / 95) * 7), opacity: pouring * .83},
      paul: {transform: `${translate(14 + 76 * enter - 27 * retreat - 18 * secondRetreat, 183 - 3 * Math.abs(stride))} rotate(${Math.round(-11 * callOut)}) scale(1.16)`, opacity: ease(time, 1210, 1650)},
      'leg-left': {transform: `rotate(${Math.round(29 * stride)})`},
      'leg-right': {transform: `rotate(${Math.round(-29 * stride)})`},
      'driver-arm': {transform: `rotate(${Math.round(-125 * callOut)})`},
      barrier: {transform: translate(0, 49 * (1 - block) - 4 * bounce), opacity: block},
    };
  },
};
