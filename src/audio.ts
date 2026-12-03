import type { Cue } from './timeline.ts';
export class ArcadeAudio {
 private context:AudioContext|undefined;
 private active=new Set<OscillatorNode>();
 private enabled=false;
 unlock(){
  try{if(!this.context)this.context=new AudioContext();void this.context.resume().catch(()=>{});}catch{/* Audio is optional. */}
 }
 setEnabled(value:boolean){this.enabled=value;if(!value)this.stop();}
 play(cue:Cue){
  if(!this.enabled||!this.context||this.context.state!=='running')return;
  try{
   const context=this.context, oscillator=context.createOscillator(), gain=context.createGain(), start=context.currentTime;
   oscillator.type=cue.wave??'square';oscillator.frequency.value=cue.tone;gain.gain.setValueAtTime(Math.min(.07,Math.max(.001,cue.gain??.025)),start);gain.gain.exponentialRampToValueAtTime(0.0001,start+cue.duration);
   oscillator.connect(gain);gain.connect(context.destination);this.active.add(oscillator);
   oscillator.onended=()=>{this.active.delete(oscillator);oscillator.disconnect();gain.disconnect();};
   oscillator.start(start);oscillator.stop(start+cue.duration);
  }catch{/* Unsupported audio must not block the game. */}
 }
 stop(){for(const osc of this.active){try{osc.stop();}catch{/* Already stopped. */}}this.active.clear();}
 dispose(){this.stop();if(this.context)void this.context.close().catch(()=>{});this.context=undefined;}
}
