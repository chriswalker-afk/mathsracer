import {test,expect} from '@playwright/test';
import type {Page} from '@playwright/test';
import {evidence,noOverflow} from './evidence.ts';
const screen=(page:Page,name:string)=>page.locator('[data-screen="'+name+'"]');

test('full race broadcast, countdown, moving cars and results', async ({page}, info) => {
 const errors: string[] = [];
 page.on('pageerror', error => errors.push(error.message));
 const capture = (name: string) => evidence(page, info.project.name, name);
 const commentary = page.locator('#race-commentary');
 const signal = page.locator('#race-signal');
 const car = page.locator('.race-feed [data-layer="car-blue"]');
 await page.clock.install();
 await page.goto('/');
 await expect(screen(page, 'title')).toBeVisible();
 await capture('01-title');
 await page.getByRole('button', {name: 'Press start'}).click();
 await page.clock.fastForward(3900);
 await expect(screen(page, 'select')).toBeVisible();
 await expect(page.locator('[data-racer]')).toHaveCount(17);
 const stephen = page.getByRole('button', {name: 'Stephen', exact: true});
 await stephen.click();
 const portrait = await stephen.locator('img').getAttribute('src');
 await expect(page.getByRole('heading', {name: 'Stephen', exact: true})).toBeVisible();
 await capture('02-selection');

 await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 600)));
 await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
 await expect(page.getByRole('heading', {name: 'Starting grid'})).toBeVisible();
 await expect(commentary).toHaveText('Welcome to the grid at Bandar Circuit!');
 await expect(page.locator('.broadcast-portrait img')).toHaveAttribute('src', portrait!);
 await expect(car.locator('[fill="#8d53d8"]')).toHaveCount(1);
 await capture('03-intro');
 await page.clock.runFor(1620);
 await expect(commentary).toHaveText('Engines up. Watch the lights!');
 await capture('13-grid-ready');

 await page.clock.runFor(1530);
 await expect(page.getByRole('heading', {name: 'Get ready'})).toBeVisible();
 const countdown = [['3', '04-countdown'], ['2', '14-countdown-two'], ['1', '15-countdown-one']];
 for (const [number, file] of countdown) {
  await expect(signal).toHaveText(number);
  await expect(page.locator('.starting-signal')).toHaveAttribute('data-lamps', number);
  await capture(file);
  await page.clock.runFor(1000);
 }
 await expect(signal).toHaveText('GO!');
 await expect(commentary).toHaveText('And we’re underway!');
 const initial = await car.getAttribute('transform');
 await capture('05-scene');
 await page.clock.runFor(680);
 await expect(car).not.toHaveAttribute('transform', initial!);
 await page.clock.runFor(500);
 await expect(commentary).toHaveText('Stephen takes turn one.');
 await expect(signal).toBeHidden();
 await capture('05b-scene-cut');
 await page.clock.runFor(6820);
 await expect(page.locator('[data-cutscene="stephen"] [data-part="front-wheel"]')).toHaveAttribute('data-detached', 'true');
 await capture('16-stephen-wheel-away');

 await page.clock.runFor(4820);
 await expect(page.getByRole('heading', {name: 'Race results'})).toBeVisible();
 await expect(page.getByRole('heading', {name: 'Stephen'})).toBeVisible();
 await expect(page.locator('.finish-status')).toHaveText('DNF');
 await expect(page.locator('.finish-portrait img')).toHaveAttribute('src', portrait!);
 await capture('06-result');
 await page.getByRole('button', {name: 'Select another racer'}).click({force: true});
 await expect(stephen).toHaveAttribute('aria-pressed', 'true');
 await expect(stephen).toBeFocused();
 expect(errors).toEqual([]);
});
test('keyboard roster, preferences, cancellation and replay',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Press start'}).click();
 const selected=page.getByRole('button',{name:'Chris',exact:true});
 await expect(selected).toBeFocused();
 await page.keyboard.press('ArrowRight');
 await expect(page.getByRole('button',{name:'Asaf',exact:true})).toBeFocused();
 await page.keyboard.press('End');
 await expect(page.getByRole('button',{name:'Jabrane',exact:true})).toBeFocused();
 await page.keyboard.press('ArrowLeft');
 await expect(page.getByRole('button',{name:'Stephen',exact:true})).toBeFocused();
 await page.keyboard.press('Home');
 await expect(selected).toBeFocused();
 const motion = page.getByRole('switch',{name:'Reduced motion'});
 const crt = page.getByRole('switch',{name:'CRT filter'});
 const sound = page.getByRole('switch',{name:'Sound'});
 await motion.click();await crt.click();await sound.click();
 await expect(sound).toHaveAttribute('aria-checked','true');await sound.click();
 await page.getByRole('button',{name:'Confirm racer'}).click();await expect(screen(page,'intro')).toBeVisible();await page.keyboard.press('Escape');await expect(screen(page,'select')).toBeVisible();await page.waitForTimeout(3350);await expect(screen(page,'select')).toBeVisible();
 await page.getByRole('button',{name:'Stephen',exact:true}).click();
 await page.clock.install();
 await page.getByRole('button',{name:'Confirm racer'}).click();
 for (const delay of [3180, 3090, 1110, 11820]) await page.clock.fastForward(delay);
 await expect(screen(page,'result')).toBeVisible();
 await page.getByRole('button',{name:'Replay race'}).click();
 await expect(screen(page,'intro')).toBeVisible();
 await expect(page.locator('.broadcast-driver')).toContainText('Stephen');
 await page.getByRole('button',{name:'Return to racers'}).click();
 await expect(screen(page,'select')).toBeVisible();
 await page.reload();await expect(motion).toHaveAttribute('aria-checked','true');await expect(crt).toHaveAttribute('aria-checked','true');await expect(sound).toHaveAttribute('aria-checked','false');
});
test('all roster entries are selectable with pointer or touch',async({page},info)=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Press start'}).click();
 const roster = page.locator('[data-racer]');
 await expect(roster).toHaveCount(17);
 const portraits = await roster.locator('img').evaluateAll(images => Promise.all(images.map(async element => {
  const portrait = element as HTMLImageElement;
  await portrait.decode();
  return portrait.currentSrc;
 })));
 expect(new Set(portraits).size).toBe(17);

 const profile = page.getByRole('complementary',{name:'Selected racer'});
 const captures = new Map([['kaifa','11-selection-kaifa'],['millie-syaza','12-selection-duo'],['jabrane','77-selection-jabrane']]);
 for (const [index, source] of portraits.entries()) {
  const card = roster.nth(index);
  if (info.project.use.hasTouch) await card.tap();
  else await card.click();
  await expect(card).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('[data-racer][aria-pressed=true]')).toHaveCount(1);
  const heading = profile.getByRole('heading');
  await expect(heading).toHaveText(await card.locator('.racer-name').innerText());
  const splitWords = await heading.evaluate(element => {
   const text = element.firstChild as Text;
   const range = document.createRange();
   return Array.from(text.data.matchAll(/\S+/g)).filter(word => {
    range.setStart(text, word.index);
    range.setEnd(text, word.index + word[0].length);
    return range.getClientRects().length > 1;
   }).map(word => word[0]);
  });
  expect(splitWords).toEqual([]);
  await expect(profile.locator('img')).toHaveJSProperty('currentSrc',source);
  const capture = captures.get((await card.getAttribute('data-racer'))!);
  if (capture) await evidence(page,info.project.name,capture);
  else await noOverflow(page);
 }
});

