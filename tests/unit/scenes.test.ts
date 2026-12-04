import test from 'node:test';
import assert from 'node:assert/strict';
import { ROSTER } from '../../src/roster.ts';
import { ScenePlayer } from '../../src/timeline.ts';
import { sceneForRacer } from '../../src/scenes/index.ts';
import { sampleScene } from '../../src/scenes/scene.ts';

const scenes = ['adey', 'asaf', 'phil', 'paul-a', 'rachel-b', 'chris', 'ed', 'kaifa', 'millie-syaza',
  'naomi', 'paul-g', 'jances', 'rachel-g', 'john', 'rachel-n', 'stephen', 'jabrane']
  .map(id => sceneForRacer(id)!);

test('the seventeen authored endings are keyed by stable roster IDs', () => {
  assert.deepEqual(ROSTER.filter(racer => sceneForRacer(racer.id)).map(racer => racer.id),
    ['chris', 'asaf', 'adey', 'ed', 'john', 'kaifa', 'naomi', 'paul-a', 'phil', 'rachel-b',
      'rachel-g', 'rachel-n', 'jances', 'paul-g', 'millie-syaza', 'stephen', 'jabrane']);
  assert.deepEqual(scenes.map(scene => scene.outcome.code),
    ['DNF', 'DNF', 'DNS', 'DNF', 'DNS', 'DNS', 'DNS', 'DNS', 'DNS', 'DNS', 'DNS', 'DNS',
      '1ST PLACE', 'RACE SUSPENDED', 'DNS', 'DNF', 'DNS']);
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
  assert.notEqual(sampleScene(asaf, 200).layers['phone-feed'].transform, sampleScene(asaf, 700).layers['phone-feed'].transform);
  assert.equal(sampleScene(asaf, 200, true).layers['phone-thumb'].transform, sampleScene(asaf, 700, true).layers['phone-thumb'].transform);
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

test('Ed tries three orientations and the costume deflates after the tail catches', () => {
  const scene = sceneForRacer('ed')!;
  const opening = sampleScene(scene, 1500).layers;
  const headFirst = sampleScene(scene, 4050).layers;
  const backwards = sampleScene(scene, 6310).layers;
  const sideways = sampleScene(scene, 8570).layers;
  const trapped = sampleScene(scene, 10890).layers;
  const deflated = sampleScene(scene, 14740).layers;
  assert.notEqual(opening.costume.transform, headFirst.costume.transform);
  assert.match(String(backwards.costume.transform), /scale\(-1 1\)/);
  assert.match(String(sideways.costume.transform), /scale\(0\.57 1\)/);
  assert.equal(headFirst['caught-tail'].opacity, 0);
  assert.equal(trapped['caught-tail'].opacity, 1);
  assert.equal(trapped['escaping-air'].opacity, 0);
  assert.match(String(deflated.costume.transform), / 0\.25\)$/);
  assert.ok(Number(deflated['escaping-air'].opacity) > .9);
  assert.ok(scene.cues.some(cue => cue.at === 11920 && cue.duration > 2 && cue.sweepTo! < cue.tone));
});

test('Kaifa passes through the garden and the birds arrive after the phone is off', () => {
  const scene = sceneForRacer('kaifa')!;
  assert.equal(sampleScene(scene, 1000).layers.camera.transform, 'translate(0 0)');
  assert.equal(sampleScene(scene, 3930).layers.camera.transform, 'translate(-384 0)');
  assert.equal(sampleScene(scene, 7190).layers.camera.transform, 'translate(-768 0)');
  assert.ok(Number(sampleScene(scene, 9540).layers['phone-screen'].opacity) > .5);
  const off = sampleScene(scene, 11660).layers;
  assert.equal(off['phone-screen'].opacity, 0);
  assert.equal(off.birds.opacity, 0);
  assert.equal(sampleScene(scene, 13770).layers.birds.opacity, 1);
  assert.ok(scene.cues.filter(cue => cue.at >= 12100).every(cue => cue.wave === 'sine'));
});

test('both racers move independently on camera and the alert arrives with their second order', () => {
  const scene = sceneForRacer('millie-syaza')!;
  const opening = sampleScene(scene, 900).layers;
  const lookout = sampleScene(scene, 3330).layers;
  const exit = sampleScene(scene, 6100).layers;
  const coffee = sampleScene(scene, 9750).layers;
  const ordered = sampleScene(scene, 14310).layers;
  assert.equal(opening['empty-grid'].display, 'inline');
  assert.equal(exit['security-camera'].display, 'inline');
  assert.notEqual(lookout['millie-sneak'].transform, exit['millie-sneak'].transform);
  assert.notEqual(lookout['syaza-sneak'].transform, exit['syaza-sneak'].transform);
  assert.notEqual(exit['millie-sneak'].transform, exit['syaza-sneak'].transform);
  assert.equal(coffee.cafe.display, 'inline');
  assert.equal(coffee['race-alert'].opacity, 0);
  assert.equal(ordered['race-alert'].opacity, 1);
  assert.equal(ordered['next-round'].opacity, 1);
});

test('Naomi’s plane and postcard arrive before the return route fails', () => {
  const scene = sceneForRacer('naomi')!;
  const opening = sampleScene(scene, 1200).layers;
  const flight = sampleScene(scene, 6570).layers;
  const arrival = sampleScene(scene, 8280).layers;
  const postcard = sampleScene(scene, 10030).layers;
  const searching = sampleScene(scene, 12760).layers;
  const failure = sampleScene(scene, 15650).layers;
  assert.equal(opening.grid.opacity, 1);
  assert.equal(flight.map.opacity, 1);
  assert.equal(flight.plane.opacity, 1);
  assert.notEqual(flight.plane.transform, opening.plane.transform);
  assert.match(String(arrival.plane.transform), /^translate\(330 131\)/);
  assert.equal(arrival['flight-trace']['stroke-dasharray'], '100 100');
  assert.equal(postcard.postcard.opacity, 1);
  assert.equal(searching.postcard.opacity, 0);
  assert.equal(searching.searching.opacity, 1);
  assert.equal(searching['no-route'].opacity, 0);
  assert.equal(searching['route-break'].opacity, 0);
  assert.equal(failure.searching.opacity, 0);
  assert.equal(failure['no-route'].opacity, 1);
  assert.equal(failure['route-break'].opacity, 1);
});

test('the crew slips into the bottle before the spill and sauce barrier', () => {
  const scene = sceneForRacer('paul-g')!;
  const cleaning = sampleScene(scene, 6860).layers;
  const stumble = sampleScene(scene, 8270).layers;
  const mess = sampleScene(scene, 10490).layers;
  const barrier = sampleScene(scene, 14920).layers;
  assert.equal(cleaning.cleaner.opacity, 1);
  assert.notEqual(cleaning['slipping-crew'].transform, stumble['slipping-crew'].transform);
  assert.notEqual(cleaning.bottle.transform, stumble.bottle.transform);
  assert.equal(stumble['skid-marks'].opacity, 1);
  assert.equal(cleaning.spill.opacity, 0);
  assert.equal(mess.spill.opacity, 1);
  assert.equal(mess['sauce-stream'].opacity, 1);
  assert.equal(mess.barrier.opacity, 0);
  assert.equal(barrier.barrier.opacity, 1);
  assert.notEqual(mess.paul.transform, barrier.paul.transform);
});

test('Jances dismisses the grid call and adds both velocity and displacement', () => {
  const scene = sceneForRacer('jances')!;
  const introduction = sampleScene(scene, 1110).layers;
  const call = sampleScene(scene, 5530).layers;
  const dismiss = sampleScene(scene, 6720).layers;
  const working = sampleScene(scene, 9440).layers;
  const derived = sampleScene(scene, 14770).layers;
  assert.equal(introduction.classroom.display, 'none');
  assert.equal(call['grid-call'].opacity, 1);
  assert.equal(call['call-two'].opacity, 1);
  assert.notEqual(call.gesture.transform, dismiss.gesture.transform);
  assert.equal(working['grid-call'].opacity, 0);
  assert.equal(working.velocity.opacity, 1);
  assert.equal(working['motion-equation'].opacity, 0);
  assert.equal(derived.integral.opacity, 1);
  assert.equal(derived['motion-equation'].opacity, 1);
});

test('Rachel G leaves the car, runs past the field and sets a lap record before the podium', () => {
  const scene = sceneForRacer('rachel-g')!;
  const exit = sampleScene(scene, 990).layers;
  const sprint = sampleScene(scene, 4830).layers;
  const record = sampleScene(scene, 7660).layers;
  const podium = sampleScene(scene, 9860).layers;
  const shrug = sampleScene(scene, 12180).layers;
  assert.equal(exit['open-door'].opacity, 1);
  assert.equal(exit['lap-record'].opacity, 0);
  assert.equal(exit['finish-line'].opacity, 0);
  assert.ok(Number(sprint['pace-lines'].opacity) > .5);
  assert.notEqual(sprint.runner.transform, exit.runner.transform);
  assert.notEqual(sprint['leg-left'].transform, sampleScene(scene, 4970).layers['leg-left'].transform);
  assert.equal(record['finish-line'].opacity, 1);
  assert.equal(record['lap-record'].opacity, 1);
  assert.equal(record.podium.display, 'none');
  assert.equal(podium.podium.display, 'inline');
  assert.equal(podium.trophy.opacity, 1);
  assert.notEqual(shrug['shrug-arm'].transform, podium['shrug-arm'].transform);
  assert.equal(scene.outcome.code, '1ST PLACE');
});

test('the Rust Rocket loses its wing, bonnet and wheels and comes to a permanent stop', () => {
  const scene = sceneForRacer('stephen')!;
  const parts = ['wing', 'bonnet', 'front-wheel', 'rear-wheel'];
  const detached = (time: number) => {
    const {layers} = sampleScene(scene, time);
    return parts.filter(part => layers[part]['data-detached'] === 'true');
  };
  assert.deepEqual(detached(2300), []);
  assert.deepEqual(detached(3700), ['wing']);
  assert.deepEqual(detached(5100), ['wing', 'bonnet']);
  assert.deepEqual(detached(6500), ['wing', 'bonnet', 'front-wheel']);
  assert.deepEqual(detached(7900), parts);
  const lastMoving = sampleScene(scene, 7110).layers.rocket;
  const stopped = sampleScene(scene, 9000).layers.rocket;
  assert.equal(lastMoving['data-stopped'], 'false');
  assert.equal(stopped['data-stopped'], 'true');
  assert.notEqual(lastMoving.transform, stopped.transform);
  assert.deepEqual(stopped, sampleScene(scene, scene.duration).layers.rocket);
  assert.equal(scene.outcome.code, 'DNF');
});

test('Jabrane shifts the car with a kick and holds the impact in reduced motion', () => {
  const scene = sceneForRacer('jabrane')!;
  const stance = sampleScene(scene, 4250).layers;
  const impact = sampleScene(scene, 4470).layers;
  const skid = sampleScene(scene, 5700).layers;
  const bow = sampleScene(scene, 8890).layers;
  assert.equal(stance.car.transform, sampleScene(scene, 0).layers.car.transform);
  assert.equal(impact['kick-thigh'].transform, 'rotate(-59)');
  assert.equal(stance['kick-impact'].opacity, 0);
  assert.equal(impact['kick-impact'].opacity, 1);
  assert.deepEqual(sampleScene(scene, 6100, true).layers, impact);
  assert.notEqual(impact.car.transform, skid.car.transform);
  assert.equal(bow['no-driver'].opacity, 1);
  assert.equal(scene.outcome.code, 'DNS');
});

test('John’s brightness advances through exposure adjustments to a visible orbital spot', () => {
  const scene = sceneForRacer('john')!;
  const early = sampleScene(scene, 1280).layers;
  const bright = sampleScene(scene, 6920).layers;
  const adjusted = sampleScene(scene, 8600).layers;
  const saturated = sampleScene(scene, 10600).layers;
  const orbit = sampleScene(scene, 14310).layers;
  assert.equal(early['sunglasses-left'].opacity, 0);
  assert.equal(bright['sunglasses-left'].opacity, 1);
  assert.notEqual(bright['exposure-bar'].transform, adjusted['exposure-bar'].transform);
  assert.equal(adjusted['exposure-high'].opacity, 1);
  assert.equal(saturated['orange-wash'].opacity, 1);
  assert.equal(saturated['orbital-view'].display, 'none');
  assert.equal(orbit['grid-view'].display, 'none');
  assert.equal(orbit['orbital-spot'].opacity, 1);
});

test('Rachel N’s queue precedes the classroom and the three learning signals', () => {
  const scene = sceneForRacer('rachel-n')!;
  const first = sampleScene(scene, 3330).layers;
  const queue = sampleScene(scene, 6660).layers;
  const lesson = sampleScene(scene, 9420).layers;
  const red = sampleScene(scene, 12610).layers;
  const amber = sampleScene(scene, 13590).layers;
  const green = sampleScene(scene, 15580).layers;
  assert.equal(first['student-one'].opacity, 1);
  assert.equal(first['student-two'].opacity, 0);
  assert.equal(queue['student-three'].opacity, 1);
  assert.equal(queue.classroom.opacity, 0);
  assert.equal(lesson.classroom.opacity, 1);
  assert.equal(lesson['traffic-assessment'].opacity, 0);
  assert.equal(red['help-lamp'].opacity, 1);
  assert.equal(amber['try-lamp'].opacity, 1);
  assert.equal(green['ready-lamp'].opacity, 1);
  assert.equal(green.answer.opacity, 1);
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
