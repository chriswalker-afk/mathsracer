import test from 'node:test';
import assert from 'node:assert/strict';
import { ROSTER } from '../../src/roster.ts';
import { ScenePlayer } from '../../src/timeline.ts';
import { sceneForRacer } from '../../src/scenes/index.ts';
import { sampleScene } from '../../src/scenes/scene.ts';

const scenes = ['adey', 'asaf', 'phil', 'paul-a', 'rachel-b', 'chris'].map(id => sceneForRacer(id)!);

test('the six authored endings are keyed by stable roster IDs', () => {
  assert.deepEqual(ROSTER.filter(racer => sceneForRacer(racer.id)).map(racer => racer.id), ['chris', 'asaf', 'adey', 'paul-a', 'phil', 'rachel-b']);
  assert.deepEqual(scenes.map(scene => scene.outcome.code), ['DNF', 'DNF', 'DNS', 'DNF', 'DNS', 'DNS']);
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

test('Paul’s cargo loads in stages and only the last rucksack bottoms the suspension', () => {
  const scene = sceneForRacer('paul-a')!;
  const opening = sampleScene(scene, 0).layers;
  const firstLoad = sampleScene(scene, 1970).layers;
  const loaded = sampleScene(scene, 7310).layers;
  const bottomed = sampleScene(scene, 11820).layers;
  assert.notEqual(opening.tent.transform, firstLoad.tent.transform);
  assert.equal(opening.wagon.transform, 'translate(0 0)');
  assert.equal(firstLoad.wagon.transform, 'translate(0 2)');
  assert.equal(loaded.wagon.transform, 'translate(0 11)');
  assert.equal(loaded['last-rucksack'].opacity, 0);
  assert.equal(bottomed['last-rucksack'].opacity, 1);
  assert.equal(bottomed.wagon.transform, 'translate(0 21)');
  assert.ok(Number(sampleScene(scene, 7980).layers.exhaust.opacity) > .2);
});

test('Rachel’s failed ignition leads to an estimate, a calendar change and a delayed order', () => {
  const scene = sceneForRacer('rachel-b')!;
  assert.equal(sampleScene(scene, 800).layers.component.opacity, 0);
  assert.equal(sampleScene(scene, 1690).layers.component.opacity, 1);
  assert.notEqual(sampleScene(scene, 1450).layers.component.transform, sampleScene(scene, 2090).layers.component.transform);
  assert.equal(sampleScene(scene, 5100).layers['june-eta'].opacity, 1);
  const wait = sampleScene(scene, 9340).layers;
  assert.equal(wait['october-eta'].opacity, 1);
  assert.ok(Number(wait.beard.opacity) > .5);
  assert.ok(Number(wait['corner-web'].opacity) > .5);
  assert.equal(wait['delay-alert'].opacity, 0);
  assert.equal(sampleScene(scene, 11700).layers['delay-alert'].opacity, 1);
});

test('Chris changes glasses and unfolds the map before the view cuts to the passenger seat', () => {
  const scene = sceneForRacer('chris')!;
  const wipe = sampleScene(scene, 1900).layers;
  assert.ok(Number(wipe.glasses.opacity) > .9);
  assert.ok(Number(wipe.cloth.opacity) > .9);
  const spare = sampleScene(scene, 4390).layers;
  assert.equal(spare['spare-glasses'].opacity, 1);
  assert.ok(Number(spare.focus.stdDeviation) > 3);
  const map = sampleScene(scene, 7000).layers;
  assert.equal(map['road-map'].opacity, 1);
  assert.equal(map['track-art'].filter, 'url(#chris-vision)');
  assert.equal(map.curbside.display, 'none');
  const reveal = sampleScene(scene, 12310).layers;
  assert.equal(reveal.passenger.opacity, 1);
  assert.equal(reveal['walking-chris'].opacity, 0);
  assert.equal(reveal['track-art'].filter, 'none');
  assert.equal(reveal.cockpit.display, 'none');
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
