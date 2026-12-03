import {test,expect} from '@playwright/test';
import type {Page} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
async function noOverflow(page:Page){
 const result=await page.evaluate(()=>{
  const v={width:innerWidth,height:innerHeight};const bad=[...document.querySelectorAll<HTMLElement>('button,.profile,.race-window,.race-commentary,.finish-board,h1,header,footer')].filter(el=>{const r=el.getBoundingClientRect();return r.width===0||r.height===0||r.left<-.5||r.right>v.width+.5||r.top<-.5||r.bottom>v.height+.5;}).map(el=>el.textContent?.trim().slice(0,60));
  return {width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,v,bad};
 });
 expect(result.bad).toEqual([]);expect(result.width).toBeLessThanOrEqual(result.v.width);expect(result.height).toBeLessThanOrEqual(result.v.height);
}
const screen=(page:Page,name:string)=>page.locator('[data-screen="'+name+'"]');
async function evidence(page: Page, project: string, name: string) {
 await noOverflow(page);
 const unobstructed = await page.evaluate(() => {
  const feed = document.querySelector('.race-feed');
  if (!feed) return true;
  const bounds = feed.getBoundingClientRect();
  const selected = feed.querySelector('[data-layer="car-blue"]')!.getBoundingClientRect();
  const fullyInFrame = selected.left >= bounds.left - .5 && selected.right <= bounds.right + .5
   && selected.top >= bounds.top - .5 && selected.bottom <= bounds.bottom + .5;
  const signal = feed.querySelector('.starting-signal:not([hidden])')?.getBoundingClientRect();
  const cars = [...feed.querySelectorAll('[data-layer^="car-"]')].map(car => car.getBoundingClientRect());
  return fullyInFrame && (!signal || cars.every(car => car.top >= signal.bottom
   || car.bottom <= signal.top || car.right <= signal.left || car.left >= signal.right));
 });
 expect(unobstructed).toBe(true);
 const folder = 'evidence/' + project;
 await mkdir(folder, {recursive: true});
 await page.screenshot({path: folder + '/' + name + '.png', animations: 'disabled'});
}

test('full race broadcast, countdown, moving cars and results', async ({page}, info) => {
 const errors: string[] = [];
 page.on('pageerror', error => errors.push(error.message));
 const capture = (name: string) => evidence(page, info.project.name, name);
 const commentary = page.locator('#race-commentary');
 const signal = page.locator('#race-signal');
 const car = page.locator('.race-feed [data-layer="car-blue"]');
 await page.goto('/');
 await expect(screen(page, 'title')).toBeVisible();
 await capture('01-title');
 await page.getByRole('button', {name: 'Press start'}).click();
 await expect(screen(page, 'select')).toBeVisible();
 await expect(page.locator('[data-racer]')).toHaveCount(16);
 const stephen = page.getByRole('button', {name: 'Stephen', exact: true});
 await stephen.click();
 const portrait = await stephen.locator('img').getAttribute('src');
 await expect(page.getByRole('heading', {name: 'Stephen', exact: true})).toBeVisible();
 await capture('02-selection');

 await page.getByRole('button', {name: 'Confirm racer'}).click();
 await expect(page.getByRole('heading', {name: 'Starting grid'})).toBeVisible();
 await expect(commentary).toHaveText('Welcome to the grid at Bandar Circuit!');
 await expect(page.locator('.broadcast-portrait img')).toHaveAttribute('src', portrait!);
 await expect(car.locator('[fill="#8d53d8"]')).toHaveCount(1);
 await capture('03-intro');
 await expect(commentary).toHaveText('Engines up. Watch the lights!');
 await capture('13-grid-ready');

 await expect(page.getByRole('heading', {name: 'Get ready'})).toBeVisible();
 const countdown = [['3', '04-countdown'], ['2', '14-countdown-two'], ['1', '15-countdown-one']];
 for (const [number, file] of countdown) {
  await expect(signal).toHaveText(number);
  await expect(page.locator('.starting-signal')).toHaveAttribute('data-lamps', number);
  await capture(file);
 }
 await expect(signal).toHaveText('GO!');
 await expect(commentary).toHaveText('And we’re underway!');
 const initial = await car.getAttribute('transform');
 await capture('05-scene');
 await expect(commentary).toHaveText('The field charges into turn one!');
 await expect(signal).toBeHidden();
 await expect.poll(() => car.getAttribute('transform')).not.toBe(initial);
 await capture('05b-scene-cut');
 await expect(commentary).toHaveText('Across the line at Bandar Circuit!');
 await capture('16-race-finish');

 await expect(page.getByRole('heading', {name: 'Race results'})).toBeVisible();
 await expect(page.getByRole('heading', {name: 'Stephen'})).toBeVisible();
 await expect(page.getByText('RUN COMPLETE', {exact: true})).toBeVisible();
 await expect(page.locator('.finish-portrait img')).toHaveAttribute('src', portrait!);
 await capture('06-result');
 await page.getByRole('button', {name: 'Select another racer'}).click();
 await expect(stephen).toHaveAttribute('aria-pressed', 'true');
 await expect(stephen).toBeFocused();
 expect(errors).toEqual([]);
});
test('keyboard roster, preferences, cancellation and replay',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Press start'}).click();const selected=page.getByRole('button',{name:'Chris',exact:true});await expect(selected).toBeFocused();await page.keyboard.press('ArrowRight');await expect(page.getByRole('button',{name:'Asaf',exact:true})).toBeFocused();await page.keyboard.press('End');await expect(page.getByRole('button',{name:'Stephen',exact:true})).toBeFocused();await page.keyboard.press('Home');await expect(selected).toBeFocused();
 await page.getByRole('button',{name:'Motion: Full'}).click();await page.getByRole('button',{name:'CRT: Off'}).click();await page.getByRole('button',{name:'Sound: Off'}).click();await expect(page.getByRole('button',{name:'Sound: On'})).toHaveAttribute('aria-pressed','false');await page.getByRole('button',{name:'Sound: On'}).click();
 await page.getByRole('button',{name:'Confirm racer'}).click();await expect(screen(page,'intro')).toBeVisible();await page.keyboard.press('Escape');await expect(screen(page,'select')).toBeVisible();await page.waitForTimeout(3350);await expect(screen(page,'select')).toBeVisible();
 await page.getByRole('button',{name:'Confirm racer'}).click();await expect(screen(page,'result')).toBeVisible({timeout:13000});await page.getByRole('button',{name:'Replay race'}).click();await expect(screen(page,'intro')).toBeVisible();await expect(page.locator('.broadcast-driver')).toContainText('Chris');await page.getByRole('button',{name:'Return to racers'}).click();await expect(screen(page,'select')).toBeVisible();
 await page.reload();await expect(page.getByRole('button',{name:'Motion: Reduced'})).toBeVisible();await expect(page.getByRole('button',{name:'CRT: On'})).toBeVisible();await expect(page.getByRole('button',{name:'Sound: Off'})).toBeVisible();
});
test('all roster entries are selectable with pointer or touch',async({page},info)=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Press start'}).click();
 const roster = page.locator('[data-racer]');
 await expect(roster).toHaveCount(16);
 const portraits = await roster.locator('img').evaluateAll(images => Promise.all(images.map(async element => {
  const portrait = element as HTMLImageElement;
  await portrait.decode();
  return portrait.currentSrc;
 })));
 expect(new Set(portraits).size).toBe(16);

 const profile = page.getByRole('complementary',{name:'Selected racer'});
 const captures = new Map([['kaifa','11-selection-kaifa'],['millie-syaza','12-selection-duo']]);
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

 await page.getByRole('button',{name:'Motion: Full'}).click();
 await asaf.focus();
 await page.keyboard.press('End');
 const stephen = page.getByRole('button',{name:'Stephen',exact:true});
 await expect(stephen).toBeFocused();
 await expect(page.getByRole('complementary',{name:'Selected racer'}).getByRole('heading')).toHaveText('Stephen');
 const activeAnimations = await page.locator('[data-racer][aria-pressed=true] img, .profile-art img')
  .evaluateAll(portraits => portraits.map(portrait => portrait.getAnimations().length));
 expect(activeAnimations).toEqual([0,0]);
});

