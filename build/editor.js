/* ------------------------------------------------------------------
   Visual editor
   ------------------------------------------------------------------ */
const clone = o => JSON.parse(JSON.stringify(o || {}));
const isEmpty = v => v === '' || v === undefined || v === null || (typeof v === 'number' && isNaN(v));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ENT = { entity: {} };
const ENT_SENSOR = { entity: { domain: ['sensor'] } };

/* defaults shown in the editor even when they are not part of the YAML */
const DEFAULTS = { section: 'ring', locale: 'de-DE', show_periods: true, max_power: 6000 };

const GROUPS = [
  {
    id: 'general', title: 'Allgemein', open: true, fields: [
      { k: 'section', label: 'Kartentyp', sel: { select: { mode: 'dropdown', options: [
        { value: 'ring', label: 'Ring (Live-Übersicht)' },
        { value: 'details', label: 'Details (Verlaufsgrafen)' },
        { value: 'money', label: 'Kostenbilanz' },
        { value: 'year', label: 'Jahresvergleich' },
        { value: 'tech', label: 'Anlage (technische Daten)' },
        { value: 'cons', label: 'Verbraucher (Geräteliste + Graph)' }
      ] } } },
      { k: 'title', label: 'Titel', sel: { text: {} } },
      { k: 'subtitle', label: 'Untertitel', sel: { text: {} } },
      { k: 'locale', label: 'Zahlenformat (Locale)', sel: { text: {} } },
      { k: 'show_periods', label: 'Zeitraum-Schalter anzeigen', sel: { boolean: {} } }
    ]
  },
  {
    id: 'live', title: 'Live-Leistung (W)', open: true, fields: [
      { k: 'pv', label: 'PV-Erzeugung', sel: ENT_SENSOR },
      { k: 'load', label: 'Hausverbrauch', sel: ENT_SENSOR },
      { k: 'grid_import', label: 'Netzbezug', sel: ENT_SENSOR },
      { k: 'grid_export', label: 'Netzeinspeisung', sel: ENT_SENSOR },
      { k: 'battery', label: 'Batterieleistung (vorzeichenbehaftet)', sel: ENT_SENSOR },
      { k: 'soc', label: 'Batterie-Ladestand (%)', sel: ENT_SENSOR },
      { k: 'sun', label: 'Sonnenstand', sel: { entity: { domain: ['sun'] } } },
      { k: 'max_power', label: 'Skala Maximalleistung', sel: { number: { min: 500, max: 100000, step: 500, mode: 'box', unit_of_measurement: 'W' } } }
    ]
  },
  {
    id: 'price', title: 'Preise', fields: [
      { k: 'price', label: 'Strompreis', sel: ENT },
      { k: 'feed_in_price', label: 'Einspeisevergütung', sel: ENT }
    ]
  },
  {
    id: 'day', title: 'Tageswerte (kWh)', obj: 'day', fields: [
      { k: 'pv', label: 'PV-Erzeugung heute', sel: ENT_SENSOR },
      { k: 'load', label: 'Verbrauch heute', sel: ENT_SENSOR },
      { k: 'grid', label: 'Netzbezug heute', sel: ENT_SENSOR },
      { k: 'feed', label: 'Einspeisung heute', sel: ENT_SENSOR },
      { k: 'batt_discharge', label: 'Batterie-Entladung heute', sel: ENT_SENSOR }
    ]
  },
  {
    id: 'month', title: 'Monatswerte (kWh)', obj: 'month', fields: [
      { k: 'pv', label: 'PV-Erzeugung Monat', sel: ENT_SENSOR },
      { k: 'load', label: 'Verbrauch Monat', sel: ENT_SENSOR },
      { k: 'grid', label: 'Netzbezug Monat', sel: ENT_SENSOR },
      { k: 'feed', label: 'Einspeisung Monat', sel: ENT_SENSOR },
      { k: 'batt_charge', label: 'Batterie-Ladung Monat', sel: ENT_SENSOR },
      { k: 'batt_discharge', label: 'Batterie-Entladung Monat', sel: ENT_SENSOR }
    ]
  },
  {
    id: 'battery', title: 'Batterie, Autarkie & Modi', fields: [
      { k: 'autarky', label: 'Autarkie heute', sel: ENT_SENSOR },
      { k: 'self_consumption', label: 'Selbstverbrauch heute', sel: ENT_SENSOR },
      { k: 'battery_capacity', label: 'Batteriekapazität', sel: { number: { min: 0, max: 200, step: 0.1, mode: 'box', unit_of_measurement: 'kWh' } } },
      { k: 'battery_status', label: 'Batterie-Status', sel: ENT },
      { k: 'charge_mode', label: 'Lademodus', sel: ENT },
      { k: 'backup_mode', label: 'Backup-Modus', sel: ENT },
      { k: 'winter_mode', label: 'Wintermodus', sel: ENT },
      { k: 'backup_soc', label: 'Backup-Reserve (%)', sel: ENT },
      { k: 'safety_soc', label: 'Sicherheits-SOC (%)', sel: ENT },
      { k: 'winter_reserve', label: 'Winter-Reserve (0–1)', sel: { number: { min: 0, max: 1, step: 0.05, mode: 'box' } } }
    ]
  },
  {
    id: 'money', title: 'Kosten & Vergütung (€)', fields: [
      { k: 'cost_saved_now', label: 'Gespart – aktuell', sel: ENT },
      { k: 'cost_saved_day', label: 'Gespart – heute', sel: ENT },
      { k: 'cost_saved_month', label: 'Gespart – Monat', sel: ENT },
      { k: 'cost_saved_year', label: 'Gespart – Jahr', sel: ENT },
      { k: 'cost_saved_total', label: 'Gespart – gesamt', sel: ENT },
      { k: 'feed_in_now', label: 'Vergütung – aktuell', sel: ENT },
      { k: 'feed_in_day', label: 'Vergütung – heute', sel: ENT },
      { k: 'feed_in_month', label: 'Vergütung – Monat', sel: ENT },
      { k: 'feed_in_year', label: 'Vergütung – Jahr', sel: ENT },
      { k: 'feed_in_total', label: 'Vergütung – gesamt', sel: ENT }
    ]
  },
  {
    id: 'year', title: 'Jahresvergleich (Statistiken)', obj: 'year', fields: [
      { k: 'pv', label: 'PV-Erzeugung – mehrere Statistik-IDs', list: true, addLabel: 'Statistik-ID', sel: ENT_SENSOR },
      { k: 'buy', label: 'Netzbezug', sel: ENT_SENSOR },
      { k: 'sell', label: 'Einspeisung', sel: ENT_SENSOR },
      { k: 'charge', label: 'Batterie-Ladung', sel: ENT_SENSOR },
      { k: 'discharge', label: 'Batterie-Entladung', sel: ENT_SENSOR },
      { k: 'start_year', label: 'Startjahr', sel: { number: { min: 2000, max: 2100, step: 1, mode: 'box' } } }
    ]
  },
  {
    id: 'scale', title: 'Referenzwerte für Skalen', fields: [
      { k: 'ref_day', label: 'Referenz Tag (kWh)', sel: { number: { min: 0, max: 1000, step: 1, mode: 'box' } } },
      { k: 'ref_month', label: 'Referenz Monat (kWh)', sel: { number: { min: 0, max: 10000, step: 10, mode: 'box' } } },
      { k: 'ref_year', label: 'Referenz Jahr (kWh)', sel: { number: { min: 0, max: 200000, step: 100, mode: 'box' } } }
    ]
  },
  {
    id: 'tech', title: 'Anlage (Kartentyp „Anlage“)', fields: [
      { k: 'commissioned', label: 'Inbetriebnahme (JJJJ-MM-TT)', sel: { text: {} } },
      { k: 'cost', label: 'Anlagenkosten', sel: { number: { min: 0, max: 1000000, step: 100, mode: 'box', unit_of_measurement: '€' } } },
      { k: 'pv_capacity_entity', label: 'PV-Leistung (kWp)', sel: ENT },
      { k: 'battery_capacity_entity', label: 'Batteriekapazität (kWh)', sel: ENT },
      { k: 'inverter_power_entity', label: 'Wechselrichter-Leistung', sel: ENT },
      { k: 'strings', label: 'Anzahl Strings', sel: { number: { min: 0, max: 32, step: 1, mode: 'box' } } },
      { k: 'pv_total_entities', label: 'PV-Gesamterzeugung – Summe mehrerer Sensoren', list: true, addLabel: 'Sensor', sel: ENT_SENSOR },
      { k: 'inverter_model_entity', label: 'Wechselrichter-Modell', sel: ENT },
      { k: 'inverter_serial_entity', label: 'Wechselrichter-Seriennr.', sel: ENT },
      { k: 'battery_type_entity', label: 'Batterietyp', sel: ENT },
      { k: 'feed_limit_entity', label: 'Einspeisebegrenzung (%)', sel: ENT },
      { k: 'pms_version_entity', label: 'PMS-Version', sel: ENT },
      { k: 'pms_build_entity', label: 'PMS-Build', sel: ENT },
      { k: 'pcs_version_entity', label: 'PCS-Version', sel: ENT },
      { k: 'bms_version_entity', label: 'BMS-Version', sel: ENT }
    ]
  },
  {
    id: 'strings', title: 'PV-Strings', list: 'pv_strings', itemLabel: 'String', fields: [
      { k: 'name', label: 'Name', sel: { text: {} } },
      { k: 'entity', label: 'Leistungssensor', sel: ENT_SENSOR }
    ]
  },
  {
    id: 'devices', title: 'Verbraucher (Kartentyp „Verbraucher“)', list: 'devices', itemLabel: 'Gerät', fields: [
      { k: 'name', label: 'Name', sel: { text: {} } },
      { k: 'entity', label: 'Leistungssensor', sel: ENT_SENSOR },
      { k: 'icon', label: 'Icon', sel: { icon: {} } }
    ]
  }
];

