import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { evidence, noOverflow } from './evidence.ts';

const stories = [
  {
    id: 'adey', name: 'Adey', code: 'DNF', detail: 'Still attempting to leave the car park.',
    actionAt: 6540, actionShot: '2', motion: 'left-car', effect: 'parking-sensors',
    punchAt: 11090, punch: 'scooter', caption: 'A scooter takes the last space.',
    captures: ['18-adey-boxed-in', '19-adey-scooter', '20-adey-result'],
  },
  {
    id: 'asaf', name: 'Asaf', code: 'DNF', detail: 'Vehicle reclassified as an aquarium.',
    actionAt: 4130, actionShot: '1', motion: 'door', effect: 'wave',
    punchAt: 10490, punch: 'gecko-driver', caption: 'The new driver found the horn.',
    captures: ['21-asaf-wave', '22-asaf-gecko', '23-asaf-result'],
  },
  {
    id: 'phil', name: 'Phil', code: 'DNS', detail: 'Estimated arrival: eventually.',
    actionAt: 6930, actionShot: '1', motion: 'minute-hand', effect: 'night',
    punchAt: 11790, punch: 'caretaker', caption: 'And that’s the lights off.',
    captures: ['24-phil-timelapse', '25-phil-blackout', '26-phil-result'],
  },
] as const;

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
    const motion = stage.locator(`[data-part="${story.motion}"]`);
    const punchline = stage.locator(`[data-part="${story.punch}"]`);
    const initialMotion = await motion.getAttribute('transform');
    const offstage = await punchline.getAttribute('transform');
    if (story.id === 'adey') await expect(punchline).toHaveAttribute('opacity', '0');
    await noOverflow(page);

    await page.clock.runFor(story.actionAt);
    await expect(stage).toHaveAttribute('data-shot', story.actionShot);
    await expect(motion).not.toHaveAttribute('transform', initialMotion!);
    expect(Number(await stage.locator(`[data-part="${story.effect}"]`).getAttribute('opacity'))).toBeGreaterThan(.12);
    await evidence(page, info.project.name, story.captures[0]);

    await page.clock.runFor(story.punchAt - story.actionAt);
    await expect(stage).toHaveAttribute('data-shot', '3');
    await expect(page.locator('#race-commentary')).toHaveText(story.caption);
    await expect(punchline).not.toHaveAttribute('transform', offstage!);
    if (story.id === 'asaf') await expect(stage.locator('[data-part="horn"]')).toHaveAttribute('opacity', '1');
    if (story.id === 'adey') await expect(punchline).toHaveAttribute('opacity', '1');
    if (story.id === 'phil') await expect(stage.locator('[data-part="blackout"]')).toHaveAttribute('opacity', '0.29');
    await evidence(page, info.project.name, story.captures[1]);

    await page.clock.runFor(4200);
    await expect(page.getByRole('heading', {name: 'Race results'})).toBeVisible();
    await expect(page.getByRole('heading', {name: story.name, exact: true})).toBeVisible();
    await expect(page.locator('.finish-portrait img')).toHaveAttribute('src', portrait!);
    await expect(page.locator('.finish-status')).toHaveText(story.code);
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
  await page.clock.runFor(4850);
  const stage = page.locator('[data-cutscene="asaf"]');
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
