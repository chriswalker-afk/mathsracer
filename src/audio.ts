import { musicWindow } from './music.ts';
import type { Cue, Playback } from './timeline.ts';

export class ArcadeAudio {
 private context: AudioContext | undefined;
 private crowdBuffer: AudioBuffer | undefined;
 private effects = new Set<AudioScheduledSourceNode>();
 private music = new Set<AudioScheduledSourceNode>();
 private soundtrack: Playback | undefined;
 private musicStart: number | undefined;
 private scheduledThrough = 0;
 private enabled = false;

 async unlock() {
  try {
   if (!this.context) this.context = new AudioContext();
   await this.context.resume();
  } catch {/* Audio is optional. */}
 }

 setEnabled(value: boolean) {
  this.enabled = value;
  if (!value) {
   this.stopEffects();
   this.stopMusic();
  }
 }

 setMusic(score: Playback | undefined) {
  if (this.soundtrack === score) return;
  this.stopMusic();
  this.soundtrack = score;
 }

 updateMusic() {
  const context = this.runningContext;
  if (!context || !this.soundtrack) return;
  const now = context.currentTime;
  this.musicStart ??= now + .025;
  const from = Math.max(this.scheduledThrough, (now - this.musicStart) * 1000);
  const until = (now + .12 - this.musicStart) * 1000;
  if (until - from < 20) return;
  for (const {at, cue} of musicWindow(this.soundtrack, from, until)) {
   this.schedule(context, cue, this.musicStart + at / 1000, this.music);
  }
  this.scheduledThrough = until;
 }

 private get runningContext() {
  return this.enabled && this.context?.state === 'running' ? this.context : undefined;
 }

 private crowdSource(context: AudioContext): AudioBufferSourceNode {
  if (!this.crowdBuffer) {
   this.crowdBuffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
   const samples = this.crowdBuffer.getChannelData(0);
   for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }
  const source = context.createBufferSource();
  source.buffer = this.crowdBuffer;
  source.loop = true;
  return source;
 }

 play(cue: Cue) {
  const context = this.runningContext;
  if (context) this.schedule(context, cue, context.currentTime, this.effects);
 }

 playPhrase(cues: readonly Cue[]) {
  const context = this.runningContext;
  if (!context) return;
  const start = context.currentTime + .008;
  for (const cue of cues) this.schedule(context, cue, start + cue.at / 1000, this.effects);
 }

 private schedule(context: AudioContext, cue: Cue, start: number, active: Set<AudioScheduledSourceNode>) {
  try {
   const end = start + cue.duration;
   const volume = Math.min(.07, Math.max(.001, cue.gain ?? .025));
   const gain = context.createGain();
   let source: AudioScheduledSourceNode;
   let output: AudioNode;

   if (cue.noise) {
    source = this.crowdSource(context);
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(cue.tone, start);
    if (cue.sweepTo) filter.frequency.exponentialRampToValueAtTime(cue.sweepTo, end);
    filter.Q.value = .55;
    source.connect(filter);
    output = filter;
   } else {
    const oscillator = context.createOscillator();
    oscillator.type = cue.wave ?? 'square';
    oscillator.frequency.setValueAtTime(cue.tone, start);
    if (cue.sweepTo) oscillator.frequency.exponentialRampToValueAtTime(cue.sweepTo, end);
    source = output = oscillator;
   }

   const attack = Math.min(cue.attack ?? (cue.noise ? .12 : .006), cue.duration / 2);
   gain.gain.setValueAtTime(.0001, start);
   gain.gain.exponentialRampToValueAtTime(volume, start + attack);
   gain.gain.exponentialRampToValueAtTime(.0001, end);
   output.connect(gain);
   gain.connect(context.destination);
   active.add(source);
   source.onended = () => {
    active.delete(source);
    source.disconnect();
    if (output !== source) output.disconnect();
    gain.disconnect();
   };
   source.start(start);
   source.stop(end);
  } catch {/* Unsupported audio must not block the game. */}
 }

 private stopSources(sources: Set<AudioScheduledSourceNode>) {
  for (const source of sources) {
   try { source.stop(); } catch {/* Already stopped. */ }
  }
  sources.clear();
 }

 stopEffects() {
  this.stopSources(this.effects);
 }

 private stopMusic() {
  this.stopSources(this.music);
  this.musicStart = undefined;
  this.scheduledThrough = 0;
 }

 dispose() {
  this.stopEffects();
  this.setMusic(undefined);
  if (this.context) void this.context.close().catch(() => {});
  this.context = undefined;
  this.crowdBuffer = undefined;
 }
}
