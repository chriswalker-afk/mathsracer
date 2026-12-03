import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { confirmRacer, recordScratch, resultJingle, selectionTick, titleMusic } from '../../src/music.ts';
import { evidence } from './evidence.ts';

const button = (page: Page, name: string) => page.getByRole('button', {name, exact: true});
const layer = (page: Page, name: string) => page.locator(`[data-cutscene] [data-part="${name}"]`);

async function openRoster(page: Page) {
  await button(page, 'Press start').click({force: true});
  await button(page, 'Skip intro').click({force: true});
}

async function startRace(page: Page, id: string, early = false) {
  await button(page, 'Confirm racer').click({force: true});
  await page.clock.fastForward(3180);
  if (!early) {
    await page.clock.fastForward(3090);
    await page.clock.fastForward(1110);
  }
  await expect(page.locator(`[data-cutscene="${id}"]`)).toBeVisible();
}

type Note = {tone: number; wave: string; stopped: boolean};
type ProbedWindow = Window & {arcadeNotes: Note[]};

test('the score opts in, cuts on the reveal, and plays distinct failure and victory phrases', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.addInitScript(() => {
    const notes: Note[] = (window as ProbedWindow).arcadeNotes = [];
    const oscillator = AudioContext.prototype.createOscillator;
    AudioContext.prototype.createOscillator = function () {
      const source = oscillator.call(this);
      const set = source.frequency.setValueAtTime.bind(source.frequency);
      const start = source.start.bind(source);
      const stop = source.stop.bind(source);
      const note = {tone: 0, wave: '', stopped: false};
      source.frequency.setValueAtTime = (value, at) => {
        note.tone = value;
        return set(value, at);
      };
      source.start = (at?: number) => {
        note.wave = source.type;
        notes.push(note);
        start(at);
      };
      source.stop = (at?: number) => {
        if (at === undefined) note.stopped = true;
        stop(at);
      };
      return source;
    };
  });
  const notes = () => page.evaluate(() => (window as ProbedWindow).arcadeNotes);
  await page.clock.install();
  await page.goto('/');
  await expect(page.getByRole('switch', {name: 'Reduced motion'})).toHaveAttribute('aria-checked', 'true');
  expect(await notes()).toEqual([]);
  await page.getByRole('switch', {name: 'Sound'}).click();
  const titleLead = titleMusic.cues.find(cue => cue.at === 0 && cue.wave === 'square')!;
  await expect.poll(async () => (await notes()).some(note => note.tone === titleLead.tone && note.wave === titleLead.wave)).toBe(true);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', {configurable: true, value: true});
    document.dispatchEvent(new Event('visibilitychange'));
  });
  const hidden = await notes();
  expect(hidden.some(note => note.stopped)).toBe(true);
  await page.clock.runFor(240);
  expect((await notes()).length).toBe(hidden.length);
  await page.evaluate(() => {
    Reflect.deleteProperty(document, 'hidden');
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect.poll(async () => (await notes()).length).toBeGreaterThan(hidden.length);

  await openRoster(page);
  await button(page, 'Asaf').click();
  await expect.poll(async () => (await notes()).some(note => note.tone === selectionTick.tone)).toBe(true);
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 600)));
  const confirmations = (await notes()).length;
  await startRace(page, 'asaf');
  for (const cue of confirmRacer) expect((await notes()).slice(confirmations).some(note => note.tone === cue.tone)).toBe(true);
  const scratchTone = recordScratch[1].tone;
  await page.clock.runFor(2920);
  expect((await notes()).some(note => note.tone === scratchTone)).toBe(false);
  await page.clock.runFor(350);
  await expect(page.locator('#race-commentary')).toHaveText('That is a lot of water.');
  expect((await notes()).filter(note => note.tone === scratchTone)).toHaveLength(1);

  const beforeFailure = (await notes()).length;
  await page.clock.fastForward(10000);
  await expect(page.locator('.finish-status')).toHaveText('DNF');
  expect((await notes()).slice(beforeFailure).map(note => note.tone)).toEqual(resultJingle('DNF').map(cue => cue.tone));
  const afterFailure = (await notes()).length;
  await button(page, 'Standings').click({force: true});
  await button(page, 'Back to result').click({force: true});
  expect((await notes()).length).toBe(afterFailure);

  await button(page, 'Select another racer').click({force: true});
  await button(page, 'Rachel G').click({force: true});
  await startRace(page, 'rachel-g', true);
  const beforeVictory = (await notes()).length;
  await page.clock.fastForward(15520);
  await expect(page.locator('.finish-status')).toHaveText('1ST PLACE');
  expect((await notes()).slice(beforeVictory).map(note => note.tone)).toEqual(resultJingle('1ST PLACE').map(cue => cue.tone));
  expect((await notes()).filter(note => note.tone === scratchTone)).toHaveLength(1);
});

test('the empty parking gap, stuck costume, and spill hold before their punchlines', async ({page}, info) => {
  await page.clock.install();
  await page.goto('/');
  await openRoster(page);
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 600)));

  await button(page, 'Adey').click({force: true});
  await startRace(page, 'adey');
  await page.clock.fastForward(9340);
  await expect(page.locator('#race-commentary')).toHaveText('There’s one space left.');
  await expect(layer(page, 'brake-lights')).toHaveAttribute('opacity', '1');
  await expect(layer(page, 'parking-sensors')).toHaveAttribute('opacity', '0');
  await expect(layer(page, 'scooter')).toHaveAttribute('opacity', '0');
  await evidence(page, info.project.name, '68-adey-last-space');
  await page.clock.fastForward(1990);
  await expect(layer(page, 'scooter')).toHaveAttribute('opacity', '1');

  await button(page, 'Return to racers').click({force: true});
  await button(page, 'Ed').click({force: true});
  await startRace(page, 'ed');
  await page.clock.fastForward(11510);
  await expect(layer(page, 'caught-tail')).toHaveAttribute('opacity', '1');
  await expect(layer(page, 'escaping-air')).toHaveAttribute('opacity', '0');
  const costume = layer(page, 'costume');
  const hold = await costume.getAttribute('transform');
  await page.clock.fastForward(270);
  await expect(costume).toHaveAttribute('transform', hold!);
  await evidence(page, info.project.name, '69-ed-puncture-pause');
  await page.clock.fastForward(700);
  await expect(costume).not.toHaveAttribute('transform', hold!);

  await button(page, 'Return to racers').click({force: true});
  await button(page, 'Paul G').click({force: true});
  await startRace(page, 'paul-g');
  await page.clock.fastForward(12080);
  await expect(layer(page, 'spill')).toHaveAttribute('opacity', '1');
  await expect(layer(page, 'sauce-stream')).toHaveAttribute('opacity', '0');
  await expect(layer(page, 'barrier')).toHaveAttribute('opacity', '0');
  await evidence(page, info.project.name, '70-paul-g-spill-pause');
  await page.clock.fastForward(2840);
  await expect(layer(page, 'barrier')).toHaveAttribute('opacity', '1');
});
