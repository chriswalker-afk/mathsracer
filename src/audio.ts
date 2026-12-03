import type { Cue } from './timeline.ts';

export class ArcadeAudio {
 private context: AudioContext | undefined;
 private crowdBuffer: AudioBuffer | undefined;
 private active = new Set<AudioScheduledSourceNode>();
 private enabled = false;

 unlock() {
  try {
   if (!this.context) this.context = new AudioContext();
   void this.context.resume().catch(() => {});
  } catch {/* Audio is optional. */}
 }

 setEnabled(value: boolean) {
  this.enabled = value;
  if (!value) this.stop();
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
  if (!this.enabled || !this.context || this.context.state !== 'running') return;
  try {
   const context = this.context;
   const start = context.currentTime;
   const end = start + cue.duration;
   const volume = Math.min(.07, Math.max(.001, cue.gain ?? .025));
   const gain = context.createGain();
   let source: AudioScheduledSourceNode;
   let output: AudioNode;

   if (cue.noise) {
    source = this.crowdSource(context);
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = cue.tone;
    filter.Q.value = .55;
    source.connect(filter);
    output = filter;
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + Math.min(.12, cue.duration / 2));
   } else {
    const oscillator = context.createOscillator();
    oscillator.type = cue.wave ?? 'square';
    oscillator.frequency.setValueAtTime(cue.tone, start);
    if (cue.sweepTo) oscillator.frequency.exponentialRampToValueAtTime(cue.sweepTo, end);
    source = output = oscillator;
    gain.gain.setValueAtTime(volume, start);
   }

   gain.gain.exponentialRampToValueAtTime(.0001, end);
   output.connect(gain);
   gain.connect(context.destination);
   this.active.add(source);
   source.onended = () => {
    this.active.delete(source);
    source.disconnect();
    if (output !== source) output.disconnect();
    gain.disconnect();
   };
   source.start(start);
   source.stop(end);
  } catch {/* Unsupported audio must not block the game. */}
 }

 stop() {
  for (const source of this.active) {
   try { source.stop(); } catch {/* Already stopped. */ }
  }
  this.active.clear();
 }

 dispose() {
  this.stop();
  if (this.context) void this.context.close().catch(() => {});
  this.context = undefined;
  this.crowdBuffer = undefined;
 }
}
