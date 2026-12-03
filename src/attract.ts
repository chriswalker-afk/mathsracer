import {sample,sampleTrack} from './timeline.ts';
import type {Clock,Cue,Track} from './timeline.ts';
export const ATTRACT_DURATION=7200;
export const HIGHLIGHTS=['BANDAR CIRCUIT','3-LAP GRAND PRIX','16 RACER ENTRIES'] as const;
export interface CircuitFrame {cloud:number;hill:number;camera:number;zoom:number;red:number;blue:number;gold:number;crowd:number;flag:number;wheel:number;speed:number;shot:number;suspension?:number}
export interface AttractFrame extends CircuitFrame {highlight:string;index:number}
const wrap=(v:number,n:number)=>((v%n)+n)%n;
const valid=(t:number)=>Number.isFinite(t)?Math.max(t,0):0;
export function attractFrame(ms:number,reduced=false):AttractFrame{
 const t=reduced?0:wrap(valid(ms),ATTRACT_DURATION),index=Math.floor(t/2400);
 return {highlight:HIGHLIGHTS[index],index,shot:index,cloud:-Math.floor(t/180),hill:-Math.floor(t/700),camera:0,zoom:1,red:reduced?26:wrap(Math.floor(t/17)+30,490)-90,blue:reduced?139:wrap(Math.floor(t/19)+170,490)-90,gold:reduced?246:wrap(Math.floor(t/21)+290,490)-90,crowd:Math.floor(t/190)%2,flag:Math.floor(t/180)%2,wheel:Math.floor(t/80)%4,speed:reduced?0:1};
}
const keys=(...pairs:[number,number][]):Track=>({kind:'keys',keys:pairs.map(([at,value])=>({at,value}))});
const redTrack=keys([0,26],[1250,105],[2500,179],[3800,42]);
const blueTrack=keys([0,139],[1250,184],[2500,254],[3800,143]);
const goldTrack=keys([0,246],[1250,270],[2500,337],[3800,244]);
export function openingFrame(ms:number,reduced=false):CircuitFrame{
 const f=sample('opening',ms,reduced);
 const t=reduced?[0,1250,2500][f.beat]:f.elapsed;
 const shot=f.beat;
 return {shot,cloud:-Math.floor(t/140),hill:-Math.floor(t/500),camera:f.camera,zoom:shot===0?1:shot===1?1.14:1.04,
 red:shot===2?38:sampleTrack(redTrack,t),blue:shot===2?143:sampleTrack(blueTrack,t),gold:shot===2?248:sampleTrack(goldTrack,t),
 crowd:reduced?0:f.flagFrame,flag:reduced?0:f.flagFrame,wheel:reduced?0:f.wheelFrame,speed:!reduced&&shot===1?1:0};
}
export const attractCue=(index:number):Cue=>({at:0,tone:[523.25,659.25,783.99][index]??523.25,duration:.18,wave:'triangle',gain:.035});
export class AttractPlayer{
 private handle:number|null=null;private generation=0;private clock:Clock;
 constructor(clock:Clock){this.clock=clock;}
 cancel(){this.generation++;if(this.handle!==null){this.clock.cancel(this.handle);this.handle=null;}}
 play(onFrame:(elapsed:number)=>void){
  this.cancel();const token=this.generation,start=this.clock.now();let last=0;
  const tick=()=>{if(token!==this.generation)return;this.handle=null;last=Math.max(last,valid(this.clock.now()-start));onFrame(last);if(token===this.generation)this.handle=this.clock.request(tick);};
  tick();
 }
}
export function paintCircuit(root:Element,f:CircuitFrame){
 const set=(name:string,value:string)=>root.querySelector('[data-layer="'+name+'"]')?.setAttribute('transform',value);
 const xy=(name:string,x:number,y:number)=>set(name,'translate('+x+' '+y+')');
 xy('clouds',f.cloud,0);xy('hills',f.hill,0);set('world','translate('+f.camera+' '+Math.round((1-f.zoom)*216)+') scale('+f.zoom+')');
 xy('crowd',0,-f.crowd);xy('flags',0,f.flag);
 xy('car-red',f.red,158);xy('car-blue',f.blue,170+(f.suspension??0));xy('car-gold',f.gold,151);
 root.querySelectorAll('[data-wheel]').forEach(el=>el.setAttribute('transform','rotate('+f.wheel*90+')'));
 const speed=root.querySelector('[data-layer="speed"]');speed?.setAttribute('opacity',f.speed?'.32':'0');speed?.setAttribute('transform','translate('+(-f.wheel*6)+' 0)');
 root.setAttribute('data-shot',String(f.shot));
}
