import test from 'node:test';
import assert from 'node:assert/strict';
import { ROSTER } from '../../src/roster.ts';
import { ScenePlayer } from '../../src/timeline.ts';
import { sceneForRacer } from '../../src/scenes/index.ts';
import { sampleScene } from '../../src/scenes/scene.ts';

const scenes = ['adey', 'asaf', 'phil'].map(id => sceneForRacer(id)!);

test('the three authored endings are keyed by stable roster IDs', () => {
  assert.deepEqual(ROSTER.filter(racer => sceneForRacer(racer.id)).map(racer => racer.id), ['asaf', 'adey', 'phil']);
  assert.deepEqual(scenes.map(scene => scene.outcome.code), ['DNF', 'DNF', 'DNS']);
  assert.equal(sceneForRacer('missing'), undefined);
  for (const scene of scenes) {
    assert.ok(scene.duration >= 10000 && scene.duration <= 20000);
    assert.equal(scene.beats[0].at, 0);
  }
});

test('each beat holds a readable still without changing narration or the ending', () => {
  for (const scene of scenes) {
    for (const [index, beat] of scene.beats.entries()) {
      const next = scene.beats[index + 1]?.at ?? scene.duration;
      const start = sampleScene(scene, beat.at, true);
      assert.equal(start.shot, index);
      assert.equal(start.label, beat.label);
      assert.ok(beat.still >= beat.at && beat.still < next);
      assert.deepEqual(start, sampleScene(scene, next - 1, true));
      assert.deepEqual(start.layers, sampleScene(scene, beat.still).layers);
    }
    assert.deepEqual(sampleScene(scene, Number.NaN), sampleScene(scene, 0));
    assert.deepEqual(sampleScene(scene, scene.duration + 1000), sampleScene(scene, scene.duration));
  }
});

test('original scene art has one element for each independently sampled layer', () => {
  for (const scene of scenes) {
    const art = scene.art();
    const layers = Object.keys(sampleScene(scene, 0).layers).sort();
    const parts = [...art.matchAll(/data-part="([^"]+)"/g)].map(match => match[1]).sort();
    assert.deepEqual(parts, layers);
    assert.match(art, /viewBox="0 0 384 216"/);
    for (let time = 0; time <= scene.duration; time += 257) {
      const sample = sampleScene(scene, time);
      assert.deepEqual(sample, sampleScene(scene, time));
      assert.ok(!JSON.stringify(sample.layers).match(/NaN|Infinity/));
    }
  }
});

test('the scooter, horn and blackout resolve only after the moving action', () => {
  const [adey, asaf, phil] = scenes;
  assert.notEqual(sampleScene(adey, 5400).layers['adey-car'].transform, sampleScene(adey, 6600).layers['adey-car'].transform);
  assert.equal(sampleScene(adey, 9250).layers.scooter.opacity, 0);
  assert.equal(sampleScene(adey, 11300).layers.scooter.opacity, 1);
  assert.equal(sampleScene(asaf, 3000).layers.wave.opacity, 0);
  assert.ok(Number(sampleScene(asaf, 4250).layers.wave.opacity) > .5);
  assert.equal(sampleScene(asaf, 10660).layers.horn.opacity, 1);
  assert.equal(sampleScene(phil, 12000).layers.crowd.opacity, 0);
  assert.equal(sampleScene(phil, 9900).layers.blackout.opacity, 0);
  assert.equal(sampleScene(phil, 11900).layers.blackout.opacity, .29);
  for (const scene of scenes) {
    assert.ok(scene.cues.every((cue, i) => cue.at >= (scene.cues[i - 1]?.at ?? 0) && cue.at + cue.duration * 1000 <= scene.duration));
  }
});

test('the shared clock can hand off to a scene, cancel it and replay once', () => {
  let time = 0;
  let id = 0;
  const pending = new Map<number, () => void>();
  const player = new ScenePlayer({
    now: () => time,
    request: callback => {pending.set(++id, callback); return id;},
    cancel: handle => {pending.delete(handle);},
  });
  const step = (ms: number) => {
    time += ms;
    const callbacks = [...pending.values()];
    pending.clear();
    callbacks.forEach(callback => callback());
  };
  const scene = scenes[1];
  const cues: number[] = [];
  let results = 0;
  const play = () => player.play(scene, () => {}, cue => cues.push(cue.at), () => results++);
  player.play({duration: 1040, cues: []}, () => {}, () => {}, play);
  step(1040);
  step(3800);
  assert.deepEqual(cues, scene.cues.filter(cue => cue.at <= 3800).map(cue => cue.at));
  const stale = [...pending.values()][0];
  player.cancel();
  stale();
  step(14000);
  assert.equal(results, 0);
  assert.equal(pending.size, 0);
  cues.length = 0;
  play();
  step(scene.duration);
  step(5000);
  assert.equal(results, 1);
  assert.deepEqual(cues, scene.cues.map(cue => cue.at));
});
