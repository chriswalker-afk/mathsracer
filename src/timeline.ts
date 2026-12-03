import type { Screen } from './state.ts';
export type Phase = Extract<Screen,'opening'|'intro'|'countdown'|'scene'>;
export interface Cue {
 readonly at: number;
 readonly tone: number;
 readonly duration: number;
 readonly wave?: OscillatorType;
 readonly gain?: number;
 readonly sweepTo?: number;
 readonly noise?: boolean;
 readonly attack?: number;
}
export interface Beat { readonly at:number; readonly label:string }
export interface Keyframe {readonly at:number;readonly value:number;readonly interpolation?:'linear'|'hold'}
export type Track = {readonly kind:'keys';readonly keys:readonly Keyframe[]} | {readonly kind:'cycle';readonly period:number;readonly frames:number};
export type Channels = 'camera'|'carX'|'suspension'|'wheelFrame'|'flagFrame';
export interface Playback { readonly duration:number; readonly cues:readonly Cue[] }
export interface Timeline extends Playback { readonly beats:readonly Beat[]; readonly tracks:Readonly<Record<Channels,Track>> }
const keys=(...values:Keyframe[]):Track=>({kind:'keys',keys:values});
const cycle=(period:number,frames:number):Track=>({kind:'cycle',period,frames});
const motion={suspension:cycle(140,2),wheelFrame:cycle(90,4),flagFrame:cycle(180,2)};
const timelines:Record<Phase,Timeline> = {
 opening:{duration:3800,beats:[{at:0,label:'WELCOME TO BANDAR CIRCUIT'},{at:1250,label:'THE GRANDSTANDS ARE READY'},{at:2500,label:'DRIVERS, TAKE YOUR PLACES'}],cues:[{at:0,tone:261.63,duration:.23,wave:'triangle',gain:.045},{at:220,tone:392,duration:.18},{at:440,tone:523.25,duration:.22},{at:1250,tone:329.63,duration:.2,wave:'triangle'},{at:1450,tone:440,duration:.2},{at:1650,tone:659.25,duration:.2},{at:2500,tone:392,duration:.25,wave:'triangle'},{at:2750,tone:523.25,duration:.22},{at:3000,tone:783.99,duration:.4,wave:'triangle'}],tracks:{...motion,camera:keys({at:0,value:0},{at:1249,value:0,interpolation:'hold'},{at:1250,value:-12},{at:2499,value:-36,interpolation:'hold'},{at:2500,value:-7},{at:3800,value:-7}),carX:keys({at:0,value:26},{at:1250,value:105},{at:2500,value:179},{at:3800,value:42})}},
 intro: {
  duration: 3100,
  beats: [
   {at: 0, label: 'Welcome to the grid at Bandar Circuit!'},
   {at: 1550, label: 'Engines up. Watch the lights!'},
  ],
  cues: [
   {at: 0, tone: 1250, duration: 1.45, noise: true, gain: .045},
   {at: 430, tone: 82, sweepTo: 124, duration: .82, wave: 'sawtooth', gain: .029},
   {at: 1550, tone: 92, sweepTo: 168, duration: 1.18, wave: 'sawtooth', gain: .035},
  ],
  tracks: {
   ...motion,
   camera: keys({at: 0, value: -6}, {at: 1549, value: -20, interpolation: 'hold'}, {at: 1550, value: -10}),
   carX: keys({at: 0, value: 121}, {at: 1550, value: 141}),
  },
 },
 countdown: {
  duration: 3000,
  beats: [{at: 0, label: '3'}, {at: 1000, label: '2'}, {at: 2000, label: '1'}],
  cues: [
   {at: 0, tone: 392, duration: .19, wave: 'square'},
   {at: 1000, tone: 392, duration: .19, wave: 'square'},
   {at: 2000, tone: 392, duration: .19, wave: 'square'},
  ],
  tracks: {...motion, camera: keys({at: 0, value: -10}), carX: keys({at: 0, value: 141})},
 },
 scene: {
  duration: 4200,
  beats: [
   {at: 0, label: 'And we’re underway!'},
   {at: 1200, label: 'The field charges into turn one!'},
   {at: 3000, label: 'Across the line at Bandar Circuit!'},
  ],
  cues: [
   {at: 0, tone: 783.99, duration: .3, wave: 'square', gain: .035},
   {at: 0, tone: 96, sweepTo: 214, duration: 1.1, wave: 'sawtooth', gain: .031},
   {at: 3000, tone: 523.25, duration: .2, wave: 'triangle'},
   {at: 3200, tone: 659.25, duration: .2, wave: 'triangle'},
   {at: 3400, tone: 783.99, duration: .4, wave: 'triangle', gain: .038},
  ],
  tracks: {
   ...motion,
   camera: keys({at: 0, value: -10}, {at: 900, value: -12, interpolation: 'hold'}, {at: 1200, value: -28}, {at: 2600, value: -48}),
   carX: keys({at: 0, value: 141}, {at: 1200, value: 177}, {at: 3000, value: 245}, {at: 4200, value: 253}),
  },
 },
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
 return cuesBetween(timeline(phase),previous,current);
}
function cuesBetween(playback:Playback,previous:number,current:number):readonly Cue[]{
 if(!Number.isFinite(current)||current<previous)return [];
 return playback.cues.filter(c=>c.at>previous&&c.at<=current);
}
export interface Clock { now():number; request(cb:()=>void):number; cancel(id:number):void }
export class ScenePlayer {
 private handle: number | undefined;
 private frame: (() => void) | undefined;
 private generation = 0;
 private startedAt = 0;
 private pausedAt: number | undefined;
 private readonly clock:Clock;
 constructor(clock:Clock){this.clock=clock;}

 private cancelRequest() {
  if (this.handle !== undefined) this.clock.cancel(this.handle);
  this.handle = undefined;
 }

 private requestFrame() {
  if (!this.frame || this.pausedAt !== undefined) return;
  const handle = this.clock.request(() => {
   if (this.handle !== handle) return;
   this.handle = undefined;
   this.frame?.();
  });
  this.handle = handle;
 }

 cancel() {
  this.generation++;
  this.cancelRequest();
  this.frame = undefined;
  this.pausedAt = undefined;
 }

 pause() {
  if (!this.frame || this.pausedAt !== undefined) return false;
  this.pausedAt = this.clock.now();
  this.cancelRequest();
  return true;
 }

 resume() {
  if (this.pausedAt === undefined) return false;
  this.startedAt += this.clock.now() - this.pausedAt;
  this.pausedAt = undefined;
  this.requestFrame();
  return true;
 }

 play(source:Phase|Playback,onFrame:(elapsed:number)=>void,onCue:(cue:Cue,lateBy:number)=>void,onComplete:()=>void){
  const playback=typeof source==='string'?timeline(source):source;
  this.cancel();
  const generation = this.generation;
  this.startedAt = this.clock.now();
  let previous = -1;
  this.frame = () => {
   const elapsed = Math.min(playback.duration, Math.max(previous, 0, this.clock.now() - this.startedAt));
   onFrame(elapsed);if(generation!==this.generation)return;
   for(const cue of cuesBetween(playback,previous,elapsed)){onCue(cue,elapsed-cue.at);if(generation!==this.generation)return;}
   previous=elapsed;
   if (elapsed >= playback.duration) {
    this.frame = undefined;
    this.pausedAt = undefined;
    onComplete();
    return;
   }
   this.requestFrame();
  };
  this.frame();
 }
}
