// Optional integration test: requires Playwright and a Chromium executable.
// node scripts/browser-smoke.cjs (see README)
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
(async()=> {
 const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH, args: ['--disable-dev-shm-usage'] } : {});
 const page = await browser.newPage({viewport:{width:1024,height:900},reducedMotion:'reduce'});
 const errors = []; page.on('pageerror', e=>errors.push(e.message));
 await page.goto(pathToFileURL(path.resolve(__dirname, '../test/preview.html')).href);
 await page.waitForFunction(()=>customElements.get('powerloop-card') && document.querySelector('powerloop-card')?.shadowRoot?.getElementById('big')?.textContent);
 let result = await page.evaluate(()=>{
  const card = document.querySelector('powerloop-card'); const big=card.shadowRoot.getElementById('big');
  const base = {title:'Test <img id="xss_probe" src="bad">', subtitle:'A & B', pv:'sensor.pv', grid:'sensor.grid', battery:'sensor.bat', load:'sensor.load', devices:[{entity:'sensor.device',name:'<img id="xss_probe_2" src="bad">'}], price:0.3};
  const st=(v,u='W')=>({state:String(v),attributes:{unit_of_measurement:u}});
  const h={locale:{language:'en'},states:{'sensor.pv':st(0,'kW'),'sensor.grid':st(3,'kW'),'sensor.bat':st(-2,'kW'),'sensor.load':st(1,'kW'),'sensor.device':st(200)},callWS:async()=>({})};
  const c=document.createElement('powerloop-card'); c.setConfig(base); c.hass=h; document.body.prepend(c); c.style.maxWidth='400px';
  return {preview:big.textContent, current:c.shadowRoot.getElementById('big').textContent, grid:c.shadowRoot.getElementById('lv2').textContent, maliciousTitle:!!c.shadowRoot.querySelector('#xss_probe'), maliciousDevice:!!c.shadowRoot.querySelector('#xss_probe_2'), harnessId:c.id='smoke-card'};
 });
 assert.equal(result.current,'1.0'); assert.match(result.grid,/1\.0kW/); assert.equal(result.maliciousTitle,false); assert.equal(result.maliciousDevice,false);
 await page.evaluate(()=>{const c=document.getElementById('smoke-card'); c.hass={...c._h,states:{...c._h.states,'sensor.pv':{...c._h.states['sensor.pv'],state:'unavailable'}}};});
 assert.equal(await page.locator('#smoke-card').locator('#big').textContent(),'–');
 await page.locator('#smoke-card').locator('#mseg button[data-m=year]').click();
 await page.waitForTimeout(100);
 assert.equal(await page.locator('#smoke-card').locator('#big').textContent(),'–');
 await page.evaluate(()=>{const c=document.getElementById('smoke-card'); c.remove(); if(c._run || c._raf || c._rmq || c._fitMq) throw new Error('Detached card leaked listeners or frame'); document.body.prepend(c);});
 await page.waitForTimeout(100);
 assert.equal(errors.length,0,errors.join('\n'));
 if (process.env.POWERLOOP_SCREENSHOT) await page.screenshot({path:process.env.POWERLOOP_SCREENSHOT});
 console.log('Browser smoke: preview mounted; live grid charging, kW units, missing data, year without configuration, escaped labels, disconnect/reconnect passed.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
