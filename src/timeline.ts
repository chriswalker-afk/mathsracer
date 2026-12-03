import type { Screen } from './state.ts';
export type Phase = Extract<Screen,'intro'|'countdown'|'scene'>;
export type Cue = { readonly at: number; readonly tone: number; readonly duration: number };
export interface Beat { readonly at:number; readonly label:string }
export interface Timeline { readonly duration:number; readonly beats:readonly Beat[]; readonly cues:readonly Cue[] }
const timelines:Record<Phase,Timeline> = {
 intro:{duration:2600,beats:[{at:0,label:'Bandar Circuit'},{at:1300,label:'Ready for the grid'}],cues:[{at:0,tone:196,duration:0.13},{at:1300,tone:294,duration:0.12}]},
 countdown:{duration:3000,beats:[{at:0,label:'3'},{at:1000,label:'2'},{at:2000,label:'1'}],cues:[{at:0,tone:330,duration:0.16},{at:1000,tone:330,duration:0.16},{at:2000,tone:440,duration:0.16}]},
 scene:{duration:4000,beats:[{at:0,label:'Camera rehearsal'},{at:1200,label:'Trackside pass'},{at:3000,label:'Rehearsal complete'}],cues:[{at:0,tone:660,duration:0.17},{at:3000,tone:520,duration:0.16}]},
};
export function timeline(phase:Phase): Timeline {return timelines[phase];}
const clamp = (v:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,v));
const mix = (a:number,b:number,t:number)=>a+(b-a)*clamp(t,0,1);
export interface Frame { readonly elapsed:number; readonly label:string; readonly beat:number; readonly camera:number; readonly carX:number; readonly suspension:number; readonly wheelFrame:number; readonly flagFrame:number; readonly finished:boolean }
export function sample(phase:Phase,ms:number,reduced=false):Frame {
 const def=timeline(phase), t=clamp(Number.isFinite(ms)?ms:0,0,def.duration);
 let beat=0;for(let i=1;i<def.beats.length;i++)if(def.beats[i].at<=t)beat=i;
 const visualTime=reduced?def.beats[beat].at:t;
 const camera=phase==='intro'?mix(-32,0,visualTime/1800):phase==='scene'?mix(0,-48,visualTime/2600):0;
 const carX=phase==='intro'?mix(34,124,visualTime/1500):phase==='scene'?mix(124,210,visualTime/2600):124;
 return {elapsed:t,label:def.beats[beat].label,beat,camera:Math.round(camera),carX:Math.round(carX),suspension:reduced?0:Math.floor(visualTime/140)%2,wheelFrame:reduced?0:Math.floor(visualTime/90)%4,flagFrame:reduced?0:Math.floor(visualTime/180)%2,finished:t>=def.duration};
}
export function crossedCues(phase:Phase,previous:number,current:number):readonly Cue[]{
 if(!Number.isFinite(current)||current<previous)return [];
 return timeline(phase).cues.filter(c=>c.at>previous&&c.at<=current);
}
export interface Clock { now():number; request(cb:()=>void):number; cancel(id:number):void }
export class ScenePlayer {
 private handle:number|null=null; private generation=0;
 private readonly clock:Clock;
 constructor(clock:Clock){this.clock=clock;}
 cancel(){this.generation++;if(this.handle!==null){this.clock.cancel(this.handle);this.handle=null;}}
 play(phase:Phase,onFrame:(elapsed:number)=>void,onCue:(cue:Cue)=>void,onComplete:()=>void){
  this.cancel();const generation=this.generation,start=this.clock.now();let previous=-1;
  const tick=()=>{
   if(generation!==this.generation)return;
   this.handle=null;const elapsed=Math.min(timeline(phase).duration,Math.max(previous,0,this.clock.now()-start));
   onFrame(elapsed);if(generation!==this.generation)return;
   for(const cue of crossedCues(phase,previous,elapsed)){onCue(cue);if(generation!==this.generation)return;}
   previous=elapsed;
   if(elapsed>=timeline(phase).duration){onComplete();return;}
   if(generation===this.generation)this.handle=this.clock.request(tick);
  };
  tick();
 }
}
