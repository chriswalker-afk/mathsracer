import type { Screen } from './state.ts';
export type Phase = Extract<Screen,'opening'|'intro'|'countdown'|'scene'>;
export type Cue = { readonly at: number; readonly tone: number; readonly duration: number; readonly wave?:OscillatorType; readonly gain?:number };
export interface Beat { readonly at:number; readonly label:string }
export interface Keyframe {readonly at:number;readonly value:number;readonly interpolation?:'linear'|'hold'}
export type Track = {readonly kind:'keys';readonly keys:readonly Keyframe[]} | {readonly kind:'cycle';readonly period:number;readonly frames:number};
export type Channels = 'camera'|'carX'|'suspension'|'wheelFrame'|'flagFrame';
export interface Timeline { readonly duration:number; readonly beats:readonly Beat[]; readonly cues:readonly Cue[]; readonly tracks:Readonly<Record<Channels,Track>> }
const keys=(...values:Keyframe[]):Track=>({kind:'keys',keys:values});
const cycle=(period:number,frames:number):Track=>({kind:'cycle',period,frames});
const motion={suspension:cycle(140,2),wheelFrame:cycle(90,4),flagFrame:cycle(180,2)};
const timelines:Record<Phase,Timeline> = {
 opening:{duration:3800,beats:[{at:0,label:'WELCOME TO BANDAR CIRCUIT'},{at:1250,label:'THE GRANDSTANDS ARE READY'},{at:2500,label:'DRIVERS, TAKE YOUR PLACES'}],cues:[{at:0,tone:261.63,duration:.23,wave:'triangle',gain:.045},{at:220,tone:392,duration:.18},{at:440,tone:523.25,duration:.22},{at:1250,tone:329.63,duration:.2,wave:'triangle'},{at:1450,tone:440,duration:.2},{at:1650,tone:659.25,duration:.2},{at:2500,tone:392,duration:.25,wave:'triangle'},{at:2750,tone:523.25,duration:.22},{at:3000,tone:783.99,duration:.4,wave:'triangle'}],tracks:{...motion,camera:keys({at:0,value:0},{at:1249,value:0,interpolation:'hold'},{at:1250,value:-12},{at:2499,value:-36,interpolation:'hold'},{at:2500,value:-7},{at:3800,value:-7}),carX:keys({at:0,value:26},{at:1250,value:105},{at:2500,value:179},{at:3800,value:42})}},
 intro:{duration:2600,beats:[{at:0,label:'Bandar Circuit'},{at:1300,label:'Ready for the grid'}],cues:[{at:0,tone:196,duration:0.13},{at:1300,tone:294,duration:0.12}],tracks:{...motion,camera:keys({at:0,value:-32},{at:1800,value:0}),carX:keys({at:0,value:34},{at:1500,value:124})}},
 countdown:{duration:3000,beats:[{at:0,label:'3'},{at:1000,label:'2'},{at:2000,label:'1'}],cues:[{at:0,tone:330,duration:0.16},{at:1000,tone:330,duration:0.16},{at:2000,tone:440,duration:0.16}],tracks:{...motion,camera:keys({at:0,value:0}),carX:keys({at:0,value:124})}},
 scene:{duration:4000,beats:[{at:0,label:'Camera rehearsal'},{at:1200,label:'Trackside pass'},{at:3000,label:'Rehearsal complete'}],cues:[{at:0,tone:660,duration:0.17},{at:3000,tone:520,duration:0.16}],tracks:{...motion,camera:keys({at:0,value:0},{at:900,value:-12,interpolation:'hold'},{at:1200,value:-28},{at:2600,value:-48}),carX:keys({at:0,value:124},{at:2600,value:210})}},
};
export function timeline(phase:Phase): Timeline {return timelines[phase];}
const clamp = (v:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,v));
export function sampleTrack(track:Track,time:number,reduced=false):number {
 if(track.kind==='cycle')return reduced?0:Math.floor(Math.max(0,time)/track.period)%track.frames;
 const points=track.keys;if(!points.length)throw Error('Track must have at least one keyframe');
 if(time<=points[0].at)return points[0].value;
 for(let i=1;i<points.length;i++){const prev=points[i-1],next=points[i];if(time<next.at)return prev.interpolation==='hold'?prev.value:Math.round(prev.value+(next.value-prev.value)*clamp((time-prev.at)/(next.at-prev.at),0,1));}
 return points[points.length-1].value;
}
export interface Frame { readonly elapsed:number; readonly label:string; readonly beat:number; readonly camera:number; readonly carX:number; readonly suspension:number; readonly wheelFrame:number; readonly flagFrame:number; readonly finished:boolean }
export function sampleTimeline(def:Timeline,ms:number,reduced=false):Frame{
 const t=clamp(Number.isFinite(ms)?ms:0,0,def.duration);
 let beat=0;for(let i=1;i<def.beats.length;i++)if(def.beats[i].at<=t)beat=i;
 const visualTime=reduced?def.beats[beat].at:t;
 const channel=(name:Channels)=>sampleTrack(def.tracks[name],visualTime,reduced);
 return {elapsed:t,label:def.beats[beat].label,beat,camera:channel('camera'),carX:channel('carX'),suspension:channel('suspension'),wheelFrame:channel('wheelFrame'),flagFrame:channel('flagFrame'),finished:t>=def.duration};
}
export function sample(phase:Phase,ms:number,reduced=false):Frame {return sampleTimeline(timeline(phase),ms,reduced);}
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
