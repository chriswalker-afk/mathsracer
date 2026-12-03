import './style.css';
import './selection.css';
import './race.css';
import './championship.css';
import {ROSTER,racerById,moveSelection} from './roster.ts';
import {initialState,reduce,readPreferences,writePreferences} from './state.ts';
import type {Event,GameState,Preferences} from './state.ts';
import {championshipEntries,readEndings,writeEnding} from './championship.ts';
import {sample,ScenePlayer,timeline} from './timeline.ts';
import type {Cue,Playback} from './timeline.ts';
import {ArcadeAudio} from './audio.ts';
import {confirmRacer,raceMusic,recordScratch,resultJingle,selectionTick,titleMusic} from './music.ts';
import {brandMark,circuitArt} from './arcade-art.ts';
import {AttractPlayer,attractFrame,openingFrame,paintCircuit} from './attract.ts';
import {raceFrame} from './race.ts';
import type {RacePhase} from './race.ts';
import {sceneForRacer} from './scenes/index.ts';
import {ceremonyScene} from './scenes/ceremony.ts';
import {sampleScene,scenePainter} from './scenes/scene.ts';
import type {AnimatedScene, OutcomeCode, RacerScene} from './scenes/scene.ts';

const app=document.querySelector<HTMLDivElement>('#app')!;
const announcer = document.querySelector<HTMLElement>('#announcer')!;
function storage(){try{return window.localStorage;}catch{return undefined;}}
const systemReducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let state:GameState=initialState(readPreferences(storage(),systemReducedMotion()),readEndings(storage()));
function savedEndings(){return [...new Set([...state.endings,...readEndings(storage())])];}
const player=new ScenePlayer({now:()=>performance.now(),request:cb=>requestAnimationFrame(cb),cancel:id=>cancelAnimationFrame(id)});
const audio=new ArcadeAudio();
const attract=new AttractPlayer({now:()=>performance.now(),request:cb=>requestAnimationFrame(cb),cancel:id=>cancelAnimationFrame(id)});
let playbackPaused = false;
const escapeText=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const label=(s:string)=>escapeText(s);
const button=(text:string,action:string,primary=false)=>'<button type="button" data-action="'+action+'" class="'+(primary?'primary':'secondary')+'">'+text+'</button>';
const preferenceControls = [
 {key:'muted', name:'Sound'},
 {key:'reducedMotion', name:'Reduced motion'},
 {key:'crt', name:'CRT filter'},
] as const;

function switchState(key: keyof Preferences) {
 return key === 'muted' ? !state.preferences.muted : state.preferences[key];
}

function preferences() {
 const controls = preferenceControls.map(({key,name}) =>
  `<button type="button" role="switch" data-pref="${key}" aria-checked="${switchState(key)}">${name}<span class="switch-track" aria-hidden="true"></span></button>`);
 return `<div class="preferences" role="group" aria-label="Game preferences">${controls.join('')}</div>`;
}
function shell(content: string) {
 return `<div class="cabinet" data-screen="${state.screen}" data-crt="${state.preferences.crt}" data-reduced="${state.preferences.reducedMotion}">
  <header>
   <div class="logo"><span>FACULTY</span> <strong>GRAND PRIX</strong></div>
   <span class="build-label">ARCADE EDITION</span>
  </header>
  <main id="screen" aria-labelledby="screen-heading" tabindex="-1">${content}</main>
  <footer>${preferences()}</footer>
 </div>`;
}
function portrait(id: string) {
 const url = new URL(`./portraits/${id}.png`, import.meta.url);
 return `<img class="racer-portrait" src="${label(url.href)}" alt="" draggable="false">`;
}

function profile() {
 const racer = racerById(state.racerId);
 const stats = ['Speed', 'Grip', 'Boost', 'Style'].map((name, index) => {
  const value = racer.stats[index];
  return `<div class="stat">
   <dt>${name}</dt>
   <dd class="meter" aria-hidden="true"><i style="width:${value * 10}%"></i></dd>
   <dd class="stat-value">${value.toFixed(1)}</dd>
  </div>`;
 }).join('');
 return `<div class="profile-top" style="--racer:${racer.color}">
  <div class="profile-art">${portrait(racer.id)}</div>
  <div class="profile-copy">
   <span class="eyebrow">SELECTED RACER</span>
   <h2>${label(racer.name)}</h2>
   <p>${label(racer.nickname)}</p>
  </div>
 </div><dl class="stats">${stats}</dl>`;
}

