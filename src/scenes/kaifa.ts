import { circuitBackdrop, path, raceCar, rect } from '../arcade-art.ts';
import { racerById } from '../roster.ts';
import { ease, part, place, sceneHead, stage, translate } from './art.ts';
import type { RacerScene } from './scene.ts';

function gardenTree(x: number, y: number, scale: number): string {
  return place(path('M-8-5H8L5 27H2V47H-10L-6 28Z', '#6e5b54') +
    path('M-6 7H-1L1 35H-4V44H-8Z', '#a67b5c') +
    path('M-52-10V-26H-42V-36H-32V-47H-12V-58H16V-52H33V-43H44V-30H53V-10H43V3H20V9H-22V2H-43V-10Z', '#285f58') +
    path('M-46-13V-24H-36V-34H-22V-43H-10V-54H14V-47H32V-40H42V-25H35V-16H14V-8H-22V-13Z', '#438663') +
    path('M-35-27V-33H-19V-40H-2V-49H11V-37H23V-31H3V-25H-17V-21H-30ZM23-42H32V-35H39V-28H23Z', '#7cb471') +
    path('M-21-11H-10V-17H4V-9H-2V-4H-21ZM22-15H40V-10H35V-5H22Z', '#66a575'),
    `translate(${x} ${y}) scale(${scale})`);
}

function gardenRoute(): string {
  const stones = Array.from({length: 7}, (_, i) =>
    path(`M${62 + 47 * i} 183h26l10 4h-30Z`, '#c7a478') +
    rect(86 + 45 * i, 200 - (i % 3) * 5, 17, 2, '#f3dca3')).join('');
  return rect(0, 0, 384, 216, '#a6d9d7') +
    rect(0, 22, 384, 43, '#c0e3ce') +
    path('M0 95V77H30V69H56V59H90V65H120V54H152V66H185V72H230V61H272V50H306V59H346V71H384V102Z', '#8cbd9c') +
    rect(0, 99, 384, 117, '#75a66e') +
    path('M0 153H41L58 140H143L177 127H247L277 138H326L351 147H384V216H0Z', '#578a61') +
    path('M2 190L89 182 128 169 171 165 221 160 260 163 310 151H384V177L332 179 291 189 247 188 207 196 174 203 117 216H0Z', '#e4c695') +
    path('M0 200L88 189 138 174H169L211 165H260L308 156H384V165H315L270 176H224L189 184 140 186 98 200H62L27 209H0Z', '#f1d6a5') +
    stones +
    gardenTree(37, 88, 1.35) + gardenTree(146, 70, .87) +
    gardenTree(260, 94, 1.04) + gardenTree(351, 84, 1.31) +
    path('M45 134L60 117H126L147 125 153 140 140 151H65L46 145Z', '#3a7363') +
    path('M50 133L64 121H124L145 130V140L134 147H63L51 141Z', '#658880') +
    path('M57 133L69 126H124L138 132V138L130 144H63L57 139Z', '#67b9b3') +
    rect(68, 137, 20, 2, '#a9dfcd') + rect(108, 132, 21, 2, '#a9dfcd') +
    path('M91 120H105V137H91Z', '#9dad97') + rect(82, 120, 33, 4, '#ccd8af') +
    part('fountain', path('M97 105H100V117H109V120H85V117H96Z', '#d1f2e1') +
      rect(88, 111, 2, 4, '#c7e8d6') + rect(107, 112, 2, 3, '#c7e8d6')) +
    path('M0 0H56V15H44V32H23V52H11V73H0ZM330 0H384V60H371V41H353V27H338Z', '#3d7c62') +
    path('M0 202H21V194H48V203H65V216H0ZM316 207H327V198H350V188H376V196H384V216H316Z', '#488763');
}

