import assert from 'node:assert/strict';
import test from 'node:test';
import { championshipComplete, championshipEntries, ENDING_KEY_PREFIX, readEndings, requiredEndings, writeEnding } from '../../src/championship.ts';
import { ceremonyScene } from '../../src/scenes/ceremony.ts';
import { sampleScene } from '../../src/scenes/scene.ts';
import { initialState, reduce } from '../../src/state.ts';
import type { GameState } from '../../src/state.ts';

const preferences = {muted: true, reducedMotion: false, crt: false};
const enterStandings = (endings: readonly string[] = []) => reduce(initialState(preferences, endings), {type: 'standings'});
const elapsed = (state: GameState) => reduce(state, {type: 'elapsed', screen: state.screen, session: state.session});

test('standings include the two bonus results and the established lap record', () => {
  assert.equal(championshipEntries.length, 17);
  assert.equal(requiredEndings.length, 15);
  const winners = championshipEntries.filter(({outcome}) => outcome.code === '1ST PLACE');
  assert.deepEqual(winners.map(({racer}) => racer.id), ['rachel-g']);
  assert.equal(winners[0].outcome.lapTime, '00:00.004');
  assert.equal(championshipEntries.filter(({racer}) => racer.id === 'millie-syaza').length, 1);
  assert.equal(championshipEntries.find(({racer}) => racer.id === 'stephen')?.outcome.code, 'DNF');
  assert.equal(championshipEntries.find(({racer}) => racer.id === 'jabrane')?.outcome.code, 'DNS');
  assert.ok(requiredEndings.every(({racer}) => !['stephen', 'jabrane'].includes(racer.id)));
});

test('only a completed authored run records an ending, once across replays', () => {
  const select = reduce(enterStandings(), {type: 'continue-racing'});
  const intro = reduce(select, {type: 'confirm'});
  const scene = elapsed(elapsed(intro));
  assert.equal(scene.screen, 'scene');
  assert.deepEqual(scene.endings, []);
  const stale = {type: 'elapsed', screen: 'scene', session: scene.session} as const;
  const cancelled = reduce(scene, {type: 'back'});
  assert.equal(reduce(cancelled, stale), cancelled);
  const result = elapsed(scene);
  assert.deepEqual(result.endings, ['chris']);
  assert.equal(reduce(result, stale), result);
  const replay = elapsed(elapsed(elapsed(reduce(result, {type: 'replay'}))));
  assert.equal(replay.screen, 'result');
  assert.equal(replay.endings, result.endings);
  const stephen = reduce(select, {type: 'select', id: 'stephen'});
  assert.deepEqual(elapsed(elapsed(elapsed(reduce(stephen, {type: 'confirm'})))).endings, ['stephen']);
});

test('independent keys retain completed endings and tolerate invalid records or denied storage', () => {
  const entries = new Map([[ENDING_KEY_PREFIX + 'naomi', 'malformed'], [ENDING_KEY_PREFIX + 'unknown', '1']]);
  const storage = {getItem: (key: string) => entries.get(key) ?? null, setItem: (key: string, value: string) => entries.set(key, value)};
  assert.deepEqual(readEndings(storage), []);
  assert.equal(writeEnding(storage, 'adey'), true);
  assert.equal(writeEnding(storage, 'john'), true);
  assert.equal(writeEnding(storage, 'adey'), true);
  assert.equal(writeEnding(storage, 'stephen'), true);
  assert.equal(writeEnding(storage, 'jabrane'), true);
  assert.equal(writeEnding(storage, 'unknown'), false);
  assert.deepEqual(readEndings(storage), ['adey', 'john', 'stephen', 'jabrane']);
  assert.deepEqual(readEndings(undefined), []);
  assert.deepEqual(readEndings({getItem() {throw Error('denied');}}), []);
  assert.equal(writeEnding({setItem() {throw Error('denied');}}, 'kaifa'), false);
  assert.equal(writeEnding(storage, 'kaifa'), true);
  assert.deepEqual(readEndings(storage), ['adey', 'john', 'kaifa', 'stephen', 'jabrane']);
});

test('only a complete authored collection unlocks the ceremony from the standings', () => {
  const ids = requiredEndings.map(({racer}) => racer.id);
  const incomplete = [...ids.slice(1), 'stephen', ids[1]];
  assert.equal(championshipComplete(incomplete), false);
  assert.equal(championshipComplete([...ids, 'stephen']), true);
  const locked = enterStandings(incomplete);
  assert.equal(reduce(locked, {type: 'ceremony'}), locked);
  const title = initialState(preferences, ids);
  assert.equal(reduce(title, {type: 'ceremony'}), title);
  const complete = enterStandings(ids);
  const ceremony = reduce(complete, {type: 'ceremony'});
  assert.equal(ceremony.screen, 'ceremony');
  assert.equal(elapsed(ceremony), ceremony);
  const reopened = reduce(ceremony, {type: 'back'});
  assert.equal(reopened.screen, 'standings');
  assert.equal(reopened.endings, complete.endings);
  assert.equal(reduce(reopened, {type: 'back'}).screen, 'title');
  const selected = reduce(enterStandings(), {type: 'continue-racing'});
  const result = elapsed(elapsed(elapsed(reduce(selected, {type: 'confirm'}))));
  assert.equal(reduce(reduce(result, {type: 'standings'}), {type: 'back'}).screen, 'result');
});

test('awards reveal a single winner, hold reduced-motion poses, and keep the final announcement', () => {
  const frame = (at: number, reduced = false) => sampleScene(ceremonyScene, at, reduced);
  assert.equal(frame(0).layers['solo-winner'].opacity, 0);
  assert.equal(frame(3450).layers['solo-winner'].opacity, 1);
  assert.notEqual(frame(1100).layers['ceremony-camera'].transform, frame(2300).layers['ceremony-camera'].transform);
  assert.deepEqual(frame(2100, true), frame(4400, true));
  assert.notDeepEqual(frame(4400, true), frame(5200, true));
  assert.equal(frame(30000).label, 'After an exhaustive championship featuring fifteen entrants, we are delighted to confirm that one participant has successfully operated a motor vehicle.');
  const art = ceremonyScene.art();
  assert.equal([...art.matchAll(/<image /g)].length, 1);
  for (const part of Object.keys(frame(7300).layers)) assert.ok(art.includes(`data-part="${part}"`), part);
});