function selectScreen() {
 const cards = ROSTER.map(racer => {
  const selected = racer.id === state.racerId;
  return `<button class="racer" type="button" data-racer="${racer.id}" style="--racer:${racer.color}"
    aria-pressed="${selected}" tabindex="${selected ? 0 : -1}">
   <span class="racer-art">${portrait(racer.id)}</span>
   <span class="racer-name">${label(racer.name)}</span>
  </button>`;
 }).join('');
 return `<section class="selection">
  <h1 id="screen-heading">SELECT RACER</h1>
  <p id="roster-keys" class="visually-hidden">Use the arrow keys to choose a racer, then use Tab to reach Confirm racer.</p>
  <div class="select-layout">
   <div class="roster" role="group" aria-label="Choose a racer" aria-describedby="roster-keys">${cards}</div>
   <aside class="profile" aria-label="Selected racer">
    <div class="racer-details">${profile()}</div>
    <div class="next-race">
     <div class="next-race-copy">
      <span class="eyebrow">NEXT RACE</span>
      <strong>Bandar Circuit</strong>
      <span class="laps">3 LAPS</span>
     </div>
     <div class="race-preview">${circuitArt()}</div>
    </div>
   </aside>
  </div>
  <div class="actions">${button('Back', 'back')}${button('Confirm racer', 'confirm', true)}</div>
 </section>`;
}

const raceHeadings = {intro: 'STARTING GRID', countdown: 'GET READY', scene: 'ON TRACK'};

function raceScreen(phase: RacePhase) {
 const racer = racerById(state.racerId);
 const signal = phase === 'intro' ? '' : `
  <div class="starting-signal" data-launch="${phase === 'scene'}">
   <div class="signal-lamps" aria-hidden="true"><i></i><i></i><i></i></div>
   <span id="race-signal"></span>
  </div>`;
 return `<section class="race-screen">
  <div class="race-heading">
   <h1 id="screen-heading">${raceHeadings[phase]}</h1>
   <span class="broadcast">● LIVE</span>
  </div>
  <div class="race-layout">
   <div class="race-window">
    <div class="race-feed-bar"><strong>BANDAR CIRCUIT</strong><span>ROUND 01</span></div>
    <div class="race-feed">${circuitArt(racer.color)}${signal}</div>
   </div>
   <aside class="race-commentary" aria-label="Race commentary" style="--racer:${racer.color}">
    <div class="broadcast-driver">
     <div class="broadcast-portrait">${portrait(racer.id)}</div>
     <div class="broadcast-driver-copy">
      <strong>${label(racer.name)}</strong>
      <span>${label(racer.nickname)}</span>
     </div>
    </div>
    <div class="commentator">
     <span class="eyebrow">COMMENTATOR</span>
     <p id="race-commentary"></p>
    </div>
   </aside>
  </div>
  <div class="actions">${button('Return to racers', 'back')}${button('Pause', 'playback')}</div>
 </section>`;
}

const resultAbbreviations: Partial<Record<OutcomeCode, string>> = {DNF: 'Did not finish', DNS: 'Did not start'};

function outcomeBadge(code: OutcomeCode) {
 const expansion = resultAbbreviations[code];
 return expansion
  ? `<abbr class="finish-status" data-outcome="${code}" aria-hidden="true" title="${expansion}">${code}</abbr><span class="visually-hidden">${expansion}</span>`
  : `<strong class="finish-status" data-outcome="${code}">${code}</strong>`;
}