function alcove(): string {
  const floor = Array.from({length: 8}, (_, i) =>
    rect(0, 157 + i * 8, 384, 1, i % 2 ? '#ab855c' : '#c6a576')).join('');
  return rect(0, 0, 384, 216, '#90c8bb') + rect(0, 52, 384, 56, '#abd1b8') +
    path('M0 104V80H37V72H73V83H108V68H160V78H199V67H232V72H249V82H292V70H327V77H361V81H384V106Z', '#81ae89') +
    gardenTree(53, 106, .84) + gardenTree(328, 111, 1.03) +
    rect(0, 110, 384, 41, '#72b6a8') + rect(0, 117, 384, 4, '#92cbbc') +
    path('M32 127H73V129H32ZM180 134H218V136H180ZM312 123H363V126H312ZM243 115H263V117H243Z', '#b7dbbf') +
    path('M0 146H384V216H0Z', '#d4b586') + floor +
    path('M0 150H384V156H0ZM0 106H384V111H0ZM0 113H384V115H0Z', '#785f51') +
    path('M38 116H43V146H38ZM74 116H79V146H74ZM239 116H244V146H239ZM268 116H273V146H268ZM304 116H309V146H304Z', '#a28165') +
    path('M0 17H384V33H347V42H45V34H0Z', '#315954') +
    path('M0 0H384V19H362V28H21V21H0Z', '#527d63') +
    path('M18 9H359V14H18ZM39 23H344V28H39Z', '#6d956e') +
    path('M33 42H47V149H33ZM329 42H344V151H329Z', '#795746') +
    path('M34 43H38V147H34ZM330 43H335V148H330Z', '#c29b6b') +
    path('M0 185H21V176H42V185H60V196H83V215H0ZM384 169H367V179H354V184H335V193H313V208H294V216H384Z', '#386f59') +
    path('M0 186H19V179H28V185H45V193H23V198H0ZM384 176H369V183H353V192H341V198H358V194H374V187H384Z', '#559b68') +
    path('M20 181H25V188H20ZM51 193H57V199H51ZM366 183H372V189H366Z', '#ffc681') +
    path('M0 29H28V37H49V47H66V52H88V58H74V64H50V58H36V50H19V43H0ZM384 27H362V40H344V52H319V61H335V58H358V51H373V43H384Z', '#367660') +
    path('M27 44H32V50H27ZM53 56H59V62H53ZM338 53H344V59H338ZM371 41H376V48H371Z', '#eaa3aa');
}

function reader(): string {
  return path('M105 177H223L235 187H94Z', '#b79a72') +
    path('M104 82H131L137 94 158 151H201V163H155L153 188H145L142 164H112L109 190H102L103 162H87V153H125Z', '#744c49') +
    path('M106 87H129L134 97 151 147H137L117 103H109ZM98 155H196V160H98Z', '#d2a56f') +
    path('M128 118L145 110H167L184 122 194 146 213 152 222 172H212L194 164H153L136 148Z', '#3d365a') +
    path('M136 122L150 113H166L182 126 188 145 154 151H142Z', '#a264aa') +
    path('M153 145H187L214 157 219 168H207L186 159H155Z', '#5a5477') +
    path('M138 111L145 104H163L171 114 165 126H151L142 121Z', '#886294') +
    path('M144 110H158L164 116 158 121H149Z', '#c597ce') +
    part('reader-head', sceneHead('kaifa', 127, 76, 43)) +
    part('reading-arm', path('M144 119L154 142 171 146H179V137L163 133 155 118Z', '#b87ac0') +
      rect(167, 137, 11, 8, '#d79472')) +
    path('M159 133L178 129 194 134 215 128 220 132 215 148 193 153 172 147 159 145Z', '#4d465a') +
    path('M162 133L178 131 193 137 214 130 217 133 212 144 194 150 172 144 161 142Z', '#f6e3b2') +
    path('M193 137H195V148H192ZM166 135L185 140V142L166 138ZM199 139L213 135V137L199 141Z', '#b4a181') +
    part('turning-page', path('M193 137L205 127 215 126 210 136 194 142Z', '#fff4ca')) +
    part('drink-arm', path('M172 119L187 138 201 135V143L187 148 176 142 164 126Z', '#ae6bb7') +
      rect(196, 134, 8, 8, '#d79472')) +
    part('drink', path('M-9-17H10V-11L7 7H-6L-8-11Z', '#3c6f75') +
      path('M-6-11H7L5 5H-4Z', '#c9d688') + rect(-7, -16, 15, 5, '#deefc1') +
      path('M0-16V-23L6-27H10V-24H7L3-21V-16Z', '#aa6e85') +
      rect(-3, -9, 4, 4, '#f3f0c6') + rect(2, -5, 3, 4, '#f3f0c6'));
}

