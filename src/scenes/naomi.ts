import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { ease, part, pixelText, place, sceneHead, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

const bandar = {x: 151, y: 103};
const pacific = {x: 226, y: 41};
const destination = {x: 330, y: 131};
const flightArc = `M${bandar.x} ${bandar.y}Q${pacific.x} ${pacific.y} ${destination.x} ${destination.y}`;

function atlas(): string {
  const parallels = Array.from({length: 6}, (_, i) => rect(0, 36 + i * 25, 384, 1, '#286883')).join('');
  const meridians = Array.from({length: 12}, (_, i) => rect(16 + i * 32, 18, 1, 178, '#286883')).join('');
  const land = '#62a28d';
  return rect(0, 0, 384, 216, '#164961') +
    rect(0, 19, 384, 178, '#195674') + parallels + meridians +
    path('M12 71L20 67 22 59 37 55 44 46 53 49 57 43 63 46 69 37 80 33 87 25 100 24 109 20 129 22 139 26 158 25 167 31 185 32 192 40 210 40 218 45 203 49 193 55 179 60 169 72 157 76 151 87 142 90 147 100 139 99 131 91 123 88 116 100 110 100 104 86 94 81 91 86 82 82 77 76 66 75 61 66 51 66 48 70 39 64 29 73 24 78 13 77Z', land) +
    path('M23 82L35 76 49 79 56 86 69 84 77 90 75 99 81 103 75 117 66 121 61 137 54 145 48 142 43 129 45 116 34 111 29 102 17 100 15 91Z', land) +
    path('M83 125L86 121 90 122 88 135 83 141 80 138Z', land) +
    path('M133 100L139 101 149 108 157 106 167 110 175 110 181 114 181 118 168 116 153 116 147 112 140 110Z', land) +
    path('M147 105L150 97 155 99 156 105 151 109ZM158 94H161V101H158ZM175 65L180 60H184L180 67 174 72 171 71Z', land) +
    path('M152 131L160 126 170 125 176 120 185 125 194 128 197 139 193 149 184 154 176 152 170 147 155 151 148 144Z', land) +
    path('M209 149L214 143 217 147 214 154 208 158 205 156Z', land) +
    path('M237 44L246 36 260 33 267 27 281 31 288 22 297 22 305 28 315 25 329 28 335 34 348 31 351 41 345 48 340 57 333 60 329 72 319 77 309 75 304 81 307 87 317 91 317 97 311 95 304 91 297 90 291 82 284 78 280 69 269 66 264 57 251 53 245 54 237 50 226 54 220 51Z', land) +
    path('M316 100L326 95 337 100 351 104 356 109 369 111 374 117 373 128 364 133 360 141 351 145 346 153 342 164 332 175 327 173 325 164 326 153 320 146 318 135 310 125 308 116Z', land) +
    path('M310 91H320V94H310ZM324 95H332V98H324ZM358 26L365 20H384V39L371 47 363 40Z', '#8fbbaa') +
    path('M24 82H39L49 86 61 92 62 100 48 97 41 92 21 94 19 89ZM72 55L92 49 112 50 120 56 143 59 148 67 130 76 115 71 95 68 85 64 68 64Z', '#9eac79') +
    path('M249 45L267 36 286 40 304 35 321 39 329 47 313 55 302 58 278 54 271 48 254 49ZM318 113L330 107 349 108 358 117 353 131 341 134 331 127 320 126Z', '#7eb49a') +
    path('M158 132L167 129H177L185 134 187 141 177 145 165 142 154 145Z', '#a3a571') +
    path('M0 186L22 185 43 181 74 187 100 182 126 184 147 182 181 189 192 182 221 185 252 181 278 183 307 177 329 183 363 178 384 181V197H0Z', '#9bbcb8') +
    rect(0, 0, 384, 19, '#142e49') + rect(0, 197, 384, 19, '#142e49') +
    pixelText('FLIGHT TRACKER', 12, 13, 11, '#d3e8e5') +
    path('M144 97H158V109H144Z', '#17465d') + rect(148, 100, 6, 6, '#ffe698') +
    rect(141, 112, 48, 14, '#143c54') + pixelText('BANDAR', 145, 122, 10, '#fbefc2') +
    rect(270, 138, 84, 14, '#143c54') + pixelText('S. AMERICA', 276, 148, 10, '#e1efca') +
    rect(327, 128, 6, 6, '#f3e394') +
    `<path d="${flightArc}" fill="none" stroke="#a2c4b5" stroke-width="1" stroke-dasharray="4 5"/>` +
    `<path data-part="flight-trace" d="${flightArc}" pathLength="100" fill="none" stroke="#ffdc84" stroke-width="2"/>`;
}

const plane = path('M-17-4H-8L-13-13H-7L3-4H14L22-1V3L15 5H3L-7 15H-13L-8 5H-17L-22 8H-26L-24 0-26-8H-22Z', '#16314f') +
  path('M-16-2H-5L-10-11H-7L3-2H14L20 0V2L14 3H2L-8 12H-10L-5 3H-17L-22 5H-23L-21 0-23-5H-22Z', '#fff4cf') +
  path('M3 0H18V2H3ZM-3 3H2L-5 9H-8Z', '#b6d1cb') + rect(12, -2, 4, 2, '#2e7691');

function postcard(): string {
  return rect(40, 26, 308, 164, '#16344c') + rect(36, 21, 308, 164, '#f4e8c3') +
    path('M36 21H67L53 35H36ZM344 171H327L312 185H344Z', '#d27568') +
    path('M36 165L52 185H36ZM324 21L344 41V21Z', '#7dafb4') +
    rect(51, 35, 179, 135, '#6e9199') + rect(54, 38, 173, 129, '#86c5c4') +
    path('M54 108L93 62 107 70 126 51 154 86 174 66 207 98 227 88V167H54Z', '#437f85') +
    path('M82 76L93 62 107 70 126 51 143 73 130 67 125 72 117 67 109 79 102 76 95 81Z', '#edf2da') +
    path('M54 138L76 117 96 122 115 107 145 114 161 93 188 105 215 100 227 110V167H54Z', '#68a16e') +
    path('M127 149H158L170 138H194L203 126H227V132H209L199 145H174L162 157H128Z', '#b5bd77') +
    path('M155 125H181L186 119H198V112H217V118H202V125H183L178 133H155Z', '#c7cb91') +
    path('M63 166V145L72 129 87 120H111L125 128 137 123 143 113H152V126L143 141 131 150V166Z', '#254b57') +
    path('M67 165V146L76 132 90 123H108L122 131 138 127 145 116H149V125L141 137 127 147V165Z', '#319b8d') +
    path('M72 143L80 135H85V142H82L77 151ZM97 130H101V164H97ZM108 126H115V132H108Z', '#c2e0bf') +
    path('M143 114V106H147V110H150V104H154V114L149 119H146Z', '#e5a683') +
    sceneHead('naomi', 77, 78, 46) +
    rect(239, 34, 1, 136, '#c8b696') +
    rect(283, 39, 45, 35, '#c2ad8b') + rect(286, 42, 39, 29, '#f6d893') +
    path('M286 64L298 51 304 56 311 47 325 63V71H286Z', '#708f91') +
    path('M288 82H326V84H288ZM282 87H322V89H282Z', '#cfbaa2') +
    pixelText('GREETINGS', 248, 111, 13, '#446580') +
    pixelText('FROM SOUTH', 248, 130, 12, '#446580') +
    pixelText('AMERICA', 248, 148, 14, '#a55d54');
}

function navigation(): string {
  return rect(78, 151, 228, 56, '#163048') + rect(80, 153, 224, 52, '#4f7d8a') +
    rect(83, 156, 218, 46, '#153751') + pixelText('RETURN TO BANDAR', 94, 171, 10, '#bce1dd') +
    part('searching', pixelText('FINDING ROAD ROUTE', 95, 190, 12, '#faeaaa') +
      part('route-progress', rect(95, 195, 148, 2, '#8ad4bd'))) +
    part('no-route', rect(86, 176, 212, 23, '#773e57') +
      path('M94 180H98L102 184 106 180H110V184L106 188 110 192V196H106L102 192 98 196H94V192L98 188 94 184Z', '#ffcb98') +
      pixelText('NO DRIVING ROUTE', 120, 192, 13, '#fff1c5'));
}

export const naomiScene: RacerScene = {
  id: 'naomi',
  scoreBreak: {beat: 2},
  location: 'RACE CONTROL',
  duration: 17100,
  recap: 'A flight tracker finds Naomi on her way to South America. Her postcard arrives, and the satnav fails to find a driving route back to the grid.',
  outcome: {code: 'DNS', detail: 'Currently on another continent.'},
  beats: [
    {at: 0, still: 1060, label: 'Race control to Naomi. Come in.'},
    {at: 2320, still: 3880, label: 'Let’s widen the search.'},
    {at: 4290, still: 6580, label: 'She’s heading for South America.'},
    {at: 8330, still: 10030, label: 'A postcard just came in.'},
    {at: 11540, still: 12760, label: 'Calculating a route back to the grid.'},
    {at: 14460, still: 15650, label: 'There’s no driving route from here.'},
  ],
  cues: [
    {at: 0, tone: 1160, duration: .29, noise: true, gain: .026},
    {at: 660, tone: 661, duration: .14, wave: 'square', gain: .018},
    {at: 850, tone: 492, duration: .17, wave: 'triangle'},
    {at: 2430, tone: 540, duration: 1.08, noise: true, gain: .029},
    {at: 4110, tone: 147, duration: .67, sweepTo: 417, wave: 'triangle', gain: .031},
    {at: 5690, tone: 388, duration: .68, sweepTo: 187, wave: 'sine', gain: .025},
    {at: 7580, tone: 660, duration: .21, wave: 'sine'},
    {at: 8340, tone: 1030, duration: .26, noise: true, gain: .023},
    {at: 8760, tone: 621, duration: .24, wave: 'triangle'},
    {at: 9040, tone: 836, duration: .28, wave: 'triangle'},
    ...[11840, 12420, 13000, 13580].map(at => ({at, tone: 612, duration: .13, wave: 'sine' as const})),
    {at: 14460, tone: 416, duration: .2, wave: 'square', gain: .019},
    {at: 14720, tone: 263, duration: .38, sweepTo: 187, wave: 'triangle'},
  ],
  art: () => stage('naomi',
    part('map', atlas() + part('plane', plane) +
      part('return-route', '<path d="M330 131L325 125 319 124 312 113 306 110 301 104" stroke="#f3bc84" stroke-width="2" stroke-dasharray="5 3" fill="none"/>' +
        part('route-break', path('M294 99H298L302 103 306 99H310V103L306 107 310 111V115H306L302 111 298 115H294V111L298 107 294 103Z', '#f5a083')))) +
    part('grid', circuitBackdrop() +
      place(raceCar(racerById('naomi').color, '#91e4d5', '#257286', '02'), 'translate(106 111) scale(1.98)') +
      part('radio', rect(14, 13, 111, 29, '#13274a') +
        pixelText('CONTACTING', 25, 26, 11, '#ffebb6') + rect(25, 31, 43, 3, '#537a9d') +
        part('radio-signal', rect(25, 31, 43, 3, '#98d8c0')))) +
    part('postcard', postcard()) +
    part('navigation', navigation())),
  layers: time => {
    const zoom = ease(time, 2320, 4000);
    const scale = 1 - .96 * zoom;
    const progress = ease(time, 4160, 8270);
    const rest = 1 - progress;
    const x = rest * rest * bandar.x + 2 * rest * progress * pacific.x + progress * progress * destination.x;
    const y = rest * rest * bandar.y + 2 * rest * progress * pacific.y + progress * progress * destination.y;
    const dx = rest * (pacific.x - bandar.x) + progress * (destination.x - pacific.x);
    const dy = rest * (pacific.y - bandar.y) + progress * (destination.y - pacific.y);
    const heading = Math.round(Math.atan2(dy, dx) * 180 / Math.PI);
    const delivered = ease(time, 8330, 9260) * (1 - ease(time, 10980, 11700));
    const findRoute = ease(time, 11540, 12020);
    const failed = time >= 14460;
    return {
      map: {opacity: zoom},
      grid: {transform: `${translate(143 * zoom, 99 * zoom)} scale(${scale})`, opacity: 1 - ease(time, 3060, 4000)},
      radio: {opacity: 1 - ease(time, 1780, 2260)},
      'radio-signal': {transform: `translate(25 0) scale(${.56 + .44 * Math.sin(time / 210)} 1) translate(-25 0)`},
      plane: {transform: `${translate(x, y)} rotate(${heading})`, opacity: ease(time, 3990, 4320) * (1 - ease(time, 8290, 8770))},
      'flight-trace': {'stroke-dasharray': `${Math.round(progress * 100)} 100`, opacity: 1 - findRoute},
      postcard: {transform: `${translate(0, 140 * (1 - delivered))} rotate(${Math.round(-4 * (1 - delivered))} 192 108)`, opacity: delivered},
      navigation: {transform: translate(0, 16 * (1 - findRoute)), opacity: findRoute},
      'return-route': {opacity: findRoute},
      'route-break': {opacity: failed ? 1 : 0},
      searching: {opacity: failed ? 0 : 1},
      'route-progress': {transform: `translate(95 0) scale(${ease(time, 11630, 14360)} 1) translate(-95 0)`},
      'no-route': {opacity: failed ? 1 : 0},
    };
  },
};
