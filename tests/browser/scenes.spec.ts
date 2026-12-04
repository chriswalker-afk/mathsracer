import { test, expect } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { evidence, noOverflow } from './evidence.ts';

type LayerCheck = readonly [part: string, attribute: string, value: string];
interface Story {
  id: string;
  name: string;
  code: string;
  detail: string;
  actionAt: number;
  actionShot: string;
  motion: string;
  effect: string;
  punchAt: number;
  punch: string;
  punchShot: string;
  punchAttribute?: string;
  caption: string;
  captures: readonly [string, string, string];
  sprites?: readonly string[];
  before?: readonly LayerCheck[];
  after: readonly LayerCheck[];
}

const stories: readonly Story[] = [
  {
    id: 'adey', name: 'Adey', code: 'DNF', detail: 'Still attempting to leave the car park.',
    actionAt: 6540, actionShot: '2', motion: 'left-car', effect: 'parking-sensors',
    punchAt: 11090, punch: 'scooter', punchShot: '4', caption: 'A scooter takes the last space.',
    before: [['scooter', 'opacity', '0']], after: [['scooter', 'opacity', '1']],
    captures: ['18-adey-boxed-in', '19-adey-scooter', '20-adey-result'],
  },
  {
    id: 'asaf', name: 'Asaf', code: 'DNF', detail: 'Still scrolling when the gecko took over.',
    sprites: ['asaf'],
    actionAt: 4130, actionShot: '1', motion: 'door', effect: 'wave',
    punchAt: 10490, punch: 'gecko-driver', punchShot: '3', caption: 'The gecko honks. Asaf keeps scrolling.',
    after: [['horn', 'opacity', '1']],
    captures: ['21-asaf-wave', '22-asaf-gecko', '23-asaf-result'],
  },
  {
    id: 'phil', name: 'Phil', code: 'DNS', detail: 'Estimated arrival: eventually.',
    sprites: ['phil'],
    actionAt: 6930, actionShot: '1', motion: 'minute-hand', effect: 'night',
    punchAt: 11790, punch: 'caretaker', punchShot: '3', caption: 'And that’s the lights off.',
    after: [['blackout', 'opacity', '0.29']],
    captures: ['24-phil-timelapse', '25-phil-blackout', '26-phil-result'],
  },
  {
    id: 'paul-a', name: 'Paul A', code: 'DNF', detail: 'Power-to-weight ratio approaching zero.',
    sprites: ['paul-a'],
    actionAt: 7950, actionShot: '2', motion: 'wagon', effect: 'exhaust',
    punchAt: 11690, punch: 'last-rucksack', punchShot: '3', caption: 'He remembered one more rucksack.',
    before: [['last-rucksack', 'opacity', '0']],
    after: [['last-rucksack', 'opacity', '1'], ['wagon', 'transform', 'translate(0 21)']],
    captures: ['27-paul-engine-strain', '28-paul-last-rucksack', '29-paul-result'],
  },
  {
    id: 'rachel-b', name: 'Rachel B', code: 'DNS', detail: 'Estimated start date: 4–6 months.',
    sprites: ['rachel-b'],
    actionAt: 9200, actionShot: '3', motion: 'beard', effect: 'corner-web',
    punchAt: 11640, punch: 'delay-alert', punchShot: '4', punchAttribute: 'opacity', caption: 'Your order has been delayed.',
    before: [['component', 'opacity', '0'], ['delay-alert', 'opacity', '0']],
    after: [['delay-alert', 'opacity', '1'], ['calendar-late', 'opacity', '1']],
    captures: ['30-rachel-parts-wait', '31-rachel-order-delayed', '32-rachel-result'],
  },
  {
    id: 'chris', name: 'Chris', code: 'DNS', detail: 'Driver required.',
    sprites: ['chris', 'chris-side'],
    actionAt: 6760, actionShot: '2', motion: 'road-map', effect: 'road-map',
    punchAt: 12060, punch: 'passenger', punchShot: '4', caption: 'Chris is waiting for a driver.',
    before: [['track-art', 'filter', 'url(#chris-vision)'], ['passenger', 'opacity', '0']],
    after: [['track-art', 'filter', 'none'], ['passenger', 'opacity', '1']],
    captures: ['33-chris-blurred-map', '34-chris-passenger', '35-chris-result'],
  },
  {
    id: 'ed', name: 'Ed', code: 'DNS', detail: 'Incompatible driver dimensions.',
    actionAt: 10810, actionShot: '4', motion: 'costume', effect: 'caught-tail',
    punchAt: 14810, punch: 'escaping-air', punchShot: '5', caption: 'That sounds like a slow puncture.',
    punchAttribute: 'opacity', before: [['caught-tail', 'opacity', '0']],
    after: [['caught-tail', 'opacity', '1'], ['tail', 'opacity', '0']],
    captures: ['36-ed-tail-trapped', '37-ed-deflated', '38-ed-result'],
  },
  {
    id: 'kaifa', name: 'Kaifa', code: 'DNS', detail: 'Currently unavailable. Deliberately.',
    sprites: ['kaifa'],
    actionAt: 9470, actionShot: '3', motion: 'camera', effect: 'phone-alert',
    punchAt: 13760, punch: 'birds', punchShot: '5', caption: 'And now, just birdsong.',
    punchAttribute: 'opacity', before: [['phone-screen', 'opacity', '0'], ['birds', 'opacity', '0']],
    after: [['phone-screen', 'opacity', '0'], ['phone-alert', 'opacity', '0'], ['birds', 'opacity', '1']],
    captures: ['39-kaifa-notification', '40-kaifa-birdsong', '41-kaifa-result'],
  },
  {
    id: 'millie-syaza', name: 'Millie & Syaza', code: 'DNS', detail: 'Unscheduled extended pit stop.',
    sprites: ['millie-side', 'syaza-side', 'millie', 'syaza'],
    actionAt: 6030, actionShot: '2', motion: 'millie-sneak', effect: 'camera-recording',
    punchAt: 14310, punch: 'race-alert', punchShot: '4', caption: 'The race can wait. Two more, please.',
    punchAttribute: 'opacity', before: [['empty-grid', 'display', 'inline'], ['cafe', 'display', 'none']],
    after: [['security-camera', 'display', 'none'], ['race-alert', 'opacity', '1'], ['next-round', 'opacity', '1']],
    captures: ['42-duo-pit-exit', '43-duo-second-round', '44-duo-result'],
  },
  {
    id: 'naomi', name: 'Naomi', code: 'DNS', detail: 'Currently on another continent.',
    sprites: ['naomi'],
    actionAt: 6520, actionShot: '2', motion: 'plane', effect: 'plane',
    punchAt: 15680, punch: 'no-route', punchShot: '5', caption: 'There’s no driving route from here.',
    punchAttribute: 'opacity', before: [['map', 'opacity', '0'], ['no-route', 'opacity', '0']],
    after: [['no-route', 'opacity', '1'], ['searching', 'opacity', '0'], ['return-route', 'opacity', '1']],
    captures: ['45-naomi-flight', '46-naomi-no-route', '47-naomi-result'],
  },
  {
    id: 'paul-g', name: 'Paul G', code: 'DNS', detail: 'Sauce exclusion zone established.',
    sprites: ['paul-g'],
    actionAt: 10360, actionShot: '4', motion: 'bottle', effect: 'spill',
    punchAt: 14860, punch: 'barrier', punchShot: '5', caption: 'Paul is staying outside the sauce zone.',
    punchAttribute: 'opacity', before: [['barrier', 'opacity', '0'], ['spill', 'opacity', '0']],
    after: [['barrier', 'opacity', '1'], ['sauce-stream', 'opacity', '0'], ['spill', 'opacity', '1']],
    captures: ['48-paul-g-sauce-spill', '49-paul-g-barrier', '50-paul-g-result'],
  },
  {
    id: 'jances', name: 'Jances', code: 'DNS', detail: 'Theoretical race completed. Practical race pending.',
    sprites: ['jances'],
    actionAt: 5520, actionShot: '2', motion: 'grid-call', effect: 'grid-call',
    punchAt: 14570, punch: 'motion-equation', punchShot: '4', caption: 'The race has equations of motion.',
    punchAttribute: 'opacity', before: [['classroom', 'display', 'none'], ['motion-equation', 'opacity', '0']],
    after: [['classroom', 'display', 'inline'], ['grid-call', 'opacity', '0'], ['motion-equation', 'opacity', '1']],
    captures: ['51-jances-grid-call', '52-jances-equations', '53-jances-result'],
  },
  {
    id: 'rachel-g', name: 'Rachel G', code: '1ST PLACE', detail: 'Won the race on foot.',
    sprites: ['rachel-g-side', 'rachel-g'],
    actionAt: 4830, actionShot: '2', motion: 'runner', effect: 'pace-lines',
    punchAt: 10150, punch: 'trophy', punchShot: '4', caption: 'Rachel G wins on foot.',
    punchAttribute: 'opacity', before: [['runner', 'opacity', '0'], ['finish-line', 'opacity', '0'], ['podium', 'display', 'none']],
    after: [['footrace', 'display', 'none'], ['lap-record', 'opacity', '1'], ['podium', 'display', 'inline'], ['trophy', 'opacity', '1']],
    captures: ['54-rachel-g-overtakes', '55-rachel-g-podium', '56-rachel-g-result'],
  },
  {
    id: 'john', name: 'John', code: 'RACE SUSPENDED', detail: 'Excessive orange luminosity.',
    actionAt: 6920, actionShot: '2', motion: 'sunglasses-left', effect: 'exposure-meter',
    punchAt: 14240, punch: 'orbital-spot', punchShot: '4', caption: 'You can see Bandar Circuit from orbit.',
    punchAttribute: 'opacity', before: [['orbital-view', 'display', 'none'], ['sunglasses-left', 'opacity', '0']],
    after: [['grid-view', 'display', 'none'], ['orbital-view', 'display', 'inline'], ['orbital-spot', 'opacity', '1']],
    captures: ['57-john-exposure', '58-john-orbit', '59-john-result'],
  },
  {
    id: 'rachel-n', name: 'Rachel N', code: 'DNS', detail: 'More important things to do.',
    sprites: ['rachel-n'],
    actionAt: 9380, actionShot: '3', motion: 'lesson-desk', effect: 'classroom',
    punchAt: 15300, punch: 'traffic-assessment', punchShot: '5', caption: 'Green. They’ve got it.',
    punchAttribute: 'opacity', before: [['classroom', 'opacity', '0'], ['traffic-assessment', 'opacity', '0']],
    after: [['start-panel', 'opacity', '0'], ['traffic-assessment', 'data-signal', 'ready'], ['ready-lamp', 'opacity', '1'], ['answer', 'opacity', '1']],
    captures: ['60-rachel-n-classroom', '61-rachel-n-assessment', '62-rachel-n-result'],
  },
  {
    id: 'stephen', name: 'Stephen', code: 'DNF', detail: 'Car fell apart on lap one.',
    sprites: ['stephen-side'],
    actionAt: 4780, actionShot: '3', motion: 'bonnet', effect: 'rust-flakes',
    punchAt: 10120, punch: 'stephen', punchShot: '5', caption: 'The car is in pieces. Stephen is out.',
    punchAttribute: 'opacity', before: [['wing', 'data-detached', 'false'], ['front-wheel', 'data-detached', 'false']],
    after: [['wing', 'data-detached', 'true'], ['bonnet', 'data-detached', 'true'], ['front-wheel', 'data-detached', 'true'],
      ['rear-wheel', 'data-detached', 'true'], ['rocket', 'data-stopped', 'true']],
    captures: ['71-stephen-bonnet', '72-stephen-chassis-at-rest', '73-stephen-dnf'],
  },
  {
    id: 'jabrane', name: 'Jabrane', code: 'DNS', detail: 'Kicked the car. Never took the wheel.',
    sprites: ['jabrane'],
    actionAt: 4470, actionShot: '2', motion: 'kick-thigh', effect: 'kick-impact',
    punchAt: 8890, punch: 'no-driver', punchShot: '3', caption: 'The car moved. Jabrane’s still here.',
    punchAttribute: 'opacity', before: [['kick-impact', 'opacity', '0'], ['no-driver', 'opacity', '0']],
    after: [['no-driver', 'opacity', '1'], ['kick-impact', 'opacity', '0'],
      ['car', 'transform', 'translate(244 143) rotate(0 19 34) scale(1.4)']],
    captures: ['78-jabrane-kick', '79-jabrane-no-driver', '80-jabrane-result'],
  },
];

