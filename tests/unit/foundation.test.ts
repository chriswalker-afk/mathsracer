import test from 'node:test';
import assert from 'node:assert/strict';
import {ROSTER,racerById,moveSelection} from '../../src/roster.ts';
import {initialState,reduce,readPreferences,writePreferences} from '../../src/state.ts';
import {sample,timeline,crossedCues,ScenePlayer,sampleTrack,sampleTimeline} from '../../src/timeline.ts';
import type {Clock,Phase} from '../../src/timeline.ts';
const prefs={muted:true,reducedMotion:false,crt:false};
const enterSelection=()=>{const opening=reduce(initialState(prefs),{type:'start'});return reduce(opening,{type:'elapsed',screen:'opening',session:opening.session});};
const entered=()=>reduce(enterSelection(),{type:'confirm'});
test('17 unique entries, 18 individuals, valid fictional stats',()=>{assert.equal(ROSTER.length,17);assert.equal(new Set(ROSTER.map(r=>r.id)).size,17);assert.equal(ROSTER.flatMap(r=>r.members).length,18);assert.equal(new Set(ROSTER.flatMap(r=>r.members)).size,18);for(const r of ROSTER){assert.equal(r.stats.length,4);assert.ok(r.stats.every(x=>x>=0&&x<=10));assert.equal(racerById(r.id),r);}assert.throws(()=>racerById('missing'));});
test('roving selection wraps around occupied slots in each column and row',()=>{
  assert.equal(moveSelection('chris','ArrowLeft'),'john');
  assert.equal(moveSelection('chris','ArrowUp'),'stephen');
  assert.equal(moveSelection('stephen','ArrowDown'),'chris');
  assert.equal(moveSelection('stephen','ArrowLeft'),'jabrane');
  assert.equal(moveSelection('jabrane','ArrowRight'),'stephen');
  assert.equal(moveSelection('jabrane','ArrowUp'),'rachel-n');
  assert.equal(moveSelection('millie-syaza','ArrowDown'),'john');
  assert.equal(moveSelection('chris','End'),'jabrane');
  assert.equal(moveSelection('jabrane','Home'),'chris');
  for(const r of ROSTER)for(const key of ['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'])assert.ok(ROSTER.some(x=>x.id===moveSelection(r.id,key)));
});
test('legal full cycle and replay preserve selected ID',()=>{let s=enterSelection();s=reduce(s,{type:'select',id:'stephen'});s=reduce(s,{type:'confirm'});for(const screen of ['intro','countdown','scene'] as const)s=reduce(s,{type:'elapsed',screen,session:s.session});assert.equal(s.screen,'result');const replay=reduce(s,{type:'replay'});assert.equal(replay.screen,'intro');assert.equal(replay.racerId,'stephen');assert.equal(replay.session,s.session+1);});
test('invalid events do not mutate state',()=>{const title=initialState(prefs);assert.equal(reduce(title,{type:'confirm'}),title);assert.equal(reduce(title,{type:'replay'}),title);assert.equal(reduce(title,{type:'select',id:'ed'}),title);const select=enterSelection();assert.equal(reduce(select,{type:'select',id:'bogus'}),select);});
test('stale elapsed callbacks ignored after cancellation or wrong phase',()=>{const intro=entered();assert.equal(reduce(intro,{type:'elapsed',screen:'scene',session:intro.session}),intro);const back=reduce(intro,{type:'back'});const next=reduce(back,{type:'confirm'});assert.equal(reduce(next,{type:'elapsed',screen:'intro',session:intro.session}),next);});
test('Rachel G takes the countdown and replay starts a new race session', () => {
 const selected = reduce(enterSelection(), {type:'select', id:'rachel-g'});
 const intro = reduce(selected, {type:'confirm'});
 const countdown = reduce(intro, {type:'elapsed', screen:'intro', session:intro.session});
 assert.equal(countdown.screen, 'countdown');
 const scene = reduce(countdown, {type:'elapsed', screen:'countdown', session:countdown.session});
 assert.equal(scene.screen, 'scene');
 assert.equal(reduce(scene, {type:'elapsed', screen:'countdown', session:scene.session}), scene);
 const result = reduce(scene, {type:'elapsed', screen:'scene', session:scene.session});
 assert.equal(result.screen, 'result');
 const replay = reduce(result, {type:'replay'});
 assert.equal(replay.racerId, 'rachel-g');
 assert.equal(reduce(replay, {type:'elapsed', screen:'intro', session:scene.session}), replay);
});
test('preferences are independent of cinematic state',()=>{const s=entered();const next=reduce(s,{type:'preference',key:'muted',value:false});assert.equal(next.session,s.session);assert.equal(next.screen,s.screen);assert.equal(next.preferences.muted,false);assert.equal(s.preferences.muted,true);});
test('read defaults and OS reduced motion',()=>{assert.deepEqual(readPreferences(undefined,true),{...prefs,reducedMotion:true});});
test('malformed and partial preference storage',()=>{assert.deepEqual(readPreferences({getItem:()=>'{oops'}),prefs);assert.deepEqual(readPreferences({getItem:()=>'{"muted":false,"crt":"bad"}'},true),{muted:false,reducedMotion:true,crt:false});});
test('storage failures are recoverable',()=>{const bad={getItem(){throw Error('blocked');},setItem(){throw Error('quota');}};assert.deepEqual(readPreferences(bad),prefs);assert.equal(writePreferences(bad,prefs),false);let stored='';assert.equal(writePreferences({setItem:(_,v)=>stored=v},prefs),true);assert.deepEqual(JSON.parse(stored),prefs);});
for(const phase of ['intro','countdown','scene'] as const){
 test(phase+' deterministic sampling, inclusive endpoints and reduced motion',()=>{const def=timeline(phase);assert.equal(sample(phase,-50).elapsed,0);assert.equal(sample(phase,Infinity).elapsed,0);assert.equal(sample(phase,def.duration+100).finished,true);for(let i=0;i<=def.duration;i+=17){assert.deepEqual(sample(phase,i),sample(phase,i));assert.equal(sample(phase,i,true).suspension,0);assert.equal(sample(phase,i,true).wheelFrame,0);assert.equal(sample(phase,i,true).label,sample(phase,i).label);}assert.deepEqual(crossedCues(phase,-1,def.duration),def.cues);});
}
test('countdown boundaries and no duplicate cues',()=>{assert.equal(sample('countdown',999).label,'3');assert.equal(sample('countdown',1000).label,'2');assert.equal(sample('countdown',2000).label,'1');assert.equal(crossedCues('countdown',0,999).length,0);assert.equal(crossedCues('countdown',999,1000).length,1);assert.equal(crossedCues('countdown',1000,1000).length,0);});
function fake(){let t=0,id=0;const queue=new Map<number,()=>void>();const clock:Clock={now:()=>t,request:cb=>{queue.set(++id,cb);return id;},cancel:n=>{queue.delete(n);}};return {clock,queue,step(ms:number){t+=ms;const pending=[...queue.values()];queue.clear();pending.forEach(cb=>cb());}};}
test('player catches up from frame gaps and completes once',()=>{const f=fake();let complete=0;const frames:number[]=[];const tones:number[]=[];const p=new ScenePlayer(f.clock);p.play('countdown',x=>frames.push(x),c=>tones.push(c.tone),()=>complete++);f.step(2500);f.step(700);f.step(1000);assert.deepEqual(frames,[0,2500,3000]);assert.equal(tones.length,3);assert.equal(complete,1);assert.equal(f.queue.size,0);});
test('cancel, replacement and replay cannot leak frames or callbacks',()=>{const f=fake(),p=new ScenePlayer(f.clock);let completed=0,frames=0;p.play('scene',()=>frames++,()=>{},()=>completed++);const stale=[...f.queue.values()][0];p.cancel();stale();f.step(5000);assert.equal(frames,1);assert.equal(completed,0);p.play('intro',()=>frames++,()=>{},()=>completed++);p.play('countdown',()=>frames++,()=>{},()=>completed++);f.step(3000);assert.equal(completed,1);assert.equal(f.queue.size,0);});
test('cancel inside frame handler suppresses remaining cues and completion',()=>{const f=fake(),p=new ScenePlayer(f.clock);let cues=0,complete=0;p.play('scene',()=>p.cancel(),()=>cues++,()=>complete++);assert.equal(cues,0);assert.equal(complete,0);assert.equal(f.queue.size,0);});

