import test from 'node:test';
import assert from 'node:assert/strict';
import {initialState,reduce} from '../../src/state.ts';
import {timeline,sample,crossedCues,ScenePlayer} from '../../src/timeline.ts';
import type {Clock} from '../../src/timeline.ts';
import {ATTRACT_DURATION,attractFrame,openingFrame,AttractPlayer,attractCue} from '../../src/attract.ts';
import {brandMark,circuitArt} from '../../src/arcade-art.ts';
const prefs={muted:true,reducedMotion:false,crt:false};
test('start enters opening; completion and skip reach selection; back cancels',()=>{
 const title=initialState(prefs),open=reduce(title,{type:'start'});
 assert.equal(open.screen,'opening');assert.equal(open.session,1);
 assert.equal(reduce(open,{type:'elapsed',screen:'opening',session:0}),open);
 assert.equal(reduce(open,{type:'elapsed',screen:'opening',session:1}).screen,'select');
 const skipped=reduce(open,{type:'skip-opening'});assert.equal(skipped.screen,'select');assert.equal(reduce(skipped,{type:'elapsed',screen:'opening',session:1}),skipped);
 const back=reduce(open,{type:'back'});assert.equal(back.screen,'title');const replay=reduce(back,{type:'start'});assert.equal(replay.screen,'opening');assert.equal(reduce(replay,{type:'elapsed',screen:'opening',session:1}),replay);
 assert.equal(reduce(title,{type:'skip-opening'}),title);
});
test('attract is periodic and deterministic, three rotating highlights',()=>{
 assert.deepEqual(attractFrame(0),attractFrame(ATTRACT_DURATION));
 assert.deepEqual(attractFrame(1234),attractFrame(1234+ATTRACT_DURATION*3));
 assert.equal(attractFrame(2399).index,0);assert.equal(attractFrame(2400).index,1);assert.equal(attractFrame(4800).index,2);
 assert.notEqual(attractFrame(500).red,attractFrame(0).red);
 assert.deepEqual(attractFrame(Infinity),attractFrame(0));
});
test('reduced motion freezes attract and holds discrete opening shots',()=>{
 for(let t=0;t<10000;t+=13)assert.deepEqual(attractFrame(t,true),attractFrame(0,true));
 for(const [start,end] of [[0,1249],[1250,2499],[2500,3799]]){const a=openingFrame(start,true),b=openingFrame(end,true);assert.deepEqual(a,b);assert.equal(a.wheel,0);assert.equal(a.speed,0);}
 assert.notDeepEqual(openingFrame(0,true),openingFrame(1250,true));
});
test('opening camera cuts, independently moving cars, deterministic audio cues',()=>{
 assert.equal(timeline('opening').duration,3800);assert.equal(openingFrame(1249).shot,0);assert.equal(openingFrame(1250).shot,1);assert.equal(openingFrame(2500).shot,2);
 assert.notEqual(openingFrame(50).red,openingFrame(1000).red);assert.notEqual(openingFrame(1400).camera,openingFrame(2300).camera);
 assert.equal(sample('opening',3800).finished,true);
 assert.deepEqual(crossedCues('opening',-1,3800),timeline('opening').cues);assert.equal(crossedCues('opening',440,440).length,0);
 assert.notEqual(attractCue(0).tone,attractCue(1).tone);assert.ok(timeline('opening').cues.every(x=>x.duration>0&&x.duration<.5));
});
function fake(){let now=0,id=0;const callbacks=new Map<number,()=>void>();const clock:Clock={now:()=>now,request:f=>{callbacks.set(++id,f);return id;},cancel:i=>{callbacks.delete(i);}};return {clock,callbacks,step(t:number){now+=t;const a=[...callbacks.values()];callbacks.clear();a.forEach(f=>f());}};}
test('attract loop cancellation, replay and callback cancellation',()=>{
 const f=fake(),p=new AttractPlayer(f.clock),frames:number[]=[];p.play(t=>frames.push(t));const stale=[...f.callbacks.values()][0];f.step(500);p.cancel();stale();f.step(7200);assert.deepEqual(frames,[0,500]);assert.equal(f.callbacks.size,0);p.play(t=>{frames.push(t);p.cancel();});assert.equal(frames.at(-1),0);assert.equal(f.callbacks.size,0);
});
test('opening player cancellation and once-only completion',()=>{
 const f=fake(),p=new ScenePlayer(f.clock);let done=0,cues=0;p.play('opening',()=>{},()=>cues++,()=>done++);f.step(1500);p.cancel();f.step(5000);assert.equal(done,0);const before=cues;p.play('opening',()=>{},()=>cues++,()=>done++);f.step(3800);assert.equal(done,1);assert.equal(cues-before,timeline('opening').cues.length);assert.equal(f.callbacks.size,0);
});
test('artwork is original independent layered SVG with three distinct cars and pixel logo',()=>{
 const a=circuitArt();for(const name of ['clouds','hills','world','skyline','stands','crowd','flags','barriers','road','grid','car-red','car-blue','car-gold','speed'])assert.equal(a.split('data-layer="'+name+'"').length,2);
 assert.ok(brandMark().includes('shape-rendering="crispEdges"'));assert.ok(!a.includes('<image'));assert.ok(!a.includes('http'));
});
