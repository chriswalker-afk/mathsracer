import './style.css';
import {ROSTER,racerById,moveSelection} from './roster.ts';
import {initialState,reduce,readPreferences,writePreferences} from './state.ts';
import type {Event,GameState,Preferences} from './state.ts';
import {sample,ScenePlayer} from './timeline.ts';
import type {Phase} from './timeline.ts';
import {ArcadeAudio} from './audio.ts';
import {avatar,sceneArt} from './art.ts';

const app=document.querySelector<HTMLDivElement>('#app')!;
function storage(){try{return window.localStorage;}catch{return undefined;}}
let state:GameState=initialState(readPreferences(storage(),matchMedia('(prefers-reduced-motion: reduce)').matches));
const player=new ScenePlayer({now:()=>performance.now(),request:cb=>requestAnimationFrame(cb),cancel:id=>cancelAnimationFrame(id)});
const audio=new ArcadeAudio();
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
 return '<div class="cabinet" data-screen="'+state.screen+'" data-crt="'+state.preferences.crt+'" data-reduced="'+state.preferences.reducedMotion+'"><header><div class="logo" aria-label="Faculty Grand Prix"><span>FACULTY</span> <strong>GRAND PRIX</strong></div><span class="build-label">PR00 · FOUNDATION</span></header><main id="screen" tabindex="-1">'+content+'</main><footer>'+preferences()+'</footer></div>';
}
function profile(){
 const r=racerById(state.racerId);
 return '<div class="profile-top" style="--racer:'+r.color+'">'+avatar(r)+'<div><span class="eyebrow">SELECTED RACER</span><h2>'+label(r.name)+'</h2><p>'+label(r.nickname)+'</p></div></div><div class="stats">'+['Speed','Grip','Boost','Style'].map((name,i)=>'<div class="stat"><span>'+name+'</span><span class="meter" aria-hidden="true"><i style="width:'+r.stats[i]*10+'%"></i></span><span>'+r.stats[i].toFixed(1)+'</span></div>').join('')+'</div><div class="next-race"><span class="eyebrow">NEXT RACE</span><strong>Bandar Circuit</strong></div>';
}
function selectScreen(){
 return '<section class="selection"><h1>SELECT RACER</h1><div class="select-layout"><div class="roster" role="group" aria-label="Choose a racer; use arrow keys to move">'+ROSTER.map(r=>'<button class="racer" data-racer="'+r.id+'" style="--racer:'+r.color+'" aria-pressed="'+(r.id===state.racerId)+'" tabindex="'+(r.id===state.racerId?0:-1)+'" type="button" aria-label="'+label(r.name)+'">'+avatar(r)+'<span>'+label(r.name)+'</span></button>').join('')+'</div><aside class="profile" aria-label="Selected racer">'+profile()+'</aside></div><div class="actions">'+button('Back','back')+button('Confirm racer','confirm',true)+'</div></section>';
}
function render(focus=true){
 player.cancel();audio.stop();audio.setEnabled(!state.preferences.muted);
 let html:string;
 if(state.screen==='title'){
  html='<section class="title-screen"><div class="title-art">'+sceneArt('#407ff0')+'</div><div class="title-copy"><p class="eyebrow">ARCADE RACING</p><h1>READY TO RACE?</h1><p>Choose your driver. Take your place on the grid.</p>'+button('Press start','start',true)+'<p class="note">Foundation preview · original neutral test artwork</p></div></section>';
 }else if(state.screen==='select'){html=selectScreen();}
 else if(state.screen==='result'){html='<section class="result-screen"><div class="result-mark" aria-hidden="true">✓</div><p class="eyebrow">TIMELINE TEST</p><h1>REHEARSAL COMPLETE</h1><p>Neutral scene completed for '+label(racerById(state.racerId).name)+'.</p><div class="actions">'+button('Select another racer','back',true)+button('Replay rehearsal','replay')+button('Title screen','title')+'</div></section>';}
 else {
  html='<section class="cinematic"><div class="scene-heading"><h1>'+({'intro':'RACE INTRO','countdown':'GET READY','scene':'REHEARSAL'}[state.screen])+'</h1><span>'+label(racerById(state.racerId).name)+'</span></div><div class="scene-stage">'+sceneArt(racerById(state.racerId).color)+'<div id="beat" class="beat" role="status" aria-live="polite" aria-atomic="true"></div></div><div class="actions">'+button('Return to racers','back')+'</div></section>';
 }
 app.innerHTML=shell(html);
 if(focus){const target=state.screen==='select'?app.querySelector<HTMLElement>('[data-racer="'+state.racerId+'"]'):state.screen==='title'?app.querySelector<HTMLElement>('[data-action="start"]'):state.screen==='result'?app.querySelector<HTMLElement>('[data-action="back"]'):app.querySelector<HTMLElement>('#screen');target?.focus({preventScroll:true});}
 if(state.screen==='intro'||state.screen==='countdown'||state.screen==='scene')startPhase(state.screen,state.session);
}
function startPhase(phase:Phase,session:number){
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
 app.querySelector('.profile')!.innerHTML=profile();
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
 if(action==='back'||action==='title')dispatch({type:action});
});
app.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&state.screen!=='title'){e.preventDefault();dispatch({type:'back'});return;}
 if(state.screen!=='select'||!(e.target instanceof HTMLElement)||!e.target.closest('[data-racer]'))return;
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)){e.preventDefault();const id=moveSelection(state.racerId,e.key);dispatch({type:'select',id});app.querySelector<HTMLElement>('[data-racer="'+id+'"]')?.focus({preventScroll:true});}
});
window.addEventListener('pagehide',()=>{player.cancel();audio.dispose();});
window.addEventListener('pageshow',e=>{if(e.persisted){state=initialState(readPreferences(storage(),matchMedia('(prefers-reduced-motion: reduce)').matches));render();}});
render(false);
