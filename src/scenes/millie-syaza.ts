import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { ease, part, pixelText, place, portraitSprite, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const outfits = {
  millie: {base: '#ce713e', light: '#f0a44e', faceX: 65, faceY: 128},
  syaza: {base: '#1c8e86', light: '#5ac1a8', faceX: 174, faceY: 137},
};
type Racer = keyof typeof outfits;

const faceClips = '<defs>' +
  '<clipPath id="millie-face">' +
  path('M0 0H122L130 45V72L126 93 111 113 95 130 57 141 30 133 0 140Z', '#fff') +
  '</clipPath><clipPath id="syaza-face">' +
  path('M140 18H228V132H211L192 136 174 142 152 137 129 127 118 117 126 86 131 63 126 44Z', '#fff') +
  '</clipPath><filter id="pit-camera-colour"><feColorMatrix type="saturate" values=".27"/></filter></defs>';

function head(racer: Racer, x: number, y: number, scale: number): string {
  const {faceX, faceY} = outfits[racer];
  return place(`<g clip-path="url(#${racer}-face)">${portraitSprite('millie-syaza', 0, 0, 228, 200)}</g>`,
    `translate(${x} ${y}) scale(${scale}) translate(-${faceX} -${faceY})`);
}

function parkedCars(): string {
  return circuitBackdrop() +
    place(raceCar(outfits.millie.base, '#ffd29a', '#9d543d', '02'), 'translate(21 134) scale(1.75)') +
    place(raceCar(outfits.syaza.base, '#98e5cd', '#206263', '03'), 'translate(190 104) scale(1.79)');
}

function pitLane(): string {
  const stiles = Array.from({length: 16}, (_, i) => rect(6 + i * 17, 61, 2, 24, '#7c9585')).join('');
  return rect(0, 0, 384, 216, '#444c54') +
    path('M0 0H384V87H0Z', '#425a58') +
    path('M0 23H280V61H0ZM311 28H384V61H311Z', '#526d66') +
    path('M0 61H275V67H0ZM0 82H275V85H0Z', '#2b4849') + stiles +
    path('M0 86H280V65L306 47H384V89L327 95 282 132H0Z', '#6e7a72') +
    path('M0 89H282V68L307 51H384V58H308L290 71V96H0Z', '#9ca68d') +
    path('M0 137H272L322 95H384V109H327L276 151H0Z', '#85887c') +
    path('M0 153H268L276 151V159H0ZM327 115H384V121H321Z', '#343f4d') +
    rect(0, 182, 384, 34, '#3a474f') +
    path('M0 194H384V197H0Z', '#71847a') +
    path('M306 42H365V49H306ZM366 49H373V79H366ZM302 49H307V74H302Z', '#273c43') +
    pixelText('EXIT', 314, 66, 13, '#d0e0af') +
    path('M360 57H369L376 64 369 71H360L368 64Z', '#c9dfad') +
    place(raceCar('#8b8c78', '#dcdbb9', '#59645e', '02'), 'translate(12 150) scale(1.23)') +
    place(raceCar('#6e8980', '#cadcc3', '#4d6360', '03'), 'translate(121 148) scale(1.23)');
}

function sneakingRacer(racer: Racer): string {
  const {base, light} = outfits[racer];
  const foot = path('M-4-3H4V11H9V16H-6V11H-4Z', '#243843') + rect(2, 13, 7, 2, '#bfccbe');
  return path('M-21-2H18L23 4H-23Z', '#45534e') +
    place(part(`${racer}-far-foot`, foot), 'translate(6 -13)') +
    place(part(`${racer}-near-foot`, foot), 'translate(-6 -13)') +
    path('M-12-33H5L14-28 10-11-9-12-15-21Z', '#23333e') +
    path('M-9-30H5L11-25 8-13H-7L-12-21Z', base) +
    rect(-8, -20, 15, 2, light) + rect(-1, -29, 2, 12, '#e0dcbd') +
    part(`${racer}-sneak-head`, head(racer, -1, -26, .34)) +
    place(part(`${racer}-sneak-arm`, path('M-4-3H3L10 4H17V10H6L0 5H-4Z', light) +
      rect(14, 4, 5, 5, '#d6a281')), 'translate(7 -27)');
}

function cafeRoom(): string {
  const windowBars = Array.from({length: 3}, (_, i) =>
    rect(25 + i * 64, 34, 4, 75, '#654c54') +
    path(`M${29 + i * 64} 49h19l-20 34h-4Z`, '#cae2c9')).join('');
  const tiles = Array.from({length: 48}, (_, i) =>
    rect(0 + (i % 12) * 32, 153 + Math.floor(i / 12) * 16, 32, 16,
      ((i % 12) + Math.floor(i / 12)) % 2 ? '#b07c67' : '#c49573')).join('');
  return rect(0, 0, 384, 216, '#d6ae80') +
    rect(0, 0, 384, 24, '#784e4f') + rect(0, 23, 384, 4, '#a77558') +
    pixelText('PIT CAFÉ', 18, 17, 13, '#ffdfad') +
    rect(18, 30, 206, 84, '#6a504f') + rect(23, 36, 196, 70, '#91c5bc') +
    path('M24 84H47V76H80V79H104V70H147V79H180V67H218V103H24Z', '#70a596') +
    path('M24 99H61V94H100V92H153V85H179V96H218V104H24Z', '#63928b') +
    rect(24, 54, 194, 3, '#f7deb1') + windowBars +
    rect(16, 109, 213, 5, '#966947') +
    path('M0 124H384V129H0ZM0 141H384V144H0Z', '#ad785a') +
    rect(246, 31, 100, 56, '#473e48') + rect(250, 34, 92, 49, '#557264') +
    path('M270 45H280V49H284V54H281L278 61H270L267 50H270ZM270 64H284V66H270Z', '#eed8a0') +
    path('M291 48H325V50H291ZM291 56H318V58H291ZM269 73H325V75H269Z', '#b6c5a1') +
    path('M258 103H367V138H354V154H269V137H258Z', '#7b534f') +
    rect(251, 99, 133, 7, '#6c4a48') + rect(254, 96, 130, 4, '#e3ab71') +
    path('M279 112H306V130H279ZM313 112H343V130H313Z', '#946450') +
    path('M283 81H313V91H319V97H276V89H283Z', '#555461') +
    rect(286, 83, 22, 4, '#a09890') + rect(285, 91, 13, 4, '#eee2c3') +
    path('M351 81H359V96H351ZM354 81V69H361V65H364V72H359V82Z', '#7b625a') +
    rect(353, 67, 3, 17, '#79936a') + tiles;
}

function seatedRacer(racer: Racer, x: number): string {
  const {base, light} = outfits[racer];
  return place(path('M-36 5H30V17H33V43H-32V18H-36Z', '#714b50') +
    path('M-34 8H27V14H-34ZM-30 22H-27V46H-30Z', '#b97759') +
    path('M-32 32L-26 9-14-3H12L28 8 36 32Z', '#374054') +
    path('M-27 29L-21 11-12 1H12L25 11 31 29Z', base) +
    path('M-25 17L-13 11H-8V17H-13L-24 23ZM22 15H29V22H19ZM-1 12H2V29H-1Z', light) +
    head(racer, 0, 7, .56), `translate(${x} 109)`);
}

const cup = path('M-13-17H13V-12L9 13H-9L-12-11Z', '#5b4950') +
  path('M-10-11H10L7 11H-7Z', '#f4dfbd') +
  path('M-10-6H9L7 6H-8Z', '#b87956') + rect(-11, -16, 22, 4, '#fff1d1') +
  rect(-6, -4, 6, 9, '#d8a26b');
const steam = path('M-7-24H-4V-29H-2V-35H-5V-29H-7ZM4-22H6V-27H9V-33H7V-28H4Z', '#fff1d4');

function sipArm(shoulder: number, cupX: number, cupY: number): string {
  return `M${shoulder} 119h8l5 16L${cupX - 8} ${cupY + 1}v8L${shoulder + 11} 147l-10-8Z`;
}

function table(): string {
  return path('M82 191H280L295 197H70Z', '#996357') +
    path('M88 142H251L271 157V171H254V193H245V174H106V193H97V171H79V158Z', '#684651') +
    path('M90 144H250L267 158H82Z', '#dea16e') +
    path('M82 159H267V168H82Z', '#b27658') +
    rect(91, 159, 165, 2, '#f3bb83') +
    `<path data-part="millie-sip-arm" fill="${outfits.millie.light}"/>` +
    `<path data-part="syaza-sip-arm" fill="${outfits.syaza.light}"/>` +
    part('millie-cup', cup + rect(-11, 1, 7, 6, '#e9a983') + part('millie-steam', steam)) +
    part('syaza-cup', cup + rect(-11, 1, 7, 6, '#c99073') + part('syaza-steam', steam)) +
    place(part('order-hand', path('M-5 0H5L12 14 11 27H4L2 16-5 8Z', outfits.syaza.light) +
      path('M8 12H13V17H15V24H10L6 19Z', '#e9a983')), 'translate(227 126)') +
    path('M286 117H370V148H362V155H294V150H286Z', '#413e50') +
    rect(289, 121, 78, 23, '#6e7773') + rect(319, 148, 15, 2, '#ba9c8a') +
    part('race-alert', rect(290, 121, 76, 23, '#863f55') +
      rect(292, 122, 72, 2, '#ee9c70') +
      path('M298 128H303V134H306V137H295V134H298ZM299 138H302V141H299Z', '#ffde9e') +
      pixelText('RACE NOW', 310, 138, 10, '#fff4c4')) +
    part('next-round', path('M59 2H88V10H61L47 12H30V6Z', '#8e6052') +
      rect(35, 5, 20, 6, '#e6a888') +
      path('M-18 6H58L62 10 55 14H-13L-18 11Z', '#4c4855') +
      path('M-15 7H57V10H-15Z', '#b69c82') +
      place(cup, 'translate(0 1) scale(.76)') + place(cup, 'translate(28 0) scale(.76)'));
}

export const millieSyazaScene: RacerScene = {
  id: 'millie-syaza',
  scoreBreak: {beat: 0},
  location: 'CIRCUIT FEED',
  duration: 16350,
  recap: 'Millie and Syaza leave their cars on the grid and slip away to the pit café. They order another round of coffees.',
  outcome: {code: 'DNS', detail: 'Unscheduled extended pit stop.'},
  beats: [
    {at: 0, still: 1180, label: 'Two cars. Both empty.'},
    {at: 2090, still: 3330, label: 'Let’s check the pit exit camera.'},
    {at: 4420, still: 6100, label: 'There they go, together.'},
    {at: 7790, still: 9750, label: 'They’ve made it to the café.'},
    {at: 11530, still: 14310, label: 'The race can wait. Two more, please.'},
  ],
  cues: [
    {at: 0, tone: 640, duration: .72, noise: true, gain: .035},
    {at: 1280, tone: 133, duration: .2, wave: 'triangle'},
    {at: 2090, tone: 920, duration: .13, noise: true, gain: .039},
    ...[262, 311, 294, 262, 349, 311, 294, 262, 233, 262].map((tone, i) =>
      ({at: 2840 + i * 430, tone, duration: .14, wave: 'triangle' as const, gain: .023})),
    {at: 7790, tone: 330, duration: .72, wave: 'sine', gain: .028},
    {at: 7990, tone: 494, duration: .57, wave: 'sine', gain: .025},
    {at: 8380, tone: 392, duration: .67, wave: 'triangle', gain: .019},
    {at: 9110, tone: 1150, duration: .18, sweepTo: 748, wave: 'sine'},
    {at: 11530, tone: 784, duration: .18, wave: 'square', gain: .021},
    {at: 11740, tone: 587, duration: .17, wave: 'square', gain: .02},
    {at: 13790, tone: 1320, duration: .16, sweepTo: 872, wave: 'sine'},
    {at: 14160, tone: 1047, duration: .2, sweepTo: 773, wave: 'sine'},
  ],
  art: () => stage('millie-syaza', faceClips + part('empty-grid', parkedCars()) +
    part('security-camera',
      '<g filter="url(#pit-camera-colour)">' + pitLane() +
      part('millie-sneak', sneakingRacer('millie')) +
      part('syaza-sneak', sneakingRacer('syaza')) + '</g>' +
      '<g opacity=".16">' + Array.from({length: 55}, (_, i) => rect(0, i * 4, 384, 1, '#182533')).join('') + '</g>' +
      part('camera-recording', rect(8, 8, 100, 17, '#233545') + rect(13, 13, 7, 7, '#ef8c7d') +
        pixelText('PIT EXIT CAM', 25, 20, 10, '#f3e5bc') +
        path('M7 34H10V26H16V23H7ZM377 34H374V26H368V23H377ZM7 193H10V201H16V204H7ZM377 193H374V201H368V204H377Z', '#dfdec3'))) +
    part('cafe', cafeRoom() + seatedRacer('millie', 119) + seatedRacer('syaza', 211) + table())),
  layers: time => {
    const security = time >= 2090 && time < 7790;
    const cafe = time >= 7790;
    const sneak = ease(time, 4420, 7620);
    const secondSneak = ease(time, 4700, 7790);
    const steps = Math.sin(time / 113) * (1 - ease(time, 7390, 7790)) * ease(time, 4440, 5200);
    const checking = Math.sin(time / 219) * (1 - ease(time, 4210, 4710));
    const firstSip = ease(time, 8510, 9650) * (1 - ease(time, 10180, 11110));
    const secondSip = ease(time, 8750, 9560) * (1 - ease(time, 10030, 10990));
    const millieCup = [Math.round(135 - 11 * firstSip), Math.round(143 - 37 * firstSip)] as const;
    const syazaCup = [Math.round(219 - 9 * secondSip), Math.round(143 - 34 * secondSip)] as const;
    const placeOrder = ease(time, 12020, 12450) * (1 - ease(time, 14550, 15340));
    const delivery = ease(time, 13280, 14140);
    const wisps = Math.sin(time / 321);
    return {
      'empty-grid': {display: time < 2090 ? 'inline' : 'none'},
      'security-camera': {display: security ? 'inline' : 'none'},
      'millie-sneak': {transform: `${translate(98 + 245 * sneak, 137 - 48 * sneak - 3 * Math.abs(steps))} rotate(${Math.round(7 * sneak + 5 * steps)})`},
      'syaza-sneak': {transform: `${translate(57 + 252 * secondSneak, 149 - 47 * secondSneak - 3 * Math.abs(steps))} rotate(${Math.round(8 * secondSneak - 5 * steps)})`},
      'millie-sneak-head': {transform: `rotate(${Math.round(12 * checking - 8 * sneak)} 0 -28)`},
      'syaza-sneak-head': {transform: `rotate(${Math.round(-12 * checking - 8 * secondSneak)} 0 -28)`},
      'millie-sneak-arm': {transform: `rotate(${Math.round(-25 * sneak + 9 * steps)})`},
      'syaza-sneak-arm': {transform: `rotate(${Math.round(-25 * secondSneak - 8 * steps)})`},
      'millie-near-foot': {transform: `rotate(${Math.round(31 * steps)})`},
      'millie-far-foot': {transform: `rotate(${Math.round(-28 * steps)})`},
      'syaza-near-foot': {transform: `rotate(${Math.round(-31 * steps)})`},
      'syaza-far-foot': {transform: `rotate(${Math.round(28 * steps)})`},
      'camera-recording': {opacity: .93},
      cafe: {display: cafe ? 'inline' : 'none'},
      'millie-sip-arm': {d: sipArm(102, ...millieCup)},
      'syaza-sip-arm': {d: sipArm(188, ...syazaCup)},
      'millie-cup': {transform: `${translate(...millieCup)} rotate(${Math.round(-9 * firstSip)})`},
      'syaza-cup': {transform: `${translate(...syazaCup)} rotate(${Math.round(8 * secondSip)})`},
      'millie-steam': {transform: translate(0, -2 * wisps), opacity: .55 - .21 * wisps},
      'syaza-steam': {transform: translate(0, 2 * wisps), opacity: .55 + .21 * wisps},
      'order-hand': {transform: `rotate(${Math.round(-160 * placeOrder)})`},
      'race-alert': {opacity: time >= 11530 ? 1 : 0},
      'next-round': {transform: translate(400 - 104 * delivery, 168), opacity: delivery},
    };
  },
};
