const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH,args:['--disable-dev-shm-usage'],headless:true});
 const page=await browser.newPage({viewport:{width:390,height:900},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
 await page.setContent('<body style="margin:8px;font-family:Arial;--primary-text-color:#263447;--secondary-text-color:#596477;--card-background-color:#eee"><main></main></body>');
 await page.addScriptTag({path:path.join(__dirname,'../dist/powerloop-card.js')});
 const initial=await page.evaluate(()=>{
  const st=(state,unit='W',extra={})=>({state:String(state),attributes:{unit_of_measurement:unit,...extra}});
  const sun=(state,iso)=>({state,attributes:{next_setting:iso,next_rising:iso}});
  const cfg={type:'custom:powerloop-card',language:'en',pv:'sensor.pv',pv_strings:[{name:'backup',entity:'sensor.str'}],grid:'sensor.grid',load:'sensor.load',battery:'sensor.battery',soc:'sensor.soc',winter_mode:'switch.winter',winter_reserve:.2,battery_capacity:10,price:'sensor.price',feed_in_price:.2,pv_capacity_entity:'sensor.rating',devices:['sensor.legacy_device',{name:'TV',entity:'sensor.tv',icon:'mdi:television'}],day:{pv:['sensor.day_a','sensor.day_b'],batt_charge:'sensor.charge'},month:{load:'sensor.month_load'},autarky:'sensor.inactive',charge_mode:'select.not_ring',cost_saved_now:'sensor.inactive_cost'};
  const states={'sensor.pv':st(3500),'sensor.str':st(100),'sensor.grid':st(0),'sensor.load':st(2500),'sensor.battery':st(-1000),'sensor.soc':st(40,'%'),'switch.winter':st('on',''),'sensor.price':st(.25,'€/kWh'),'sensor.rating':st(8,'kWp'),'sensor.legacy_device':st(800,'W',{friendly_name:'Legacy consumer'}),'sensor.tv':st(100),'sensor.day_a':st(4,'kWh'),'sensor.day_b':st(5,'kWh'),'sensor.charge':st(2,'kWh'),'sensor.month_load':st(12,'kWh'),'sun.sun':sun('above_horizon','2030-01-01T18:00:00')};
  const h={locale:{language:'en'},states,callWS:async()=>({}),callService:async()=>{throw Error('No service calls allowed');}};
  const card=document.createElement('powerloop-card');card.setConfig(cfg);card.hass=h;document.querySelector('main').append(card);window.card=card;
  const r=card.shadowRoot, txt=id=>r.getElementById(id).textContent;
  return {ids:card._ids,top:txt('k5s'),power:txt('k5'),sun:r.querySelector('#sun b').textContent,scale:card._mp,eta:card._battEta(40,1000),controls:!!r.getElementById('alg'),pv:card._d.pv,day:card._d.pvDay};
 });
 assert.ok(initial.ids.includes('sun.sun'));assert.ok(initial.ids.includes('sensor.rating'));assert.ok(initial.ids.includes('sensor.day_a'));assert.ok(initial.ids.includes('sensor.day_b'));assert.ok(initial.ids.includes('sensor.legacy_device'));assert.ok(!initial.ids.includes('sensor.inactive'));assert.ok(!initial.ids.includes('select.not_ring'));assert.ok(!initial.ids.includes('sensor.inactive_cost'));
 assert.equal(initial.top,'Legacy consumer');assert.match(initial.power,/800/);assert.match(initial.sun,/18:00/);assert.equal(initial.scale,8000);assert.equal(initial.eta,4.8);assert.equal(initial.controls,false);assert.equal(initial.pv,3500);assert.equal(initial.day,9);
 let text=await page.evaluate(()=>{
  let h=card._h, s=h.states['sun.sun'];card.hass={...h,states:{...h.states,'sun.sun':{...s,attributes:{...s.attributes,next_setting:'2030-01-01T19:00:00'}}}};
  return card.shadowRoot.querySelector('#sun b').textContent;
 });assert.match(text,/19:00/);
 const alternative=await page.evaluate(()=>{
  const h=card._h;card.setConfig({...card._c,sun:'sun.alt'});card.hass={...h,states:{...h.states,'sun.alt':{state:'below_horizon',attributes:{next_rising:'2030-01-01T07:00:00'}}}};
  return {ids:card._ids,sun:card.shadowRoot.querySelector('#sun b').textContent};
 });assert.ok(alternative.ids.includes('sun.alt'));assert.ok(!alternative.ids.includes('sun.sun'));assert.match(alternative.sun,/0?7:00/);
 const missing=await page.evaluate(()=>{let h=card._h;card.hass={...h,states:{...h.states,'sun.alt':{state:'unavailable',attributes:{}}}};return card.shadowRoot.querySelector('#sun').style.display;});assert.equal(missing,'none');
 assert.equal(errors.length,0,errors.join('\n'));console.log('Real card browser entity audit passed: observed IDs, sun attribute refresh, consumer string fallback, rated PV scale, winter ETA, no detail controls or legacy subscriptions.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});