test('paused playback retains its place and can be cancelled without replaying cues', () => {
 const {clock, queue, step} = fake();
 const player = new ScenePlayer(clock);
 const frames: number[] = [];
 const cues: number[] = [];
 let completed = 0;
 player.play('countdown', elapsed => frames.push(elapsed), cue => cues.push(cue.at), () => completed++);
 step(500);
 const staleRequest = [...queue.values()][0];
 assert.equal(player.pause(), true);
 step(5000);
 assert.deepEqual(frames, [0, 500]);
 assert.deepEqual(cues, [0]);
 assert.equal(completed, 0);
 assert.equal(player.resume(), true);
 staleRequest();
 step(500);
 assert.deepEqual(frames, [0, 500, 1000]);
 assert.deepEqual(cues, [0, 1000]);
 assert.equal(player.pause(), true);
 player.cancel();
 assert.equal(player.resume(), false);
 step(3000);
 assert.deepEqual(cues, [0, 1000]);
 assert.equal(completed, 0);
 assert.equal(queue.size, 0);
});

test('data-driven camera hold, cut, interpolation and looping frames',()=>{
 assert.equal(sample('scene',1199).camera,-12);assert.equal(sample('scene',1200).camera,-28);assert.equal(sample('scene',2600).camera,-48);
 assert.equal(sampleTrack({kind:'keys',keys:[{at:0,value:0},{at:200,value:20}]},100),10);
 assert.equal(sampleTrack({kind:'cycle',period:100,frames:3},350),0);
 assert.equal(sampleTrack({kind:'cycle',period:100,frames:3},250,true),0);
 const def=timeline('scene');assert.deepEqual(sampleTimeline(def,2222),sample('scene',2222));
});