function resultScreen() {
 const racer = racerById(state.racerId);
 const scene = sceneForRacer(racer.id);
 const ending = scene?.outcome;
 const result = ending ? `${outcomeBadge(ending.code)}<p class="finish-detail">${label(ending.detail)}</p>`
  : '<strong class="finish-status">RUN COMPLETE</strong>';
 const recap = scene?.recap ?? 'Stephen leaves the grid at the green light, charges into turn one and crosses the finish line at Bandar Circuit.';
 return `<section class="race-results">
  <div class="results-heading">
   <h1 id="screen-heading">RACE RESULTS</h1>
   <span class="eyebrow">ROUND 01 · BANDAR CIRCUIT</span>
  </div>
  <div class="finish-board" style="--racer:${racer.color}">
   <div class="finish-portrait">${portrait(racer.id)}</div>
   <div class="finish-copy">
    <h2>${label(racer.name)}</h2>
    <p>${label(racer.nickname)}</p>
    ${result}
   </div>
  </div>
  <div class="actions">
   ${button('Select another racer', 'back', true)}
   ${button('Replay race', 'replay')}
   ${button('Title screen', 'title')}
   ${button('Standings', 'standings')}
  </div>
  <details class="race-recap">
   <summary>Read race recap</summary>
   <p>${label(recap)}</p>
  </details>
 </section>`;
}

function standingsScreen() {
 const discovered = championshipEntries.filter(({racer}) => state.endings.includes(racer.id))
  .sort((a,b) => Number(b.outcome.code === '1ST PLACE') - Number(a.outcome.code === '1ST PLACE'));
 const remaining = championshipEntries.filter(({racer}) => !state.endings.includes(racer.id));
 const complete = remaining.length === 0;
 const rows = discovered.map(({racer,outcome}) => `<tr data-ending="${racer.id}">
  <td class="standing-rank">${outcome.code === '1ST PLACE' ? '1' : '—'}</td>
  <th scope="row"><div class="standing-driver">
   <span class="standing-portrait" style="--racer:${racer.color}">${portrait(racer.id)}</span>
   <span>${label(racer.name)}</span>
  </div></th>
  <td class="standing-result">${outcomeBadge(outcome.code)}<p>${label(outcome.lapTime ?? outcome.detail)}</p></td>
 </tr>`).join('');
 const results = rows ? `<div class="standings-scroll" role="region" aria-labelledby="standings-results" tabindex="0">
   <table><thead><tr><th scope="col">Rank</th><th scope="col">Racer</th><th scope="col">Result</th></tr></thead>
   <tbody>${rows}</tbody></table></div>`
  : '<p class="standings-empty">Complete a race to record its result.</p>';
 const toFind = complete ? '' : `<section class="standings-panel">
  <h2 id="standings-remaining">Endings to find</h2>
  <div class="standings-scroll" role="region" aria-labelledby="standings-remaining" tabindex="0">
   <ul class="remaining-racers">${remaining.map(({racer}) => `<li>${label(racer.name)}</li>`).join('')}</ul>
  </div>
 </section>`;
 return `<section class="championship-screen">
  <div class="championship-heading">
   <h1 id="screen-heading">Championship standings</h1>
   <div class="collection-progress">
    <label for="ending-progress">${discovered.length} of ${championshipEntries.length} racer endings discovered</label>
    <progress id="ending-progress" value="${discovered.length}" max="${championshipEntries.length}"></progress>
   </div>
  </div>
  <div class="standings-layout" data-complete="${complete}">
   <section class="standings-panel"><h2 id="standings-results">Recorded results</h2>${results}</section>
   ${toFind}
  </div>
  <div class="actions">
   ${button(state.standingsFrom === 'result' ? 'Back to result' : 'Back to title', 'back')}
   <div class="standings-actions">${button('Select racer', 'continue-racing', !complete)}${complete ? button('Watch awards ceremony', 'ceremony', true) : ''}</div>
  </div>
 </section>`;
}

function ceremonyScreen() {
 return `<section class="race-screen awards-screen">
  <h1 id="screen-heading">Championship awards</h1>
  <div class="race-layout">
   <div class="race-window">
    <div class="race-feed-bar"><strong>BANDAR CIRCUIT</strong><span>ROUND 01</span></div>
    <div class="race-feed"></div>
   </div>
   <aside class="race-commentary" aria-label="Awards commentary">
    <div class="commentator">
     <span class="eyebrow">COMMENTATOR</span>
     <p id="race-commentary"></p>
    </div>
   </aside>
  </div>
  <div class="actions">${button('Back to standings', 'back')}${button('Pause', 'playback')}</div>
 </section>`;
}

