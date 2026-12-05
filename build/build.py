import io, os, re, sys

ROOT = r'C:\Users\andre\Documents\Standardprojekt'
SRC = os.path.join(ROOT, 'backup', 'pv-module-live.js')
OUT = os.path.join(ROOT, 'powerloop-card', 'dist', 'powerloop-card.js')
EDITOR = os.path.join(ROOT, 'powerloop-card', 'build', 'editor.js')

s = open(SRC, encoding='utf-8').read()
errors = []


def rep(old, new, n=1, label=''):
    global s
    c = s.count(old)
    if c != n:
        errors.append(f'{label or old[:50]!r}: expected {n}, found {c}')
        return
    s = s.replace(old, new, n)


# ---------------------------------------------------------------- header
if not s.startswith('(() => {\n'):
    errors.append('header: file does not start with IIFE')
else:
    s = """/*!
 * PowerLoop Card v1.0.0
 * Animated energy ring for Home Assistant (PV · battery · grid)
 * MIT License · https://github.com/aLimp86/powerloop-card
 */
(() => {
const VERSION = '1.0.0';
""" + s[len('(() => {\n'):]

# ---------------------------------------------------------------- class name
rep('RvEnergyCard', 'PowerLoopCard', s.count('RvEnergyCard'), label='class rename')

# ---------------------------------------------------------------- setConfig
rep("""setConfig(c) {
if ((this._sec || 'ring') !== 'tech' && (this._sec || 'ring') !== 'cons' && (!c || !c.load)) throw new Error('load fehlt');
this._c = c; this._mode = 'live'; this._ym = 'pv'; this._built = false; this._ids = null; this._sg = null; this._tr = { from: [0, 0, 0], t0: null };
if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
}""",
"""setConfig(c) {
c = c || {};
if (c.section) this._sec = c.section;
if (!this._sec) this._sec = 'ring';
this._c = c; this._mode = 'live'; this._ym = 'pv'; this._built = false; this._badBuilt = false; this._ids = null; this._sg = null; this._tr = { from: [0, 0, 0], t0: null };
const sec = this._sec;
this._invalid = !(sec === 'tech' || sec === 'cons' || (!!c.load && sec !== 'none'));
if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
if (this._invalid) this._renderInvalid();
else if (this._h) this.hass = this._h;
}""", label='setConfig')

# ---------------------------------------------------------------- hass + connected
rep("""set hass(h) {
this._h = h; if (!this._built) this._build();""",
"""set hass(h) {
this._h = h;
if (!this._c) return;
if (this._invalid) { if (!this._badBuilt) this._renderInvalid(); return; }
if (!this._built) this._build();""", label='hass')

rep("connectedCallback() { if ((this._sec || 'ring') === 'ring') this._start();",
    "connectedCallback() { if (this._invalid) return; if ((this._sec || 'ring') === 'ring') this._start();",
    label='connectedCallback')

# ---------------------------------------------------------------- new methods
NEW_METHODS = """_loc() { return (this._c && this._c.locale) || 'de-DE'; }
_renderInvalid() {
this._badBuilt = true;
const sec = this._sec || 'ring';
const nm = { ring: 'Übersicht', details: 'Details', money: 'Kosten', year: 'Jahresvergleich', tech: 'Anlage', cons: 'Verbraucher' }[sec] || sec;
this.shadowRoot.innerHTML = '<style>' + CSS + '</style><ha-card><div class="cnt"><div class="hdr"><div class="ttl"><i class="ic">' + ICON.pv + '</i>'
 + '<span>PowerLoop</span><b>' + nm + '</b></div></div>'
 + '<div style="padding:18px;display:flex;flex-direction:column;gap:6px">'
 + '<div style="font-size:13px;font-weight:600">Noch keine Entitäten zugewiesen</div>'
 + '<div style="font-size:12px;line-height:1.55;color:var(--secondary-text-color)">Öffne den Karten-Editor und wähle mindestens <b>PV-Erzeugung</b> und <b>Hausverbrauch</b>. Alle weiteren Werte sind optional.</div>'
 + '</div></div></ha-card>';
}
static getStubConfig(hass) {
const ids = hass && hass.states ? Object.keys(hass.states) : [];
const pick = pats => {
for (const p of pats) { const re = new RegExp(p, 'i'); const hit = ids.find(id => re.test(id) && !/energy|kwh|total_increasing/i.test(id)); if (hit) return hit; }
return '';
};
return {
type: 'custom:powerloop-card',
pv: pick(['pv.*(power|leistung)', 'solar.*(power|leistung)', 'photovoltaic.*power', 'erzeugung.*(power|leistung)']),
load: pick(['(load|verbrauch).*(power|leistung)', 'house.*power', 'home.*power', 'total.*power']),
max_power: 6000
};
}
static getConfigElement() { return document.createElement('powerloop-card-editor'); }
getConfigElement() { return document.createElement('powerloop-card-editor'); }
getCardSize() {"""