async function checkLayers(stage: Locator, checks: readonly LayerCheck[] = []) {
  for (const [part, attribute, value] of checks) {
    await expect(stage.locator(`[data-part="${part}"]`)).toHaveAttribute(attribute, value);
  }
}

async function choose(page: Page, name: string) {
  await page.clock.install();
  await page.goto('/');
  await page.getByRole('button', {name: 'Press start'}).click();
  await page.getByRole('button', {name: 'Skip intro'}).click();
  await page.getByRole('button', {name, exact: true}).click();
  // Pause on the static roster so the captures use scene time on every runner.
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 600)));
}

async function launch(page: Page) {
  await page.clock.runFor(3160);
  await expect(page.locator('#race-signal')).toHaveText('3');
  await expect(page.locator('[data-cutscene]')).toHaveCount(0);
  await page.clock.runFor(3000);
  await expect(page.locator('#race-signal')).toHaveText('GO!');
  await expect(page.locator('[data-cutscene]')).toHaveCount(0);
}

for (const story of stories) {
  test(story.name + ' reveals a moving individual scene and gets a matching result', async ({page}, info) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await choose(page, story.name);
    const chosen = page.getByRole('button', {name: story.name, exact: true});
    const portrait = await chosen.locator('img').getAttribute('src');
    await expect(page.getByText(story.detail)).toHaveCount(0);
    await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
    await launch(page);
    await page.clock.runFor(1040);

    const stage = page.locator(`[data-cutscene="${story.id}"]`);
    await expect(stage).toHaveAttribute('data-shot', '0');
    await expect(page.locator('.broadcast-portrait img')).toHaveAttribute('src', portrait!);
    const sprites = await stage.locator('image').evaluateAll(images => Promise.all(images.map(async image => {
      const raster = new Image();
      raster.src = image.getAttribute('href')!;
      await raster.decode();
      return [image.getAttribute('data-sprite'), raster.naturalWidth, raster.naturalHeight];
    })));
    expect(sprites).toEqual((story.sprites ?? []).map(id => [id, 24, 24]));
    const motion = stage.locator(`[data-part="${story.motion}"]`);
    const punchline = stage.locator(`[data-part="${story.punch}"]`);
    const punchAttribute = story.punchAttribute ?? 'transform';
    const initialMotion = await motion.getAttribute('transform');
    const offstage = await punchline.getAttribute(punchAttribute);
    await checkLayers(stage, story.before);
    await noOverflow(page);

    let elapsed = 0;
    if (story.id === 'asaf') {
      const feed = stage.locator('[data-part="phone-feed"]');
      const thumb = stage.locator('[data-part="phone-thumb"]');
      const firstFeed = await feed.getAttribute('transform');
      const firstThumb = await thumb.getAttribute('transform');
      elapsed = 690;
      await page.clock.runFor(elapsed);
      await expect(feed).not.toHaveAttribute('transform', firstFeed!);
      await expect(thumb).not.toHaveAttribute('transform', firstThumb!);
      await expect(stage.locator('[data-part="phone"]')).toBeInViewport({ratio: 1});
      await evidence(page, info.project.name, '76-asaf-phone');
    }
    await page.clock.runFor(story.actionAt - elapsed);
    await expect(stage).toHaveAttribute('data-shot', story.actionShot);
    await expect(motion).not.toHaveAttribute('transform', initialMotion!);
    expect(Number(await stage.locator(`[data-part="${story.effect}"]`).getAttribute('opacity'))).toBeGreaterThan(.12);
    await evidence(page, info.project.name, story.captures[0]);

    elapsed = story.actionAt;
    if (story.id === 'naomi') {
      elapsed = 9900;
      await page.clock.runFor(elapsed - story.actionAt);
      await expect(stage.locator('[data-part="postcard"]')).toHaveAttribute('opacity', '1');
      await evidence(page, info.project.name, '75-naomi-postcard');
    }
    await page.clock.runFor(story.punchAt - elapsed);
    await expect(stage).toHaveAttribute('data-shot', story.punchShot);
    await expect(page.locator('#race-commentary')).toHaveText(story.caption);
    await expect(punchline).not.toHaveAttribute(punchAttribute, offstage!);
    await checkLayers(stage, story.after);
    await evidence(page, info.project.name, story.captures[1]);

    await page.clock.runFor(4200);
    await expect(page.getByRole('heading', {name: 'Race results'})).toBeVisible();
    await expect(page.getByRole('heading', {name: story.name, exact: true})).toBeVisible();
    await expect(page.locator('.finish-portrait img')).toHaveAttribute('src', portrait!);
    await expect(page.locator('.finish-status')).toHaveText(story.code);
    await expect(page.locator('.finish-status')).toHaveAttribute('data-outcome', story.code);
    await expect(page.getByText(story.detail, {exact: true})).toBeVisible();
    await evidence(page, info.project.name, story.captures[2]);
    await page.getByRole('button', {name: 'Select another racer'}).click({force: true});
    await expect(chosen).toBeFocused();
    expect(errors).toEqual([]);
  });
}

