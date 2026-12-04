import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { ENDING_KEY_PREFIX, requiredEndings } from '../../src/championship.ts';
import { sceneForRacer } from '../../src/scenes/index.ts';
import { evidence, noOverflow } from './evidence.ts';

const standings = (page: Page) => page.getByRole('heading', {name: 'Championship standings'});
const endings = (page: Page) => page.locator('[data-ending]');
const ceremony = (page: Page) => page.getByRole('button', {name: 'Watch awards ceremony'});

async function begin(page: Page) {
  await page.clock.install();
  await page.goto('/');
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 600)));
}

async function openStandings(page: Page) {
  await page.getByRole('button', {name: /^(Championship standings|Standings)$/}).click({force: true});
  await expect(standings(page)).toBeVisible();
}

async function selectRacer(page: Page, id: string) {
  await page.locator(`[data-racer="${id}"]`).click({force: true});
  await page.getByRole('button', {name: 'Confirm racer'}).click({force: true});
}

async function showScene(page: Page, id: string) {
  const scene = sceneForRacer(id);
  await page.clock.fastForward(3180);
  await page.clock.fastForward(3090);
  if (scene) await page.clock.fastForward(1110);
  if (scene) await expect(page.locator(`[data-cutscene="${id}"]`)).toBeVisible();
}

async function finishRace(page: Page, id: string) {
  await showScene(page, id);
  await page.clock.fastForward((sceneForRacer(id)?.duration ?? 4200) + 90);
  await expect(page.getByRole('heading', {name: 'Race results'})).toBeVisible();
}

async function progress(page: Page, total: number, recorded = total) {
  await expect(page.locator('#ending-progress')).toHaveJSProperty('value', total);
  await expect(endings(page)).toHaveCount(recorded);
}

test('standings collect unique race results and restore the lap record after reload', async ({page}, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await begin(page);
  await openStandings(page);
  await progress(page, 0);
  await expect(page.getByText('Still attempting to leave the car park.')).toHaveCount(0);
  await expect(ceremony(page)).toHaveCount(0);
  await evidence(page, info.project.name, '63-standings-empty');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', {name: 'Championship standings'})).toBeFocused();
  await page.keyboard.press('Enter');
  await page.getByRole('button', {name: 'Select racer', exact: true}).click({force: true});
  await selectRacer(page, 'adey');
  await finishRace(page, 'adey');
  await openStandings(page);
  await progress(page, 1);
  await expect(endings(page).first()).toContainText('Still attempting to leave the car park.');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', {name: 'Standings', exact: true})).toBeFocused();
  await page.getByRole('button', {name: 'Replay race'}).click({force: true});
  await finishRace(page, 'adey');
  await openStandings(page);
  await progress(page, 1);
  await page.getByRole('button', {name: 'Select racer', exact: true}).click({force: true});
  await selectRacer(page, 'rachel-g');
  await finishRace(page, 'rachel-g');
  await openStandings(page);
  await progress(page, 2);
  await expect(endings(page).first()).toHaveAttribute('data-ending', 'rachel-g');
  await expect(endings(page).first().locator('.standing-rank')).toHaveText('1');
  await expect(endings(page).first()).toContainText('00:00.004');
  await expect(page.getByRole('region', {name: 'Endings to find'}).getByText('Rachel G', {exact: true})).toHaveCount(0);
  await evidence(page, info.project.name, '64-standings-partial');

  await page.reload();
  await openStandings(page);
  await progress(page, 2);
  await expect(endings(page).first()).toContainText('00:00.004');
  await expect(page.getByRole('button', {name: 'Back to title'})).toBeVisible();
  expect(errors).toEqual([]);
});