function phone(): string {
  return path('M249 145H303V152H292V180H285V155H263V180H255V153H249Z', '#695853') +
    rect(250, 143, 53, 6, '#ba8f65') +
    part('phone', path('M-13-28H12L15-24V0H-15V-24Z', '#263046') +
      rect(-11, -24, 22, 20, '#3e515e') +
      part('phone-screen', rect(-11, -24, 22, 20, '#f9d68c') +
        path('M-4-12V-17H-2V-20H3V-17H5V-12H7V-10H-6V-12ZM-1-9H3V-7H-1Z', '#9b535e')) +
      rect(-3, -3, 6, 1, '#778991')) +
    part('phone-alert', path('M-27-19H-24V-12H-27ZM-23-22H-20V-16H-23ZM19-18H22V-24H19ZM23-13H26V-20H23Z', '#ffe9a0')) +
    part('silencing-hand', path('M-2-4H12L18-8H28V-5H35V2H24L16 7H-2Z', '#b9779c') +
      path('M22-7H28V-4H34V1H24L20 4H17V0Z', '#e8ae89'));
}

function birds(): string {
  const bird = path('M-11-5H0L4-10H9V-8H14V-5H8V1H4V5H-3V3H-7V0H-11Z', '#385e61') +
    path('M-7-3H0L4-8H7V-4H6V1H3V3H-3V1H-6Z', '#f2ce8a') +
    rect(6, -7, 2, 2, '#344c56') + rect(10, -6, 4, 2, '#ecaf72') +
    rect(1, 4, 2, 3, '#9b715b');
  return part('birds',
    place(part('first-bird', bird + path('M-8-4L-2-8H3V-4L-2-1Z', '#cf865b')), 'translate(279 99) scale(1.21)') +
    place(part('second-bird', bird), 'translate(306 101) scale(-1 1)')) +
    part('birdsong', path('M279 78H284V86H277V82H280V74H289V78ZM303 70H308V78H301V74H304V66H313V70Z', '#fff3bb'));
}

