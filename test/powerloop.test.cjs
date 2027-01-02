// Run with Node.js >= 18: node --test test/powerloop.test.cjs
// Load the actual distributable (rather than a duplicate of its formulas).
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert/strict');
const bundle = fs.readFileSync(path.join(__dirname, '../dist/powerloop-card.js'), 'utf8');

function harness() {
  const elements = new Map(), frames = new Map(), listeners = new Map(), media = [];
  let rafId = 0;
  const document = { hidden: false, addEventListener: (k, f) => listeners.set(k, f), removeEventListener: (k, f) => { if (listeners.get(k) === f) listeners.delete(k); } };
  const window = { matchMedia: () => { const m = { matches: false, listeners: new Set(), addEventListener(_, f) { this.listeners.add(f); }, removeEventListener(_, f) { this.listeners.delete(f); } }; media.push(m); return m; } };
  const sandbox = { HTMLElement: class {}, customElements: { get: k => elements.get(k), define: (k, v) => elements.set(k, v) }, window, document, console: { info() {} }, setTimeout, clearTimeout, requestAnimationFrame: f => { frames.set(++rafId, f); return rafId; }, cancelAnimationFrame: id => frames.delete(id) };
  vm.runInNewContext(bundle, sandbox, { filename: 'powerloop-card.js' });
  const Card = elements.get('powerloop-card');
  const make = (config, states = {}, mode = 'live') => {
    const el = new Card();
    const nodes = new Map();
    el.shadowRoot = { getElementById: id => { if (!nodes.has(id)) nodes.set(id, { innerHTML: '', textContent: '', style: {}, classList: { toggle() {} }, setAttribute() {} }); return nodes.get(id); }, querySelector: () => null, querySelectorAll: () => [] };
    el._c = config; el._h = { states }; el._mode = mode; el._sec = 'ring'; el._loc = () => 'en-US';
    el._read();
    return el;
  };
  return { make, frames, listeners, media, document };
}
const state = (state, unit_of_measurement = 'W') => ({ state: String(state), attributes: { unit_of_measurement } });
const s = (pv, grid, battery, load) => ({ 'sensor.pv': state(pv), 'sensor.grid': state(grid), 'sensor.battery': state(battery), 'sensor.load': state(load) });
const config = { pv: 'sensor.pv', grid: 'sensor.grid', battery: 'sensor.battery', load: 'sensor.load' };
const values = a => Array.from(a);

for (const [name, pv, grid, battery, load, expected] of [
  ['night grid charging', 0, 3000, -2000, 1000, [0, 0, 1000]],
  ['mixed PV and grid charging', 1500, 1000, -2000, 500, [0, 0, 500]],
  ['PV charging without grid', 3500, -1000, -1500, 1000, [1000, 0, 0]],
  ['battery supplies house and exports', 0, -500, 1500, 1000, [0, 1000, 0]],
  ['PV and battery supply load', 1000, 0, 500, 1500, [1000, 500, 0]],
  ['small genuine standby load', 0, 15, 0, 15, [0, 0, 15]],
]) test(name, () => {
  const el = harness().make(config, s(pv, grid, battery, load));
  assert.deepEqual(values(el._d.live), expected);
  assert.equal(el._d.Lc, load);
  assert.equal(el._d.available.live, true);
  assert.equal(el._d.live.reduce((a,b) => a+b, 0), pv + Math.max(0,grid) - Math.max(0,-grid) + battery);
});

test('use measured load rather than noisy sum; infer grid without a grid meter', () => {
  const el = harness().make(config, s(0, 878, 0, 877));
  assert.equal(el._d.Lc, 877);
  const inferred = harness().make({ pv: 1500, load: 500, battery: -2000 });
  assert.equal(inferred._d.B, 1000);
  assert.deepEqual(values(inferred._d.live), [0,0,500]);
});

test('mixed W, kW, MW, mW and signed split sensors normalized', () => {
  const el = harness().make({ pv: 'sensor.pv', grid_import: 'sensor.grid', grid_export: 0, battery_in: 'sensor.battery', load: 'sensor.load' }, {
    'sensor.pv': state(1.5, 'kW'), 'sensor.grid': state(.001, 'MW'), 'sensor.battery': state(2000000,'mW'), 'sensor.load': state(.5,'kW'),
  });
  assert.equal(el._d.pv, 1500); assert.equal(el._d.C, 2000); assert.equal(el._d.B, 1000); assert.equal(el._d.Lc, 500);
  assert.deepEqual(values(el._d.live), [0,0,500]);
});