const EDITOR_CSS = `:host{display:block}
.wrap{display:flex;flex-direction:column;gap:2px}
.hint{font-size:12px;line-height:1.5;color:var(--secondary-text-color);padding:2px 2px 8px}
.grp{border:1px solid var(--divider-color);border-radius:12px;margin:6px 0;padding:2px 10px 10px}
.grp>summary{cursor:pointer;font-size:12.5px;font-weight:600;padding:9px 2px;list-style:none;display:flex;align-items:center;gap:6px}
.grp>summary::-webkit-details-marker{display:none}
.grp>summary::before{content:'▸';color:var(--secondary-text-color);font-size:11px;display:inline-block;width:10px;transition:transform .15s}
.grp[open]>summary::before{transform:rotate(90deg)}
.row{display:flex;gap:4px;align-items:flex-start;border:1px solid var(--divider-color);border-radius:10px;padding:2px 4px;margin:6px 0}
.row ha-form{flex:1;min-width:0}
.del{all:unset;cursor:pointer;flex:0 0 auto;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;color:var(--secondary-text-color);margin-top:12px;font-size:13px}
.del:hover{background:rgba(255,120,120,.15);color:#ef5350}
.add{all:unset;cursor:pointer;font-size:12px;color:var(--primary-color);padding:6px 2px;font-weight:500}
.empty{font-size:12px;color:var(--secondary-text-color);padding:4px 2px}
.imp{display:flex;flex-direction:column;gap:6px;padding:2px 2px 10px;border-bottom:1px solid var(--divider-color);margin-bottom:8px}
.impbtn{all:unset;cursor:pointer;align-self:flex-start;display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:999px;font-size:12px;font-weight:600;color:var(--primary-color);background:rgba(128,128,128,.10);border:1px solid var(--divider-color);transition:background .18s}
.impbtn:hover{background:rgba(128,128,128,.18)}
.impbtn[disabled]{opacity:.45;cursor:default}
.impbtn ha-icon{--mdc-icon-size:16px}
.impmsg{font-size:11.5px;line-height:1.45;color:var(--secondary-text-color);min-height:0}
.impmsg.ok{color:var(--success-color,#4caf50)}
.implist{margin-top:6px;display:flex;flex-direction:column;gap:2px;color:var(--secondary-text-color)}
.implist>div{display:flex;gap:8px;align-items:baseline;font-size:11px}
.implist span{flex:0 0 40%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.implist code{flex:1;min-width:0;font-size:10.5px;font-family:var(--code-font-family,monospace);text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.85}
.impnote{margin-top:6px;font-size:11px;line-height:1.45;color:var(--warning-color,#ffa726)}
`;

class PowerLoopCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = {};
    this._hass = null;
    this._imp = '';
    this._impOk = false;
    this.attachShadow({ mode: 'open' });
  }

  set hass(h) {
    this._hass = h;
    if (!this._built) this._build();
    else this.shadowRoot.querySelectorAll('ha-form').forEach(f => { f.hass = h; });
  }

  setConfig(c) {
    this._config = clone(c);
    this._build();
  }

  _emit() {
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: clone(this._config) }, bubbles: true, composed: true }));
  }

  _form(schema, data, onChange) {
    const f = document.createElement('ha-form');
    f.hass = this._hass;
    f.schema = schema;
    f.data = data;
    f.computeLabel = s => s.label || s.name;
    f.addEventListener('value-changed', ev => {
      ev.stopPropagation();
      onChange(ev.detail.value);
    });
    return f;
  }

  _src(obj) { return obj ? (this._config[obj] || {}) : this._config; }

  _valueOf(g) {
    const src = this._src(g.obj);
    const out = {};
    g.fields.forEach(f => {
      const v = src[f.k];
      out[f.k] = v === undefined && DEFAULTS[f.k] !== undefined ? DEFAULTS[f.k] : v;
    });
    return out;
  }

  _apply(g, v) {
    const c = clone(this._config);
    const put = (o, k, val) => { if (isEmpty(val)) delete o[k]; else o[k] = val; };
    if (!g.obj) { g.fields.forEach(f => put(c, f.k, v[f.k])); }
    else {
      const o = Object.assign({}, c[g.obj] || {});
      g.fields.forEach(f => put(o, f.k, v[f.k]));
      if (Object.keys(o).length) c[g.obj] = o; else delete c[g.obj];
    }
    this._config = c;
    this._emit();
  }

  _arr(g, key) {
    return (this._src(g.obj)[key] || []).slice();
  }

  _setArr(g, key, list) {
    const c = clone(this._config);
    if (g.obj) {
      const o = Object.assign({}, c[g.obj] || {});
      if (list.length) o[key] = list; else delete o[key];
      if (Object.keys(o).length) c[g.obj] = o; else delete c[g.obj];
    } else if (list.length) c[key] = list; else delete c[key];
    this._config = c;
    this._emit();
  }

  _list(g, key, itemFields, addLabel) {
    const box = document.createElement('div');
    const arr = this._arr(g, key);
    const schema = itemFields.map(f => ({ name: f.k, label: f.label, selector: f.sel }));
    const single = itemFields.length === 1;

    if (!arr.length) {
      const e = document.createElement('div');
      e.className = 'empty';
      e.textContent = 'Noch keine Einträge.';
      box.appendChild(e);
    }

    arr.forEach((item, i) => {
      const row = document.createElement('div');
      row.className = 'row';
      const isStr = typeof item !== 'object' || item === null;
      const data = isStr ? { [itemFields[0].k]: item } : Object.assign({}, item);
      row.appendChild(this._form(schema, data, v => {
        const list = this._arr(g, key);
        if (single) list[i] = v[itemFields[0].k] || '';
        else {
          const clean = Object.assign({}, v);
          Object.keys(clean).forEach(k => { if (isEmpty(clean[k])) delete clean[k]; });
          list[i] = clean;
        }
        this._setArr(g, key, list);
      }));
      const del = document.createElement('button');
      del.className = 'del';
      del.textContent = '\u2715';
      del.title = 'Entfernen';
      del.addEventListener('click', () => {
        const list = this._arr(g, key);
        list.splice(i, 1);
        this._setArr(g, key, list);
        this._build();
      });
      row.appendChild(del);
      box.appendChild(row);
    });

    const add = document.createElement('button');
    add.className = 'add';
    add.textContent = '+ ' + (addLabel || 'Eintrag') + ' hinzufügen';
    add.addEventListener('click', () => {
      const list = this._arr(g, key);
      list.push(single ? '' : {});
      this._setArr(g, key, list);
      this._build();
    });
    box.appendChild(add);
    return box;
  }

  _setDeep(obj, path, val) {
    const parts = path.split('.');
    let o = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!o[parts[i]] || typeof o[parts[i]] !== 'object') o[parts[i]] = {};
      o = o[parts[i]];
    }
    const k = parts[parts.length - 1];
    const cur = o[k];
    const empty = cur === undefined || cur === null || cur === '' || (Array.isArray(cur) && !cur.length);
    if (!empty) return false;
    o[k] = val;
    return true;
  }

  async _importEnergy() {
    if (!this._hass) return;
    const btn = this.shadowRoot.getElementById('pl-imp');
    if (btn) btn.disabled = true;
    let prefs;
    try {
      prefs = await this._hass.callWS({ type: 'energy/get_prefs' });
    } catch (e) {
      this._imp = 'Das Energie-Dashboard ist nicht eingerichtet – es wurde nichts übernommen.';
      this._impOk = false;
      this._build();
      return;
    }

    const src = (prefs && prefs.energy_sources) || [];
    const pick = (v) => (Array.isArray(v) ? v.map(x => x && (x.stat_energy_from || x.stat_energy_to || x.entity_energy_price)) : [])
      .filter(Boolean);
    const solar = [...new Set(pick(src.filter(s => s.type === 'solar')))];
    const grids = src.filter(s => s.type === 'grid');
    const batts = src.filter(s => s.type === 'battery');

    const flows = (list, dir) => {
      const out = [];
      list.forEach(s => (s['flow_' + dir] || []).forEach(f => out.push(f)));
      return out;
    };
    const gfAll = grids.filter(g => g.stat_energy_from).concat(flows(grids, 'from').filter(f => f.stat_energy_from));
    const gtAll = grids.filter(g => g.stat_energy_to).concat(flows(grids, 'to').filter(f => f.stat_energy_to));
    const gf = gfAll[0] || {};
    const gt = gtAll[0] || {};
    const topGrid = grids[0] || {};

    const gtFlowAll = flows(grids, 'to');
    const importPrice = gf.entity_energy_price || topGrid.entity_energy_price;
    const exportPrice = (gtFlowAll.find(f => f.entity_energy_price) || {}).entity_energy_price
      || topGrid.entity_energy_price_export
      || null;
    const fixedPrice = !importPrice && topGrid.number_energy_price !== null && topGrid.number_energy_price !== undefined
      ? topGrid.number_energy_price : null;

    const battCharge = (batts.find(b => b.stat_energy_to) || {}).stat_energy_to;
    const battDischarge = (batts.find(b => b.stat_energy_from) || {}).stat_energy_from;

    const wanted = [
      ['price', importPrice, 'Strompreis'],
      ['feed_in_price', exportPrice, 'Einspeisevergütung'],
      ['pv_total_entities', solar.length ? solar.slice() : null, 'PV-Gesamterzeugung'],
      ['year.pv', solar.length ? solar.slice() : null, 'Jahr · PV'],
      ['year.buy', gf.stat_energy_from, 'Jahr · Netzbezug'],
      ['year.sell', gt.stat_energy_to, 'Jahr · Einspeisung'],
      ['year.charge', battCharge, 'Jahr · Batterieladung'],
      ['year.discharge', battDischarge, 'Jahr · Batterieentladung']
    ];

    const c = clone(this._config);
    const done = [];
    let kept = 0;
    wanted.forEach(([path, val, label]) => {
      if (isEmpty(val)) return;
      if (this._setDeep(c, path, val)) done.push({ label, val });
      else kept++;
    });

    const notes = [];
    if (fixedPrice !== null) notes.push('Fester Strompreis im Energie-Dashboard (' + String(fixedPrice).replace('.', ',') + ' €/kWh) – dafür braucht die Karte eine Entität, z. B. einen Helfer.');
    if (gfAll.length > 1) notes.push('Mehrere Netzbezugs-Zähler gefunden – der erste wurde übernommen.');
    if (gtAll.length > 1) notes.push('Mehrere Einspeise-Zähler gefunden – der erste wurde übernommen.');
    if (batts.length > 1) notes.push('Mehrere Batterien gefunden – die erste wurde übernommen.');

    if (!done.length) {
      this._imp = (kept
        ? 'Alle passenden Werte sind bereits gesetzt – nichts überschrieben.'
        : 'Im Energie-Dashboard sind keine passenden Quellen hinterlegt.')
        + (notes.length ? '<div class="impnote">' + notes.map(esc).join('<br>') + '</div>' : '');
      this._impOk = false;
      this._build();
      return;
    }

    this._config = c;
    this._impOk = true;
    const html = '<b>' + done.length + (done.length === 1 ? ' Wert übernommen' : ' Werte übernommen') + '</b>'
      + (kept ? ', ' + kept + ' vorhandene unverändert' : '')
      + '. Jedes Feld bleibt frei änderbar.'
      + '<div class="implist">' + done.map(d =>
        '<div><span>' + esc(d.label) + '</span><code>' + esc(Array.isArray(d.val) ? d.val.join(', ') : d.val) + '</code></div>'
      ).join('') + '</div>'
      + (notes.length ? '<div class="impnote">' + notes.map(esc).join('<br>') + '</div>' : '');
    this._imp = html;
    this._emit();
    this._build();
  }

  _build() {
    this._built = true;
    this.shadowRoot.innerHTML = '<style>' + EDITOR_CSS + '</style><div class="wrap"><div class="hint">Weise die Entitäten deiner Anlage zu. Pflicht sind <b>PV-Erzeugung</b> und <b>Hausverbrauch</b>; alles andere ist optional und wird bei Bedarf ausgeblendet.</div>'
      + '<div class="imp"><button id="pl-imp" class="impbtn" type="button"><ha-icon icon="mdi:lightning-bolt"></ha-icon>Aus Energie-Dashboard übernehmen</button>'
      + '<div class="impmsg' + (this._impOk ? ' ok' : '') + '" id="pl-impmsg">' + (this._imp || 'Übernimmt PV-, Netz- und Batterie-Statistiken sowie Strom- und Einspeisepreise. Vorhandene Werte werden nicht überschrieben.') + '</div></div>'
      + '</div>';
    const wrap = this.shadowRoot.querySelector('.wrap');
    const imp = this.shadowRoot.getElementById('pl-imp');
    if (imp) imp.addEventListener('click', () => this._importEnergy());

    GROUPS.forEach(g => {
      const d = document.createElement('details');
      d.className = 'grp';
      if (g.open) d.open = true;
      const s = document.createElement('summary');
      s.textContent = g.title;
      d.appendChild(s);

      if (g.list) {
        d.appendChild(this._list(g, g.list, g.fields, g.itemLabel));
      } else {
        const plain = g.fields.filter(f => !f.list);
        const lists = g.fields.filter(f => f.list);
        if (plain.length) {
          d.appendChild(this._form(
            plain.map(f => ({ name: f.k, label: f.label, selector: f.sel })),
            this._valueOf(g),
            v => this._apply(g, v)
          ));
        }
        lists.forEach(f => {
          const h = document.createElement('div');
          h.style.cssText = 'font-size:12px;font-weight:600;margin:10px 2px 2px';
          h.textContent = f.label;
          d.appendChild(h);
          d.appendChild(this._list(g, f.k, [{ k: 'entity', label: 'Entität', sel: f.sel }], f.addLabel));
        });
      }
      wrap.appendChild(d);
    });
  }
}

if (!customElements.get('powerloop-card-editor')) customElements.define('powerloop-card-editor', PowerLoopCardEditor);