export const kaifaScene: RacerScene = {
  id: 'kaifa',
  scoreBreak: {beat: 1, scratch: false},
  location: 'CIRCUIT FEED',
  duration: 15900,
  recap: 'The camera finds Kaifa in the garden with a book and a drink. When race control calls again, she turns off her phone and goes back to reading as the birds sing.',
  outcome: {code: 'DNS', detail: 'Currently unavailable. Deliberately.'},
  beats: [
    {at: 0, still: 1220, label: 'Kaifa to the grid. Kaifa?'},
    {at: 2430, still: 3930, label: 'Let’s check the garden.'},
    {at: 5430, still: 7190, label: 'Kaifa has a book and a drink.'},
    {at: 8430, still: 9540, label: 'The race desk is still calling.'},
    {at: 10800, still: 11660, label: 'Kaifa switches the phone off.'},
    {at: 12100, still: 13770, label: 'And now, just birdsong.'},
  ],
  cues: [
    {at: 0, tone: 580, duration: 2.25, noise: true, gain: .04},
    {at: 170, tone: 86, duration: 1.96, sweepTo: 218, wave: 'sawtooth', gain: .038},
    {at: 360, tone: 233, duration: .22, wave: 'triangle'},
    {at: 580, tone: 349, duration: .26, wave: 'square', gain: .02},
    {at: 910, tone: 293, duration: .26, wave: 'triangle'},
    {at: 8430, tone: 829, duration: .17, wave: 'triangle'},
    {at: 8980, tone: 829, duration: .17, wave: 'triangle'},
    {at: 9510, tone: 829, duration: .17, wave: 'triangle'},
    {at: 10070, tone: 829, duration: .17, wave: 'triangle'},
    {at: 11010, tone: 366, duration: .12, sweepTo: 220, wave: 'triangle', gain: .014},
    {at: 12250, tone: 1540, duration: .15, sweepTo: 1970, wave: 'sine', gain: .016},
    {at: 12420, tone: 1930, duration: .17, sweepTo: 1430, wave: 'sine', gain: .016},
    {at: 12730, tone: 1280, duration: .24, sweepTo: 1890, wave: 'sine', gain: .017},
    {at: 13490, tone: 1670, duration: .18, sweepTo: 2040, wave: 'sine', gain: .019},
    {at: 13720, tone: 2050, duration: .24, sweepTo: 1540, wave: 'sine', gain: .017},
    {at: 14480, tone: 1540, duration: .14, sweepTo: 1840, wave: 'sine', gain: .013},
    {at: 14650, tone: 1810, duration: .22, sweepTo: 1330, wave: 'sine', gain: .012},
  ],
  art: () => stage('kaifa', part('camera', circuitBackdrop() +
    place(raceCar(racerById('kaifa').color, '#e8bdf0', '#734b96', '02'), 'translate(108 106) scale(2.04)') +
    place(gardenRoute(), 'translate(384 0)') +
    place(alcove() + reader() + phone() + birds(), 'translate(768 0)'))),
  layers: time => {
    const camera = 384 * (ease(time, 2400, 3770) + ease(time, 4330, 5770));
    const page = ease(time, 5940, 6900) * (1 - ease(time, 7270, 8050));
    const sip = ease(time, 6670, 7580) * (1 - ease(time, 7940, 8750));
    const notifications = time >= 8430 && time < 10540;
    const flash = notifications ? .24 + .76 * Math.max(0, Math.cos((time - 8430) * Math.PI / 274)) : 0;
    const tap = ease(time, 10800, 11000) * (1 - ease(time, 11140, 11670));
    const arrive = ease(time, 12100, 12640);
    const hop = Math.max(0, Math.sin(time / 115)) * (1 - ease(time, 14400, 15180));
    return {
      camera: {transform: translate(-camera, 0)},
      fountain: {transform: translate(0, 2 * Math.sin(time / 140))},
      'reader-head': {transform: `rotate(${Math.round(6 + 5 * page - 9 * sip - 8 * tap)} 150 114)`},
      'reading-arm': {transform: `rotate(${Math.round(-7 * page)} 149 122)`},
      'turning-page': {transform: `translate(193 137) scale(${1 - .64 * page} ${1 + .65 * page}) translate(-193 -137)`, opacity: page},
      'drink-arm': {transform: `rotate(${Math.round(-28 * sip)} 176 122)`},
      drink: {transform: `${translate(205 - 16 * sip, 130 - 16 * sip)} rotate(${Math.round(-12 * sip)})`},
      phone: {transform: `${translate(277, 143)} rotate(${Math.round(6 * flash * Math.sin(time / 44))})`},
      'phone-screen': {opacity: flash},
      'phone-alert': {transform: translate(277, 132), opacity: flash},
      'silencing-hand': {transform: translate(203 + 48 * tap, 125 - 6 * tap), opacity: tap},
      birds: {transform: translate(42 * (1 - arrive), -28 * (1 - arrive)), opacity: arrive},
      'first-bird': {transform: translate(0, -2 * hop)},
      'second-bird': {transform: translate(0, 2 * hop)},
      birdsong: {transform: translate(0, -3 * hop), opacity: arrive * (.38 + .48 * hop)},
    };
  },
};
