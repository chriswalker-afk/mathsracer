import {test,expect} from '@playwright/test';
import type {Page} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
async function noOverflow(page:Page){
 const result=await page.evaluate(()=>{
  const v={width:innerWidth,height:innerHeight};const bad=[...document.querySelectorAll<HTMLElement>('button,.profile,.scene-stage,h1,header,footer')].filter(el=>{const r=el.getBoundingClientRect();return r.width===0||r.height===0||r.left<-.5||r.right>v.width+.5||r.top<-.5||r.bottom>v.height+.5;}).map(el=>el.textContent?.trim().slice(0,60));
  return {width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,v,bad};
 });
 expect(result.bad).toEqual([]);expect(result.width).toBeLessThanOrEqual(result.v.width);expect(result.height).toBeLessThanOrEqual(result.v.height);
}
const screen=(page:Page,name:string)=>page.locator('[data-screen="'+name+'"]');
async function evidence(page:Page,project:string,name:string){await noOverflow(page);const unobstructed=await page.evaluate(()=>{const car=document.querySelector('.scene-stage #car'),caption=document.querySelector('.scene-stage #beat');if(!car||!caption)return true;const a=car.getBoundingClientRect(),b=caption.getBoundingClientRect();return a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom;});expect(unobstructed).toBe(true);const folder='evidence/'+project;await mkdir(folder,{recursive:true});await page.screenshot({path:folder+'/'+name+'.png',animations:'disabled'});}
test('complete neutral cinematic and seven actual screen captures',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');await expect(screen(page,'title')).toBeVisible();await evidence(page,info.project.name,'01-title');
 await page.getByRole('button',{name:'Press start'}).click();await expect(screen(page,'select')).toBeVisible();await expect(page.locator('[data-racer]')).toHaveCount(16);
 await page.getByRole('button',{name:'Stephen',exact:true}).click();await expect(page.getByRole('heading',{name:'Stephen',exact:true})).toBeVisible();await evidence(page,info.project.name,'02-selection');
 await page.getByRole('button',{name:'Confirm racer'}).click();await expect(screen(page,'intro')).toBeVisible();await evidence(page,info.project.name,'03-intro');
 await expect(screen(page,'countdown')).toBeVisible({timeout:5000});await evidence(page,info.project.name,'04-countdown');
 await expect(screen(page,'scene')).toBeVisible({timeout:5000});const car=page.locator('.scene-stage #car');const initial=await car.getAttribute('transform');await evidence(page,info.project.name,'05-scene');await expect(page.getByText('Trackside pass',{exact:true})).toBeVisible({timeout:3000});await expect.poll(()=>car.getAttribute('transform')).not.toBe(initial);await evidence(page,info.project.name,'05b-scene-cut');
 await expect(screen(page,'result')).toBeVisible({timeout:6000});await expect(page.getByText('Neutral scene completed for Stephen.')).toBeVisible();await evidence(page,info.project.name,'06-result');
 await page.getByRole('button',{name:'Select another racer'}).click();await expect(screen(page,'select')).toBeVisible();await expect(page.getByRole('button',{name:'Stephen',exact:true})).toHaveAttribute('aria-pressed','true');expect(errors).toEqual([]);
});
test('keyboard roster, preferences, cancellation and replay',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Press start'}).click();const selected=page.getByRole('button',{name:'Chris',exact:true});await expect(selected).toBeFocused();await page.keyboard.press('ArrowRight');await expect(page.getByRole('button',{name:'Asaf',exact:true})).toBeFocused();await page.keyboard.press('End');await expect(page.getByRole('button',{name:'Stephen',exact:true})).toBeFocused();await page.keyboard.press('Home');await expect(selected).toBeFocused();
 await page.getByRole('button',{name:'Motion: Full'}).click();await page.getByRole('button',{name:'CRT: Off'}).click();await page.getByRole('button',{name:'Sound: Off'}).click();await expect(page.getByRole('button',{name:'Sound: On'})).toHaveAttribute('aria-pressed','false');await page.getByRole('button',{name:'Sound: On'}).click();
 await page.getByRole('button',{name:'Confirm racer'}).click();await expect(screen(page,'intro')).toBeVisible();await page.keyboard.press('Escape');await expect(screen(page,'select')).toBeVisible();await page.waitForTimeout(3000);await expect(screen(page,'select')).toBeVisible();
 await page.getByRole('button',{name:'Confirm racer'}).click();await expect(screen(page,'result')).toBeVisible({timeout:12000});await page.getByRole('button',{name:'Replay rehearsal'}).click();await expect(screen(page,'intro')).toBeVisible();await page.getByRole('button',{name:'Return to racers'}).click();await expect(screen(page,'select')).toBeVisible();
 await page.reload();await expect(page.getByRole('button',{name:'Motion: Reduced'})).toBeVisible();await expect(page.getByRole('button',{name:'CRT: On'})).toBeVisible();await expect(page.getByRole('button',{name:'Sound: Off'})).toBeVisible();
});
test('all roster entries are selectable with pointer or touch',async({page},info)=>{
 await page.goto('/');await page.getByRole('button',{name:'Press start'}).click();const roster=page.locator('[data-racer]');for(let i=0;i<16;i++){const b=roster.nth(i);if(info.project.use.hasTouch)await b.tap();else await b.click();await expect(b).toHaveAttribute('aria-pressed','true');await expect(page.locator('[data-racer][aria-pressed=true]')).toHaveCount(1);await noOverflow(page);}await noOverflow(page);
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
