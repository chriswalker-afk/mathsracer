import { expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

export async function noOverflow(page: Page) {
 const bounds = await page.evaluate(() => {
  const visible = [...document.querySelectorAll('button,.profile,.race-window,.race-commentary,.finish-board,h1,header,footer')];
  const bad = visible.filter(el => {
   const r = el.getBoundingClientRect();
   return r.width <= 0 || r.height <= 0 || r.left < -.5 || r.right > innerWidth + .5 || r.top < -.5 || r.bottom > innerHeight + .5;
  }).map(el => el.textContent?.trim().slice(0, 60));
  return {bad, width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight, innerWidth, innerHeight};
 });
 expect(bounds.bad).toEqual([]);
 expect(bounds.width).toBeLessThanOrEqual(bounds.innerWidth);
 expect(bounds.height).toBeLessThanOrEqual(bounds.innerHeight);
}

export async function evidence(page: Page, project: string, name: string) {
 await noOverflow(page);
 const unobstructed = await page.evaluate(() => {
  const feed = document.querySelector('.race-feed');
  if (!feed) return true;
  const bounds = feed.getBoundingClientRect();
  const caption = document.querySelector('#race-commentary')?.getBoundingClientRect();
  if (caption && caption.width && caption.height && caption.left < bounds.right && caption.right > bounds.left
   && caption.top < bounds.bottom && caption.bottom > bounds.top) return false;
  const car = feed.querySelector('[data-layer="car-blue"]');
  if (!car) return true;
  const selected = car.getBoundingClientRect();
  const fullyInFrame = selected.left >= bounds.left - .5 && selected.right <= bounds.right + .5
   && selected.top >= bounds.top - .5 && selected.bottom <= bounds.bottom + .5;
  const signal = feed.querySelector('.starting-signal:not([hidden])')?.getBoundingClientRect();
  const cars = [...feed.querySelectorAll('[data-layer^="car-"]')].map(other => other.getBoundingClientRect());
  return fullyInFrame && (!signal || cars.every(other => other.top >= signal.bottom
   || other.bottom <= signal.top || other.right <= signal.left || other.left >= signal.right));
 });
 expect(unobstructed).toBe(true);
 const folder = 'evidence/' + project;
 await mkdir(folder, {recursive: true});
 await page.screenshot({path: folder + '/' + name + '.png', animations: 'disabled'});
}