test('the fifteenth discovered ending unlocks the solo podium and final announcement', async ({page}, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await begin(page);
  await openStandings(page);
  await page.getByRole('button', {name: 'Select racer', exact: true}).click({force: true});
  const last = 'rachel-g';
  const earlier = requiredEndings.filter(({racer}) => racer.id !== last);
  for (const [index, {racer}] of earlier.entries()) {
    await selectRacer(page, racer.id);
    await finishRace(page, racer.id);
    if (index === 7) {
      await openStandings(page);
      await progress(page, 8);
      await noOverflow(page);
      await page.getByRole('button', {name: 'Back to result'}).click({force: true});
    }
    await page.getByRole('button', {name: 'Select another racer'}).click({force: true});
  }
  // Reach the last result through the normal title and collection controls.
  await page.keyboard.press('Escape');
  await openStandings(page);
  await progress(page, 14);
  await noOverflow(page);
  await expect(ceremony(page)).toHaveCount(0);
  await expect(page.getByRole('region', {name: 'Endings to find'}).getByText('Rachel G', {exact: true})).toBeVisible();
  await page.getByRole('button', {name: 'Select racer', exact: true}).click({force: true});
  await selectRacer(page, last);
  await finishRace(page, last);
  await openStandings(page);
  await progress(page, 15);
  await expect(page.getByRole('region', {name: 'Endings to find'})).toHaveCount(0);
  await evidence(page, info.project.name, '65-standings-complete');
  if (info.project.name === '390x844') {
    await expect(endings(page).nth(5)).toBeInViewport({ratio: 0.95});
  }
  const results = page.getByRole('region', {name: 'Recorded results'});
  await results.focus();
  await page.keyboard.press('End');
  await expect.poll(() => results.evaluate(element => element.scrollTop)).toBeGreaterThan(0);

  await ceremony(page).click({force: true});
  const stage = page.locator('[data-cutscene="ceremony"]');
  const winner = stage.locator('[data-part="solo-winner"]');
  const caption = page.locator('#race-commentary');
  await expect(winner).toHaveAttribute('opacity', '0');
  await page.clock.fastForward(3480);
  await expect(winner).toHaveAttribute('opacity', '1');
  await expect(stage.locator('image')).toHaveAttribute('data-sprite', 'rachel-g');
  await expect(caption).toHaveText('Please welcome your champion.');
  await evidence(page, info.project.name, '66-awards-podium');
  const podiumTop = await stage.evaluate(art => art.getBoundingClientRect().top);
  await page.clock.fastForward(3900);
  const final = 'After an exhaustive championship featuring fifteen entrants, we are delighted to confirm that one participant has successfully operated a motor vehicle.';
  await expect(caption).toHaveText(final);
  expect(await stage.evaluate(art => art.getBoundingClientRect().top)).toBeCloseTo(podiumTop, 0);
  await evidence(page, info.project.name, '67-awards-announcement');
  await page.clock.fastForward(20000);
  await expect(caption).toHaveText(final);
  await page.keyboard.press('Escape');
  await expect(ceremony(page)).toBeFocused();
  await page.getByRole('button', {name: 'Back to result'}).click({force: true});
  await expect(page.getByRole('heading', {name: 'Rachel G', exact: true})).toBeVisible();
  expect(errors).toEqual([]);
});

test('both bonus endings record results without advancing the awards, even with storage blocked', async ({page}) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = function () { throw Error('storage denied'); };
    Storage.prototype.setItem = function () { throw Error('storage denied'); };
  });
  await begin(page);
  await openStandings(page);
  await page.getByRole('button', {name: 'Select racer', exact: true}).click({force: true});
  await selectRacer(page, 'adey');
  await showScene(page, 'adey');
  await page.keyboard.press('Escape');
  await page.clock.fastForward(20000);
  await expect(page.locator('[data-racer="adey"]')).toBeFocused();
  await selectRacer(page, 'stephen');
  await finishRace(page, 'stephen');
  await openStandings(page);
  await progress(page, 0, 1);
  await expect(page.locator('[data-ending="stephen"] [data-outcome="DNF"]')).toHaveText('DNF');
  await page.getByRole('button', {name: 'Select racer', exact: true}).click({force: true});
  await selectRacer(page, 'jabrane');
  await finishRace(page, 'jabrane');
  await openStandings(page);
  await progress(page, 0, 2);
  await expect(page.locator('[data-ending="jabrane"] [data-outcome="DNS"]')).toHaveText('DNS');
  await page.getByRole('button', {name: 'Select racer', exact: true}).click({force: true});
  await selectRacer(page, 'asaf');
  await finishRace(page, 'asaf');
  await openStandings(page);
  await progress(page, 1, 3);
  await expect(endings(page).first()).toHaveAttribute('data-ending', 'asaf');
});

test('the unlocked ceremony holds reduced-motion poses and replays cleanly after cancellation', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.addInitScript(keys => keys.forEach(key => localStorage.setItem(key, '1')),
    requiredEndings.map(({racer}) => ENDING_KEY_PREFIX + racer.id));
  await begin(page);
  await openStandings(page);
  await ceremony(page).click({force: true});
  const stage = page.locator('[data-cutscene="ceremony"]');
  const camera = stage.locator('[data-part="ceremony-camera"]');
  const pose = await camera.getAttribute('transform');
  await page.clock.runFor(1400);
  await expect(camera).toHaveAttribute('transform', pose!);
  await page.clock.runFor(1700);
  await expect(stage).toHaveAttribute('data-shot', '1');
  await expect(stage.locator('[data-part="solo-winner"]')).toHaveAttribute('opacity', '1');
  await noOverflow(page);
  await page.keyboard.press('Escape');
  await expect(ceremony(page)).toBeFocused();
  await page.clock.fastForward(16000);
  await expect(stage).toHaveCount(0);
  await ceremony(page).click({force: true});
  await expect(stage).toHaveAttribute('data-shot', '0');
  await expect(page.getByRole('switch', {name: 'Reduced motion'})).toHaveAttribute('aria-checked', 'true');
});