test('unknown and invalid configured power sensor differ from a valid zero', () => {
  const h = harness();
  for (const invalid of ['unavailable', 'unknown', '', 'NaN', '1foo']) {
    const el = h.make(config, s(invalid, 0, 0, 0));
    assert.equal(el._d.available.live, false);
    assert.deepEqual(values(el._d.missingLive), ['pv']);
    assert.equal(el._tot, 0);
  }
  assert.equal(h.make(config, s(0,0,0,0))._d.available.live, true);
  assert.equal(h.make(config, { ...s(0,0,0,0), 'sensor.pv': state(5,'kWh') })._d.available.live, false);
});

test('unavailable total PV uses all valid strings, not incomplete sums', () => {
  const h = harness(); const c = { ...config, pv_strings: [{ entity:'sensor.pv1'}, {entity:'sensor.pv2'}] };
  const states = {...s('unknown', 0, 0, 1200), 'sensor.pv1':state(.9,'kW'), 'sensor.pv2':state(300)};
  assert.equal(h.make(c, states)._d.pv, 1200);
  assert.equal(h.make(c,{...states,'sensor.pv2':state('unavailable')})._d.available.live,false);
});

test('day/month allocation conserves energy and converts override units; uses explicit zero', () => {
 const c = { pv: 0, grid: 0, battery: 0, load: 0, battery_charge: 'sensor.charge', day: { pv:'sensor.daily', feed:0, grid:6, batt_discharge:3 }, month: { pv:2, feed:0, grid:6, batt_charge:5, batt_discharge:3 } };
 const el = harness().make(c, {'sensor.charge':state(5000, 'Wh'), 'sensor.daily':state(.002,'MWh')}, 'day');
 assert.deepEqual(values(el._d.day), [0,3,3]); assert.deepEqual(values(el._d.month),[0,3,3]);
 assert.equal(el._tot,6); assert.equal(el._d.pvDay,2); assert.equal(el._d.svDayE,0);
 el._dmd = { pv: 7, grid: 6, feed:0, batt_charge: 5, batt_discharge:3 }; el._h.states['sensor.daily'] = state(0,'Wh'); el._read(); assert.equal(el._d.pvDay,0);
});

test('invalid day counter falls back to actual statistics or marks unavailable', () => {
 const c = { pv: 0, grid: 0, load: 0, day: { pv:'sensor.daily', grid:2, feed:0 } };
 const el = harness().make(c, {'sensor.daily':state('unknown','kWh')}, 'day');
 assert.equal(el._d.available.day,false);
 el._dmd = { pv: 4, grid: 2, feed: 0 }; el._read();
 assert.equal(el._d.available.day,true); assert.equal(el._d.pvDay,4);
});

test('time-resolved charging split is preserved for matching manual counters', () => {
 const el = harness().make({ pv:0, grid:0, load:0, month: {pv:10, grid:6, feed:2, batt_charge:6, batt_discharge:4} }, {}, 'month');
 el._dmm = { pv:10, grid:6, feed:2, batt_charge:6, batt_discharge:4, pvCharge:3, gridCharge:3, pvDirect:5, gridDirect:3 };
 el._read(); assert.deepEqual(values(el._d.month),[5,4,3]); assert.equal(el._tot,12);
});

test('year read without configured statistics never throws or makes a request', async () => {
 const el = harness().make(config, s(0,0,0,0), 'year');
 el._h.callWS = () => assert.fail('Unexpected request');
 await el._year(true); assert.equal(el._d.available.year,false);
});

test('animation pauses when outside viewport, reconnect starts only one frame', () => {
 const h = harness(), el = h.make(config, s(0,0,0,0));
 el.isConnected = true; el._cv = {}; el._invalid = false; el._vis = false;
 el._start(); assert.equal(h.frames.size,0);
 el._vis = true; el._start(); el._start(); assert.equal(h.frames.size,1);
 el._stopRing(); assert.equal(h.frames.size,0); assert.equal(el._run,false);
 el._start(); h.document.hidden = true;
 const [id, f] = [...h.frames][0]; h.frames.delete(id); f(50); assert.equal(h.frames.size,0);
});

test('disconnect releases media and visibility listeners and stops frames', () => {
 const h = harness(), el = h.make(config,s(0,0,0,0));
 el.isConnected = true; el._cv = {}; el._reducedSetup(); el._fitMobile(); el._start();
 assert.equal(h.media.length,2); assert.equal(h.listeners.size,1); assert.equal(h.frames.size,1);
 el.disconnectedCallback(); assert.ok(h.media.every(m=>m.listeners.size===0)); assert.equal(h.listeners.size,0); assert.equal(h.frames.size,0);
 el._reducedSetup(); assert.equal(h.listeners.size,1); el.disconnectedCallback();
});