test('reduced-motion frames hold through the reveal and replay cancels without a stale result', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await choose(page, 'Asaf');
  await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
  await launch(page);
  await page.clock.runFor(1400);
  const stage = page.locator('[data-cutscene="asaf"]');
  await expect(stage).toHaveAttribute('data-shot', '0');
  const phoneFeed = stage.locator('[data-part="phone-feed"]');
  const stillFeed = await phoneFeed.getAttribute('transform');
  await page.clock.runFor(500);
  await expect(phoneFeed).toHaveAttribute('transform', stillFeed!);
  await page.clock.runFor(2950);
  await expect(stage).toHaveAttribute('data-shot', '1');
  const wave = stage.locator('[data-part="wave"]');
  const held = await wave.getAttribute('transform');
  await page.clock.runFor(500);
  await expect(wave).toHaveAttribute('transform', held!);
  await page.clock.runFor(5750);
  await expect(stage).toHaveAttribute('data-shot', '3');
  await expect(stage.locator('[data-part="horn"]')).toHaveAttribute('opacity', '1');
  await page.clock.runFor(3500);
  await expect(page.locator('.finish-status')).toHaveText('DNF');
  await page.getByRole('button', {name: 'Replay race'}).click({force: true});
  await launch(page);
  await page.clock.runFor(1090);
  await expect(stage).toHaveAttribute('data-shot', '0');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', {name: 'Asaf', exact: true})).toBeFocused();
  await page.clock.runFor(14500);
  await expect(page.getByRole('heading', {name: 'Select racer'})).toBeVisible();
  await expect(page.locator('[data-cutscene], .finish-status')).toHaveCount(0);
});

