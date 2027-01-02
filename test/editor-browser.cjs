const { chromium }=require('playwright');
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path');
const src=path.join(__dirname,'../dist/powerloop-card.js');
const fixture={type:'custom:powerloop-card',title:'Haus',subtitle:'Energie',pv:'sensor.pv',load:'sensor.house',grid:'sensor.grid',battery:'sensor.bat',soc:'sensor.soc',price:0,feed_in_price:'sensor.rate',year:{pv:'sensor.pv_kwh',buy:'sensor.grid_kwh',other:'keep'},day:{pv:'sensor.pv_day',legacy:'keep'},pv_strings:[{name:'Dach',entity:'sensor.string',extra:'keep'}],devices:['sensor.device',{name:'TV',entity:'sensor.tv',icon:'mdi:television',custom:'keep'}],show_periods:true,grid_options:{columns:'full'},_unknown:{test:true}};
const actual=process.env.POWERLOOP_ACTUAL_CONFIG?JSON.parse(fs.readFileSync(process.env.POWERLOOP_ACTUAL_CONFIG,'utf8')):fixture;
(async()=>{
 const pkg=process.env.CHROMIUM_MODULE?(await import(process.env.CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(pkg?{executablePath:await pkg.executablePath(),args:pkg.args,headless:true}:{executablePath:process.env.CHROMIUM_EXECUTABLE_PATH,headless:true,args:['--disable-dev-shm-usage']});
 let assertions=0;
 try{
 for(const [w,locale,theme] of [[320,'de','light'],[390,'de','dark'],[840,'en','light']]){
  const page=await browser.newPage({viewport:{width:w,height:1024},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setContent('<html style="--primary-text-color:'+(theme==='dark'?'#f0f2f7':'#283344')+';--secondary-text-color:'+(theme==='dark'?'#adb7ca':'#596778')+';--divider-color:'+(theme==='dark'?'#465363':'#d0d5df')+';--primary-color:'+(theme==='dark'?'#a1c8e8':'#3c648b')+';--card-background-color:'+(theme==='dark'?'#272f3a':'white')+';background:var(--card-background-color);color:var(--primary-text-color);font-family:Arial,sans-serif"><body style="margin:8px"><main style="width:100%;max-width:760px;margin:auto"></main></body></html>');
  // Mock HA forms using native inputs and the same schema/data/computeLabel/value-changed interface.
  await page.evaluate(()=>{
   class HAForm extends HTMLElement{
    constructor(){super();this.attachShadow({mode:'open'});}
    set schema(v){this._schema=v;this.draw();}
    get schema(){return this._schema||[];}
    set data(v){this._data=v;this.draw();}
    get data(){return this._data||{};}
    set computeLabel(v){this._computeLabel=v;this.draw();}
    connectedCallback(){this.draw();}
    draw(){
      if(!this.isConnected||!this._schema||!this._data||!this._computeLabel)return;
      this.shadowRoot.innerHTML='<style>:host{display:block;width:100%;min-width:0}.fields{display:grid;gap:8px}label{display:flex;flex-direction:column;gap:5px;font:13px Arial;color:var(--secondary-text-color)}input,select{min-height:44px;background:var(--card-background-color);color:var(--primary-text-color);border:1px solid var(--divider-color);border-radius:8px;font:inherit;width:100%;min-width:0;padding:9px;box-sizing:border-box}label:has(input[type=checkbox]){flex-direction:row;align-items:center}input[type=checkbox]{width:20px;min-height:20px}</style><div class="fields"></div>';
      for(const field of this._schema){const label=document.createElement('label');label.textContent=this._computeLabel(field);const sel=field.selector||{};let input;
        if(sel.select){input=document.createElement('select');for(const opt of sel.select.options){const o=document.createElement('option');o.textContent=opt.label;o.value=opt.value;input.append(o);}}
        else{input=document.createElement('input');input.type=sel.boolean?'checkbox':sel.number?'number':'text';}
        input.dataset.key=field.name;const v=this._data[field.name];if(sel.boolean)input.checked=!!v;else input.value=v??'';
        input.addEventListener('change',()=>{let value=sel.boolean?input.checked:sel.number?(input.value===''?undefined:input.valueAsNumber):input.value;this._data={...this._data,[field.name]:value};this.dispatchEvent(new CustomEvent('value-changed',{detail:{value:this._data},bubbles:true,composed:true}));});
        label.append(input);this.shadowRoot.querySelector('.fields').append(label);
      }
    }
   }
   customElements.define('ha-form',HAForm);customElements.define('ha-icon',class extends HTMLElement{});
  });
  await page.addScriptTag({path:src});
  const first=(w===390?actual:fixture), config={...first};delete config.language;
  await page.evaluate(({config,locale})=>{
    window.calls=[];window.events=[];
    const h={locale:{language:locale},states:{'sensor.pv':{state:'4200',attributes:{unit_of_measurement:'W',friendly_name:'PV'}},'sensor.rate':{state:0.31,attributes:{unit_of_measurement:'EUR/kWh'}}},callWS:async p=>{calls.push(p);return {energy_sources:[{type:'solar',stat_rate:'sensor.suggested_pv',stat_energy_from:'sensor.suggested_total'}]}}};
    const ed=document.createElement('powerloop-card').getConfigElement();
    ed.hass=h;ed.setConfig(config);document.querySelector('main').append(ed);window.ed=ed;
    ed.addEventListener('config-changed',ev=>{events.push(structuredClone(ev.detail.config));ed.setConfig(ev.detail.config);});
  },{config,locale});
  assert.equal(await page.evaluate(()=>events.length),0);assert.deepEqual(await page.evaluate(()=>ed._config),config);assert.equal(await page.evaluate(()=>calls.length),0);assert.equal(await page.evaluate(()=>ed.shadowRoot.querySelector('[data-group="live"]').open),true);assert.equal(await page.evaluate(()=>ed.shadowRoot.querySelector('[data-group="advanced"]').open),false);assertions+=5;
  let info=await page.evaluate(()=>{const root=ed.shadowRoot;return {heading:root.querySelector('.heading').textContent,scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,groups:[...root.querySelectorAll('details')].map(x=>x.querySelector('summary').innerText),formCount:root.querySelectorAll('ha-form').length}});
  assert.equal(info.scroll,info.client);assert.ok(info.formCount>10);assert.ok(info.heading.includes(locale==='de'?'Energieübersicht':'Energy overview'));assertions+=3;
  // Echo of an identical config must preserve the instance/focus and expansion.
  await page.evaluate(()=>{let root=ed.shadowRoot;window.formRef=root.querySelector('[data-group=live] ha-form');window.formRef.shadowRoot.querySelector('input').focus();ed.setConfig(structuredClone(ed._config));});
  assert.ok(await page.evaluate(()=>formRef===ed.shadowRoot.querySelector('[data-group=live] ha-form')&&formRef.shadowRoot.activeElement!==null));assertions++;
  // Update only the selected source. Check actual production config's unrelated fields.
  await page.evaluate(()=>{const f=ed.shadowRoot.querySelector('[data-group=live] ha-form');f.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...f.data,pv:'sensor.updated_pv'}},bubbles:true,composed:true}));});
  const expected={...config,pv:'sensor.updated_pv'};assert.deepEqual(await page.evaluate(()=>events.at(-1)),expected);assertions++;
  // Native UI fixed-rate selection, explicit clear, existing zero, no extra default insertion.
  await page.locator('powerloop-card-editor details[data-group="price"] summary').click();
  await page.evaluate(()=>{const boxes=ed.shadowRoot.querySelectorAll('[data-group=price] .tariff');const sl=boxes[0].querySelector('select');sl.value='number';sl.dispatchEvent(new Event('change'));const f=boxes[0].querySelector('ha-form');f.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{price:0.2894}},bubbles:true,composed:true}));});
  expected.price=.2894;assert.deepEqual(await page.evaluate(()=>events.at(-1)),expected);assertions++;
  await page.evaluate(()=>{const box=ed.shadowRoot.querySelector('[data-group=price] .tariff');const sl=box.querySelector('select');sl.value='none';sl.dispatchEvent(new Event('change'));});delete expected.price;assert.deepEqual(await page.evaluate(()=>events.at(-1)),expected);assertions++;
  await page.locator('powerloop-card-editor details[data-group="advanced"] summary').click();
  assert.ok(await page.evaluate(()=>[...ed.shadowRoot.querySelectorAll('[data-group=advanced] ha-form')].some(f=>f.schema.some(s=>s.name==='batt_charge'))));assertions++;
  // Every active entity has a matching editor selector. The rating source was previously hidden.
  const keys=await page.evaluate(()=>[...ed.shadowRoot.querySelectorAll('ha-form')].flatMap(f=>f.schema.map(s=>s.name)));
  assert.ok(keys.includes('pv_capacity_entity'));assert.ok(keys.includes('sun'));assert.equal(keys.includes('icon'),false);assert.equal(keys.includes('charge_mode'),false);assert.equal(keys.includes('backup_mode'),false);assertions+=5;
  // Daily and monthly native picker accepts multiple sensors; preserve unrelated nested keys.
  await page.evaluate(()=>{const f=[...ed.shadowRoot.querySelectorAll('[data-group=advanced] ha-form')].find(x=>x.schema.some(s=>s.name==='pv'&&s.selector.entity?.multiple));if(!f)throw Error('Missing multi-value selector');f.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{pv:['sensor.day_a','sensor.day_b']}},bubbles:true,composed:true}));});
  expected.day={...(expected.day||{}),pv:['sensor.day_a','sensor.day_b']};assert.deepEqual(await page.evaluate(()=>events.at(-1)),expected);assertions++;
  // External long-term statistic IDs can be entered without a matching sensor entity.
  await page.evaluate(()=>{ed.shadowRoot.querySelector('[data-group=year]').open=true;const box=[...ed.shadowRoot.querySelectorAll('[data-group=year] .tariff')].find(x=>x.querySelector('ha-form')?.schema.some(s=>s.name==='buy'));const select=box.querySelector('select');select.value='id';select.dispatchEvent(new Event('change'));const f=box.querySelector('ha-form');f.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{buy:'meter:external_import'}},bubbles:true,composed:true}));});
  expected.year={...(expected.year||{}),buy:'meter:external_import'};assert.deepEqual(await page.evaluate(()=>events.at(-1)),expected);assertions++;
  // Manual changes and list metadata preserved when editing a single field.
  await page.evaluate(()=>{ed.shadowRoot.querySelector('[data-group=strings]').open=true;const f=ed.shadowRoot.querySelector('[data-group=strings] ha-form');f.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...f.data,name:'Renamed'}},bubbles:true,composed:true}));});
  if(expected.pv_strings&&typeof expected.pv_strings[0]==='object'){expected.pv_strings[0]={...expected.pv_strings[0],name:'Renamed'};assert.deepEqual(await page.evaluate(()=>events.at(-1)),expected);assertions++;}
  // Native quick setup must use only Energy preferences, preserve manual sources and report results.
  const beforeImport=await page.evaluate(()=>structuredClone(ed._config));
  await page.evaluate(()=>{ed.shadowRoot.querySelector('[data-group=quick]').open=true;ed.shadowRoot.getElementById('pl-imp').click();});
  await page.waitForTimeout(100);
  assert.deepEqual(await page.evaluate(()=>calls),[{type:'energy/get_prefs'}]);
  assert.equal(await page.evaluate(()=>ed._config.pv),beforeImport.pv);
  assert.deepEqual(await page.evaluate(()=>ed._config.grid_options),beforeImport.grid_options);
  if(beforeImport.pv_strings)assert.deepEqual(await page.evaluate(()=>ed._config.pv_strings),beforeImport.pv_strings);
  assert.ok(await page.evaluate(()=>ed.shadowRoot.querySelector('[data-group=quick] .impmsg').textContent.trim().length>0));assertions+=4;
  // Every disclosure can be opened; verify no horizontal overflow with all forms visible.
  await page.evaluate(()=>ed.shadowRoot.querySelectorAll('details').forEach(x=>x.open=true));
  await page.waitForTimeout(100);
  const layout=await page.evaluate(()=>({document:document.documentElement.scrollWidth,client:document.documentElement.clientWidth,over:[...ed.shadowRoot.querySelectorAll('.grp,.body,.tariff,.row,ha-form')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>[e.className,e.scrollWidth,e.clientWidth])}));
  assert.equal(layout.document,layout.client);assert.deepEqual(layout.over,[]);assert.equal(errors.length,0);assertions+=3;
  if(process.env.SCREENSHOT_DIR){await page.evaluate(()=>{ed.shadowRoot.querySelectorAll('details').forEach(x=>x.open=['live','grid'].includes(x.dataset.group));});await page.screenshot({path:path.join(process.env.SCREENSHOT_DIR,'main-editor-'+w+'.png'),fullPage:true});}
  // Confirmed reset retains unrelated keys and layout. Cancel must emit no change.
  await page.evaluate(()=>{const r=ed.shadowRoot;r.querySelector('[data-group=advanced]').open=true;r.getElementById('pl-rst').click();});
  assert.equal(await page.evaluate(()=>ed.shadowRoot.querySelector('.reset-confirm').hidden),false);
  let before=await page.evaluate(()=>events.length);await page.locator('powerloop-card-editor .reset-confirm button').last().click();assert.equal(await page.evaluate(()=>events.length),before);assertions+=2;
  await page.evaluate(()=>{ed.shadowRoot.getElementById('pl-rst').click();ed.shadowRoot.querySelector('.reset-confirm button').click();});
  assert.deepEqual(await page.evaluate(()=>events.at(-1).grid_options),config.grid_options);
  if(config._unknown)assert.deepEqual(await page.evaluate(()=>events.at(-1)._unknown),config._unknown);
  assert.equal(await page.evaluate(()=>events.at(-1).title),config.title);assert.equal(await page.evaluate(()=>Object.hasOwn(events.at(-1),'pv')),false);assertions+=3;
  console.log(w,locale,theme,'PASS',info.formCount,'native forms');
  await page.close();
 }
 // Standalone fallback and native HA form loaded after editor was mounted.
 const page=await browser.newPage({viewport:{width:320,height:900}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.setContent('<body style="margin:8px;font-family:Arial"><main></main></body>');await page.addScriptTag({path:src});await page.evaluate(config=>{const el=document.createElement('powerloop-card-editor');el.hass={language:'de',states:{'sensor.pv':{attributes:{friendly_name:'PV'}}},callWS:async()=>({})};el.setConfig(config);document.querySelector('main').append(el);window.ed=el;},fixture);
 assert.ok(await page.evaluate(()=>ed.shadowRoot.querySelector('.fallback input[list]')?.getAttribute('list')==='pl-entities-sensor-number-input_number-counter'));
 assert.ok(await page.evaluate(()=>ed.shadowRoot.querySelector('datalist#pl-entities-sensor-number-input_number-counter option[value="sensor.pv"]')));
 await page.evaluate(()=>{customElements.define('ha-form',class extends HTMLElement{});ed.hass={...ed._hass};});
 assert.ok(await page.evaluate(()=>ed.shadowRoot.querySelector('ha-form')));assert.equal(errors.length,0);assertions+=4;
 await page.close();console.log(assertions,'editor browser assertions passed');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});