function titleScreen() {
 return `<section class="arcade-title">
  <div class="attract-window">
   <div class="arcade-marquee"><span>WORLD GRAND PRIX</span><span>ROUND 01</span></div>
   ${circuitArt()}
   <div class="attract-strip"><span>● LIVE CIRCUIT</span><strong id="highlight">BANDAR CIRCUIT</strong></div>
  </div>
  <div class="arcade-copy">
   <h1 id="screen-heading" aria-label="Faculty Grand Prix">${brandMark()}</h1>
   <p class="arcade-kicker">THE ULTIMATE FACULTY RACING CHAMPIONSHIP</p>
   <div class="race-ticket"><span>ROUND 01</span><strong>BANDAR CIRCUIT</strong><span>3 LAPS</span></div>
   ${button('Press start','start',true)}${button('Championship standings','standings')}
  </div>
 </section>`;
}

function openingScreen() {
 return `<section class="opening-screen">
  <div class="opening-heading"><h1 id="screen-heading">ROUND 01 / BANDAR CIRCUIT</h1><span class="broadcast">● LIVE</span></div>
  <div class="opening-layout">
   <div class="opening-art">${circuitArt()}</div>
   <div class="opening-commentary">
    <span class="eyebrow">RACE CONTROL</span>
    <div id="opening-beat"></div>
    <div class="opening-progress" aria-hidden="true"><i></i><i></i><i></i></div>
    <p>International Grand Prix · Tropical circuit</p>
   </div>
  </div>
  <div class="actions">
   ${button('Back to title','back')}
   <div class="playback-actions">${button('Pause','playback')}${button('Skip intro','skip-opening',true)}</div>
  </div>
 </section>`;
}

function syncSound(){audio.setEnabled(!state.preferences.muted&&!document.hidden&&!playbackPaused);}

function announce(message: string) {
 if (announcer.textContent !== message) announcer.textContent = message;
}

function render(focus=true, focusTarget?: string){
 player.cancel();attract.cancel();audio.stopEffects();
 playbackPaused = false;
 syncSound();
 announce('');
 const racing=state.screen==='intro'||state.screen==='countdown'||state.screen==='scene';
 audio.setMusic(state.screen==='title'?titleMusic:racing?raceMusic:undefined);
 let html:string;
 if(state.screen==='title'){html=titleScreen();}
 else if(state.screen==='opening'){html=openingScreen();}
 else if(state.screen==='select'){html=selectScreen();}
 else if(state.screen==='result'){html=resultScreen();}
 else if(state.screen==='standings'){html=standingsScreen();}
 else if(state.screen==='ceremony'){html=ceremonyScreen();}
 else {html=raceScreen(state.screen);}
 app.innerHTML=shell(html);
 if(focus){
  const preferred = focusTarget ? app.querySelector<HTMLElement>(focusTarget) : undefined;
  const action=state.screen==='title'?'start':state.screen==='result'?'back':undefined;
  const selector=action?`[data-action="${action}"]`:state.screen==='select'?`[data-racer="${state.racerId}"]`:'#screen';
  (preferred ?? app.querySelector<HTMLElement>(selector))?.focus();
 }
 if(state.screen==='title')startAttract();
 if(state.screen==='opening')startOpening(state.session);
 if(state.screen==='intro'||state.screen==='countdown'||state.screen==='scene')startPhase(state.screen,state.session);
 if(state.screen==='ceremony')startCutscene(ceremonyScene,()=>{
  app.querySelector('[data-action="playback"]')?.setAttribute('aria-disabled', 'true');
 });
}
function startAttract(){
 const root=app.querySelector('.circuit-art')!,highlight=app.querySelector<HTMLElement>('#highlight')!;
 let previous=-1;
 attract.play(elapsed=>{
  audio.updateMusic();
  const f=attractFrame(elapsed,state.preferences.reducedMotion);paintCircuit(root,f);
  if(previous!==f.index){highlight.textContent=f.highlight;previous=f.index;}
 });
}
function startOpening(session:number){
 const root=app.querySelector('.circuit-art')!,beat=app.querySelector<HTMLElement>('#opening-beat')!,progress=app.querySelectorAll<HTMLElement>('.opening-progress i');let last=-1;
 player.play('opening',elapsed=>{
  const frame=sample('opening',elapsed,state.preferences.reducedMotion);
  paintCircuit(root,openingFrame(elapsed,state.preferences.reducedMotion));
  if(last!==frame.beat){beat.textContent=frame.label;progress.forEach((p,i)=>p.classList.toggle('active',i<=frame.beat));last=frame.beat;}
  announce(frame.label);
 },playTimedCue,()=>dispatch({type:'elapsed',screen:'opening',session}));
}

