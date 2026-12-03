import './style.css';
import './selection.css';
import {ROSTER,racerById,moveSelection} from './roster.ts';
import {initialState,reduce,readPreferences,writePreferences} from './state.ts';
import type {Event,GameState,Preferences} from './state.ts';
import {sample,ScenePlayer} from './timeline.ts';
import type {Phase} from './timeline.ts';
import {ArcadeAudio} from './audio.ts';
import {sceneArt} from './art.ts';
import {brandMark,circuitArt} from './arcade-art.ts';
import {AttractPlayer,attractFrame,openingFrame,paintCircuit,attractCue} from './attract.ts';

const app=document.querySelector<HTMLDivElement>('#app')!;
function storage(){try{return window.localStorage;}catch{return undefined;}}
let state:GameState=initialState(readPreferences(storage(),matchMedia('(prefers-reduced-motion: reduce)').matches));
const player=new ScenePlayer({now:()=>performance.now(),request:cb=>requestAnimationFrame(cb),cancel:id=>cancelAnimationFrame(id)});
const audio=new ArcadeAudio();
const attract=new AttractPlayer({now:()=>performance.now(),request:cb=>requestAnimationFrame(cb),cancel:id=>cancelAnimationFrame(id)});
const escapeText=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const label=(s:string)=>escapeText(s);
const button=(text:string,action:string,primary=false)=>'<button type="button" data-action="'+action+'" class="'+(primary?'primary':'secondary')+'">'+text+'</button>';
function preferences(){
 return '<div class="preferences" aria-label="Game preferences">'+
 '<button type="button" data-pref="muted" aria-pressed="'+state.preferences.muted+'">Sound: '+(state.preferences.muted?'Off':'On')+'</button>'+
 '<button type="button" data-pref="reducedMotion" aria-pressed="'+state.preferences.reducedMotion+'">Motion: '+(state.preferences.reducedMotion?'Reduced':'Full')+'</button>'+
 '<button type="button" data-pref="crt" aria-pressed="'+state.preferences.crt+'">CRT: '+(state.preferences.crt?'On':'Off')+'</button></div>';
}
function shell(content:string){
 return '<div class="cabinet" data-screen="'+state.screen+'" data-crt="'+state.preferences.crt+'" data-reduced="'+state.preferences.reducedMotion+'"><header><div class="logo" aria-label="Faculty Grand Prix"><span>FACULTY</span> <strong>GRAND PRIX</strong></div><span class="build-label">ARCADE EDITION</span></header><main id="screen" tabindex="-1">'+content+'</main><footer>'+preferences()+'</footer></div>';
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
  <h1>SELECT RACER</h1>
  <div class="select-layout">
   <div class="roster" role="group" aria-label="Choose a racer">${cards}</div>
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
function render(focus=true){
 player.cancel();attract.cancel();audio.stop();audio.setEnabled(!state.preferences.muted);
 let html:string;
 if(state.screen==='title'){
  html='<section class="arcade-title"><div class="attract-window"><div class="arcade-marquee"><span>WORLD GRAND PRIX</span><span>ROUND 01</span></div>'+circuitArt()+'<div class="attract-strip"><span>● LIVE CIRCUIT</span><strong id="highlight">BANDAR CIRCUIT</strong></div></div><div class="arcade-copy"><h1 aria-label="Faculty Grand Prix">'+brandMark()+'</h1><p class="arcade-kicker">THE ULTIMATE FACULTY RACING CHAMPIONSHIP</p><div class="race-ticket"><span>ROUND 01</span><strong>BANDAR CIRCUIT</strong><span>3 LAPS</span></div>'+button('Press start','start',true)+'<p class="arcade-hint">CHOOSE YOUR RACER · TAKE THE GRID</p></div></section>';
 }else if(state.screen==='opening'){
  html='<section class="opening-screen"><div class="opening-heading"><h1>ROUND 01 / BANDAR CIRCUIT</h1><span class="broadcast">● LIVE</span></div><div class="opening-layout"><div class="opening-art">'+circuitArt()+'</div><div class="opening-commentary"><span class="eyebrow">RACE CONTROL</span><div id="opening-beat" role="status" aria-live="polite" aria-atomic="true"></div><div class="opening-progress" aria-hidden="true"><i></i><i></i><i></i></div><p>International Grand Prix · Tropical circuit</p></div></div><div class="actions">'+button('Back to title','back')+button('Skip intro','skip-opening',true)+'</div></section>';
 }else if(state.screen==='select'){html=selectScreen();}
 else if(state.screen==='result'){html='<section class="result-screen"><div class="result-mark" aria-hidden="true">✓</div><p class="eyebrow">TIMELINE TEST</p><h1>REHEARSAL COMPLETE</h1><p>Neutral scene completed for '+label(racerById(state.racerId).name)+'.</p><div class="actions">'+button('Select another racer','back',true)+button('Replay rehearsal','replay')+button('Title screen','title')+'</div></section>';}
 else {
  html='<section class="cinematic"><div class="scene-heading"><h1>'+({'intro':'RACE INTRO','countdown':'GET READY','scene':'REHEARSAL'}[state.screen])+'</h1><span>'+label(racerById(state.racerId).name)+'</span></div><div class="scene-stage">'+sceneArt(racerById(state.racerId).color)+'<div id="beat" class="beat" role="status" aria-live="polite" aria-atomic="true"></div></div><div class="actions">'+button('Return to racers','back')+'</div></section>';
 }
 app.innerHTML=shell(html);
 if(focus){const target=state.screen==='select'?app.querySelector<HTMLElement>('[data-racer="'+state.racerId+'"]'):state.screen==='title'?app.querySelector<HTMLElement>('[data-action="start"]'):state.screen==='result'?app.querySelector<HTMLElement>('[data-action="back"]'):app.querySelector<HTMLElement>('#screen');target?.focus({preventScroll:true});}
 if(state.screen==='title')startAttract();
 if(state.screen==='opening')startOpening(state.session);
 if(state.screen==='intro'||state.screen==='countdown'||state.screen==='scene')startPhase(state.screen,state.session);
}
function startAttract(){
 const root=app.querySelector('.circuit-art')!,highlight=app.querySelector<HTMLElement>('#highlight')!;
 let previous=-1;
 attract.play(elapsed=>{
  const f=attractFrame(elapsed,state.preferences.reducedMotion);paintCircuit(root,f);
  if(previous!==f.index){highlight.textContent=f.highlight;if(previous>=0&&!document.hidden&&!state.preferences.reducedMotion)audio.play(attractCue(f.index));previous=f.index;}
 });
}
function startOpening(session:number){
 const root=app.querySelector('.circuit-art')!,beat=app.querySelector<HTMLElement>('#opening-beat')!,progress=app.querySelectorAll<HTMLElement>('.opening-progress i');let last=-1;
 player.play('opening',elapsed=>{
  const frame=sample('opening',elapsed,state.preferences.reducedMotion);
  paintCircuit(root,openingFrame(elapsed,state.preferences.reducedMotion));
  if(last!==frame.beat){beat.textContent=frame.label;progress.forEach((p,i)=>p.classList.toggle('active',i<=frame.beat));last=frame.beat;}
 },cue=>audio.play(cue),()=>dispatch({type:'elapsed',screen:'opening',session}));
}
function startPhase(phase:Exclude<Phase,'opening'>,session:number){
 const root=app.querySelector('.scene-stage')!, car=root.querySelector('#car')!, layer=root.querySelector('#camera-layer')!, flag=root.querySelector('#flag')!, beat=root.querySelector<HTMLElement>('#beat')!, wheels=[root.querySelector('#wheel-a')!,root.querySelector('#wheel-b')!];let lastBeat=-1;
 player.play(phase,elapsed=>{
  const frame=sample(phase,elapsed,state.preferences.reducedMotion);
  car.setAttribute('transform','translate('+frame.carX+' '+frame.suspension+')');layer.setAttribute('transform','translate('+frame.camera+' 0)');
  flag.setAttribute('transform','translate(0 '+frame.flagFrame+')');wheels.forEach((wheel,i)=>wheel.setAttribute('transform','translate('+(i===0?13:51)+' 114) rotate('+frame.wheelFrame*90+')'));
  if(frame.beat!==lastBeat){beat.textContent=frame.label;lastBeat=frame.beat;}
 },cue=>audio.play(cue),()=>dispatch({type:'elapsed',screen:phase,session}));
}
function updateSelection(){
 for(const b of app.querySelectorAll<HTMLButtonElement>('[data-racer]')){const selected=b.dataset.racer===state.racerId;b.setAttribute('aria-pressed',String(selected));b.tabIndex=selected?0:-1;}
 app.querySelector('.racer-details')!.innerHTML=profile();
}
function updatePreferences(){
 writePreferences(storage(),state.preferences);audio.setEnabled(!state.preferences.muted);
 const cabinet=app.querySelector<HTMLElement>('.cabinet')!;cabinet.dataset.crt=String(state.preferences.crt);cabinet.dataset.reduced=String(state.preferences.reducedMotion);
 const texts={muted:'Sound: '+(state.preferences.muted?'Off':'On'),reducedMotion:'Motion: '+(state.preferences.reducedMotion?'Reduced':'Full'),crt:'CRT: '+(state.preferences.crt?'On':'Off')};
 for(const b of app.querySelectorAll<HTMLButtonElement>('[data-pref]')){const key=b.dataset.pref as keyof Preferences;b.textContent=texts[key];b.setAttribute('aria-pressed',String(state.preferences[key]));}
}
function dispatch(event:Event){
 const old=state;state=reduce(state,event);if(state===old)return;
 if(event.type==='select'){updateSelection();return;}
 if(event.type==='preference'){updatePreferences();return;}
 const preferred=event.type==='elapsed'&&document.activeElement instanceof HTMLElement?document.activeElement.dataset.pref:undefined;
 render();
 if(preferred)app.querySelector<HTMLElement>('[data-pref="'+preferred+'"]')?.focus({preventScroll:true});
}
app.addEventListener('click',e=>{
 if(!(e.target instanceof Element))return;const b=e.target.closest<HTMLButtonElement>('button');if(!b)return;
 if(b.dataset.racer){dispatch({type:'select',id:b.dataset.racer});return;}
 if(b.dataset.pref){const key=b.dataset.pref as keyof Preferences;if(key==='muted'&&state.preferences.muted)audio.unlock();dispatch({type:'preference',key,value:!state.preferences[key]});return;}
 const action=b.dataset.action;
 if(action==='start'||action==='confirm'||action==='replay'){if(!state.preferences.muted)audio.unlock();dispatch({type:action});}
 if(action==='back'||action==='title'||action==='skip-opening')dispatch({type:action});
});
app.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&state.screen!=='title'){e.preventDefault();dispatch({type:'back'});return;}
 if(state.screen!=='select'||!(e.target instanceof HTMLElement)||!e.target.closest('[data-racer]'))return;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();const id=moveSelection(state.racerId,e.key);dispatch({type:'select',id});app.querySelector<HTMLElement>('[data-racer="'+id+'"]')?.focus({preventScroll:true});}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.stop();});
window.addEventListener('pagehide',()=>{player.cancel();attract.cancel();audio.dispose();});
window.addEventListener('pageshow',e=>{if(e.persisted){state=initialState(readPreferences(storage(),matchMedia('(prefers-reduced-motion: reduce)').matches));render();}});
render(false);
