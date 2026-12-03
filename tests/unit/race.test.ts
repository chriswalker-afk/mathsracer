import test from 'node:test';
import assert from 'node:assert/strict';
import { circuitArt } from '../../src/arcade-art.ts';
import { raceFrame } from '../../src/race.ts';
import { timeline } from '../../src/timeline.ts';

test('grid settles into the countdown and the lights reach GO once', () => {
 const grid = raceFrame('intro', timeline('intro').duration).circuit;
 const ready = raceFrame('countdown', 0).circuit;
 assert.equal(grid.camera, ready.camera);
 assert.equal(grid.blue, ready.blue);
 assert.equal(grid.zoom, ready.zoom);
 assert.equal(ready.wheel, 0);
 for (const [time, text, lamps] of [[0, '3', 3], [999, '3', 3], [1000, '2', 2], [2000, '1', 1], [3000, '1', 1]] as const) {
  const frame = raceFrame('countdown', time);
  assert.equal(frame.signal, text);
  assert.equal(frame.lamps, lamps);
  assert.equal(frame.circuit.blue, ready.blue);
 }
 assert.equal(raceFrame('scene', 0).circuit.blue, ready.blue);
 assert.equal(raceFrame('scene', 0).signal, 'GO!');
 assert.equal(raceFrame('scene', 1199).signal, 'GO!');
 assert.equal(raceFrame('scene', 1200).signal, null);
});

test('reduced motion holds an entire shot while commentary and lights advance', () => {
 for (const phase of ['intro', 'countdown', 'scene'] as const) {
  const {beats, duration} = timeline(phase);
  for (const [index, beat] of beats.entries()) {
   const frame = raceFrame(phase, beat.at, true);
   const next = beats[index + 1]?.at ?? duration;
   assert.deepEqual(raceFrame(phase, next - 1, true), frame);
   assert.equal(frame.circuit.wheel, 0);
   assert.equal(frame.circuit.speed, 0);
   assert.equal(frame.circuit.suspension, 0);
   assert.equal(frame.circuit.shot, index);
   assert.equal(frame.commentary, raceFrame(phase, beat.at).commentary);
   assert.equal(frame.signal, raceFrame(phase, beat.at).signal);
  }
 }
 assert.notEqual(raceFrame('scene', 800).circuit.blue, raceFrame('scene', 0).circuit.blue);
 assert.notEqual(raceFrame('intro', 1300).circuit.camera, raceFrame('intro', 0).circuit.camera);
});

test('race cues fit their phase and cover crowd, revs, countdown, start and finish', () => {
 const {cues: intro} = timeline('intro');
 const {cues: countdown} = timeline('countdown');
 const {cues: scene} = timeline('scene');
 assert.ok(intro[0].noise);
 assert.ok(intro.some(cue => cue.sweepTo && cue.sweepTo > cue.tone));
 assert.deepEqual(countdown.map(cue => cue.at), [0, 1000, 2000]);
 assert.ok(scene[0].tone > countdown[0].tone);
 assert.deepEqual(scene.filter(cue => cue.at >= 3000).map(cue => cue.tone), [523.25, 659.25, 783.99]);
 for (const phase of ['intro', 'countdown', 'scene'] as const) {
  const {cues, duration} = timeline(phase);
  assert.ok(cues.every((cue, i) => cue.at >= (cues[i - 1]?.at ?? 0) && cue.at + cue.duration * 1000 <= duration));
 }
});

test('race uses the selected palette on the existing featured car layer', () => {
 const carLayer = (art: string) => art.split('data-layer="car-blue"')[1].split('data-layer="car-gold"')[0];
 assert.match(carLayer(circuitArt()), /fill="#2586ea"/);
 assert.match(carLayer(circuitArt('#8d53d8')), /fill="#8d53d8"/);
 assert.equal(circuitArt().split('data-layer="car-gold"')[1], circuitArt('#8d53d8').split('data-layer="car-gold"')[1]);
});