const sharedLaunch: Playback = {duration: 1040, cues: timeline('scene').cues.filter(cue => cue.at === 0)};

const cueLatenessLimit = 160;
function playTimedCue(cue: Cue, lateBy: number) {
 if (!document.hidden && lateBy <= cueLatenessLimit) audio.play(cue);
}

function startCutscene(scene: AnimatedScene, complete: () => void, scoreBreak?: RacerScene['scoreBreak']) {
 const feed = app.querySelector('.race-feed')!;
 feed.innerHTML = scene.art();
 const commentary = app.querySelector('#race-commentary')!;
 const paint = scenePainter(feed.querySelector('svg')!);
 const breakAt = scoreBreak ? scene.beats[scoreBreak.beat].at : Infinity;
 let scoreEnded = false;
 player.play(scene, elapsed => {
  if (!scoreEnded && elapsed >= breakAt) {
   scoreEnded = true;
   audio.setMusic(undefined);
   if (scoreBreak?.scratch !== false && elapsed - breakAt <= cueLatenessLimit) audio.playPhrase(recordScratch);
  }
  audio.updateMusic();
  const frame = sampleScene(scene, elapsed, state.preferences.reducedMotion);
  paint(frame);
  if (commentary.textContent !== frame.label) commentary.textContent = frame.label;
  announce(frame.label);
 }, playTimedCue, complete);
}

function startRacerScene(scene: RacerScene, session: number) {
 audio.stopEffects();
 app.querySelector('.race-heading h1')!.textContent = scene.location;
 startCutscene(scene, () => dispatch({type: 'elapsed', screen: 'scene', session}), scene.scoreBreak);
}

function startPhase(phase: RacePhase, session: number) {
 const racerScene = sceneForRacer(state.racerId);
 const scene = phase === 'scene' ? racerScene : undefined;
 if (scene?.startsBeforeCountdown) {
  startRacerScene(scene, session);
  return;
 }
 const root = app.querySelector('.race-feed .circuit-art')!;
 if (phase === 'intro' && racerScene?.startsBeforeCountdown) {
  root.querySelector('[data-layer="car-blue"]')?.setAttribute('visibility', 'hidden');
 }
 const commentary = app.querySelector('#race-commentary')!;
 const indicator = app.querySelector<HTMLElement>('.starting-signal');
 const signal = indicator?.querySelector('#race-signal');
 let lastSignal: string | null | undefined;

 player.play(scene ? sharedLaunch : phase, elapsed => {
  audio.updateMusic();
  const frame = raceFrame(phase, elapsed, state.preferences.reducedMotion);
  paintCircuit(root, frame.circuit);
  if (commentary.textContent !== frame.commentary) commentary.textContent = frame.commentary;
  if (indicator && signal && lastSignal !== frame.signal) {
   indicator.hidden = frame.signal === null;
   indicator.dataset.lamps = String(frame.lamps);
   signal.textContent = frame.signal;
   lastSignal = frame.signal;
  }
  const message = phase === 'countdown' ? `Countdown: ${frame.signal}` : frame.commentary;
  announce(message);
 }, playTimedCue, () => {
  if (scene) startRacerScene(scene, session);
  else dispatch({type: 'elapsed', screen: phase, session});
 });
}
function updateSelection(){
 for(const b of app.querySelectorAll<HTMLButtonElement>('[data-racer]')){const selected=b.dataset.racer===state.racerId;b.setAttribute('aria-pressed',String(selected));b.tabIndex=selected?0:-1;}
 app.querySelector('.racer-details')!.innerHTML=profile();
}
function updatePreferences(){
 writePreferences(storage(),state.preferences);syncSound();
 const cabinet=app.querySelector<HTMLElement>('.cabinet')!;cabinet.dataset.crt=String(state.preferences.crt);cabinet.dataset.reduced=String(state.preferences.reducedMotion);
 for (const {key} of preferenceControls) {
  const control = app.querySelector<HTMLButtonElement>(`[data-pref="${key}"]`)!;
  control.setAttribute('aria-checked', String(switchState(key)));
 }
}

