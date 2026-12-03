import {test,expect} from '@playwright/test';
import type {Page} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
const screen=(page:Page,name:string)=>page.locator('[data-screen="'+name+'"]');
async function capture(page:Page,project:string,name:string){
 const layout=await page.evaluate(()=>{
  const bounds=[...document.querySelectorAll('button,header,footer,.arcade-copy,.attract-window,.opening-art,.opening-commentary,.opening-heading')].map(el=>el.getBoundingClientRect());
  return {ok:bounds.every(r=>r.width>0&&r.height>0&&r.left>=-.5&&r.right<=innerWidth+.5&&r.top>=-.5&&r.bottom<=innerHeight+.5),width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,vw:innerWidth,vh:innerHeight};
 });
 expect(layout.ok).toBe(true);expect(layout.width).toBeLessThanOrEqual(layout.vw);expect(layout.height).toBeLessThanOrEqual(layout.vh);
 const folder='evidence/'+project;await mkdir(folder,{recursive:true});await page.screenshot({path:folder+'/'+name+'.png',animations:'disabled'});
}
test('attract animation, three opening beats and automatic transition',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');await expect(screen(page,'title')).toBeVisible();
 const car=page.locator('[data-layer="car-blue"]'),start=await car.getAttribute('transform');await expect.poll(()=>car.getAttribute('transform')).not.toBe(start);
 await expect(page.locator('#highlight')).toHaveText('3-LAP GRAND PRIX',{timeout:4500});await capture(page,info.project.name,'07-attract-highlight');
 await page.getByRole('button',{name:'Press start'}).click();await expect(screen(page,'opening')).toBeVisible();
 await expect(page.locator('#opening-beat')).toHaveText('WELCOME TO BANDAR CIRCUIT');await capture(page,info.project.name,'08-opening-establishing');
 await expect(page.locator('#opening-beat')).toHaveText('THE GRANDSTANDS ARE READY');await expect(page.locator('.circuit-art')).toHaveAttribute('data-shot','1');await capture(page,info.project.name,'09-opening-pan');
 await expect(page.locator('#opening-beat')).toHaveText('DRIVERS, TAKE YOUR PLACES');await expect(page.locator('.circuit-art')).toHaveAttribute('data-shot','2');await capture(page,info.project.name,'10-opening-grid');
 await expect(screen(page,'select')).toBeVisible();await expect(page.getByRole('button',{name:'Chris',exact:true})).toBeFocused();expect(errors).toEqual([]);
});
test('reduced motion, skip, keyboard cancel and replay without stale callback',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const car=page.locator('[data-layer="car-blue"]');const initial=await car.getAttribute('transform');await page.waitForTimeout(450);await expect(car).toHaveAttribute('transform',initial!);
 await page.getByRole('button',{name:'Press start'}).focus();await page.keyboard.press('Enter');await expect(screen(page,'opening')).toBeVisible();
 await page.keyboard.press('Escape');await expect(screen(page,'title')).toBeVisible();await page.waitForTimeout(4000);await expect(screen(page,'title')).toBeVisible();
 await page.getByRole('button',{name:'Press start'}).click();await expect(screen(page,'opening')).toBeVisible();
 const first=await page.locator('[data-layer="car-blue"]').getAttribute('transform');await page.waitForTimeout(200);await expect(page.locator('[data-layer="car-blue"]')).toHaveAttribute('transform',first!);
 await page.getByRole('button',{name:'Skip intro'}).click();await expect(screen(page,'select')).toBeVisible();await page.waitForTimeout(3900);await expect(screen(page,'select')).toBeVisible();
 await page.getByRole('button',{name:'Back',exact:true}).click();await expect(screen(page,'title')).toBeVisible();await expect(page.getByRole('button',{name:'Press start'})).toBeFocused();
});
test('sound opt-in, opening cues, mute and cleanup',async({page})=>{
 await page.addInitScript(()=>{
  const w=window as unknown as {noteCount:number;stopCount:number};w.noteCount=0;w.stopCount=0;
  const create=AudioContext.prototype.createOscillator;
  AudioContext.prototype.createOscillator=function(){w.noteCount++;const o=create.call(this);const stop=o.stop.bind(o);o.stop=function(when?:number){w.stopCount++;return stop(when);};return o;};
 });
 const counts=()=>page.evaluate(()=>({notes:(window as any).noteCount,stops:(window as any).stopCount}));
 await page.goto('/');await page.waitForTimeout(300);expect((await counts()).notes).toBe(0);
 await page.getByRole('button',{name:'Sound: Off'}).click();
 await page.getByRole('button',{name:'Press start'}).click();await expect(screen(page,'opening')).toBeVisible();
 await expect.poll(async()=>(await counts()).notes,{timeout:2200}).toBeGreaterThan(0);
 await page.getByRole('button',{name:'Sound: On'}).click();const muted=(await counts()).notes;await page.waitForTimeout(500);expect((await counts()).notes).toBe(muted);
 await page.getByRole('button',{name:'Back to title'}).click();await expect(screen(page,'title')).toBeVisible();await page.waitForTimeout(500);expect((await counts()).notes).toBe(muted);expect((await counts()).stops).toBeGreaterThanOrEqual(muted);
});
