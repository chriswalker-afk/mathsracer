import assert from 'node:assert/strict';
import test from 'node:test';
import { musicWindow, raceMusic, recordScratch, resultJingle, titleMusic } from '../../src/music.ts';
import { ROSTER } from '../../src/roster.ts';
import { sceneForRacer } from '../../src/scenes/index.ts';
import { sampleScene } from '../../src/scenes/scene.ts';
import { ScenePlayer } from '../../src/timeline.ts';

test('the layered scores loop across adjacent scheduling windows without repeated notes', () => {
  assert.ok(titleMusic.duration > raceMusic.duration);
  for (const score of [titleMusic, raceMusic]) {
    assert.ok(score.cues.some(cue => cue.noise));
    assert.ok(score.cues.some(cue => cue.wave === 'sawtooth'));
    assert.ok(score.cues.every(cue => cue.at >= 0 && cue.at + cue.duration * 1000 <= score.duration));
    const first = musicWindow(score, 0, 120);
    const last = musicWindow(score, score.duration - 90, score.duration);
    const next = musicWindow(score, score.duration, score.duration + 120);
    assert.ok(first.length > 0);
    assert.deepEqual(next, first.map(({at, cue}) => ({at: at + score.duration, cue})));
    assert.deepEqual(musicWindow(score, score.duration - 90, score.duration + 120), [...last, ...next]);
    const later = musicWindow(score, 4 * score.duration, 4 * score.duration + 120);
    assert.deepEqual(later.map(note => note.cue), first.map(note => note.cue));
  }
});

test('every original ending places its score break at a story beat and has the right result phrase', () => {
  const quietBreaks = [];
  for (const {id} of ROSTER) {
    const scene = sceneForRacer(id);
    if (!scene) continue;
    const {beat, scratch} = scene.scoreBreak;
    assert.ok(scene.beats[beat].at < scene.beats.at(-1)!.at);
    if (scratch === false) quietBreaks.push(id);
  }
  assert.deepEqual(quietBreaks, ['ed', 'kaifa', 'rachel-g', 'jabrane']);
  assert.ok(recordScratch[0].noise);
  assert.ok(recordScratch[0].sweepTo! < recordScratch[0].tone);
  const failure = resultJingle('DNS');
  assert.equal(resultJingle('DNF'), failure);
  assert.equal(resultJingle('RACE SUSPENDED'), failure);
  assert.ok(failure.every((cue, i) => i === 0 || cue.tone < failure[i - 1].tone));
  assert.ok(resultJingle('1ST PLACE').some(cue => cue.tone > 1000));
});

test('the clock reports cue lateness while advancing the picture after a frame gap', () => {
  let now = 0;
  let tick: (() => void) | undefined;
  const player = new ScenePlayer({
    now: () => now,
    request: callback => { tick = callback; return 1; },
    cancel: () => { tick = undefined; },
  });
  const observed: [number, number][] = [];
  const frames: number[] = [];
  player.play({duration: 1000, cues: [0, 300, 800].map(at => ({at, tone: 400, duration: .12}))},
    elapsed => frames.push(elapsed), (cue, lateBy) => observed.push([cue.at, lateBy]), () => {});
  now = 860;
  tick?.();
  assert.deepEqual(frames, [0, 860]);
  assert.deepEqual(observed, [[0, 0], [300, 560], [800, 60]]);
});

test('the last parking space, stuck tail and settled spill have readable anticipation holds', () => {
  const layers = (id: string, at: number) => sampleScene(sceneForRacer(id)!, at).layers;
  const parking = layers('adey', 9340);
  assert.equal(parking['parking-sensors'].opacity, 0);
  assert.equal(parking['brake-lights'].opacity, 1);
  assert.equal(parking.scooter.opacity, 0);
  assert.equal(layers('adey', 10200).scooter.opacity, 1);

  assert.notEqual(layers('ed', 11190).costume.transform, layers('ed', 11510).costume.transform);
  assert.deepEqual(layers('ed', 11510), layers('ed', 11880));
  assert.equal(layers('ed', 11510)['escaping-air'].opacity, 0);
  assert.notEqual(layers('ed', 12510).costume.transform, layers('ed', 13940).costume.transform);

  const spill = layers('paul-g', 12080);
  assert.equal(spill.spill.opacity, 1);
  assert.equal(spill['sauce-stream'].opacity, 0);
  assert.equal(spill.barrier.opacity, 0);
  assert.equal(layers('paul-g', 14920).barrier.opacity, 1);
});
