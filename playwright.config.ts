import {defineConfig} from '@playwright/test';
const dimensions = [[1440,900],[1280,720],[1024,768],[844,390],[390,844]] as const;
export default defineConfig({
 testDir:'./tests/browser',timeout:30000,fullyParallel:true,workers:2,retries:0,reporter:'list',
 use:{baseURL:'http://127.0.0.1:4173',browserName:'chromium',screenshot:'only-on-failure'},
 projects:dimensions.map(([width,height])=>({name:width+'x'+height,use:{viewport:{width,height},deviceScaleFactor:1,hasTouch:width===390||width===844}})),
 webServer:{command:'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:false,timeout:20000}
});