test('selected portraits animate and respect reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 await page.getByRole('button',{name:'Press start'}).click();
 await page.getByRole('button',{name:'Skip intro'}).click();
 const asaf = page.getByRole('button',{name:'Asaf',exact:true});
 const frames = await asaf.evaluate(button => {
  button.click();
  const portraits = [button.querySelector('img')!, document.querySelector('.profile-art img')!];
  return portraits.map(portrait => {
   const [animation] = portrait.getAnimations();
   if (!animation?.effect) return [];
   animation.pause();
   animation.currentTime = 0;
   const start = getComputedStyle(portrait).transform;
   animation.currentTime = Number(animation.effect.getTiming().duration) * 0.6;
   const mid = getComputedStyle(portrait).transform;
   animation.finish();
   return [start, mid];
  });
 });
 for (const [start, mid] of frames) {
  expect(start).toBeDefined();
  expect(start).not.toBe(mid);
 }

 await page.getByRole('switch',{name:'Reduced motion'}).click();
 await asaf.focus();
 await page.keyboard.press('End');
 const jabrane = page.getByRole('button',{name:'Jabrane',exact:true});
 await expect(jabrane).toBeFocused();
 await expect(page.getByRole('complementary',{name:'Selected racer'}).getByRole('heading')).toHaveText('Jabrane');
 const activeAnimations = await page.locator('[data-racer][aria-pressed=true] img, .profile-art img')
  .evaluateAll(portraits => portraits.map(portrait => portrait.getAnimations().length));
 expect(activeAnimations).toEqual([0,0]);
});

