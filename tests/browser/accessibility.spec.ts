import { expect, test } from '@playwright/test';

test('keyboard focus, pause and readable results at 320 CSS pixels', async ({page}) => {
  await page.setViewportSize({width: 320, height: 256});
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.clock.install();
  await page.goto('/');

  const status = page.getByRole('status');
  const button = (name: string) => page.getByRole('button', {name, exact: true});
  const press = (key: string) => page.keyboard.press(key);
  const pause = button('Pause');
  const resume = button('Resume');
  const skip = button('Skip intro');
  const leaveRace = button('Return to racers');
  const motion = page.getByRole('switch', {name: 'Reduced motion'});
  const sound = page.getByRole('switch', {name: 'Sound'});
  await expect(motion).toHaveAttribute('aria-checked', 'true');
  await expect(sound).toHaveAttribute('aria-checked', 'false');

  await press('Tab');
  await expect(button('Press start')).toBeFocused();
  await press('Enter');
  await expect(status).toHaveText('WELCOME TO BANDAR CIRCUIT');
  await press('Tab');
  await press('Tab');
  await expect(pause).toBeFocused();
  await press('Space');
  await expect(resume).toBeFocused();
  await expect(status).toHaveText('Playback paused.');
  await page.clock.fastForward(10000);
  await expect(skip).toBeVisible();
  await press('Tab');
  await expect(skip).toBeFocused();
  await press('Enter');

  await expect(button('Chris')).toBeFocused();
  await press('End');
  await expect(button('Jabrane')).toBeFocused();
  await expect(button('Jabrane')).toBeInViewport();
  const nameLines = await button('Jabrane').locator('.racer-name').evaluate(name => {
    const range = document.createRange();
    range.selectNodeContents(name);
    return range.getClientRects().length;
  });
  expect(nameLines).toBe(1);
  await press('Home');
  await press('ArrowRight');
  await expect(button('Asaf')).toBeFocused();
  await expect(button('Asaf')).toBeInViewport();
  await press('Tab');
  await press('Tab');
  await expect(button('Confirm racer')).toBeFocused();
  await press('Enter');

  await press('Tab');
  await expect(leaveRace).toBeFocused();
  await page.clock.fastForward(3250);
  await expect(status).toHaveText('Countdown: 3');
  await expect(leaveRace).toBeFocused();
  await expect(leaveRace).toBeInViewport();
  await press('Tab');
  await expect(pause).toBeFocused();
  await press('Space');
  await page.clock.fastForward(10000);
  await expect(page.locator('#race-signal')).toHaveText('3');
  await press('Space');
  await expect(pause).toBeFocused();
  await page.clock.fastForward(1150);
  await expect(status).toHaveText('Countdown: 2');
  await page.clock.fastForward(2200);
  await page.clock.fastForward(1150);
  await expect(status).toHaveText('Asaf is busy on his phone.');
  await page.clock.fastForward(13000);
  await expect(status).toContainText('Asaf. Did not finish.');
  await expect(button('Select another racer')).toBeFocused();

  const recap = page.locator('.race-recap');
  await expect(recap).not.toHaveAttribute('open');
  for (let i = 0; i < 4; i++) await press('Tab');
  await expect(recap.locator('summary')).toBeFocused();
  await press('Enter');
  await expect(recap.getByText(/He lifts the phone above the wave/)).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