test('OS reduced motion, storage denial and focus through automatic transitions',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.addInitScript(()=>{Storage.prototype.getItem=function(){throw Error('storage blocked');};Storage.prototype.setItem=function(){throw Error('storage blocked');};});
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');await expect(page.getByRole('button',{name:'Motion: Reduced'})).toBeVisible();
 await page.getByRole('button',{name:'Press start'}).click();await page.getByRole('button',{name:'Confirm racer'}).click();
 await page.getByRole('button',{name:'Motion: Reduced'}).focus();
 await expect(screen(page,'countdown')).toBeVisible({timeout:5000});
 await expect(page.getByRole('button',{name:'Motion: Reduced'})).toBeFocused();
 await page.getByRole('button',{name:'Motion: Reduced'}).click();await expect(page.getByRole('button',{name:'Motion: Full'})).toBeVisible();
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
  const createBufferSource = AudioContext.prototype.createBufferSource;
  AudioContext.prototype.createBufferSource = function () {
   probe.crowd++;
   const buffer = createBufferSource.call(this);
   const stop = buffer.stop.bind(buffer);
   buffer.stop = (when?: number) => {
    if (when === undefined) probe.stoppedCrowd++;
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
   oscillator.start = (when?: number) => {
    if (oscillator.type === 'sawtooth') probe.engines++;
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

 await page.getByRole('button', {name: 'Sound: Off'}).click();
 await expect.poll(async () => (await counts()).running).toBe(true);
 await confirm.click();
 await expect.poll(async () => (await counts()).engines).toBeGreaterThan(0);
 await page.getByRole('button', {name: 'Sound: On'}).click();
 const muted = await counts();
 expect(muted.crowd).toBe(1);
 expect(muted.stoppedCrowd).toBe(1);
 expect(muted.stoppedNotes).toBeGreaterThan(0);
 await expect(screen(page, 'countdown')).toBeVisible();
 expect(await counts()).toEqual(muted);
 await page.keyboard.press('Escape');

 await page.getByRole('button', {name: 'Sound: Off'}).click();
 await confirm.click();
 await expect.poll(async () => (await counts()).crowd).toBe(2);
 await page.getByRole('button', {name: 'Return to racers'}).click();
 const cancelled = await counts();
 expect(cancelled.stoppedCrowd).toBe(2);
 await page.waitForTimeout(560);
 expect(await counts()).toEqual(cancelled);
 await expect(screen(page, 'select')).toBeVisible();
});