test('OS reduced motion, storage denial and focus through automatic transitions',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.addInitScript(()=>{Storage.prototype.getItem=function(){throw Error('storage blocked');};Storage.prototype.setItem=function(){throw Error('storage blocked');};});
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 const motion = page.getByRole('switch',{name:'Reduced motion'});
 await page.goto('/');await expect(motion).toHaveAttribute('aria-checked','true');
 await page.getByRole('button',{name:'Press start'}).click();await page.getByRole('button',{name:'Confirm racer'}).click();
 await motion.focus();
 await expect(screen(page,'countdown')).toBeVisible({timeout:5000});
 await expect(motion).toBeFocused();
 await motion.click();await expect(motion).toHaveAttribute('aria-checked','false');
 await page.getByRole('button',{name:'Return to racers'}).click();await expect(screen(page,'select')).toBeVisible();expect(errors).toEqual([]);
});

test('shared race holds shots in reduced motion and cancels safely at the lights', async ({page}) => {
 await page.emulateMedia({reducedMotion: 'reduce'});
 await page.clock.install();
 await page.goto('/');
 await page.getByRole('button', {name: 'Press start'}).click();
 await page.getByRole('button', {name: 'Skip intro'}).click();
 const pair = page.getByRole('button', {name: 'Millie & Syaza', exact: true});
 await pair.click();
 await page.getByRole('button', {name: 'Confirm racer'}).click();
 const camera = page.locator('.race-feed [data-layer="world"]');
 const car = page.locator('.race-feed [data-layer="car-blue"]');
 const startingCamera = await camera.getAttribute('transform');
 const startingCar = await car.getAttribute('transform');
 await expect(page.locator('.broadcast-driver')).toContainText('Millie & Syaza');
 await noOverflow(page);
 await page.clock.runFor(450);
 await expect(camera).toHaveAttribute('transform', startingCamera!);
 await expect(car).toHaveAttribute('transform', startingCar!);
 await page.clock.runFor(1250);
 await expect.poll(() => camera.getAttribute('transform')).not.toBe(startingCamera);
 await page.clock.runFor(1500);
 await expect(screen(page, 'countdown')).toBeVisible();
 await noOverflow(page);
 await page.keyboard.press('Escape');
 await expect(pair).toBeFocused();
 await page.clock.runFor(7800);
 await expect(screen(page, 'select')).toBeVisible();

 await page.getByRole('button', {name: 'Confirm racer'}).click();
 await page.clock.runFor(3350);
 await expect(page.locator('#race-signal')).toHaveText('3');
 await page.clock.runFor(3100);
 await expect(page.locator('#race-signal')).toHaveText('GO!');
 await expect(page.locator('.race-feed [data-layer="speed"]')).toHaveAttribute('opacity', '0');
 await noOverflow(page);
 await page.clock.runFor(4400);
 await expect(page.locator('[data-cutscene="millie-syaza"]')).toBeVisible();
 await page.clock.runFor(16500);
 await expect(page.getByRole('heading', {name: 'Millie & Syaza'})).toBeVisible();
 await expect(page.getByRole('button', {name: 'Select another racer'})).toBeFocused();
 await noOverflow(page);
 await page.getByRole('button', {name: 'Title screen'}).click();
 await expect(page.getByRole('button', {name: 'Press start'})).toBeFocused();
});