test('today statistics refresh retains time-resolved grid/PV charging estimate', async () => {
 const el = harness().make({ pv:0, grid:0, load:0, year:{pv:'pv',buy:'buy',sell:'sell',charge:'charge',discharge:'discharge'} }, {}, 'day');
 const t = Date.now(), amounts = {pv:10,buy:6,sell:2,charge:6,discharge:4};
 el._h.callWS = async ({period}) => Object.fromEntries(Object.entries(amounts).map(([k,v])=>[k, period === 'day' ? [{start:t,change:v}] : [{start:t - 3600000,change:({pv:7,buy:0,sell:2,charge:0,discharge:0})[k]},{start:t,change:({pv:3,buy:6,sell:0,charge:6,discharge:4})[k]}]]));
 el._tSched = () => {};
 await el._today(true); el._read();
 assert.equal(el._dmd.pvCharge,3); assert.deepEqual(values(el._d.day),[5,4,3]); assert.equal(el._tot,12); assert.equal(el._d.available.day,true);
});

test('year aggregates battery flows and existing zeros, while empty stats stay unavailable', async () => {
 const y = {pv:'pv',buy:'buy',sell:'sell',charge:'charge',discharge:'discharge'};
 const c = {pv:0, grid:0, load:0, year:y};
 const t = Date.now(); const el = harness().make(c, {}, 'year'); el._yui = ()=>{};
 const amounts = {pv:2,buy:6,sell:0,charge:5,discharge:3};
 el._h.callWS = async ({period}) => Object.fromEntries(Object.entries(amounts).map(([k,v])=>[k,period==='month'?[]:[{start:t,change:v}]]));
 await el._year(true); el._read();
 assert.equal(el._yearBusy,false); assert.equal(el._d.available.year,true); assert.equal(el._d.yLoad,6); assert.deepEqual(values(el._d.year),[0,3,3]);
 assert.equal(el._Y.__totalChg,5); assert.equal(el._Y.__totalDis,3);
 const empty = harness().make(c, {}, 'year'); empty._yui=()=>{}; empty._h.callWS=async()=>({});
 await empty._year(true); empty._read(); assert.equal(empty._d.available.year,false); assert.equal(empty._d.available.month,false);
});


test('ring PV scale uses configured rating units and fixed scale wins',()=>{
 const states={...s(5000,0,0,5000),'sensor.rating':state(8.8,'kWp')};
 const el=harness().make({...config,pv_capacity_entity:'sensor.rating'},states);
 assert.equal(el._mp,8800);el._h.states['sensor.rating']=state(9,'kW');el._read();assert.equal(el._mp,9000);
 el._c.max_power=12300;el._read();assert.equal(el._mp,12300);
 delete el._c.max_power;el._h.states['sensor.rating']=state('unavailable','W');el._read();assert.equal(el._mp,5000);
});

test('previous day comparison uses modern charge array before legacy and keeps measured zero',async()=>{
 const c={...config,price:.3,feed_in_price:.1,battery_charge:'sensor.legacy_charge',day:{pv:'sensor.day_pv',feed:'sensor.day_feed',batt_charge:['sensor.charge_a','sensor.charge_b'],batt_discharge:'sensor.day_discharge',grid:'sensor.day_grid'}};
 const h={...s(2,0,0,2),'sensor.day_pv':state(20,'kWh'),'sensor.day_feed':state(2,'kWh'),'sensor.charge_a':state(3000,'Wh'),'sensor.charge_b':state(1,'kWh'),'sensor.legacy_charge':state(99,'kWh'),'sensor.day_discharge':state(1,'kWh'),'sensor.day_grid':state(0,'kWh')};
 const el=harness().make(c,h,'day');el._ui=()=>{};el._h.callWS=async()=>({});let queried;
 el._valsAt=async ids=>{queried=ids;return [{v:{'sensor.day_pv':20,'sensor.day_feed':2,'sensor.charge_a':3000,'sensor.charge_b':1,'sensor.day_discharge':1,'sensor.day_grid':0}}]};
 await el._cmpDay();assert.ok(queried.includes('sensor.charge_a'));assert.ok(!queried.includes('sensor.legacy_charge'));assert.equal(el._d24.saved,4.5);assert.equal(el._d24.cost,0);assert.equal(el._d24.feed,.2);
});

test('external year statistics fallback comparison only queries configured IDs and returns valid feed at zero price',async()=>{
 const c={...config,price:0,feed_in_price:.5,year:{pv:['integration:pv_a','integration:pv_b'],buy:'integration:grid',sell:'integration:sell'},day:{pv:'sensor.override'}};
 const el=harness().make(c,s(2,0,0,2),'day');let ids;
 el._h.callWS=async x=>{ids=x.statistic_ids;return {'integration:pv_a':[{change:3}],'integration:pv_b':[{change:2}],'integration:grid':[{change:1}],'integration:sell':[{change:4}]};};
 const out=await el._cmpDayStats(0,.5);assert.equal(out.saved,0);assert.equal(out.cost,0);assert.equal(out.feed,2);assert.ok(ids.includes('integration:pv_a'));assert.ok(!ids.includes('sensor.override'));
});