test('reduced-motion cockpit holds the shot and leaves the controls clear', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await choose(page, 'Chris');
  await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
  await launch(page);
  await page.clock.runFor(4550);
  const stage = page.locator('[data-cutscene="chris"]');
  const focus = stage.locator('[data-part="focus"]');
  const glasses = stage.locator('[data-part="spare-glasses"]');
  const blur = await focus.getAttribute('stdDeviation');
  const pose = await glasses.getAttribute('transform');
  await expect(stage).toHaveAttribute('data-shot', '1');
  await page.clock.runFor(720);
  await expect(glasses).toHaveAttribute('transform', pose!);
  await expect(focus).toHaveAttribute('stdDeviation', blur!);
  await expect(page.locator('#race-commentary')).toHaveCSS('filter', 'none');
  await expect(page.getByRole('button', {name: 'Return to racers'})).toHaveCSS('filter', 'none');
  await page.clock.runFor(6800);
  await expect(stage).toHaveAttribute('data-shot', '4');
  await checkLayers(stage, [['track-art', 'filter', 'none'], ['passenger', 'opacity', '1']]);
  await page.clock.runFor(4000);
  await expect(page.locator('.finish-detail')).toHaveText('Driver required.');
});

test('the garden holds reduced-motion shots and still silences the race notification', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await choose(page, 'Kaifa');
  await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
  await launch(page);
  await page.clock.runFor(4600);
  const stage = page.locator('[data-cutscene="kaifa"]');
  await expect(stage).toHaveAttribute('data-shot', '1');
  await checkLayers(stage, [['camera', 'transform', 'translate(-384 0)']]);
  const fountain = stage.locator('[data-part="fountain"]');
  const held = await fountain.getAttribute('transform');
  await page.clock.runFor(530);
  await expect(fountain).toHaveAttribute('transform', held!);

  await page.clock.runFor(5560);
  await expect(stage).toHaveAttribute('data-shot', '3');
  await checkLayers(stage, [['camera', 'transform', 'translate(-768 0)']]);
  expect(Number(await stage.locator('[data-part="phone-screen"]').getAttribute('opacity'))).toBeGreaterThan(.5);

  await page.clock.runFor(2800);
  await expect(stage).toHaveAttribute('data-shot', '5');
  await checkLayers(stage, [['phone-screen', 'opacity', '0'], ['birds', 'opacity', '1']]);
  await noOverflow(page);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', {name: 'Kaifa', exact: true})).toBeFocused();
  await page.clock.runFor(18000);
  await expect(page.locator('[data-cutscene], .finish-status')).toHaveCount(0);
});