test('race audio opts in, mutes both source types and stops on cancellation', async ({page}) => {
 type AudioProbe = {running: boolean; crowd: number; notes: number; engines: number; stoppedCrowd: number; stoppedNotes: number};
 type ProbedWindow = Window & {raceAudio: AudioProbe};
 await page.addInitScript(() => {
  const probe = (window as ProbedWindow).raceAudio = {
   running: false, crowd: 0, notes: 0, engines: 0, stoppedCrowd: 0, stoppedNotes: 0,
  };
  const resume = AudioContext.prototype.resume;
  AudioContext.prototype.resume = async function () {
   await resume.call(this);
   probe.running = this.state === 'running';
  };
  const crowdFilters = new WeakSet<BiquadFilterNode>();
  const createFilter = AudioContext.prototype.createBiquadFilter;
  AudioContext.prototype.createBiquadFilter = function () {
   const filter = createFilter.call(this);
   const setFrequency = filter.frequency.setValueAtTime.bind(filter.frequency);
   filter.frequency.setValueAtTime = (value, when) => {
    if (value === 1250) crowdFilters.add(filter);
    return setFrequency(value, when);
   };
   return filter;
  };
  const createBufferSource = AudioContext.prototype.createBufferSource;
  AudioContext.prototype.createBufferSource = function () {
   const buffer = createBufferSource.call(this);
   let crowd = false;
   const connect = buffer.connect.bind(buffer);
   buffer.connect = ((destination: BiquadFilterNode, ...args: number[]) => {
    crowd = crowdFilters.has(destination);
    if (crowd) probe.crowd++;
    return Reflect.apply(connect, buffer, [destination, ...args]);
   }) as typeof buffer.connect;
   const stop = buffer.stop.bind(buffer);
   buffer.stop = (when?: number) => {
    if (when === undefined && crowd) probe.stoppedCrowd++;
    stop(when);
   };
   return buffer;
  };
  const createOscillator = AudioContext.prototype.createOscillator;
  AudioContext.prototype.createOscillator = function () {
   probe.notes++;
   const oscillator = createOscillator.call(this);
   const start = oscillator.start.bind(oscillator);
   const stop = oscillator.stop.bind(oscillator);
   const setFrequency = oscillator.frequency.setValueAtTime.bind(oscillator.frequency);
   let engine = false;
   oscillator.frequency.setValueAtTime = (value, when) => {
    engine = value === 82 || value === 92;
    return setFrequency(value, when);
   };
   oscillator.start = (when?: number) => {
    if (engine && oscillator.type === 'sawtooth') probe.engines++;
    start(when);
   };
   oscillator.stop = (when?: number) => {
    if (when === undefined) probe.stoppedNotes++;
    stop(when);
   };
   return oscillator;
  };
 });
 const counts = () => page.evaluate(() => (window as ProbedWindow).raceAudio);
 const confirm = page.getByRole('button', {name: 'Confirm racer'});
 await page.goto('/');
 await page.getByRole('button', {name: 'Press start'}).click();
 await page.getByRole('button', {name: 'Skip intro'}).click();
 await confirm.click();
 await expect(screen(page, 'intro')).toBeVisible();
 expect(await counts()).toMatchObject({crowd: 0, notes: 0});
 await page.keyboard.press('Escape');

 const sound = page.getByRole('switch', {name: 'Sound'});
 await sound.click();
 await expect.poll(async () => (await counts()).running).toBe(true);
 await confirm.click();
 await expect.poll(async () => (await counts()).engines).toBeGreaterThan(0);
 await sound.click();
 const muted = await counts();
 expect(muted.crowd).toBe(1);
 expect(muted.stoppedCrowd).toBe(1);
 expect(muted.stoppedNotes).toBeGreaterThan(0);
 await expect(screen(page, 'countdown')).toBeVisible();
 expect(await counts()).toEqual(muted);
 await page.keyboard.press('Escape');

 await sound.click();
 await confirm.click();
 await expect.poll(async () => (await counts()).crowd).toBe(2);
 await page.getByRole('button', {name: 'Return to racers'}).click();
 const cancelled = await counts();
 expect(cancelled.stoppedCrowd).toBe(2);
 await page.waitForTimeout(560);
 expect(await counts()).toEqual(cancelled);
 await expect(screen(page, 'select')).toBeVisible();
});