function togglePlayback(control: HTMLButtonElement) {
 const changed = playbackPaused ? player.resume() : player.pause();
 if (!changed) return;
 playbackPaused = !playbackPaused;
 syncSound();
 control.textContent = playbackPaused ? 'Resume' : 'Pause';
 if (playbackPaused) announce('Playback paused.');
}

function automaticFocus() {
 const active = document.activeElement;
 if (!(active instanceof HTMLButtonElement)) return;
 if (active.dataset.pref) return `[data-pref="${active.dataset.pref}"]`;
 if (active.dataset.action === 'back' || active.dataset.action === 'playback') {
  return `[data-action="${active.dataset.action}"]`;
 }
}

function dispatch(event:Event){
 const old=state;state=reduce(state,event);if(state===old)return;
 if(event.type==='select'){
  updateSelection();
  if(!state.preferences.muted){
   const selected=state;
   void audio.unlock().then(()=>{if(state===selected)audio.play(selectionTick);});
  }
  return;
 }
 if(event.type==='preference'){updatePreferences();return;}
 const finished=event.type==='elapsed'&&state.screen==='result';
 if(finished)writeEnding(storage(),state.racerId);
 if(event.type==='standings')state={...state,endings:savedEndings()};
 const returnFocus=event.type==='back'?(old.screen==='standings'?'[data-action="standings"]':old.screen==='ceremony'?'[data-action="ceremony"]':undefined):undefined;
 render(true, event.type === 'elapsed' ? automaticFocus() : returnFocus);
 if(event.type==='confirm')audio.playPhrase(confirmRacer);
 if(finished){
  const racer = racerById(state.racerId);
  const ending = sceneForRacer(racer.id)?.outcome;
  if (ending) {
   announce(`Race results. ${racer.name}. ${resultAbbreviations[ending.code] ?? ending.code}. ${ending.detail}`);
   audio.playPhrase(resultJingle(ending.code));
  } else announce(`Race results. ${racer.name}. Run complete.`);
 }
}
app.addEventListener('click',e=>{
 if(!(e.target instanceof Element))return;const b=e.target.closest<HTMLButtonElement>('button');if(!b)return;
 if(b.dataset.racer){dispatch({type:'select',id:b.dataset.racer});return;}
 if(b.dataset.pref){const key=b.dataset.pref as keyof Preferences;if(key==='muted'&&state.preferences.muted)audio.unlock();dispatch({type:'preference',key,value:!state.preferences[key]});return;}
 const action=b.dataset.action;
 if (action === 'playback') {togglePlayback(b);return;}
 if(action==='start'||action==='confirm'||action==='replay'||action==='ceremony'){if(!state.preferences.muted)audio.unlock();dispatch({type:action});}
 if(action==='back'||action==='title'||action==='skip-opening'||action==='standings'||action==='continue-racing')dispatch({type:action});
});
app.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&state.screen!=='title'){e.preventDefault();dispatch({type:'back'});return;}
 if(state.screen!=='select'||!(e.target instanceof HTMLElement)||!e.target.closest('[data-racer]'))return;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();const id=moveSelection(state.racerId,e.key);dispatch({type:'select',id});app.querySelector<HTMLElement>('[data-racer="'+id+'"]')?.focus();}
});
document.addEventListener('visibilitychange',syncSound);
window.addEventListener('pagehide',()=>{player.cancel();attract.cancel();audio.dispose();});
window.addEventListener('pageshow',e=>{if(e.persisted){state=initialState(readPreferences(storage(),systemReducedMotion()),savedEndings());render();}});
render(false);