test('the reduced-motion classroom holds the grid call and advances to the derivation', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await choose(page, 'Jances');
  await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
  await launch(page);
  await page.clock.runFor(6560);
  const stage = page.locator('[data-cutscene="jances"]');
  await expect(stage).toHaveAttribute('data-shot', '2');
  await checkLayers(stage, [['call-two', 'opacity', '1'], ['grid-call', 'opacity', '1']]);
  const gesture = stage.locator('[data-part="gesture"]');
  const still = await gesture.getAttribute('transform');
  await page.clock.runFor(700);
  await expect(gesture).toHaveAttribute('transform', still!);
  await checkLayers(stage, [['call-two', 'opacity', '1'], ['call-one', 'opacity', '0']]);

  await page.clock.runFor(8570);
  await expect(stage).toHaveAttribute('data-shot', '4');
  await checkLayers(stage, [['grid-call', 'opacity', '0'], ['motion-equation', 'opacity', '1']]);
  await noOverflow(page);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', {name: 'Jances', exact: true})).toBeFocused();
  await page.clock.runFor(18000);
  await expect(page.locator('[data-cutscene], .finish-status')).toHaveCount(0);
});

test('Rachel G’s running frames hold with reduced motion, and cancelling a replay clears the scene', async ({page}, info) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await choose(page, 'Rachel G');
  await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
  await launch(page);
  await page.clock.runFor(1040);
  const stage = page.locator('[data-cutscene="rachel-g"]');
  await expect(stage).toHaveAttribute('data-shot', '0');
  await checkLayers(stage, [['open-door', 'opacity', '1'], ['runner', 'opacity', '1']]);
  await page.clock.runFor(4800);
  await expect(stage).toHaveAttribute('data-shot', '2');
  const stride = stage.locator('[data-part="leg-left"]');
  const pose = await stride.getAttribute('transform');
  await page.clock.runFor(800);
  await expect(stride).toHaveAttribute('transform', pose!);
  await page.clock.runFor(1800);
  await expect(stage).toHaveAttribute('data-shot', '3');
  await checkLayers(stage, [['finish-line', 'opacity', '1'], ['lap-record', 'opacity', '1']]);
  await evidence(page, info.project.name, '74-rachel-g-on-foot-finish');
  await page.clock.runFor(6500);
  await expect(page.locator('.finish-status')).toHaveText('1ST PLACE');
  await expect(page.getByRole('button', {name: 'Select another racer'})).toBeFocused();

  await page.getByRole('button', {name: 'Replay race'}).click({force: true});
  await launch(page);
  await page.clock.runFor(1040);
  await expect(stage).toHaveAttribute('data-shot', '0');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', {name: 'Rachel G', exact: true})).toBeFocused();
  await page.clock.runFor(17000);
  await expect(page.locator('[data-cutscene], .finish-status')).toHaveCount(0);
});

test('John’s reduced-motion wash stays inside the feed, then cuts to orbit', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await choose(page, 'John');
  await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
  await launch(page);
  await page.clock.runFor(9870);
  const stage = page.locator('[data-cutscene="john"]');
  await expect(stage).toHaveAttribute('data-shot', '3');
  await checkLayers(stage, [['orange-wash', 'opacity', '1']]);
  await expect(page.getByRole('button', {name: 'Return to racers'})).toBeVisible();
  await expect(page.locator('#race-commentary')).toHaveCSS('opacity', '1');
  await page.clock.runFor(1000);
  await checkLayers(stage, [['orange-wash', 'opacity', '1']]);
  await page.clock.runFor(2550);
  await expect(stage).toHaveAttribute('data-shot', '4');
  await checkLayers(stage, [['orbital-spot', 'opacity', '1']]);
  await expect(stage.locator('[data-part="orange-wash"]')).not.toBeVisible();
  await noOverflow(page);
  await page.clock.runFor(4200);
  await expect(page.locator('.finish-status')).toHaveText('RACE SUSPENDED');
});