rep('getCardSize() {', NEW_METHODS, label='new methods')

# ---------------------------------------------------------------- locale
rep("_f(v, d) { return v.toLocaleString('de-DE',",
    "_f(v, d) { return v.toLocaleString(this._loc(),", label='dup _f')
# the _loc method was inserted right before getCardSize, but _f is later; remove the accidental duplicate? no: _loc added once above.
rep("toLocaleTimeString('de-DE'", "toLocaleTimeString(this._loc()", s.count("toLocaleTimeString('de-DE'"), label='time locale')
rep("toLocaleDateString('de-DE'", "toLocaleDateString(this._loc()", s.count("toLocaleDateString('de-DE'"), label='date locale')

rep("const MON = ['Januar', 'Februar', 'M\\u00e4rz', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];",
    "const MON = Array.from({ length: 12 }, (_, i) => { const t = new Intl.DateTimeFormat(this._loc(), { month: 'long' }).format(new Date(2024, i, 1)); return t.charAt(0).toUpperCase() + t.slice(1); });",
    label='month names')

# ---------------------------------------------------------------- detached method refs
rep("const km = N.km, f = this._f;",
    "const km = N.km, f = (v, d) => this._f(v, d);", label='detached _f')

# ---------------------------------------------------------------- editor + registration
tail_re = re.compile(r"customElements\.define\('rv-energy-card'.*?\}\)\(\);\s*$", re.S)
m = tail_re.search(s)
if not m:
    errors.append('tail not found')
else:
    editor = open(EDITOR, encoding='utf-8').read()
    TAIL = """const defineCard = (tag, sec) => {
if (customElements.get(tag)) return;
customElements.define(tag, class extends PowerLoopCard { constructor() { super(); this._sec = sec; } });
};
defineCard('powerloop-card', 'ring');
defineCard('powerloop-details-card', 'details');
defineCard('powerloop-money-card', 'money');
defineCard('powerloop-year-card', 'year');
defineCard('powerloop-tech-card', 'tech');
defineCard('powerloop-consumer-card', 'cons');
defineCard('rv-energy-card', 'ring');
defineCard('rv-detail-card', 'details');
defineCard('rv-money-card', 'money');
defineCard('rv-year-card', 'year');
defineCard('rv-tech-card', 'tech');
defineCard('rv-consumer-card', 'cons');
window.customCards = window.customCards || [];
const DOC_URL = 'https://github.com/aLimp86/powerloop-card';
[['powerloop-card', 'PowerLoop Card', 'Animierter Energie-Ring: PV, Batterie und Netz – live, Tag, Monat, Jahr', true],
['powerloop-details-card', 'PowerLoop Details', 'Verlaufsgrafen für PV, Netz und Batterie', false],
['powerloop-money-card', 'PowerLoop Kosten', 'Kosten- und Einspeisebilanz', false],
['powerloop-year-card', 'PowerLoop Jahresvergleich', 'Monats- und Jahresvergleich aus Langzeitstatistiken', false],
['powerloop-tech-card', 'PowerLoop Anlage', 'Technische Daten der Anlage', false],
['powerloop-consumer-card', 'PowerLoop Verbraucher', 'Geräteliste mit eigenem Verbrauchsgrafen', false]].forEach(c => {
if (!window.customCards.some(x => x.type === c[0])) window.customCards.push({ type: c[0], name: c[1], description: c[2], preview: c[3], documentationURL: DOC_URL });
});
console.info('%c POWERLOOP %c v' + VERSION + ' ', 'background:#ffa726;color:#1a1a1a;font-weight:700;border-radius:4px 0 0 4px', 'background:#23242b;color:#e8e8ea;border-radius:0 4px 4px 0');
})();
"""
    s = s[:m.start()] + editor + '\n' + TAIL

if errors:
    print('FAILED')
    for e in errors:
        print(' -', e)
    sys.exit(1)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf-8', newline='').write(s)
print('written', OUT, len(s.encode('utf-8')), 'bytes', s.count('\n') + 1, 'lines')
