/*!
 * PowerLoop Card v4.1.3
 * Animated energy ring for Home Assistant (PV · battery · grid)
 * MIT License · https://github.com/aLimp86/powerloop-card
 */
(() => {
const VERSION = '4.1.3';

let LANG = 'de';
const EN = {"PHOTOVOLTAIK": "PHOTOVOLTAIC", "HAUPTVERBRAUCHER": "MAIN CONSUMER", "HAUSVERBRAUCH": "HOUSE CONSUMPTION", "AUTARKIE": "SELF-SUFFICIENCY", "AUTARKIE HEUTE": "SELF-SUFFICIENCY TODAY", "AUTARKIE JETZT": "SELF-SUFFICIENCY NOW", "SELBSTVERBRAUCH": "SELF-CONSUMPTION", "SELBSTVERBRAUCH HEUTE": "SELF-CONSUMPTION TODAY", "SELBSTVERBRAUCH JETZT": "SELF-CONSUMPTION NOW", "GESPART": "SAVED", "VERG\u00dcTUNG": "FEED-IN", "NETZKOSTEN": "GRID COST", "BATTERIE": "BATTERY", "NETZ": "GRID", "ERZEUGUNG": "GENERATION", "VERBRAUCH": "CONSUMPTION", "\u00dcBERSCHUSS": "SURPLUS", "DEFIZIT": "DEFICIT", "BEZUG": "IMPORT", "EINSPEISUNG": "EXPORT", "ALLE": "ALL", "ALLE WERTE": "ALL VALUES", "JETZT": "NOW", "HEUTE": "TODAY", "GESTERN": "YESTERDAY", "TAG": "DAY", "MONAT": "MONTH", "JAHR": "YEAR", "JAHRE": "YEARS", "GESAMT": "TOTAL", "DETAILS": "DETAILS", "KOSTENBILANZ": "COST BALANCE", "JAHRESVERGLEICH": "YEAR COMPARISON", "ANLAGE": "PLANT", "VERBRAUCHER": "CONSUMERS", "GER\u00c4TE": "DEVICES", "TECHNIK": "TECH", "KENNDATEN": "KEY DATA", "INBETRIEBNAHME": "COMMISSIONED", "BETRIEBSDAUER": "OPERATING TIME", "LEISTUNGSDATEN": "POWER DATA", "PV-GR\u00d6SSE": "PV SIZE", "SPEICHER": "STORAGE", "WECHSELRICHTER": "INVERTER", "STRINGS": "STRINGS", "GESAMTERTRAG": "TOTAL YIELD", "ERTRAG": "YIELD", "ERTRAG HEUTE": "YIELD TODAY", "ERTRAG PRO JAHR": "YIELD PER YEAR", "MODELL": "MODEL", "SERIENNUMMER": "SERIAL NUMBER", "SPEICHERTYP": "BATTERY TYPE", "EINSPEISEBEGRENZUNG": "EXPORT LIMIT", "ANSCHAFFUNG": "ACQUISITION", "AMORTISATION": "PAYBACK", "INVESTITION UND TARIFE": "INVESTMENT AND TARIFFS", "STROMPREIS": "ELECTRICITY PRICE", "EINSPEISESATZ": "FEED-IN RATE", "EINSPEISEVERG\u00dcTUNG": "FEED-IN TARIFF", "ERTR\u00c4GE UND PROGNOSE": "YIELD AND FORECAST", "GESPEICHERT": "STORED", "GELADEN": "CHARGED", "ENTLADEN": "DISCHARGING", "LADEMODUS": "CHARGE MODE", "BACKUP-MODUS": "BACKUP MODE", "ERL\u00d6S": "REVENUE", "PROGNOSE": "FORECAST", "GESAMTJAHR": "FULL YEAR", "BIS HEUTE": "TO DATE", "ERWARTET": "EXPECTED", "GLEICHER ZEITRAUM": "SAME PERIOD", "RESTBETRAG": "REMAINING", "EINSPARUNG UND EINSPEISUNG": "SAVINGS AND EXPORT", "STROMKOSTEN GESPART": "ELECTRICITY COST SAVED", "KOSTEN": "COSTS", "JETZT \u00b7 AUFTEILUNG DER LAST": "NOW \u00b7 LOAD BREAKDOWN", "BEREIT": "READY", "RUHT": "IDLE", "L\u00c4DT": "CHARGING", "L\u00c4DT \u2026": "CHARGING\u2026", "ENTL\u00c4DT": "DISCHARGING", "KEINE VERBRAUCHER AKTIV": "NO CONSUMERS ACTIVE", "MOMENTAN KEINE LAST": "NO LOAD RIGHT NOW", "VERBRAUCHER W\u00c4HLEN": "SELECT CONSUMER", "DATEN WERDEN GELADEN \u2026": "LOADING DATA\u2026", "VERLAUF ANZEIGEN": "SHOW HISTORY", "ERST AB MONAT": "MONTHLY ONWARDS", "SONNENAUFGANG": "SUNRISE", "SONNENUNTERGANG": "SUNSET", "TECHNISCHE FAKTEN ZUR ANLAGE": "TECHNICAL FACTS ABOUT THE PLANT", "VORJAHR": "PREVIOUS YEAR", "LAUFEND": "CURRENT", "MWh/Jahr": "MWh/year", "\u20ac/Jahr": "\u20ac/year", "\u20ac/JAHR": "\u20ac/YEAR", "AUS": "OFF", "EIN": "ON", "JAHRESVERGLEICH (STATISTIKEN)": "YEAR COMPARISON (STATISTICS)", "Allgemein": "General", "Live-Leistung (W)": "Live power (W)", "Preise": "Prices", "Tageswerte (kWh)": "Daily values (kWh)", "Monatswerte (kWh)": "Monthly values (kWh)", "Batterie, Autarkie & Modi": "Battery, self-sufficiency & modes", "Kosten & Verg\u00fctung (\u20ac)": "Cost & feed-in (\u20ac)", "Jahresvergleich (Statistiken)": "Year comparison (statistics)", "Referenzwerte f\u00fcr Skalen": "Reference values for scales", "Anlage (Kartentyp \u201eAnlage\u201c)": "Plant (card type \"Plant\")", "PV-Strings": "PV strings", "Verbraucher (Kartentyp \u201eVerbraucher\u201c)": "Consumers (card type \"Consumers\")", "Hauptverbraucher (optional)": "Main consumers (optional)", "Anlagen-Kennzahlen": "Plant figures", "Batterieleistung (Vorzeichen, + = entladen)": "Battery power (signed, + = discharging)", "Batterie laden (W)": "Battery charging (W)", "Batterie entladen (W)": "Battery discharging (W)", "Batterieladung (kWh-Z\u00e4hler)": "Battery charge (kWh counter)", "Batterieentladung (kWh-Z\u00e4hler)": "Battery discharge (kWh counter)", "Netzleistung (Vorzeichen, + = Bezug)": "Grid power (signed, + = import)", "Netzbezug (W)": "Grid import (W)", "Netzeinspeisung (W)": "Grid export (W)", "Netzleistung": "Grid power", "Batterieleistung": "Battery power", "Batterie-Ladestand": "Battery level", "Batteriekapazit\u00e4t": "Battery capacity", "Pflicht: PV-Erzeugung und Hausverbrauch. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte. Ladezustand verbessert die Genauigkeit.": "Required: PV generation and house consumption. Grid and battery: <b>one</b> signed sensor <b>or two</b> separate ones. State of charge improves accuracy.", "Optional: je String ein Leistungssensor. Ohne eigenen PV-Gesamtsensor summiert die Karte die Strings.": "Optional: one power sensor per string. Without a total PV sensor the card adds the strings up.", "Pflicht: PV-Erzeugung und Hausverbrauch. Batterie: ein Sensor mit Vorzeichen <b>oder</b> zwei (laden/entladen). Netz und Ladezustand verbessern die Genauigkeit.": "Required: PV generation and house consumption. Battery: one signed sensor <b>or</b> two (charge/discharge). Grid and state of charge improve accuracy.", "Langzeitstatistiken (kWh-Z\u00e4hler). Daraus berechnet die Karte Tag, Monat, Jahr und die Amortisation. Ein Leistungssensor (W) allein liefert keine Tages- oder Jahreswerte.": "Long-term statistics (kWh counters). The card derives day, month, year and the payback from them. A power sensor (W) alone gives no daily or yearly values.", "Diese Karte nutzt keine der Werte aus dem Energie-Dashboard.": "This card does not use any of the Energy dashboard values.", "PV: <b>ein</b> Gesamtsensor <b>oder</b> die Strings unten. Hausverbrauch: eigener Sensor <b>oder</b> aus PV + Netz berechnet. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte.": "PV: <b>one</b> total sensor <b>or</b> the strings below. House consumption: its own sensor <b>or</b> derived from PV + grid. Grid and battery: <b>one</b> signed sensor <b>or two</b> separate ones.", "Pflicht ist die PV-Erzeugung. Hausverbrauch: eigener Sensor <b>oder</b> aus PV + Netz berechnet. PV: <b>ein</b> Gesamtsensor <b>oder</b> die Strings unten. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte.": "Only PV generation is required. House consumption: its own sensor <b>or</b> derived from PV + grid. PV: <b>one</b> total sensor <b>or</b> the strings below. Grid and battery: <b>one</b> signed sensor <b>or two</b> separate ones.", "Hausverbrauch steht nicht im Energie-Dashboard \u2013 die Karte berechnet ihn aus PV, Netz und Batterie. Du kannst ihn jederzeit selbst setzen.": "House consumption is not part of the Energy dashboard \u2013 the card derives it from PV, grid and battery. You can set it yourself at any time.", "Hausverbrauch steht nicht im Energie-Dashboard \u2013 bitte im Feld \u201eHausverbrauch\u201c selbst ausw\u00e4hlen.": "House consumption is not part of the Energy dashboard \u2013 please pick it in the \u201cHouse consumption\u201d field.", "PV wird aus den Strings summiert \u2013 ein eigener Gesamtsensor ist nicht n\u00f6tig.": "PV is summed from the strings \u2013 no separate total sensor needed.", "Tageswerte (kWh) (optional)": "Daily values (kWh) (optional)", "Monatswerte (kWh) (optional)": "Monthly values (kWh) (optional)", "Batterie & Modi (optional)": "Battery & modes (optional)", "Referenzwerte f\u00fcr Skalen (optional)": "Reference values for scales (optional)", "PV-Strings (optional)": "PV strings (optional)", "Nur Darstellung \u2013 Titel, Sprache, Zeitraum-Schalter, Design und Hintergrund.": "Display only \u2013 title, language, period switch, design and background.", "Pflicht: PV-Erzeugung und Hausverbrauch. Netz, Batterie und Ladezustand verbessern die Genauigkeit.": "Required: PV generation and house consumption. Grid, battery and state of charge improve accuracy.", "Wird f\u00fcr Kosten, Ersparnis und Verg\u00fctung gebraucht \u2013 Zahl oder Entit\u00e4t. Ohne Preis zeigt die Karte keine Kosten an.": "Used for cost, savings and feed-in \u2013 a number or an entity. Without a price the card shows no cost figures.", "Nur n\u00f6tig, wenn du eigene Tagesz\u00e4hler hast. Sonst kommen die Werte aus den Statistiken.": "Only needed if you have your own daily counters. Otherwise the statistics are used.", "Nur n\u00f6tig, wenn du eigene Monatsz\u00e4hler hast. Sonst kommen die Werte aus den Statistiken.": "Only needed if you have your own monthly counters. Otherwise the statistics are used.", "Kapazit\u00e4t f\u00fcr Ladezeit und Winter-Reserve. Status und Modi gelten nur f\u00fcr die Detailkarte.": "Capacity for charge time and winter reserve. Status and modes apply to the details card only.", "Langzeitstatistiken. Daraus berechnet die Karte Tag, Monat, Jahr und die Amortisation.": "Long-term statistics. The card derives day, month, year and the payback from them.", "Nur wenn die Balken anders skaliert werden sollen als aus deinen Werten.": "Only if the bars should be scaled differently than from your values.", "Alles optional \u2013 leere Felder werden ausgeblendet.": "Everything optional \u2013 empty fields are hidden.", "Optional: je String ein Leistungssensor.": "Optional: one power sensor per string.", "Optional \u2013 der Ring zeigt den gr\u00f6\u00dften Verbraucher, die Verbraucherkarte alle.": "Optional \u2013 the ring shows the largest consumer, the consumer card all of them.", "Kartentyp": "Card type", "Ring (Live-\u00dcbersicht)": "Ring (live overview)", "Details (Verlaufsgrafen)": "Details (history charts)", "Kosten- und Einspeisebilanz": "Cost and feed-in balance", "Anlage (technische Daten)": "Plant (technical data)", "Verbraucher (Ger\u00e4teliste + Grafik)": "Consumers (device list + chart)", "Titel": "Title", "Untertitel": "Subtitle", "Zahlenformat (Locale)": "Number format (locale)", "Zeitraum-Schalter anzeigen": "Show period switch", "Farbspirale im Hintergrund": "Color spiral in background", "PV-Erzeugung": "PV generation", "PV-Erzeugung (Gesamtleistung)": "PV generation (total power)", "Pflicht: PV-Erzeugung und Hausverbrauch. PV: <b>ein</b> Gesamtsensor <b>oder</b> die Strings unten. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte.": "Required: PV generation and house consumption. PV: <b>one</b> total sensor <b>or</b> the strings below. Grid and battery: <b>one</b> signed sensor <b>or two</b> separate ones.", "Hausverbrauch": "House consumption", "Netzbezug": "Grid import", "Netzeinspeisung": "Grid export", "Batterieleistung (vorzeichenbehaftet)": "Battery power (signed)", "Batterie-Ladestand (%)": "Battery level (%)", "Sonnenstand": "Sun position", "Skala Maximalleistung": "Scale maximum power", "Skala Maximalleistung (leer = automatisch)": "Scale maximum power (empty = automatic)", "Strompreis": "Electricity price", "Einspeiseverg\u00fctung": "Feed-in tariff", "PV-Erzeugung heute": "PV generation today", "Verbrauch heute": "Consumption today", "Netzbezug heute": "Grid import today", "Einspeisung heute": "Grid export today", "Batterie-Entladung heute": "Battery discharge today", "PV-Erzeugung Monat": "PV generation this month", "Verbrauch Monat": "Consumption this month", "Netzbezug Monat": "Grid import this month", "Einspeisung Monat": "Grid export this month", "Batterie-Ladung Monat": "Battery charge this month", "Batterie-Entladung Monat": "Battery discharge this month", "Autarkie heute": "Self-sufficiency today", "Selbstverbrauch heute": "Self-consumption today", "Batterie-Status": "Battery status", "Lademodus": "Charge mode", "Backup-Modus": "Backup mode", "Wintermodus": "Winter mode", "Backup-Reserve (%)": "Backup reserve (%)", "Sicherheits-SOC (%)": "Safety SOC (%)", "Winter-Reserve (0\u20131)": "Winter reserve (0\u20131)", "Gespart \u2013 aktuell": "Saved \u2013 current", "Gespart \u2013 heute": "Saved \u2013 today", "Gespart \u2013 Monat": "Saved \u2013 month", "Gespart \u2013 Jahr": "Saved \u2013 year", "Gespart \u2013 gesamt": "Saved \u2013 total", "Verg\u00fctung \u2013 aktuell": "Feed-in \u2013 current", "Verg\u00fctung \u2013 heute": "Feed-in \u2013 today", "Verg\u00fctung \u2013 Monat": "Feed-in \u2013 month", "Verg\u00fctung \u2013 Jahr": "Feed-in \u2013 year", "Verg\u00fctung \u2013 gesamt": "Feed-in \u2013 total", "PV-Erzeugung \u2013 mehrere Statistik-IDs": "PV generation \u2013 several statistic IDs", "Startjahr": "Start year", "Referenz Tag (kWh)": "Reference day (kWh)", "Referenz Monat (kWh)": "Reference month (kWh)", "Referenz Jahr (kWh)": "Reference year (kWh)", "Inbetriebnahme (JJJJ-MM-TT)": "Commissioned (YYYY-MM-DD)", "Anlagenkosten": "Plant cost", "PV-Leistung (kWp)": "PV capacity (kWp)", "Batteriekapazit\u00e4t (kWh)": "Battery capacity (kWh)", "Wechselrichter-Leistung": "Inverter power", "Anzahl Strings": "Number of strings", "PV-Gesamterzeugung \u2013 Summe mehrerer Sensoren": "PV total \u2013 sum of several sensors", "Wechselrichter-Modell": "Inverter model", "Wechselrichter-Seriennr.": "Inverter serial", "Batterietyp": "Battery type", "Einspeisebegrenzung (%)": "Export limit (%)", "PMS-Version": "PMS version", "PMS-Build": "PMS build", "PCS-Version": "PCS version", "BMS-Version": "BMS version", "AUT.": "SELF-SUFF.", "SV": "SELF-CONS.", "SELBSTVERBR.": "SELF-CONS.", "ERZEUGT": "PRODUCING", "AUSGEGLICHEN": "BALANCED", "PFLEGE": "CARE", "SCHNELL": "FAST", "EINFACH": "SIMPLE", "VORMONAT": "PREVIOUS MONTH", "VORHER": "PREVIOUS", "LETZTES JAHR": "LAST YEAR", "VOR 2 JAHREN": "2 YEARS AGO", "BILANZ": "BALANCE", "BILANZ · PRO STUNDE": "BALANCE · PER HOUR", "BILANZ · PRO TAG": "BALANCE · PER DAY", "BILANZ · PRO MONAT": "BALANCE · PER MONTH", "BILANZ · PRO JAHR": "BALANCE · PER YEAR", "ÜBERSICHT": "OVERVIEW", "Name": "Name", "Leistungssensor": "Power sensor", "Icon": "Icon", "Statistik-ID": "Statistic ID", "Sensor": "Sensor", "String": "String", "Ger\u00e4t": "Device", "Eintrag": "Entry", "Entit\u00e4t": "Entity", "Batterie-Ladung": "Battery charge", "Batterie-Entladung": "Battery discharge", "Sprache": "Language", "Automatisch (Home-Assistant-Sprache)": "Automatic (Home Assistant language)", "Deutsch": "German", "English": "English", "Noch keine Eintr\u00e4ge.": "No entries yet.", "Standardm\u00e4\u00dfig wird die Sprache von Home Assistant verwendet.": "Home Assistant\u2019s language is used by default.", "ZEITRAUM": "PERIOD", "BEREICH": "AREA", "ZEITRAUM KOSTENBILANZ": "COST PERIOD", "ANLAGENANSICHT": "PLANT VIEW", "KENNZAHL": "METRIC", "VERGLEICHSJAHR": "COMPARISON YEAR", "ZEITRAUM VERBRAUCH": "CONSUMPTION PERIOD", "LIVE": "LIVE", "WERT": "VALUE", "ZEIT": "TIME", "LEISTUNG": "POWER", "LEISTUNGSVERLAUF": "POWER HISTORY", "NETZBEZUG UND EINSPEISUNG": "GRID IMPORT AND EXPORT", "NETZLEISTUNG": "GRID POWER", "BATTERIELEISTUNG": "BATTERY POWER", "VERBRAUCHSVERLAUF": "CONSUMPTION HISTORY", "MIT DEN PFEILTASTEN WERTE ABFRAGEN.": "USE THE ARROW KEYS TO INSPECT VALUES.", "PFEILTASTEN: WERTE": "ARROW KEYS: VALUES", "LETZTE 24 STUNDEN": "LAST 24 HOURS", "LETZTE 7 TAGE": "LAST 7 DAYS", "MAXIMAL": "MAX", "MAXIMUM": "MAXIMUM", "MINIMUM": "MINIMUM", "ZULETZT": "LATEST", "UM": "AT", "BEI": "AT", "NOCH KEINE DATEN": "NO DATA YET", "NOCH KEINE MESSWERTE F\u00dcR DIE LETZTEN 24 STUNDEN": "NO READINGS FOR THE LAST 24 HOURS YET", "KEINE DATEN IN DEN LETZTEN 24 STUNDEN": "NO DATA IN THE LAST 24 HOURS", "KEINE DATEN VERF\u00dcGBAR": "NO DATA AVAILABLE", "KEINE MESSWERTE F\u00dcR DIE LETZTEN 24 STUNDEN": "NO READINGS FOR THE LAST 24 HOURS", "KEIN GER\u00c4T GEW\u00c4HLT": "NO DEVICE SELECTED", "UNBEKANNT": "UNKNOWN", "PRO STUNDE": "PER HOUR", "PRO TAG": "PER DAY", "PRO MONAT": "PER MONTH", "PRO JAHR": "PER YEAR", "MONATSVERGLEICH": "MONTHLY COMPARISON", "SKALA 0 BIS": "SCALE 0 TO", "DATEN ERST AB MONAT": "DATA ONLY FROM MONTH", "VOLLST\u00c4NDIG": "COMPLETE", "DATEN KONNTEN NICHT GELADEN WERDEN": "DATA COULD NOT BE LOADED", "ENTFERNEN": "REMOVE", "SALDO": "BALANCE", "AUFTEILUNG DER LAST": "LOAD BREAKDOWN", "TAG ": "DAY", "WOCHE": "WEEK", "PFEILTASTEN": "ARROW KEYS", "GEGEN": "VS", "DATEN": "DATA", "UND": "AND", "SKALA": "SCALE", "MONATSWERTE IN KWH": "MONTHLY VALUES IN kWh", "MOMENTAN KEINE VERBRAUCHER AKTIV": "NO CONSUMERS ACTIVE RIGHT NOW", "KEINE GER\u00c4TE KONFIGURIERT": "NO DEVICES CONFIGURED", "WEITERES GER\u00c4T": "MORE DEVICES", "WEITERE GER\u00c4TE": "MORE DEVICES", "Energiewerte unter Euro-Betr\u00e4gen anzeigen": "Show energy values below euro amounts"};
const CICO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8z"/><path d="M12 17v5"/></svg>';
const EN_LC = {};
Object.keys(EN).forEach(k => { EN_LC[k.toLowerCase()] = EN[k]; });
const RULES = [
  [/^(.+?)\s*\((\d+(?:[.,]\d+)?)\s*%\)$/, m => T(m[1]) + ' (' + m[2] + '%)'],
  [/^([A-Za-z\u00c0-\u017f .-]+?)\s+(\d+(?:[.,]\d+)?)\s*%$/, m => T(m[1]) + ' ' + m[2] + '%'],
  [/^von\s+([\d.,]+)\s*(kWp?|kWh|kW)$/i, m => 'of ' + m[1] + ' ' + m[2]],
  [/^(\d{4})\s+gegen\s+(\d{4})$/, m => m[1] + ' vs ' + m[2]],
  [/^(\d{4})\s*\u00b7\s*(laufend|vorjahr)$/i, m => m[1] + ' \u00b7 ' + (/laufend/i.test(m[2]) ? 'current' : 'previous year')],
  [/^GEGEN\u00dcBER\s+GESAMTJAHR\s+(\d{4})$/i, m => 'vs full year ' + m[1]],
  [/^GEGEN\u00dcBER\s+(\d{4})$/i, m => 'vs ' + m[1]],
  [/^(\d+)\s+JAHRE?$/i, m => m[1] + (m[1] === '1' ? ' year' : ' years')],
  [/^(\d+(?:,\d+)?)\s+Jahre?$/i, m => m[1] + (m[1] === '1' ? ' year' : ' years')],
  [/^(\d+)\s*T$/, m => m[1] + 'd'],
  [/^bis\s+(\d{1,2}:\d{2})$/i, m => 'until ' + m[1]],
];
function T(s, lang) {
if (s === null || s === undefined) return s;
if ((lang || LANG) !== 'en') return s;
const k = String(s).trim();
if (!k) return s;
if (EN[k]) return EN[k];
const lc = EN_LC[k.toLowerCase()];
if (lc) return lc;
for (let i = 0; i < RULES.length; i++) {
const m = k.match(RULES[i][0]);
if (m) return RULES[i][1](m);
}
return s;
}
function trText(v, lang) {
if (!v || !/[A-Za-z\u00c0-\u017f]/.test(v)) return v;
const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(v);
const t = T(m[2], lang);
return t === m[2] ? v : m[1] + t + m[3];
}
function trNode(n, lang) {
if (!n) return;
if (n.nodeType === 3) { const v = trText(n.nodeValue, lang); if (v !== n.nodeValue) n.nodeValue = v; return; }
if (n.nodeType !== 1) return;
const tag = n.tagName.toLowerCase();
if (tag === 'style' || tag === 'script') return;
const kids = n.childNodes;
for (let i = 0; i < kids.length; i++) trNode(kids[i], lang);
}
function trSchema(sel) {
if (!sel || LANG !== 'en' || !sel.select || !Array.isArray(sel.select.options)) return sel;
const out = Object.assign({}, sel);
out.select = Object.assign({}, sel.select, { options: sel.select.options.map(o => Object.assign({}, o, { label: T(o.label) })) });
return out;
}
function resolveLang(c, hass) {
const own = String((c && c.language) || '').toLowerCase();
if (own === 'de' || own === 'en') return own;
let hl = '';
try { hl = String((hass && hass.locale && hass.locale.language) || (hass && hass.language) || '').toLowerCase(); } catch (e) {}
if (hl) return hl.indexOf('de') === 0 ? 'de' : 'en';
return 'en';
}
function installTr(el) {
if (!el || !el.shadowRoot || el.__tr) return;
el.__tr = new MutationObserver(list => {
const lang = el.__lang || LANG;
if (lang !== 'en') return;
for (let i = 0; i < list.length; i++) {
const m = list[i];
if (m.type === 'characterData') trNode(m.target, lang);
else for (let j = 0; j < m.addedNodes.length; j++) trNode(m.addedNodes[j], lang);
}
});
el.__tr.observe(el.shadowRoot, { childList: true, subtree: true, characterData: true });
}

const SRC = [{ n: 'PV', c: [255, 167, 38] }, { n: 'Batt', c: [38, 198, 162] }, { n: 'Netz', c: [77, 141, 255] }];
let YC = null, YCP = null;
const ICON = {
pv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16.6h16l-2.4-8.6H6.4L4 16.6Z"/><path d="M9.6 8v8.6M14.4 8v8.6M4.9 12.3h14.2"/></svg>',
gr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 7.6 20.8M12 3.2l4.4 17.6"/><path d="M8.4 9.5h7.2M6.9 14.7h10.2M4.4 20.8h15.2"/></svg>',
ba: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.6" y="7.4" width="17" height="9.2" rx="2.3"/><path d="M21.6 10.4v3.2"/><rect x="4.6" y="9.4" width="12.8" height="5.2" rx="1.1" fill="currentColor" stroke="none" opacity=".3"/><rect class="baf" x="4.6" y="9.4" width="12.8" height="5.2" rx="1.1" fill="currentColor" stroke="none"/></svg>',
bo: '<svg class="bolt" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M13.4 2 5.7 13.5h4.8L8.9 22 16.6 10.4h-4.9L13.4 2Z"/></svg>',
eu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16.9 5.6a6.6 6.6 0 1 0 0 12.8"/><path d="M4.2 10h8.6M4.2 13.6h8.6"/></svg>',
ch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 20.2V10.6M9.4 20.2V4.2M14.6 20.2v-6.8M19.8 20.2V7.4"/></svg>',
sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.4 5.4l1.7 1.7M16.9 16.9l1.7 1.7M18.6 5.4l-1.7 1.7M7.1 16.9l-1.7 1.7"/></svg>'
};
// Keep units, missing values, and energy allocation in one place.
const escapeHTML = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const finiteNumber = value => {
 const n = typeof value === 'number' ? value : (typeof value === 'string' && value.trim() !== '' ? Number(value) : NaN);
 return Number.isFinite(n) ? n : null;
};
const sum = values => values.reduce((a, b) => a + b, 0);
// Attribution is an estimate when only net meters are available. Every flow into
// the battery or out to the grid must be removed from the corresponding load share.
function allocateLoad(pv, bought, exported, charged, discharged, pvChargeHint) {
 const p = Math.max(0, pv || 0), b = Math.max(0, bought || 0), e = Math.max(0, exported || 0);
 const c = Math.max(0, charged || 0), d = Math.max(0, discharged || 0);
 const pvAfterExport = Math.max(0, p - e), battExport = Math.min(d, Math.max(0, e - p));
 // In the absence of time-resolved data, assume PV charges first. Bound a
 // time-resolved hint by the measured flows so that it cannot create energy.
 const pvCharge = Math.max(0, Math.min(c, pvAfterExport, Number.isFinite(pvChargeHint) ? pvChargeHint : c));
 const gridCharge = Math.min(b, Math.max(0, c - pvCharge));
 return { pv: Math.max(0, pvAfterExport - pvCharge), grid: Math.max(0, b - gridCharge), battery: Math.max(0, d - battExport), pvCharge, gridCharge };
}
const fr = x => x - Math.floor(x);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const MET = [
{ k: 'pv', n: 'Erzeugung', s: 'PV', c: '#ffa726', good: 1 },
{ k: 'load', n: 'Verbrauch', s: 'Verbrauch', c: '#42a5f5', good: 0 },
{ k: 'buy', n: 'Netzbezug', s: 'Bezug', c: '#4d8dff', good: -1 },
{ k: 'sell', n: 'Einspeisung', s: 'Einspeisung', c: '#66bb6a', good: 1 }
];
const CSS = `:host{display:block}:host{--pl-pv:var(--warning-color, var(--accent-color, var(--primary-color, #8a8f98)));--pl-pv-line:var(--pl-pv);--pl-pv-viv:var(--pl-pv);--pl-pv-ink:var(--pl-pv);--pl-nav:var(--primary-color, var(--accent-color, #8a8f98));--pl-nav-ink:var(--pl-nav);--pl-grid:var(--info-color, var(--primary-color, #8a8f98));--pl-grid-ink:var(--pl-grid);--pl-batt:var(--primary-color, var(--success-color, var(--accent-color, #8a8f98)));--pl-batt-ink:var(--pl-batt);--pl-load:var(--accent-color, var(--primary-color, #8a8f98));--pl-load-ink:var(--pl-load);--pl-cons:var(--disabled-text-color, var(--secondary-text-color, #8f9298));--pl-money:var(--accent-color, var(--primary-color, #8a8f98));--pl-money-ink:var(--pl-money);--pl-ok:var(--success-color, var(--accent-color, #8a8f98));--pl-ok-ink:var(--pl-ok);--pl-bad:var(--error-color, var(--accent-color, #8a8f98));--pl-focus:var(--accent-color, var(--primary-color, #8a8f98));--pl-bar:var(--primary-color, #8a8f98);--pl-s1:var(--warning-color, var(--accent-color, #8a8f98));--pl-s2:var(--accent-color, var(--primary-color, #8a8f98));--pl-s3:var(--primary-color, #8a8f98);--pl-track:var(--divider-color, rgba(128,128,128,.2));--pl-on-accent:#14151a;--pl-on-bright:#14151a;--pl-fs-xs:max(12px,.78rem);--pl-fs-sm:max(12.5px,.82rem);--pl-fs-md:max(13.5px,.88rem);--pl-ymonth:calc(var(--pl-fs-sm) * 1.2 + 6px);--pl-card-bg-solid:var(--ha-card-background, var(--card-background-color, #1f2027));--pl-scroll:rgba(255,255,255,.32);--pl-scroll-hover:rgba(255,255,255,.5);--pl-card-divider:var(--divider-color, rgba(255,255,255,.14))}:host([data-pl-theme="light"]){--pl-track:var(--divider-color, rgba(100,116,139,.22));--pl-on-accent:#ffffff;--pl-on-bright:#14151a;--pl-card-bg-solid:var(--ha-card-background, var(--card-background-color, #fefaf8));--pl-scroll:rgba(71,85,105,.35);--pl-scroll-hover:rgba(51,65,85,.55);--pl-card-divider:var(--divider-color, rgba(71,85,105,.18))}ha-card{background:var(--ha-card-background,var(--lumina-card-background,var(--card-background-color,var(--primary-background-color))))!important;border:var(--ha-card-border-width,1px) solid var(--ha-card-border-color,var(--divider-color,transparent))!important;border-radius:var(--ha-card-border-radius,var(--lumina-card-radius,var(--ha-border-radius-lg,12px)))!important;box-shadow:var(--ha-card-box-shadow,var(--lumina-card-shadow,none))!important;backdrop-filter:var(--ha-card-backdrop-filter,var(--lumina-card-blur,none))!important;-webkit-backdrop-filter:var(--ha-card-backdrop-filter,var(--lumina-card-blur,none))!important;padding:4px;color:var(--primary-text-color)}:host(.ring) ha-card{padding:0}:host(.ring) .hdr{padding:0 4px}.hdr{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap}.ttl{display:flex;align-items:center;gap:8px;padding:4px 2px;min-width:0}.ttl .ic{display:flex;align-items:center;color:var(--pl-pv)}.ttl svg{width:15px;height:15px;flex:none;color:inherit}.ttl span{font-size:var(--pl-fs-xs);letter-spacing:.14em;color:var(--secondary-text-color);white-space:nowrap;text-transform:uppercase}.ttl b{font-size:max(11px,0.875rem);font-weight:600;color:var(--primary-text-color);white-space:nowrap}.r{margin-left:auto}.r{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end}.segwrap{display:flex;align-items:center;flex:0 0 auto;justify-content:flex-start;max-width:100%;overflow-x:auto;scrollbar-width:none;margin:14px 0 2px}.segwrap::-webkit-scrollbar{display:none}.seg{display:inline-flex;align-items:center;gap:2px;padding:4px;border-radius:999px;background:rgba(128,128,128,.12);border:1px solid rgba(128,128,128,.22);margin:0 auto;flex:0 0 auto}.seg button{all:unset;cursor:pointer;box-sizing:border-box;min-height:34px;min-width:44px;position:relative;display:inline-flex;align-items:center;justify-content:center;padding:0 14px;border-radius:999px;font-size:var(--pl-fs-sm);letter-spacing:.14em;text-transform:uppercase;color:var(--secondary-text-color);white-space:nowrap;touch-action:manipulation;transition:background .22s,color .22s,box-shadow .22s}.seg button::after{content:'';position:absolute;left:0;right:0;top:-5px;bottom:-5px}.seg button:hover{color:var(--primary-text-color)}.seg button.on{color:var(--pl-pv);font-weight:500;background:color-mix(in srgb, var(--pl-pv-viv) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-pv-viv) 55%, transparent)}.sun{display:flex;align-items:center;gap:8px;padding:4px 2px}.sun svg{width:15px;height:15px;flex:none;color:var(--pl-pv)}.sun span{font-size:var(--pl-fs-xs);letter-spacing:.14em;color:var(--secondary-text-color);white-space:nowrap}.sun b{font-size:max(11px,0.875rem);font-weight:600;font-variant-numeric:tabular-nums;color:var(--primary-text-color)}.cnt{max-width:1400px;margin:0 auto;container-type:inline-size;container-name:card;overflow:hidden}.cnt small{margin-left:.26em}.rw{position:relative;margin:6px auto 4px;width:100%;aspect-ratio:1/.78;max-height:860px}canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}.ctr{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center}.big{font-weight:500;line-height:1;font-variant-numeric:tabular-nums}.lbl{margin-top:.32em;letter-spacing:.2em;color:var(--secondary-text-color)}.ctr .big, .ctr .lbl{position:relative;z-index:1}.ov{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;gap:1px;white-space:nowrap;font-variant-numeric:tabular-nums;pointer-events:none;will-change:transform;transition:opacity .6s ease;line-height:1}.ov .ic{display:flex;align-items:center;justify-content:center}.ov svg{display:block;width:18px;height:18px;flex:none}.ov b{display:block;font-weight:600;font-size:max(11px,0.9375rem);line-height:1.05;letter-spacing:.01em}.ov small{display:inline-block;font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color,#8d97ab);vertical-align:baseline}.ov.pv{color:var(--pl-pv)}.ov.gr{color:var(--pl-grid)}.ov.ba{color:var(--pl-batt)}.ov.off{opacity:0;transition:opacity .3s ease}.ov.z{opacity:0;transition:opacity .4s ease}#bbt{position:absolute;left:100%;top:-1px;display:flex;opacity:0;pointer-events:none;transition:opacity .5s ease}#bbt svg{width:11px;height:11px}.ov .ic{position:relative}.hero{position:relative;box-sizing:border-box;padding:8px 14px 16px;border-radius:var(--ha-card-border-radius,var(--lumina-card-radius,var(--ha-border-radius-lg,12px)));box-shadow:inset 0 0 26px -16px var(--ring-glow,transparent)}.hero::before{content:'';position:absolute;inset:0;border-radius:inherit;background:var(--ring-bg,none);-webkit-mask-image:radial-gradient(circle at 50% var(--ring-cy,50%),rgba(0,0,0,.15) 0%,rgba(0,0,0,.10) 55%,rgba(0,0,0,.075) 100%);mask-image:radial-gradient(circle at 50% var(--ring-cy,50%),rgba(0,0,0,.15) 0%,rgba(0,0,0,.10) 55%,rgba(0,0,0,.075) 100%);pointer-events:none;z-index:0}.ktc{text-align:center}.ktc .kbs{margin:3px auto 0;font-size:var(--pl-fs-xs);color:var(--pl-money);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:22ch}.kbolt svg{width:1.15em;height:1.15em;color:var(--pl-batt);vertical-align:-.16em;margin-left:.35em}.kbv{margin-top:6px;font-size:max(11px,1.5rem);font-weight:600;line-height:1.15;font-variant-numeric:tabular-nums;white-space:nowrap}.kbv small{font-size:max(11px,0.875rem);font-weight:400;color:var(--secondary-text-color,#8d97ab)}@container card (max-width:520px){.ttl{flex-direction:column;align-items:flex-start;gap:1px}.ttl .ic{display:none}.ttl span{font-size:var(--pl-fs-xs);letter-spacing:.08em}.ttl b{font-size:max(11px,0.8125rem)}.hdr{gap:6px}.ktc .kbs{font-size:var(--pl-fs-xs)}.kbv{font-size:max(11px,1.1875rem)}.seg button{padding:0 11px;font-size:var(--pl-fs-xs);letter-spacing:.08em;min-height:34px}.segwrap{margin:10px 0 0}.sun span{font-size:var(--pl-fs-xs);letter-spacing:.06em}.sun b{font-size:max(11px,0.8125rem)}.ov b{font-size:max(11px,0.7812rem)}.ov small{font-size:var(--pl-fs-xs)}.ov svg{width:15px;height:15px}}.tl{font-size:var(--pl-fs-sm);letter-spacing:.16em;color:var(--secondary-text-color);min-height:2.9em}.yr{padding:16px 18px;border-radius:16px;background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.2)}.st{min-width:0}.st .l{font-size:var(--pl-fs-sm);letter-spacing:.12em;color:var(--secondary-text-color)}.st .v{margin-top:4px;font-size:max(11px,1.5rem);font-weight:600;white-space:nowrap}.st .v small{font-size:max(11px,0.8125rem);font-weight:400;color:var(--secondary-text-color)}.st .d{margin-top:3px;font-size:max(11px,0.875rem);min-height:18px}.ybars{display:flex;gap:6px;height:clamp(96px,15vw,150px);margin-top:16px;align-items:stretch;border-bottom:1px solid var(--pl-track);position:relative}.ybrw{display:flex;align-items:stretch;gap:8px;margin-top:16px}.ybrw .ybars{margin-top:0;flex:1;min-width:0}.yax{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;padding-bottom:var(--pl-ymonth);min-width:58px;font-size:var(--pl-fs-xs);line-height:1;color:var(--secondary-text-color);font-variant-numeric:tabular-nums;white-space:nowrap}.yax .sk{width:38px;height:10px}.mg{flex:1;display:flex;flex-direction:column;align-items:center;min-width:0;position:relative}.mg[data-tip]::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 4px);transform:translateX(-50%) translateY(4px);background:rgba(24,24,28,.94);color:#f2f2f4;font-size:var(--pl-fs-xs);font-weight:500;letter-spacing:0;line-height:1.35;padding:6px 10px;border-radius:9px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .12s,transform .12s;z-index:6;box-shadow:0 8px 20px rgba(0,0,0,.32);border:1px solid rgba(255,255,255,.12)}.mg[data-tip]:focus::after, .mg[data-tip].tipon::after{opacity:1;transform:translateX(-50%)}.mg:first-child[data-tip]::after{left:0;transform:translateY(4px)}.mg:first-child[data-tip]:focus::after, .mg:first-child[data-tip].tipon::after{transform:none}.mg:last-child[data-tip]::after{left:auto;right:0;transform:translateY(4px)}.mg:last-child[data-tip]:focus::after, .mg:last-child[data-tip].tipon::after{transform:none}@media (hover:hover) and (pointer:fine){.mg[data-tip]:hover::after{opacity:1;transform:translateX(-50%)}.mg:first-child[data-tip]:hover::after, .mg:last-child[data-tip]:hover::after{transform:none}}.mb{flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center;gap:2px}.mb i{display:block;flex:1;max-width:14px;border-radius:4px 4px 0 0;transition:height .8s ease;height:0}.mb i.p{background:linear-gradient(180deg,color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 30%,transparent),color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 15%,transparent));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 42%,transparent)}.mg span{margin-top:6px;font-size:var(--pl-fs-sm);color:var(--secondary-text-color)}.mg.cur span{color:var(--primary-text-color);font-weight:700}.mg:focus-visible{outline:2px solid var(--pl-focus);outline-offset:2px;border-radius:4px}.ylg b.swp{background:linear-gradient(180deg,color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 34%,transparent),color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 18%,transparent));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 46%,transparent)}.ylg .yunit{margin-left:auto;font-variant-numeric:tabular-nums}.ylg{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:10px;font-size:var(--pl-fs-sm);letter-spacing:.02em;color:var(--secondary-text-color)}.ylg b{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:middle}.yr{border-radius:24px;padding:8px 19px 10px;border:1px solid transparent;transition:background .3s ease,border-color .3s ease}.yr.pv{--pl-ym:var(--pl-pv-viv);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-pv-viv) 13%, transparent),color-mix(in srgb, var(--pl-pv-viv) 3%, transparent));border-color:color-mix(in srgb, var(--pl-pv-viv) 24%, transparent)}.yr.load{--pl-ym:var(--pl-load);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-load) 13%, transparent),color-mix(in srgb, var(--pl-load) 3%, transparent));border-color:color-mix(in srgb, var(--pl-load) 24%, transparent)}.yr.buy{--pl-ym:var(--pl-grid);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-grid) 13%, transparent),color-mix(in srgb, var(--pl-grid) 3%, transparent));border-color:color-mix(in srgb, var(--pl-grid) 24%, transparent)}.yr.sell{--pl-ym:var(--pl-ok);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-ok) 13%, transparent),color-mix(in srgb, var(--pl-ok) 3%, transparent));border-color:color-mix(in srgb, var(--pl-ok) 24%, transparent)}#mp button.on[data-m="pv"]{color:var(--pl-pv);background:color-mix(in srgb, var(--pl-pv-viv) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-pv-viv) 55%, transparent)}#mp button.on[data-m="load"]{color:var(--pl-load);background:color-mix(in srgb, var(--pl-load) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-load) 55%, transparent)}#mp button.on[data-m="buy"]{color:var(--pl-grid);background:color-mix(in srgb, var(--pl-grid) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-grid) 55%, transparent)}#mp button.on[data-m="sell"]{color:var(--pl-ok);background:color-mix(in srgb, var(--pl-ok) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-ok) 55%, transparent)}.ycatseg{margin:12px 0 0}.segcats{max-width:100%}.segcats button{box-sizing:border-box;min-height:34px;min-width:52px;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:0 7px;font-size:var(--pl-fs-xs);letter-spacing:0;white-space:nowrap}.segcats button i{width:6px;height:6px;border-radius:2px;display:inline-block;flex:0 0 auto}.ycap{margin:0 0 11px;font-size:var(--pl-fs-xs);letter-spacing:.1em;text-transform:uppercase;color:var(--secondary-text-color)}.ygrp{margin-top:11px}.ygrp .kst{height:auto;min-height:44px}.ygrp .kst .krow{min-height:29px}.ygrp .kst .v{font-size:max(11px,1.5625rem);line-height:1.15}.ygrp .kst .v small{font-size:var(--pl-fs-sm)}.ygrp .kst .cmp{min-height:16px;margin-top:1px}.ydiv{height:1px;background:rgba(128,128,128,.2);margin:12px 0}.yr .ybars{height:clamp(82px,5.125rem,180px);margin-top:0}.yr .ybrw{margin-top:10px}.ybars::before{content:'';position:absolute;left:0;right:0;top:calc((100% - var(--pl-ymonth))/2);border-top:1px dashed var(--pl-track);pointer-events:none;z-index:0}.ybars::after{content:'';position:absolute;left:0;right:0;top:0;border-top:1px solid var(--pl-track);pointer-events:none;z-index:0}.ybars>.mg, .ybars>.ysk{position:relative;z-index:1}.yr .ylg{margin-top:8px}.ysegwrap{display:flex;justify-content:center;margin:10px 0 0}@container card (min-width:381px){.yr .ybars{height:clamp(102px,6.375rem,218px)}}.panels{display:grid;gap:12px;margin-top:0}.pan.money{min-width:0}.pan.money .kst, .pan.money .krow, .pan.money .cmp, .pan.money .kstats{min-width:0}.pan.money .krow .l{min-width:0;overflow:hidden;text-overflow:ellipsis}.pan.money .cmp>div{min-width:0;overflow:hidden}.pan.money .cmp .lb{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@container card (max-width:400px){.pan.money .krow .l{font-size:var(--pl-fs-xs);letter-spacing:.03em}.pan.money .kst .v{font-size:max(11px,1.25rem)}.pan.money .kgt{font-size:var(--pl-fs-xs);letter-spacing:.08em}}@container card (max-width:340px){.pan.money .seg button{padding:0 7px;font-size:var(--pl-fs-xs);letter-spacing:.01em;min-height:34px}.pan.money .seg{gap:2px}.pan.money .segwrap{overflow-x:auto;scrollbar-width:none}.ptabwrap .seg button{padding:0 7px;font-size:var(--pl-fs-xs);letter-spacing:.01em;min-height:34px}.ptabwrap .seg{gap:2px}.ptabwrap .segwrap{overflow-x:auto;scrollbar-width:none}}.psegwrap{display:flex;justify-content:center;margin:10px 0 6px}.ptab{display:grid;min-height:466px}@container card (min-width:381px){.ptab{min-height:480px}}.ptab>.pan{grid-area:1/1;visibility:hidden;pointer-events:none}.ptab>.pan.act{visibility:visible;pointer-events:auto}.pan.ba .ctl{margin-top:auto}.tcard{border-radius:24px;padding:8px 15px 14px;border:1px solid rgba(128,128,128,.22);background:linear-gradient(160deg,rgba(128,128,128,.1),rgba(128,128,128,.03))}.tsegwrap{display:flex;justify-content:center;margin:10px 0 6px}.ttab{display:grid;min-height:466px}@container card (min-width:381px){.ttab{min-height:480px}}.ttab>.pan{grid-area:1/1;visibility:hidden;pointer-events:none;padding:4px 2px 0;background:transparent;border-color:transparent}.ttab>.pan.act{visibility:visible;pointer-events:auto}.tcard .kst{height:auto;min-height:44px}.tcard .kst .krow{min-height:28px}.tcard .kst .l{font-size:var(--pl-fs-xs);letter-spacing:.08em}.tcard .kst .v{font-size:max(11px,1.375rem);line-height:1.2}.tcard .kst .v small{font-size:var(--pl-fs-xs);margin-left:.22em}.tcard .kst .v.txt{font-size:var(--pl-fs-xs);font-weight:600;white-space:nowrap}.tcard .kgt{margin:0 0 11px}.tcard .kgt:first-child{margin-top:0}.tcard .kdiv{margin:12px 0}#pseg button.on[data-p="nz"]{color:var(--pl-grid);background:color-mix(in srgb, var(--pl-grid) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-grid) 50%, transparent)}#pseg button.on[data-p="ba"]{color:var(--pl-batt);background:color-mix(in srgb, var(--pl-batt) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-batt) 50%, transparent)}.pan{padding:16px 18px;border-radius:18px;border:1px solid rgba(128,128,128,.18);background:linear-gradient(160deg,rgba(128,128,128,.055),rgba(128,128,128,.055)),var(--ha-card-background,var(--card-background-color,#1c1c1c))}.pan.ba{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-batt) 13%, transparent),color-mix(in srgb, var(--pl-batt) 3%, transparent)),var(--ha-card-background,var(--card-background-color,#1c1c1c));border-color:color-mix(in srgb, var(--pl-batt) 26%, transparent)}.pan.money{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-money) 15%, transparent),color-mix(in srgb, var(--pl-money) 3%, transparent));border-color:color-mix(in srgb, var(--pl-money) 30%, transparent)}.ksegbot{display:flex;justify-content:center;margin:18px 0 0}.kstats{margin-top:14px}.kgt{margin:0 0 8px;font-size:var(--pl-fs-xs);letter-spacing:.1em;text-transform:uppercase;color:var(--secondary-text-color)}:host(.cons){height:100%}.cpanel{height:560px;box-sizing:border-box;border-radius:24px;padding:10px 16px 14px;border:1px solid color-mix(in srgb, var(--pl-cons) 30%, transparent);background:linear-gradient(160deg,color-mix(in srgb, var(--pl-cons) 15%, transparent),color-mix(in srgb, var(--pl-cons) 3%, transparent))}.clist{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:flex-start;overflow-y:auto;overflow-x:hidden;padding:0;min-width:0;scrollbar-width:thin;overscroll-behavior:contain}:host(.cons) .cnt{display:flex;flex-direction:column;height:100%}:host(.cons) .cpanel{display:flex;flex-direction:column;flex:1 1 auto;min-width:0;min-height:0}:host(.cons) .clist{flex:1 1 auto}.clist .crow{position:relative;display:flex;flex:0 0 auto;align-items:baseline;justify-content:space-between;gap:12px;min-height:44px;border-bottom:1px solid rgba(128,128,128,.12);cursor:pointer;border-radius:8px;padding:6px 8px;margin:0;touch-action:manipulation;transition:background .18s}.clist .crow:hover{background:rgba(128,128,128,.08)}.clist .crow.sel{background:color-mix(in srgb, var(--pl-cons) 12%, transparent)}.clist .crow.sel .l{color:var(--primary-text-color)}.clist .crow.sel .cb b{background:linear-gradient(90deg,var(--pl-cons),color-mix(in srgb, var(--pl-cons) 45%, transparent))}.clist .crow:last-child{border-bottom:none}.clist .crow .l{font-size:var(--pl-fs-xs);letter-spacing:.08em;color:var(--secondary-text-color);white-space:normal;overflow-wrap:anywhere}.clist .crow .v{font-size:max(11px,1.0625rem);font-weight:600;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}.clist .crow .cb{position:absolute;left:0;right:0;bottom:0;height:3px;border-radius:2px;background:color-mix(in srgb, var(--pl-cons) 14%, transparent);overflow:hidden}.clist .crow .cb b{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,var(--pl-cons),color-mix(in srgb, var(--pl-cons) 50%, transparent))}.cpanel .kgt{color:var(--pl-cons)}.kdiv{height:1px;background:rgba(128,128,128,.2);margin:12px 0 12px}.kue{margin-top:1px;text-align:right;font-size:var(--pl-fs-xs);line-height:1.35;color:var(--secondary-text-color);font-variant-numeric:tabular-nums}.kue:empty{display:none}.kue small{font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color);margin-left:.22em}.kst{min-height:66px}.kst+.kst{margin-top:2px}.kst .krow{display:flex;align-items:baseline;justify-content:space-between;gap:12px;min-height:29px}.kst .l{font-size:var(--pl-fs-xs);letter-spacing:.12em;color:var(--secondary-text-color);white-space:normal;overflow-wrap:anywhere}.kst .v{font-size:max(11px,1.375rem);font-weight:600;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}.kst .v small{font-size:var(--pl-fs-sm);font-weight:400;color:var(--secondary-text-color);margin-left:.26em}.kwrap{margin-top:22px;padding-top:14px;border-top:1px solid rgba(128,128,128,.2)}.khead{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:8px}.klab{font-size:var(--pl-fs-xs);letter-spacing:.14em;text-transform:uppercase;color:var(--secondary-text-color);white-space:nowrap}.kleg{display:flex;align-items:center;gap:5px;font-size:var(--pl-fs-xs);letter-spacing:.02em;color:var(--secondary-text-color);white-space:nowrap}.kleg i{width:7px;height:7px;border-radius:2px;display:inline-block}.kleg i.up{background:var(--pl-ok)}.kleg i.dn{background:var(--pl-bad);margin-left:8px}.kchart{position:relative;height:clamp(128px,8rem,248px)}.klv{display:none;flex-direction:column;justify-content:center;gap:13px;height:100%}.klvbar{display:flex;height:8px;border-radius:4px;overflow:hidden;background:rgba(128,128,128,.10);opacity:.38}.klvbar i{display:block;height:100%;transition:width .4s ease}.klvleg{display:flex;flex-wrap:wrap;gap:5px 18px;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);font-variant-numeric:tabular-nums;opacity:.62}.klvleg span{white-space:nowrap}.klvleg b{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px}.klvemp{font-size:var(--pl-fs-xs);color:var(--secondary-text-color);letter-spacing:.04em;opacity:.62}.kchart canvas{display:block;width:100%;height:100%;cursor:crosshair;outline:none;touch-action:pan-y}.kchart canvas:focus-visible{outline:2px solid var(--pl-focus);outline-offset:-2px;border-radius:8px}@container card (max-width:380px){.kchart{height:clamp(118px,7.4rem,228px)}.kst .v{font-size:max(11px,1.3125rem)}.kst .l{font-size:var(--pl-fs-xs)}.ygrp .kst .v, .tcard .kst .v{font-size:max(11px,1.3125rem)}}#kseg button.on{color:var(--pl-money);background:color-mix(in srgb, var(--pl-money) 18%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-money) 55%, transparent)}#kseg button.on:hover{color:var(--pl-money)}.kbal{font-size:max(11px,1.25rem)}.cmp{margin-top:2px;font-size:var(--pl-fs-xs);line-height:1.5;color:var(--secondary-text-color);font-variant-numeric:tabular-nums;display:flex;flex-wrap:wrap;gap:1px 12px}.cmp>div{white-space:normal}.cmp b{font-weight:600;font-size:var(--pl-fs-xs)}.cmp b.up{color:var(--pl-ok)}.cmp b.dn{color:var(--pl-bad)}.cmp b.eq{color:var(--secondary-text-color)}.cmp small{font-size:var(--pl-fs-xs);margin-left:2px;font-weight:400;color:var(--secondary-text-color)}.cmp .lb{margin-left:5px;font-size:var(--pl-fs-xs);letter-spacing:.05em;text-transform:uppercase}.ylab{font-size:var(--pl-fs-sm);letter-spacing:.03em;color:var(--secondary-text-color);font-weight:700}.ptabwrap{border-radius:24px;padding:8px 14px 14px 13px;border:1px solid transparent;transition:background .3s ease,border-color .3s ease}.ptabwrap.pv{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-pv-viv) 14%, transparent),color-mix(in srgb, var(--pl-pv-viv) 3%, transparent));border-color:color-mix(in srgb, var(--pl-pv-viv) 26%, transparent)}.ptabwrap.nz{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-grid) 14%, transparent),color-mix(in srgb, var(--pl-grid) 3%, transparent));border-color:color-mix(in srgb, var(--pl-grid) 26%, transparent)}.ptabwrap.ba{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-batt) 13%, transparent),color-mix(in srgb, var(--pl-batt) 3%, transparent));border-color:color-mix(in srgb, var(--pl-batt) 26%, transparent)}.ptabwrap.all{background:linear-gradient(160deg,rgba(128,128,128,.16),rgba(128,128,128,.04));border-color:rgba(128,128,128,.30)}.chartbox{position:relative;width:100%;height:102px;margin-top:12px;pointer-events:none}.chartbox canvas{pointer-events:auto;cursor:crosshair;outline:none;touch-action:pan-y}.chartbox canvas:focus-visible{outline:2px solid var(--pl-focus);outline-offset:-2px;border-radius:4px}.chov{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}.chmsg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);pointer-events:none;text-align:center;padding:0 12px}.chmsg[hidden]{display:none}.chtip, .ktip{position:absolute;min-width:104px;padding:7px 10px;border-radius:10px;background:rgba(24,24,28,.94);border:1px solid rgba(255,255,255,.12);box-shadow:0 10px 24px rgba(0,0,0,.35);font-size:var(--pl-fs-xs);color:#f2f2f4;opacity:0;transform:translateY(4px);transition:opacity .12s,transform .12s;pointer-events:none;z-index:6}.chtip.on, .ktip.on{opacity:1;transform:none}.chint{position:absolute;right:8px;top:6px;z-index:5;font-size:var(--pl-fs-xs);line-height:1.3;color:#f2f2f4;background:rgba(24,24,28,.92);border:1px solid rgba(255,255,255,.12);padding:3px 8px;border-radius:8px;opacity:0;pointer-events:none;transition:opacity .12s;white-space:nowrap}.chartbox:focus-within .chint, .kchart:focus-within .chint, .cplot:focus-within .chint, .chint.on{opacity:1!important}@media (hover:none){.chint{display:none!important}}.chtip .ctt, .ktip .ctt, .ctip .ctt{font-size:max(11px,0.6875rem);letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.78);margin-bottom:3px}.chtip .tr, .ktip .tr{display:flex;align-items:center;gap:8px;line-height:1.5;white-space:nowrap}.chtip .tr b, .ktip .tr b{margin-left:auto;font-weight:600;font-variant-numeric:tabular-nums}.allk{margin-top:14px}.cat{display:inline-block;width:6px;height:6px;border-radius:2px;margin-right:7px;vertical-align:1px}.cat.pv{background:var(--pl-pv-line)}.cat.nz{background:var(--pl-grid);border-radius:50%}.cat.ba{background:var(--pl-batt);width:7px;height:7px;border-radius:1px;transform:rotate(45deg)}.cat.nzi{background:var(--pl-grid)}.cat.nze{background:var(--pl-ok)}.cat.s1{background:var(--pl-s1)}.cat.s2{background:var(--pl-s2);border-radius:50%}.cat.s3{background:var(--pl-s3);width:7px;height:7px;border-radius:1px;transform:rotate(45deg)}.cmpx{margin-top:2px;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);letter-spacing:.02em}.ptab>.pan{position:relative}.pvtop{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:4px}.ptab>.pan .pvtop .big2{font-size:max(11px,2.125rem);line-height:1.05}.pvtop .bsub{margin:0;font-size:var(--pl-fs-sm);text-align:right;white-space:nowrap}.ptab>.pan:not(.all) .kst{min-height:42px}.ptab>.pan:not(.all) .krow{min-height:26px}.ptab>.pan:not(.all) .kst .v{font-size:max(11px,1.25rem)}.ptab>.pan:not(.all) .allk{margin-top:12px}.ptab>.pan:not(.all) .allk+.allk{border-top:1px solid rgba(128,128,128,.16);margin-top:10px;padding-top:7px}.ptab>.pan:not(.all) .kgt{margin:0 0 4px}.ptab>.pan:not(.all) .chartbox{position:absolute;left:0;right:0;bottom:0;height:clamp(144px,9rem,280px);margin:0;opacity:1;pointer-events:none;z-index:0}.ptab>.pan:not(.all) .ph, .ptab>.pan:not(.all) .pvtop, .ptab>.pan:not(.all) .allk, .ptab>.pan:not(.all) .ctl{position:relative;z-index:1}.ptab>.pan.ba .chartbox{opacity:.5;
-webkit-mask-image:linear-gradient(to top,transparent 0%,rgba(0,0,0,.55) 28%,#000 65%,transparent 100%);
mask-image:linear-gradient(to top,transparent 0%,rgba(0,0,0,.55) 28%,#000 65%,transparent 100%)}.ptab>.pan.all .chartbox{position:absolute;left:0;right:0;bottom:0;height:clamp(136px,8.5rem,264px);margin:0;opacity:1;pointer-events:none;z-index:0}.ptab>.pan.all .ph, .ptab>.pan.all .allk{position:relative;z-index:1}.chartbox canvas{display:block;width:100%;height:100%}.ptabwrap .ptab>.pan{background:transparent;border-color:transparent;padding:10px 4px 0}.ptabwrap, .ptabwrap.pv, .ptabwrap.nz, .ptabwrap.ba, .ptabwrap.all, .yr, .yr.pv, .yr.load, .yr.buy, .yr.sell, .cpanel, .tcard, .pan.money{background-color:var(--ha-card-background,var(--card-background-color,#1c1c1c))}.pan.pv{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-pv-viv) 14%, transparent),color-mix(in srgb, var(--pl-pv-viv) 3%, transparent)),var(--ha-card-background,var(--card-background-color,#1c1c1c));border-color:color-mix(in srgb, var(--pl-pv-viv) 26%, transparent)}.pan.nz{background:linear-gradient(160deg,color-mix(in srgb, var(--pl-grid) 14%, transparent),color-mix(in srgb, var(--pl-grid) 3%, transparent)),var(--ha-card-background,var(--card-background-color,#1c1c1c));border-color:color-mix(in srgb, var(--pl-grid) 26%, transparent)}.ph{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}.pt{font-size:var(--pl-fs-sm);letter-spacing:.16em;color:var(--secondary-text-color)}.pn{font-size:max(11px,0.9375rem);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.pn small{font-size:.72em;font-weight:400;color:var(--secondary-text-color)}.big2{font-size:max(11px,2.375rem);font-weight:600;line-height:1;font-variant-numeric:tabular-nums}.big2 small{font-size:.44em;font-weight:400;color:var(--secondary-text-color)}.bar{margin-top:10px;height:8px;border-radius:4px;background:rgba(128,128,128,.22);overflow:hidden;position:relative}.bar b{position:absolute;top:0;bottom:0;width:2px;background:rgba(10,14,20,.55);display:none}.bar i{display:block;height:100%;border-radius:4px;transition:width .5s ease,background .5s ease}.bsub{margin-top:8px;font-size:max(11px,0.875rem);color:var(--secondary-text-color)}.ctl{display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:4px;padding-top:6px;border-top:1px solid rgba(128,128,128,.2)}.cl{font-size:var(--pl-fs-sm);letter-spacing:.14em;color:var(--secondary-text-color);margin-bottom:4px}.mp2{display:flex;flex-wrap:wrap;gap:8px}.mp2 button{all:unset;cursor:pointer;box-sizing:border-box;min-height:44px;min-width:44px;display:inline-flex;align-items:center;justify-content:center;padding:0 9px;border-radius:999px;font-size:var(--pl-fs-sm);letter-spacing:.01em;font-family:inherit;color:var(--secondary-text-color);background:rgba(128,128,128,.12);border:1px solid rgba(128,128,128,.22);touch-action:manipulation;transition:background .2s,color .2s,border-color .2s}.mp2 button:hover{background:rgba(128,128,128,.18)}.pan.ba .mp2 button.on{color:var(--pl-batt);font-weight:500;background:color-mix(in srgb, var(--pl-batt) 18%, transparent);border-color:color-mix(in srgb, var(--pl-batt) 55%, transparent)}.bsub{min-height:2.7em}.kc{position:absolute;pointer-events:none;z-index:2;transition:opacity .38s ease}.kc .tl{min-height:0;white-space:normal;line-height:1.25}.kc .kbs{margin-top:3px}.side{position:absolute;top:50%;transform:translateY(-50%);width:78px;pointer-events:none;z-index:2}.side.lf{left:0;text-align:left}.side.rt{right:0;text-align:right}.side .tl{font-size:var(--pl-fs-xs);letter-spacing:.03em;line-height:1.2;min-height:0;color:var(--secondary-text-color);white-space:nowrap}.side .kbv{margin-top:2px;font-size:max(11px,0.875rem);font-weight:600;line-height:1.1;white-space:nowrap}.side .kbv small{font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color);margin-left:.15em}.side .ksub{margin-top:2px;font-size:var(--pl-fs-xs);line-height:1.2;color:var(--primary-text-color);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.side .ksub small,.kc.kfd .ksub small{font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color);margin-left:.15em}.kc.kfd .ksub{margin-top:1px;font-size:var(--pl-fs-xs);line-height:1.2;color:var(--primary-text-color);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.side .tri{font-size:var(--pl-fs-xs);margin-left:2px;vertical-align:1px;line-height:1}.side .tri.up{color:var(--pl-ok)}.side .tri.down{color:var(--pl-bad)}.kc.kfd{opacity:0;transition:opacity .26s ease}.rw.nolive .kc.kfd{opacity:1;transition:opacity .35s ease .50s}.kc.kfd .tl{font-size:var(--pl-fs-xs);letter-spacing:.03em;line-height:1.2;color:var(--secondary-text-color);white-space:nowrap}.kc.kfd .kbv{margin-top:2px;font-size:max(11px,0.875rem);font-weight:600;line-height:1.1;white-space:nowrap}.kc.kfd .kbv small{font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color);margin-left:.15em}.kc.kfd .tri{font-size:var(--pl-fs-xs);margin-left:2px;vertical-align:1px;line-height:1}.kc.kfd .tri.up{color:var(--pl-ok)}.kc.kfd .tri.down{color:var(--pl-bad)}.rw.nolive .kc.k5, .rw.nolive .kc.k3{opacity:0}.rw.nolive .kc.k5{transition:opacity .32s ease}.rw:not(.nolive) .kc.k5{transition:opacity .35s ease .30s}.rw.nolive .ov b{font-size:max(11px,0.8125rem)}.rw.nolive .ov small{font-size:var(--pl-fs-xs)}.segbot{margin:6px 0 0}.kc.k4, .kc.k3, .kc.k1, .kc.k2{display:none}.kc.k5{min-height:56px}.kc.k5 .tl{font-size:var(--pl-fs-xs);letter-spacing:.08em;line-height:1.2}.kc.k5 .kbv{margin-top:3px;font-size:max(11px,1.3125rem);line-height:1.1}.kc.k5 .kbs{margin-top:2px;font-size:var(--pl-fs-xs)}.arcs{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}.ag{transition:opacity .38s ease}.agt{fill:none;stroke:rgba(128,128,128,.24);stroke-width:5;stroke-linecap:round}.agf{fill:none;stroke-width:5;stroke-linecap:round;transition:stroke-dasharray .9s ease,stroke .5s ease}.agw{fill:none;stroke-linecap:round;opacity:0;pointer-events:none;stroke-dasharray:100 100;stroke-dashoffset:100}.agwo{stroke:var(--pl-batt);stroke-width:5;}.agwi{stroke:#a8f7ec;stroke-width:5;}:host([data-pl-theme="light"]) .agwi{stroke:#5eead4}.agb{fill:var(--pl-pv-viv);opacity:0;pointer-events:none;transition:opacity .35s ease}.ag.chg .agb{opacity:1}@media (prefers-reduced-motion:reduce){.ag.chg .agw{animation:none}.ag.chg .agwi{opacity:.5}}.agl{font-size:var(--pl-fs-xs);letter-spacing:.14em;fill:var(--secondary-text-color,#8d97ab)}.agv{font-size:max(11px,0.9375rem);font-weight:600}.agtm{font-size:var(--pl-fs-xs);letter-spacing:.06em;font-weight:600;fill:var(--pl-batt)}@container card (max-width:520px){.rw{aspect-ratio:1/.92}.agl{font-size:var(--pl-fs-xs);letter-spacing:.06em}.agv{font-size:max(11px,0.7812rem)}.agtm{font-size:var(--pl-fs-xs);letter-spacing:.01em}.kc .tl{font-size:var(--pl-fs-xs);letter-spacing:.03em}.kc .kbv{font-size:max(11px,1.1875rem)}.side .tl, .kc.kfd .tl{font-size:var(--pl-fs-xs)}}.cchart{margin-top:12px;padding:12px 0 0;border:0;border-top:1px solid color-mix(in srgb, var(--pl-cons) 18%, transparent);background:none;position:relative;display:flex;flex-direction:column;flex:0 0 auto;min-width:0}.chdr{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;margin-bottom:6px;min-width:0}.chdr .cl{font-size:var(--pl-fs-xs);letter-spacing:.08em;text-transform:uppercase;color:var(--secondary-text-color);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.chdr .cv{font-size:max(11px,1rem);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.crng{display:inline-flex;gap:2px;padding:2px;border-radius:999px;background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.12);flex:none}.crng button{all:unset;cursor:pointer;position:relative;box-sizing:border-box;min-height:32px;min-width:44px;justify-content:center;display:inline-flex;align-items:center;padding:0 10px;border-radius:999px;font-size:var(--pl-fs-xs);letter-spacing:.04em;text-transform:uppercase;color:var(--secondary-text-color);white-space:nowrap;touch-action:manipulation;transition:background .2s,color .2s}.crng button::after{content:'';position:absolute;left:-2px;right:-2px;top:-6px;bottom:-6px}.crng button.on{color:var(--pl-cons);font-weight:500;background:color-mix(in srgb, var(--pl-cons) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-cons) 42%, transparent)}.cplot{position:relative;touch-action:pan-y;height:clamp(126px,7.875rem,244px);flex:0 0 auto;border-radius:14px;background:linear-gradient(180deg,color-mix(in srgb, var(--pl-nav) 6%, transparent),color-mix(in srgb, var(--pl-nav) 1.2%, transparent));border:1px solid color-mix(in srgb, var(--pl-nav) 14%, transparent);overflow:hidden;min-width:0}.cplot svg{display:block;width:100%;height:100%}.cplot .gl{stroke:rgba(128,128,128,.14);stroke-width:1}.cplot .ax{fill:var(--secondary-text-color);font-size:var(--pl-fs-xs);font-family:var(--ha-font-family-body, ui-sans-serif, system-ui, sans-serif);font-variant-numeric:tabular-nums}.cplot .zero{stroke:rgba(128,128,128,.26);stroke-width:1;stroke-dasharray:4 4}.ctip{position:absolute;min-width:104px;padding:7px 10px;border-radius:10px;background:rgba(24,24,28,.92);border:1px solid rgba(255,255,255,.10);box-shadow:0 10px 24px rgba(0,0,0,.35);font-size:var(--pl-fs-xs);color:#f2f2f4;opacity:0;transform:translateY(4px);transition:opacity .12s,transform .12s;pointer-events:none;z-index:4}.ctip.on{opacity:1;transform:none}.ctip .tt{font-size:var(--pl-fs-xs);letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.75);margin-bottom:3px}.ctip .tr{display:flex;align-items:center;gap:5px;line-height:1.45;white-space:nowrap}.ctip .tr b{margin-left:auto;font-weight:600;font-variant-numeric:tabular-nums}.cempty{display:flex;align-items:center;justify-content:center;height:100%;font-size:var(--pl-fs-xs);letter-spacing:.06em;color:var(--secondary-text-color)}button{font-family:inherit}.seg button:focus-visible, .mp2 button:focus-visible, .crng button:focus-visible, .clist .crow:focus-visible, .del:focus-visible, .rstbtn:focus-visible, .impbtn:focus-visible, .cplot:focus-visible{outline:2px solid var(--pl-focus);outline-offset:2px}.sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.seg{max-width:max-content}.sk{display:block;border-radius:8px;background:rgba(128,128,128,.16);position:relative;overflow:hidden}.sk::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent);animation:plsh 1.4s infinite}:host([data-pl-theme="light"]) .sk::after{background:linear-gradient(90deg,transparent,rgba(0,0,0,.06),transparent)}@keyframes plsh{to{transform:translateX(100%)}}.ysk{padding:4px 2px 6px}.ysk .skrow{display:flex;justify-content:space-between;align-items:center;height:52px;gap:12px}.ysk .skrow .sk:first-child{width:42%;height:11px}.ysk .skrow .sk:last-child{width:28%;height:24px}.ysk .skcap{width:30%;height:11px;margin:8px 0 2px}.ysk .skbars{display:flex;align-items:flex-end;gap:6px;height:108px;margin-top:12px}.ysk .skbars .sk{flex:1;border-radius:4px 4px 0 0}.kld{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:var(--pl-fs-xs);letter-spacing:.06em;color:var(--secondary-text-color);pointer-events:none}@media (prefers-reduced-motion:reduce){*, *::before, *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0s!important;scroll-behavior:auto!important}.sk::after{animation:none!important;display:none}}@media (max-width:768px){:host(:not(.ring)){height:auto!important;min-height:0!important}:host(:not(.ring)) ha-card{height:auto!important;min-height:0!important}.cpanel{height:auto!important}.ptab, .ttab{min-height:0!important}.panels, .ptabwrap, .tcard, .yr{flex:0 0 auto!important}.pan.money{flex:0 0 auto!important}.clist{max-height:min(46vh,360px)}.ptab>.pan{padding-bottom:182px}:host([data-sec="details"]) .hdr .r, :host([data-sec="tech"]) .hdr .r{display:none}}.seg button.on{color:var(--pl-on-bright);font-weight:500;background:var(--pl-pv);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}.seg button.on:hover{color:var(--pl-on-bright)}#mp button.on[data-m="pv"]{color:var(--pl-on-bright);background:var(--pl-pv);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#mp button.on[data-m="load"]{color:var(--pl-on-bright);background:var(--pl-load);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#mp button.on[data-m="buy"]{color:var(--pl-on-bright);background:var(--pl-grid);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#mp button.on[data-m="sell"]{color:var(--pl-on-accent);background:var(--pl-ok);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#mp button.on i{background:var(--pl-on-accent)!important}#mp button.on[data-m="pv"] i, #mp button.on[data-m="load"] i, #mp button.on[data-m="buy"] i{background:var(--pl-on-bright)!important}#pseg button.on[data-p="nz"]{color:var(--pl-on-bright);background:var(--pl-grid);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#pseg button.on[data-p="ba"]{color:var(--pl-on-bright);background:var(--pl-batt);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#pseg button.on[data-p="pv"]{color:var(--pl-on-bright);background:var(--pl-pv);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#kseg button.on{color:var(--pl-on-accent);background:var(--pl-money);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}#kseg button.on:hover{color:var(--pl-on-accent)}.crng button.on{color:var(--pl-on-accent);background:var(--pl-cons);box-shadow:inset 0 0 0 1px rgba(0,0,0,.10)}.pan.ba .mp2 button.on{color:var(--pl-on-bright);background:var(--pl-batt);border-color:var(--pl-batt)}@media (prefers-contrast: more){:host{--pl-track:rgba(128,128,128,.55)}.pan, .ptabwrap, .yr, .cpanel, .tcard, .hero{border-width:1.5px}.seg, .mp2 button, .crng{border-width:1.5px}.mb i.p, .ylg b.swp{background:color-mix(in srgb,var(--pl-ym,var(--pl-bar)) 42%,transparent);box-shadow:inset 0 0 0 1.5px var(--pl-ym,var(--pl-bar))}}@media (prefers-reduced-transparency: reduce){.pan, .pan.ba, .pan.money, .pan.pv, .pan.nz, .ptabwrap, .ptabwrap.pv, .ptabwrap.nz, .ptabwrap.ba, .ptabwrap.all, .yr, .yr.pv, .yr.load, .yr.buy, .yr.sell, .cpanel, .tcard, .hero{background-image:none!important;background-color:var(--ha-card-background,var(--card-background-color,#fff))!important}.hero::before{display:none!important}.seg, .mp2 button, .crng, .clist .crow .cb, .klvbar{background-image:none!important}}@media (forced-colors: active){.rw #cv{display:none!important}.chartbox canvas, .cplot svg, .kchart canvas, .ybars, .ybrw, .ylg, .chov, .chtip, .ktip, .chmsg, .chint{display:none!important}.chartbox, .cplot, .kchart, .ybrw{position:static!important;box-sizing:border-box!important;height:124px!important;min-height:0!important;max-height:none!important;margin:0 0 6px!important;border:1px solid CanvasText!important;border-radius:8px;padding:6px!important;overflow:hidden!important;opacity:1!important}.cplot{height:118px!important}.ybrw{height:auto!important;border:0!important;padding:0!important}.ptab>.pan.all .chartbox, .ptab>.pan:not(.all) .chartbox{position:static!important;height:124px!important;opacity:1!important}.ptab>.pan{padding-bottom:0!important}.ptab, .ttab, .pan.ba .ctl{margin-top:0}.chartbox .sr, .cplot .sr, .kchart .sr, #ybtb{position:static!important;width:auto!important;height:auto!important;margin:0!important;padding:0!important;overflow:auto!important;clip:auto!important;white-space:normal!important;border:0!important;max-height:110px;height:auto!important;display:block!important}.sr table{width:100%;border-collapse:collapse;font-size:var(--pl-fs-sm)}.sr caption{text-align:left;font-weight:600;padding-bottom:4px}.sr th, .sr td{border:1px solid CanvasText;padding:2px 5px;text-align:left}.seg button.on{background:Highlight!important;color:HighlightText!important;box-shadow:none!important}.seg button:focus-visible, .mp2 button:focus-visible, .crng button:focus-visible, .clist .crow:focus-visible, .cplot:focus-visible{outline:2px solid Highlight!important;outline-offset:2px}.yr{background:Canvas!important;color:CanvasText!important}}:host([data-pl-autoh]:not(.ring)){height:auto!important;min-height:0!important}:host([data-pl-autoh]:not(.ring)) ha-card{height:auto!important;min-height:0!important}:host([data-pl-autoh]) .cpanel{height:auto!important}:host([data-pl-autoh]) .ptab, :host([data-pl-autoh]) .ttab{min-height:0!important}:host([data-pl-autoh]) .panels, :host([data-pl-autoh]) .ptabwrap, :host([data-pl-autoh]) .tcard, :host([data-pl-autoh]) .yr{flex:0 0 auto!important}:host([data-pl-autoh]) .pan.money{flex:0 0 auto!important}:host([data-pl-autoh]) .clist{max-height:min(46vh,360px)}:host([data-pl-autoh]) .ptab>.pan{padding-bottom:10px!important}:host([data-pl-autoh]) .ptab>.pan .chartbox{position:relative!important;height:clamp(140px,8.75rem,272px)!important;margin-top:14px!important;opacity:1!important}:host([data-pl-autoh][data-sec="details"]) .hdr .r, :host([data-pl-autoh][data-sec="tech"]) .hdr .r{display:none}:host([data-pl-big]) .segwrap{overflow-x:visible;justify-content:center}:host([data-pl-big]) .seg{flex-wrap:wrap;justify-content:center;border-radius:22px;margin:0 auto;max-width:100%}:host([data-pl-big]) .seg button{flex:0 0 auto;padding:0 12px;min-height:44px}:host([data-pl-big]) .kst .krow{flex-wrap:wrap;gap:2px 12px}:host([data-pl-big]) .kst .v{margin-left:auto}:host([data-pl-big]) .khead{flex-wrap:wrap;gap:4px}:host([data-pl-big]) .ttl b, :host([data-pl-big]) .ttl span, :host([data-pl-big]) .sun span, :host([data-pl-big]) .klab{white-space:normal}:host([data-pl-big]) .sun{flex-wrap:wrap;row-gap:0}:host([data-pl-big]) .ttl{flex-wrap:wrap;row-gap:2px}:host([data-pl-big]) .chdr .cv{margin-left:auto}:host([data-pl-big]) .chdr .cl{flex:1 1 100%}:host([data-pl-big]) .kst .v{white-space:normal}:host([data-pl-big]) .clist .crow{flex-wrap:wrap;gap:2px 12px}:host([data-pl-big]) .ov{display:none!important}:host([data-pl-big]) .rw{aspect-ratio:auto!important;max-height:none!important;height:auto!important;margin:8px auto 10px!important;display:block!important}:host([data-pl-big]) .rw > *{display:none!important}:host([data-pl-big]) .rw > #ringsum{display:block!important;position:static!important;width:auto!important;height:auto!important;margin:0!important;padding:4px 2px!important;overflow:visible!important;clip:auto!important;white-space:normal!important;border:0!important;font-size:var(--pl-fs-sm);line-height:1.55;color:var(--primary-text-color)}:host(:not(.ring)) ha-card{padding:0}:host(:not(.ring)) .cnt{box-sizing:border-box;padding:8px 14px 16px;border-radius:inherit;overflow:hidden}:host(:not(.ring)) .hdr{margin-bottom:2px}:host([data-sec="details"]) .hdr .r, :host([data-sec="tech"]) .hdr .r{display:none}:host(:not(.ring)) .ptabwrap, :host(:not(.ring)) .pan.money, :host(:not(.ring)) .yr, :host(:not(.ring)) .tcard, :host(:not(.ring)) .cpanel{background:transparent!important;border-color:transparent!important;border-radius:0!important;box-shadow:none!important;padding:0!important}:host(:not(.ring)) .cpanel>.kgt:first-child{margin-top:8px}:host(.ring) .hero .hdr{padding:0 2px}@media (prefers-reduced-transparency: reduce){:host(:not(.ring)) .cnt{background-image:none!important;background-color:var(--ha-card-background,var(--card-background-color,#fff))!important}}@media (forced-colors: active){:host(:not(.ring)) .cnt{background:Canvas!important;border:1px solid CanvasText!important}}.clist{scrollbar-color:var(--pl-scroll) transparent}.clist::-webkit-scrollbar{width:8px;height:8px}.clist::-webkit-scrollbar-track{background:transparent}.clist::-webkit-scrollbar-thumb{background:var(--pl-scroll);border-radius:999px;border:2px solid transparent;background-clip:padding-box}.clist::-webkit-scrollbar-thumb:hover{background:var(--pl-scroll-hover);background-clip:padding-box}@media (prefers-contrast: more){:host{--pl-scroll:rgba(255,255,255,.6);--pl-scroll-hover:#fff}:host([data-pl-theme="light"]){--pl-scroll:rgba(51,65,85,.65);--pl-scroll-hover:#1e293b}}@media (prefers-reduced-transparency: reduce){:host(:not(.ring)) .cnt, :host(.ring) .hero{background:var(--pl-card-bg-solid)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}}@media (forced-colors: active){:host(:not(.ring)) .cnt, :host(.ring) .hero{background:Canvas!important;border:1px solid CanvasText!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important}.clist{scrollbar-color:auto}}:host(:not(.ring)) .hdr, :host(.ring) .hero .hdr{padding:0 2px 6px!important;margin-bottom:6px!important;border-bottom:1px solid var(--pl-card-divider)}@media (prefers-contrast: more){:host{--pl-card-divider:color-mix(in srgb, var(--primary-text-color, #fff) 45%, transparent)}:host([data-pl-theme="light"]){--pl-card-divider:color-mix(in srgb, var(--primary-text-color, #334155) 50%, transparent)}}@media (forced-colors: active){:host(:not(.ring)) .hdr, :host(.ring) .hero .hdr{border-bottom:1px solid CanvasText!important}}@container card (max-width:460px){.pan.ba .ctl{gap:6px 8px}.pan.ba .mp2{gap:4px}.pan.ba .mp2 button{padding:0 6px}}@container card (max-width:400px){.ptabwrap .ptab>.pan{padding-left:0;padding-right:0}.pan.ba .ctl{gap:6px 6px}.pan.ba .mp2{gap:3px}.pan.ba .mp2 button{padding:0 4px;letter-spacing:0}}:host{--pl-seg-on-fg:var(--pl-nav-ink);--pl-seg-on-bg:color-mix(in srgb, var(--pl-nav) 16%, transparent);--pl-seg-on-border:color-mix(in srgb, var(--pl-nav) 50%, transparent)}:host([data-pl-theme="light"]){--pl-seg-on-fg:var(--pl-nav-ink);--pl-seg-on-bg:color-mix(in srgb, var(--pl-nav) 15%, transparent);--pl-seg-on-border:color-mix(in srgb, var(--pl-nav) 46%, transparent)}.seg button.on, #kseg button.on, #kseg button.on:hover{color:var(--pl-seg-on-fg);background:var(--pl-seg-on-bg);box-shadow:inset 0 0 0 1px var(--pl-seg-on-border)}.seg button.on:hover{color:var(--pl-seg-on-fg)}#mp button.on[data-m="pv"], #mp button.on[data-m="load"], #mp button.on[data-m="buy"], #mp button.on[data-m="sell"], #pseg button.on[data-p="nz"], #pseg button.on[data-p="ba"], #pseg button.on[data-p="pv"]{color:var(--pl-seg-on-fg);background:var(--pl-seg-on-bg);box-shadow:inset 0 0 0 1px var(--pl-seg-on-border)}.crng button.on{color:var(--pl-seg-on-fg);background:var(--pl-seg-on-bg);box-shadow:inset 0 0 0 1px var(--pl-seg-on-border)}.pan.ba .mp2 button.on{color:var(--pl-seg-on-fg);background:var(--pl-seg-on-bg);border-color:var(--pl-seg-on-border)}@media (prefers-contrast: more){:host{--pl-seg-on-bg:color-mix(in srgb, var(--pl-nav) 26%, transparent);--pl-seg-on-border:color-mix(in srgb, var(--pl-nav) 72%, transparent)}:host([data-pl-theme="light"]){--pl-seg-on-bg:color-mix(in srgb, var(--pl-nav) 22%, transparent);--pl-seg-on-border:color-mix(in srgb, var(--pl-nav) 66%, transparent)}}.kc.k5{display:flex;flex-direction:column;align-items:center;min-height:0}.kc.k5 .tl{letter-spacing:.08em;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.kc.k5 .k5v{display:flex;align-items:baseline;justify-content:center;gap:7px;margin-top:2px;min-width:0;max-width:100%}.kc.k5 .kbv{margin:0;font-size:max(11px,1.25rem);font-weight:600;line-height:1.1;color:var(--primary-text-color);white-space:nowrap;flex:0 0 auto}.kc.k5 .kbs{margin:0;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}:host(.ring) .cnt{overflow:visible;border-radius:var(--ha-card-border-radius,var(--lumina-card-radius,var(--ha-border-radius-lg,12px)))}:host([data-sec="cons"]) .cpanel{display:flex;flex-direction:column;gap:0;height:auto!important;min-height:0;min-width:0;flex:1 1 auto}:host([data-sec="cons"]) .clist{display:flex;flex-direction:column;gap:4px;flex:0 0 auto;min-height:0;max-height:none!important;overflow:visible!important;padding:0;margin:6px 0 0;min-width:0}:host([data-sec="cons"]) .clist .crow{box-sizing:border-box;display:flex;align-items:center;gap:11px;width:100%;min-height:46px;padding:6px 10px 6px 8px;margin:0;border-radius:15px;border:1px solid transparent;background:transparent;color:var(--primary-text-color);font:inherit;text-align:left;cursor:pointer;appearance:none;-webkit-appearance:none;touch-action:manipulation;transition:background .18s ease,border-color .18s ease,box-shadow .2s ease,color .18s ease;flex:0 0 auto}:host([data-sec="cons"]) .clist .crow:hover{background:color-mix(in srgb, var(--pl-cons) 5%, transparent);border-color:color-mix(in srgb, var(--pl-cons) 12%, transparent)}:host([data-sec="cons"]) .clist .crow.sel{background:color-mix(in srgb, var(--pl-nav) 10%, transparent);border-color:color-mix(in srgb, var(--pl-nav) 42%, transparent);box-shadow:0 0 12px -5px color-mix(in srgb, var(--pl-nav) 60%, transparent),inset 0 0 12px -6px color-mix(in srgb, var(--pl-nav) 40%, transparent)}:host([data-sec="cons"]) .clist .crow.sel:hover{background:color-mix(in srgb, var(--pl-nav) 13%, transparent)}:host([data-sec="cons"]) .clist .crow:focus-visible{outline:2px solid var(--pl-focus);outline-offset:2px}:host([data-sec="cons"]) .clist .crow .cico{flex:0 0 auto;width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb, var(--pl-cons) 10%, transparent);color:var(--secondary-text-color);transition:background .18s ease,color .18s ease}:host([data-sec="cons"]) .clist .crow .cico svg{width:19px;height:19px;display:block}:host([data-sec="cons"]) .clist .crow.sel .cico{background:color-mix(in srgb, var(--pl-nav) 18%, transparent);color:var(--pl-nav);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-nav) 30%, transparent)}:host([data-sec="cons"]) .clist .crow .cmain{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:6px}:host([data-sec="cons"]) .clist .crow .crow-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;min-width:0}:host([data-sec="cons"]) .clist .crow .l{flex:1 1 auto;min-width:0;font-size:var(--pl-fs-md);font-weight:500;letter-spacing:0;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}:host([data-sec="cons"]) .clist .crow.sel .l{font-weight:600}:host([data-sec="cons"]) .clist .crow .v{flex:0 0 auto;display:inline-flex;align-items:baseline;gap:.28em;font-size:var(--pl-fs-md);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--primary-text-color);text-align:right}:host([data-sec="cons"]) .clist .crow .v small{margin:0;font-size:var(--pl-fs-xs);font-weight:400;color:var(--secondary-text-color)}:host([data-sec="cons"]) .clist .crow .cb{position:relative;left:auto;right:auto;bottom:auto;display:block;width:100%;height:4px;border-radius:999px;background:color-mix(in srgb, var(--secondary-text-color) 12%, transparent);overflow:hidden}:host([data-sec="cons"]) .clist .crow .cb b{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--secondary-text-color),color-mix(in srgb, var(--secondary-text-color) 40%, transparent));transition:width .35s ease}:host([data-sec="cons"]) .clist .crow.sel .cb b{background:linear-gradient(90deg,var(--pl-nav),color-mix(in srgb, var(--pl-nav) 45%, transparent))}@media (prefers-contrast: more){:host([data-sec="cons"]) .clist .crow.sel{background:color-mix(in srgb, var(--pl-nav) 16%, transparent);border-color:color-mix(in srgb, var(--pl-nav) 75%, transparent)}}:host([data-sec="cons"]) .cmore{margin:6px 10px 0;font-size:var(--pl-fs-xs);color:var(--secondary-text-color);letter-spacing:.01em}:host([data-sec="cons"]) .cmore[hidden]{display:none}:host([data-sec="cons"]) .cempty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;height:auto;min-height:150px;margin-top:8px;padding:18px 14px;border-radius:16px;border:1px dashed color-mix(in srgb, var(--pl-cons) 20%, transparent);background:color-mix(in srgb, var(--pl-cons) 3.5%, transparent);color:var(--secondary-text-color);font-size:var(--pl-fs-sm);text-align:center}:host([data-sec="cons"]) .cempty[hidden]{display:none}:host([data-sec="cons"]) .cempty .ceico{display:flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:13px;background:color-mix(in srgb, var(--pl-cons) 10%, transparent);color:var(--secondary-text-color)}:host([data-sec="cons"]) .cempty .ceico svg{width:21px;height:21px;display:block}:host([data-sec="cons"]) .cchart{margin-top:12px;padding:12px 0 0;border:0;border-top:1px solid color-mix(in srgb, var(--pl-nav) 20%, transparent);background:none;position:relative;display:flex;flex-direction:column;flex:1 1 auto;min-height:0;min-width:0}:host([data-sec="cons"]) .cchart .chdr{display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:8px 12px;margin-bottom:9px;min-width:0}:host([data-sec="cons"]) .cchart .cwho{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}:host([data-sec="cons"]) .cchart .chdr .cl{flex:none;min-width:0;max-width:100%;margin:0;font-size:var(--pl-fs-xs);letter-spacing:.08em;text-transform:uppercase;font-weight:500;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}:host([data-sec="cons"]) .cchart .chdr .cv{font-size:max(20px,1.375rem);font-weight:600;line-height:1.1;letter-spacing:-.01em;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--primary-text-color)}:host([data-sec="cons"]) .cchart .crng{flex:0 0 auto;align-self:flex-end}:host([data-sec="cons"]) .cplot{position:relative;flex:1 1 auto;height:clamp(132px,8.25rem,200px);min-height:132px;border-radius:16px;background:linear-gradient(180deg,color-mix(in srgb, var(--pl-nav) 7%, transparent),color-mix(in srgb, var(--pl-nav) 1.5%, transparent));border:1px solid color-mix(in srgb, var(--pl-nav) 18%, transparent);overflow:hidden;min-width:0}:host([data-pl-big][data-sec="cons"]) .clist .crow{flex-wrap:nowrap;gap:11px}:host([data-pl-big][data-sec="cons"]) .clist .crow .crow-top{flex-wrap:wrap;gap:2px 10px}:host([data-pl-big][data-sec="cons"]) .clist .crow .l{white-space:normal;overflow:visible;text-overflow:clip;flex:1 1 60%}@media (forced-colors: active){:host([data-sec="cons"]) .clist .crow{border:1px solid CanvasText}:host([data-sec="cons"]) .clist .crow.sel{border:2px solid Highlight}:host([data-sec="cons"]) .clist .crow .cico{background:Canvas;color:CanvasText;border:1px solid CanvasText}:host([data-sec="cons"]) .cplot{border:1px solid CanvasText}:host([data-sec="cons"]) .cempty{border:1px dashed CanvasText}}@media (prefers-reduced-transparency: reduce){:host([data-sec="cons"]) .cplot{background:transparent}}#pseg button.on[data-p="pv"], #mp button.on[data-m="pv"]{color:var(--pl-pv-ink);background:color-mix(in srgb, var(--pl-pv-viv) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-pv-viv) 50%, transparent)}#pseg button.on[data-p="nz"], #mp button.on[data-m="buy"]{color:var(--pl-grid-ink);background:color-mix(in srgb, var(--pl-grid) 15%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-grid) 46%, transparent)}#pseg button.on[data-p="ba"]{color:var(--pl-batt-ink);background:color-mix(in srgb, var(--pl-batt) 15%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-batt) 46%, transparent)}#mp button.on[data-m="load"]{color:var(--pl-load-ink);background:color-mix(in srgb, var(--pl-load) 16%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-load) 46%, transparent)}#mp button.on[data-m="sell"]{color:var(--pl-ok-ink);background:color-mix(in srgb, var(--pl-ok) 15%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-ok) 46%, transparent)}#tseg button.on[data-t="cost"]{color:var(--pl-money-ink);background:color-mix(in srgb, var(--pl-money) 15%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pl-money) 46%, transparent)}@media (prefers-reduced-transparency: reduce){:host(.ring) .hero::before{display:none!important}}@media (forced-colors: active){:host(.ring) .hero::before{display:none!important}:host(.ring) .hero{box-shadow:none!important}}:host(:not(.ring)) .pan.money{display:flex;flex-direction:column}:host(:not(.ring)) .pan.money .ksegbot{margin:0;padding-top:18px;margin-top:auto}:host(:not(.ring)) .yr{display:flex;flex-direction:column}:host(:not(.ring)) .yr .ysegwrap{margin:0;padding-top:10px;margin-top:auto}@container card (max-width:330px){.pan.ba .ctl{gap:2px 10px;margin-top:0;padding-top:0}.pan.ba .ctl .cl{margin-bottom:0}}@media (min-width:769px){:host(:not(.ring):not([data-pl-autoh])) .yr .ybrw{flex:1 1 auto;min-height:70px}:host(:not(.ring):not([data-pl-autoh])) .yr .ybars{height:auto}:host(:not(.ring)) .ptabwrap{display:flex;flex-direction:column}:host(:not(.ring)) .ptab{flex:1 1 auto;min-height:0;grid-template-rows:minmax(0,1fr)}:host(:not(.ring)) .ptab>.pan{min-height:0}}:host(.ring[data-pl-spiral="0"]) .hero::before{display:none!important}:host(.ring[data-pl-spiral="0"]) .hero{--ring-glow:transparent!important}.pl-seg{position:relative;isolation:isolate;touch-action:pan-y}.pl-seg button{z-index:1;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.pl-seg button.on, .pl-seg.pl-dragging, .pl-seg.pl-dragging button{touch-action:none}.pl-thumb{position:absolute;left:0;top:0;z-index:0;pointer-events:none;box-sizing:border-box;border-radius:999px;color:var(--pl-nav-ink);background:color-mix(in srgb,currentColor 15%,transparent);box-shadow:inset 0 0 0 1px currentColor;opacity:0;will-change:transform,width,height;transition:color .14s ease,background .14s ease,box-shadow .14s ease,opacity .16s ease}.pl-thumb.pl-thumb-ready{opacity:1}:host .seg.pl-thumb-on button.on, :host .seg.pl-thumb-on button.on:hover, :host #mp.pl-thumb-on button.on[data-m], :host #pseg.pl-thumb-on button.on[data-p], :host #kseg.pl-thumb-on button.on, :host #kseg.pl-thumb-on button.on:hover, :host #tseg.pl-thumb-on button.on[data-t], :host .crng.pl-thumb-on button.on{background:transparent!important;box-shadow:none!important}.pl-dragging{user-select:none;-webkit-user-select:none}@media (prefers-contrast: more){.pl-thumb{background:color-mix(in srgb,currentColor 26%,transparent);box-shadow:inset 0 0 0 1.5px currentColor}}@media (prefers-reduced-transparency: reduce){.pl-thumb{background:color-mix(in srgb,currentColor 18%,var(--ha-card-background,var(--card-background-color,#fff)))}}@media (prefers-reduced-motion: reduce){.pl-thumb{transition:none!important}}@media (forced-colors: active){.pl-thumb{display:none!important}:host .seg.pl-thumb-on button.on, :host .seg.pl-thumb-on button.on:hover, :host #mp.pl-thumb-on button.on[data-m], :host #pseg.pl-thumb-on button.on[data-p], :host #kseg.pl-thumb-on button.on, :host #kseg.pl-thumb-on button.on:hover, :host #tseg.pl-thumb-on button.on[data-t], :host .crng.pl-thumb-on button.on{background:Highlight!important;color:HighlightText!important;box-shadow:none!important}}@keyframes plGLine{to{stroke-dashoffset:0}}@keyframes plGArea{from{opacity:0}to{opacity:1}}.cplot .pl-line-in{stroke-dasharray:1;stroke-dashoffset:1;animation:plGLine .72s cubic-bezier(.22,.8,.3,1) both}.cplot .pl-area-in{animation:plGArea .55s ease both}.cplot .pl-dot-in{animation:plGArea .3s ease .45s both}`;
const plSegReduce = () => { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
const plAttachSegs = (root, host) => {
 const list = [];
 const attach = seg => {
  if (seg._plSegCtl) { list.push(seg._plSegCtl); return seg._plSegCtl; }
  const ctl = {}; seg._plSegCtl = ctl; list.push(ctl);
  seg.classList.add('pl-seg');
  let thumb = null, cur = null, tgt = null, raf = 0, lastT = 0, ready = false, activeIdx = -1, drag = null, suppressClick = false, supT = 0;
  let vel = { x: 0, y: 0, w: 0, h: 0 };
  let mo = null, ro = null, hmo = null;
  const getBtns = () => Array.from(seg.children).filter(el => el.tagName === 'BUTTON');
  const activeBtn = () => getBtns().find(b => b.classList.contains('on')) || null;
  const apply = g => {
   if (!thumb) return;
   thumb.style.transform = 'translate3d(' + g.x.toFixed(2) + 'px,' + g.y.toFixed(2) + 'px,0)';
   thumb.style.width = Math.max(0, g.w).toFixed(2) + 'px';
   thumb.style.height = Math.max(0, g.h).toFixed(2) + 'px';
  };
  const ensureThumb = () => {
   let t = Array.from(seg.children).find(el => el.classList.contains('pl-thumb')) || null;
   if (!t) {
    t = document.createElement('span'); t.className = 'pl-thumb'; t.setAttribute('aria-hidden', 'true');
    seg.insertBefore(t, seg.firstChild);
   }
   if (thumb !== t) {
    thumb = t;
    if (cur) apply(cur);
    if (ready) thumb.classList.add('pl-thumb-ready');
   }
   return thumb;
  };
  const geomOf = b => {
   if (!b || !b.isConnected) return null;
   const w = b.offsetWidth, h = b.offsetHeight;
   if (!w || !h) return null;
   return { x: b.offsetLeft, y: b.offsetTop, w: w, h: h };
  };
  const sameG = (a, b) => !!a && !!b && Math.abs(a.x - b.x) < 0.25 && Math.abs(a.y - b.y) < 0.25 && Math.abs(a.w - b.w) < 0.25 && Math.abs(a.h - b.h) < 0.25;
  const stopSpring = () => { if (raf) cancelAnimationFrame(raf); raf = 0; lastT = 0; };
  const snap = g => {
   if (!g) return;
   stopSpring(); cur = { x: g.x, y: g.y, w: g.w, h: g.h }; tgt = { x: g.x, y: g.y, w: g.w, h: g.h };
   ensureThumb(); apply(cur);
   if (thumb) thumb.classList.add('pl-thumb-ready');
   ready = true;
  };
  const step = ts => {
   if (!cur || !tgt) { raf = 0; return; }
   const dt = Math.min(0.032, lastT ? (ts - lastT) / 1000 : 0.016); lastT = ts;
   const k = 520, c = 32; let settled = true;
   ['x', 'y', 'w', 'h'].forEach(p => {
    const a = k * (tgt[p] - cur[p]) - c * vel[p];
    vel[p] += a * dt; cur[p] += vel[p] * dt;
    if (Math.abs(tgt[p] - cur[p]) > 0.18 || Math.abs(vel[p]) > 1.5) settled = false;
    else { cur[p] = tgt[p]; vel[p] = 0; }
   });
   apply(cur);
   if (settled) { raf = 0; lastT = 0; } else raf = requestAnimationFrame(step);
  };
  const springTo = g => {
   if (!g) return;
   ensureThumb();
   if (plSegReduce() || !cur) { snap(g); return; }
   if (raf && sameG(tgt, g)) return;
   if (!raf && sameG(cur, g)) { tgt = { x: g.x, y: g.y, w: g.w, h: g.h }; return; }
   tgt = { x: g.x, y: g.y, w: g.w, h: g.h };
   vel = { x: 0, y: 0, w: 0, h: 0 }; lastT = 0;
   if (!raf) raf = requestAnimationFrame(step);
  };
  const readColor = b => {
   if (!b) return '';
   const prev = b.style.transition;
   b.style.transition = 'none';
   let col = '';
   try { col = getComputedStyle(b).color || ''; } catch (e) {}
   b.style.transition = prev;
   return col;
  };
  const refreshColor = b => {
   ensureThumb(); if (!thumb) return;
   const act = b || activeBtn(); if (!act) return;
   const had = act.classList.contains('on');
   if (!had) act.classList.add('on');
   const col = readColor(act);
   if (!had) act.classList.remove('on');
   if (col) thumb.style.color = col;
  };
  const sync = (animate, opts) => {
   const btns = getBtns(); const act = btns.find(b => b.classList.contains('on')) || null;
   if (!act) { activeIdx = -1; if (thumb) thumb.classList.remove('pl-thumb-ready'); ready = false; return; }
   const g = geomOf(act); if (!g) return;
   ensureThumb(); activeIdx = btns.indexOf(act); refreshColor(act);
   if (!thumb) return;
   if (!ready || !cur || (opts && opts.snap)) snap(g);
   else if (animate) { if (plSegReduce()) snap(g); else springTo(g); }
   else if (!raf && !sameG(cur, g)) snap(g);
   thumb.classList.add('pl-thumb-ready'); ready = true;
  };
  const mapLogical = (px, btns) => {
   const centers = btns.map(b => b.offsetLeft + b.offsetWidth / 2);
   const n = centers.length; if (!n) return 0;
   if (n === 1 || px <= centers[0]) return 0;
   if (px >= centers[n - 1]) return n - 1;
   let i = 0; while (i < n - 2 && px > centers[i + 1]) i++;
   const den = centers[i + 1] - centers[i];
   return i + (den > 0 ? Math.max(0, Math.min(1, (px - centers[i]) / den)) : 0);
  };
  const updateDrag = ev => {
   if (!drag || !drag.active) return;
   const btns = drag.btns; if (!btns || !btns.length) return;
   const centers = btns.map(b => b.offsetLeft + b.offsetWidth / 2);
   const s = Math.max(0, Math.min(btns.length - 1, drag.startIdx));
   const logical = centers[s] + (ev.clientX - drag.x0);
   const f = mapLogical(logical, btns);
   const lo = Math.max(0, Math.min(btns.length - 1, Math.floor(f)));
   const hi = Math.min(btns.length - 1, lo + 1);
   const t = Math.max(0, Math.min(1, f - lo));
   const ga = geomOf(btns[lo]) || geomOf(drag.btn), gb = geomOf(btns[hi]) || ga;
   if (!ga || !gb) return;
   cur = { x: ga.x + (gb.x - ga.x) * t, y: ga.y + (gb.y - ga.y) * t, w: ga.w + (gb.w - ga.w) * t, h: ga.h + (gb.h - ga.h) * t };
   tgt = { x: cur.x, y: cur.y, w: cur.w, h: cur.h };
   apply(cur);
   const ti = Math.max(0, Math.min(btns.length - 1, Math.round(f)));
   if (ti !== drag.idx) { drag.idx = ti; if (btns[ti]) refreshColor(btns[ti]); }
  };
  const onDown = ev => {
   if (suppressClick) { suppressClick = false; clearTimeout(supT); }
   if (ev.pointerType === 'mouse' || ev.isPrimary === false) return;
   if (drag) return;
   const btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
   if (!btn || btn.parentElement !== seg || !btn.classList.contains('on')) return;
   const btns = getBtns(); const idx = btns.indexOf(btn); if (idx < 0) return;
   drag = { pointerId: ev.pointerId, x0: ev.clientX, y0: ev.clientY, btn: btn, startIdx: idx, idx: idx, btns: btns, active: false };
  };
  const onMove = ev => {
   if (!drag || ev.pointerId !== drag.pointerId) return;
   const dx = ev.clientX - drag.x0, dy = ev.clientY - drag.y0, adx = Math.abs(dx), ady = Math.abs(dy);
   if (!drag.active) {
    if (ady > 8 && ady >= adx) { drag = null; return; }
    if (adx < 6 || adx <= ady) return;
    drag.active = true;
    seg.classList.add('pl-dragging');
    stopSpring();
    drag.btns = getBtns(); drag.startIdx = drag.btns.indexOf(drag.btn); drag.idx = drag.startIdx;
    if (drag.startIdx < 0) { drag = null; seg.classList.remove('pl-dragging'); return; }
    ensureThumb(); if (thumb) thumb.classList.add('pl-thumb-ready');
    refreshColor(drag.btn);
   }
   if (ev.cancelable) ev.preventDefault();
   updateDrag(ev);
  };
  const onUp = ev => {
   if (!drag || ev.pointerId !== drag.pointerId) return;
   const d = drag;
   if (!d.active) { drag = null; return; }
   drag = null;
   if (ev.cancelable) ev.preventDefault();
   seg.classList.remove('pl-dragging');
   const changed = d.idx !== d.startIdx;
   if (changed) {
    const target = d.btns[d.idx];
    if (target && target.isConnected) target.click();
    activeIdx = d.idx;
    sync(true);
   } else {
    activeIdx = d.startIdx;
    sync(true);
   }
   suppressClick = true;
   clearTimeout(supT); supT = setTimeout(() => { suppressClick = false; }, 400);
  };
  const onCancel = ev => {
   if (!drag || ev.pointerId !== drag.pointerId) return;
   const d = drag; drag = null;
   seg.classList.remove('pl-dragging');
   if (!d.active) return;
   activeIdx = d.startIdx;
   sync(true);
  };
  const onClickCap = ev => {
   if (!suppressClick) return;
   suppressClick = false; clearTimeout(supT);
   ev.preventDefault(); ev.stopPropagation();
   if (ev.stopImmediatePropagation) ev.stopImmediatePropagation();
  };
  const onKey = ev => {
   const k = ev.key;
   if (k !== 'ArrowLeft' && k !== 'ArrowRight' && k !== 'ArrowUp' && k !== 'ArrowDown' && k !== 'Home' && k !== 'End') return;
   const btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
   if (!btn || btn.parentElement !== seg) return;
   if (drag && drag.active) return;
   const btns = getBtns(); const n = btns.length; const curI = btns.indexOf(btn);
   if (n < 2 || curI < 0) return;
   let ni = curI;
   if (k === 'ArrowLeft' || k === 'ArrowUp') ni = (curI - 1 + n) % n;
   else if (k === 'ArrowRight' || k === 'ArrowDown') ni = (curI + 1) % n;
   else if (k === 'Home') ni = 0;
   else if (k === 'End') ni = n - 1;
   ev.preventDefault(); ev.stopPropagation();
   if (ni === curI) return;
   const target = btns[ni]; const idx = ni;
   try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) {} }
   target.click();
   requestAnimationFrame(() => {
    const now = getBtns(); const curB = now[idx];
    if (!curB) return;
    let ae = null; try { ae = curB.getRootNode().activeElement; } catch (e) {}
    if (ae !== curB) { try { curB.focus({ preventScroll: true }); } catch (e2) {} }
   });
  };
  const refresh = () => { try { refreshColor(); } catch (e) {} };
  const handleMuts = muts => {
   if (drag && drag.active) {
    if (muts.some(m => m.type === 'childList')) {
     drag = null; seg.classList.remove('pl-dragging');
     ensureThumb();
     if (thumb) { thumb.classList.remove('pl-thumb-ready'); ready = false; }
     activeIdx = -1; sync(false, { snap: true });
    }
    return;
   }
   let child = false, rel = false;
   for (const m of muts) {
    if (m.type === 'childList') { child = true; rel = true; }
    else if (m.type === 'attributes' && m.target !== seg && m.target !== thumb) rel = true;
   }
   if (!rel && seg.querySelector('.pl-thumb')) return;
   ensureThumb();
   const btns = getBtns(); const act = btns.find(b => b.classList.contains('on')) || null;
   if (!act) { activeIdx = -1; if (thumb) thumb.classList.remove('pl-thumb-ready'); ready = false; return; }
   const idx = btns.indexOf(act);
   if (child) {
    if (raf) { activeIdx = idx; refreshColor(act); return; }
    if (idx !== activeIdx || !ready) sync(true);
    else sync(false);
   } else if (idx !== activeIdx || !ready) sync(true);
  };
  const destroy = () => {
   stopSpring(); clearTimeout(supT);
   try { if (mo) mo.disconnect(); } catch (e) {}
   try { if (ro) ro.disconnect(); } catch (e) {}
   try { if (hmo) hmo.disconnect(); } catch (e) {}
   seg.removeEventListener('pointerdown', onDown);
   try { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onCancel); } catch (e) {}
   seg.removeEventListener('keydown', onKey);
   seg.removeEventListener('click', onClickCap, true);
   try { delete seg._plSegCtl; } catch (e) { seg._plSegCtl = null; }
  };
  ctl.refresh = refresh; ctl.destroy = destroy;
  seg.addEventListener('pointerdown', onDown);
  try { window.addEventListener('pointermove', onMove, { passive: false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onCancel); } catch (e) {}
  seg.addEventListener('keydown', onKey);
  seg.addEventListener('click', onClickCap, true);
  ensureThumb();
  sync(false, { snap: true });
  seg.classList.add('pl-thumb-on');
  try { mo = new MutationObserver(handleMuts); mo.observe(seg, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  try { ro = new ResizeObserver(() => { if (drag && drag.active) return; if (seg.getBoundingClientRect().width) sync(false); }); ro.observe(seg); } catch (e) {}
  if (host) { try { hmo = new MutationObserver(() => { refreshColor(); }); hmo.observe(host, { attributes: true, attributeFilter: ['data-pl-theme'] }); } catch (e) {} }
  return ctl;
 };
 root.querySelectorAll('.seg, .crng').forEach(el => { try { attach(el); } catch (e) {} });
 return { list: list, refresh: () => { list.forEach(c => { try { c.refresh(); } catch (e) {} }); }, destroy: () => { list.forEach(c => { try { c.destroy(); } catch (e) {} }); } };
};
// Keep the ring's state subscription aligned with its real data dependencies.
const RING_ENTITY_KEYS = ['pv','load','grid','grid_import','grid_export','battery','battery_in','battery_out','soc','price','feed_in_price','winter_mode','pv_capacity_entity','battery_charge'];
const RING_PERIOD_KEYS = ['pv','load','grid','feed','batt_charge','batt_discharge'];
const RING_STAT_KEYS = ['pv','buy','sell','charge','discharge'];
const ringEntityIds = c => {
 const ids=new Set(), add=v=>{if(Array.isArray(v)){v.forEach(add);return;} if(v&&typeof v==='object'){add(v.entity);return;} if(typeof v==='string'&&/^[a-z_]+\.[a-z0-9_]+$/.test(v))ids.add(v);};
 RING_ENTITY_KEYS.forEach(k=>add(c[k]));
 ['day','month'].forEach(period=>RING_PERIOD_KEYS.forEach(k=>add(c[period]?.[k])));
 RING_STAT_KEYS.forEach(k=>add(c.year?.[k]));
 add(c.pv_strings);add(c.devices);add(c.sun||'sun.sun');return Array.from(ids);
};
class PowerLoopCard extends HTMLElement {
setConfig(c) {
c = c || {};
LANG = resolveLang(c, this._h);
this.__lang = LANG;
this._sec = 'ring';
this._tSeq = (this._tSeq || 0) + 1; this._ySeq = (this._ySeq || 0) + 1; this._yearBusy = false; this._Y = null; this._d = null; this._dmd = null; this._dmm = null; this._tP = null; this._tT = 0; this._dk = null; this._tDk = null; clearTimeout(this._tTimer); clearTimeout(this._yt); this._stopRing();
this._c = c; this._mode = 'live'; this._ym = 'pv'; this._built = false; this._init = true; this._badBuilt = false; this._pmax = 0; this._mp = 0; this._yerr = false; this._yl = 0; this._ids = null; this._sg = null; this._tr = { from: [0, 0, 0], t0: null };
const sec = this._sec;
const hasGrid = !!(c.grid || c.grid_import || c.grid_export);
const hasPv = !!c.pv || (Array.isArray(c.pv_strings) && c.pv_strings.length > 0);
this._invalid = !(sec === 'tech' || sec === 'cons' || (sec !== 'none' && (!!c.load || (hasPv && hasGrid))));
if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
this._autoMini();
if (this._invalid) this._renderInvalid();
else if (this._h) this.hass = this._h;
}
set hass(h) {
this._h = h;
LANG = resolveLang(this._c, h);
this.__lang = LANG;
if (!this._c) return;
if (!this._thW) { this._initThemeWatch(); this._autoTheme(true); }
this._autoTheme();
if (!this._seen) this._watchSeen();
this._autoMini();
if (this._invalid) { if (!this._badBuilt) this._renderInvalid(); return; }
this._dayRollover();
if (!this._built) this._build();
if (!this._ids) this._ids = ringEntityIds(this._c);
const sg = JSON.stringify(this._ids.map(i=>{const st=h.states[i],a=st?.attributes||{};return st?[st.state,a.unit_of_measurement,a.friendly_name,i===(this._c.sun||'sun.sun')?a.next_setting:undefined,i===(this._c.sun||'sun.sun')?a.next_rising:undefined]:null;}));
if (sg !== this._sg) { this._sg = sg; const s0 = this._sec || 'ring'; if (s0 === 'tech') this._tui(); else if (s0 === 'cons') { this._cui(); this._consDraw(); } else if (s0 !== 'year') { this._read(); this._ui(); } }
if (!this._run && (this._sec || 'ring') === 'ring') this._start();
if ((this._sec || 'ring') === 'ring' && this._mode === 'day' && (!this._d24 || Date.now() - this._d24.at > 240000)) this._cmpDay();
if (this._c.year && this._seen && this._vis !== false && !document.hidden && !this._yearBusy && (!this._yl || Date.now() - this._yl > 900000)) {
 const sec = this._sec || 'ring'; if (sec === 'year') this._year(false); else if (sec === 'ring' && (this._mode === 'year' || this._mode === 'month')) this._year(true);
}
if ((this._sec || 'ring') === 'details' && this._seen) this._h24();
}
_loc() { const l = this._c && this._c.locale; if (l) return l; return LANG === 'en' ? 'en-GB' : 'de-DE'; }

_lumColor(v) {
 if (!v) return null;
 v = String(v).trim();
 if (!v || v === 'none' || v === 'transparent') return null;
 let m = /^#([0-9a-f]{3,8})$/i.exec(v);
 if (m) { let h = m[1]; if (h.length === 3 || h.length === 4) h = h.split('').map(c => c + c).join(''); if (h.length < 6) return null; return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
 m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(v);
 if (m) return [+m[1], +m[2], +m[3]];
 return null;
}
_relLum(c) { const f = x => { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
_autoTheme(force) {
 const now = Date.now();
 if (!force && this._thT && now - this._thT < 1500) return;
 this._thT = now;
 let cs; try { cs = getComputedStyle(this); } catch (e) { return; }
 let rs; try { rs = getComputedStyle(document.body || document.documentElement); } catch (e) { rs = cs; }
 const bg = this._lumColor(cs.getPropertyValue('--ha-card-background')) || this._lumColor(cs.getPropertyValue('--card-background-color')) || this._lumColor(rs.getPropertyValue('--card-background-color')) || [35, 36, 43];
 const tx = this._lumColor(rs.getPropertyValue('--primary-text-color')) || this._lumColor(cs.getPropertyValue('--primary-text-color')) || [255, 255, 255];
 if (this._fitMq) this._fitApply();
 this._applyTheme(this._relLum(bg) > this._relLum(tx) ? 'light' : 'dark', force);
}
_applyTheme(t, force) {
 const prev = this._plTheme, wasBg = !this._plBgOff;
 const bgOff = !(this._c && this._c.bg_spiral);
 if (prev === t && wasBg === !bgOff && this._tk && !force) return;
 this._plTheme = t; this._plBgOff = bgOff;
 if (this.dataset) { this.dataset.plTheme = t; if (bgOff) this.dataset.plSpiral = '0'; else delete this.dataset.plSpiral; }
 let cs; try { cs = getComputedStyle(this); } catch (e) { return; }
 const toHex = c => '#' + c.map(x => ('0' + Math.max(0, Math.min(255, Math.round(x))).toString(16)).slice(-2)).join('');
 const opt = n => this._lumColor(cs.getPropertyValue(n));
 const primary = opt('--primary-color') || opt('--accent-color') || [128, 128, 128];
 const accent = opt('--accent-color') || primary;
 const success = opt('--success-color') || accent;
 const warning = opt('--warning-color') || accent;
 const error = opt('--error-color') || accent;
 const infoRaw = opt('--info-color');
 const info = infoRaw || success;
 const textP = opt('--primary-text-color') || [255, 255, 255];
 const textS = opt('--secondary-text-color') || textP;
 const disabled = opt('--disabled-text-color') || textS;
 const bg = opt('--card-background-color') || opt('--primary-background-color') || [32, 32, 36];
 const mix = (a, b, k) => [Math.round(a[0] + (b[0] - a[0]) * k), Math.round(a[1] + (b[1] - a[1]) * k), Math.round(a[2] + (b[2] - a[2]) * k)];
 const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
 const used = [];
 const pick = seed => {
  const s = seed || primary;
  if (!used.some(u => dist(s, u) < 42)) { used.push(s); return s; }
  const targets = [textP, textS, info, warning, error, bg, accent];
  for (const k of [0.45, 0.7, 0.28, 0.85, 0.58]) {
   for (const tg of targets) {
    const c = mix(s, tg, k);
    if (!used.some(u => dist(c, u) < 42)) { used.push(c); return c; }
   }
  }
  const c = mix(s, textP, 0.95); used.push(c); return c;
 };
 const sat = c => { const mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx <= 0 ? 0 : (mx - mn) / mx; };
 const hsl2rgb = (h, s, l) => {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
 };
 const vivid = Math.max(0, Math.min(1, (((sat(primary) + sat(accent) + sat(info)) / 3) - 0.1) / 0.8));
 const bgLum = this._relLum(bg);
 const isLight = t === 'light' || bgLum > 0.5;
 const sem = (hue, sMin, sMax, ld, ll) => {
  const s = sMin + (sMax - sMin) * vivid;
  let l = isLight ? ll : ld;
  const step = isLight ? -0.02 : 0.02;
  let col = [128, 128, 128];
  for (let i = 0; i < 22; i++) {
   const c = hsl2rgb(hue, s, Math.max(0.15, Math.min(0.85, l)));
   col = mix(c, bg, 0.06);
   const cl = this._relLum(col);
   const cr = (Math.max(cl, bgLum) + 0.05) / (Math.min(cl, bgLum) + 0.05);
   if (cr >= 4.5) break;
   l += step;
  }
  return col;
 };
 const hueOf = c => { if (!c) return null; const r = c[0] / 255, g = c[1] / 255, b = c[2] / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (d < 0.02) return null; const h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? ((b - r) / d + 2) : ((r - g) / d + 4); return ((h * 60) % 360 + 360) % 360; };
 const anchorHue = (seed, lo, hi, fb) => { const h = hueOf(seed); return h !== null && h >= lo && h <= hi ? h : fb; };
 const hPv = anchorHue(opt('--warning-color'), 18, 36, 30);
 const hGrid = anchorHue(infoRaw || primary, 190, 235, 208);
 const hBatt = anchorHue(opt('--success-color'), 115, 165, 143);
 const pv = sem(hPv, 0.56, 0.78, 0.64, 0.42);
 const grid = sem(hGrid, 0.46, 0.66, 0.64, 0.42);
 const batt = sem(hBatt, 0.38, 0.56, 0.60, 0.39);
 used.push(pv, grid, batt);
 const load = pick(accent);
 const money = pick(accent);
 const ok = success;
 const bad = error;
 const cons = disabled;
 const strCol = (hue, s0) => {
  let l = isLight ? 0.5 : 0.65;
  const step = isLight ? -0.02 : 0.02;
  let col = [128, 128, 128];
  for (let i = 0; i < 22; i++) {
   const c = hsl2rgb(hue, s0, Math.max(0.16, Math.min(0.84, l)));
   col = mix(c, bg, 0.06);
   const cl = this._relLum(col);
   const cr = (Math.max(cl, bgLum) + 0.05) / (Math.min(cl, bgLum) + 0.05);
   if (cr >= 4.5) break;
   l += step;
  }
  return col;
 };
 const s1 = strCol(hPv + 26, 0.66);
 const s2 = strCol(hPv, 0.80);
 const s3 = strCol(hPv - 40, 0.62);
 const nav = primary;
 const setVar = (n, c) => { try { this.style.setProperty('--pl-' + n, toHex(c)); } catch (e) {} };
 setVar('pv', pv); setVar('pv-line', pv); setVar('pv-viv', pv); setVar('pv-ink', pv);
 setVar('nav', nav); setVar('nav-ink', nav);
 setVar('grid', grid); setVar('grid-ink', grid);
 setVar('batt', batt); setVar('batt-ink', batt);
 setVar('load', load); setVar('load-ink', load);
 setVar('cons', cons);
 setVar('money', money); setVar('money-ink', money);
 setVar('ok', ok); setVar('ok-ink', ok); setVar('bad', bad);
 setVar('focus', accent); setVar('bar', primary);
 setVar('s1', s1); setVar('s2', s2); setVar('s3', s3);
 const r = { pv, pvLine: pv, pvViv: pv, pvInk: pv, nav, navInk: nav, grid, gridInk: grid, batt, battInk: batt, load, loadInk: load, cons, money, ok, bad, s1, s2, s3 };
 const nh = {}; Object.keys(r).forEach(k => { nh[k] = toHex(r[k]); });
 const chg = !this._hex || Object.keys(nh).some(k => nh[k] !== this._hex[k]);
 this._tk = r; this._hex = nh;
 SRC[0].c = r.pvViv; SRC[1].c = r.batt; SRC[2].c = r.grid;
 MET[0].c = this._hex.pvLine; MET[1].c = this._hex.load; MET[2].c = this._hex.grid; MET[3].c = this._hex.ok;
 this._dc = null; this._rcKey = null;
 if (!this._srcInit) this._srcInit = true;
 if (this._built && (prev !== t || (force && chg))) this._redraw();
 try { if (this._plSegs) this._plSegs.refresh(); } catch (e) {}
}

_redraw() {
 const sec = this._sec || 'ring';
 try {
  if (this._g && this._cv) this._draw(0);
  if (sec === 'details') { this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt(); }
  if (sec === 'money') { this._kdraw(); if (this._km === 'live') this._kLive(true); }
  if (sec === 'cons') this._consDraw();
  if (sec === 'year' && this._Y) this._yui();
  if (sec === 'tech') this._tui();
 } catch (e) {}
}
_initThemeWatch() {
 if (this._thW) return;
 this._thW = true;
 try {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  this._thMq = mq;
  this._thMc = () => { this._thT = 0; this._autoTheme(true); };
  if (mq.addEventListener) mq.addEventListener('change', this._thMc); else if (mq.addListener) mq.addListener(this._thMc);
  this._thMo = new MutationObserver(() => { this._thT = 0; this._autoTheme(true); });
  this._thMo.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class', 'data-theme'] });
  if (document.body) this._thMo.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
 } catch (e) {}
}
_ariaSync() {
 if (this._ariaB) return;
 this._ariaB = true;
 Promise.resolve().then(() => { this._ariaB = false; this._syncAria(); });
}
_syncAria() {
 const R = this.shadowRoot; if (!R) return;
 const L = { mseg: T('Zeitraum'), pseg: T('Bereich'), kseg: T('Zeitraum Kostenbilanz'), tseg: T('Anlagenansicht'), mp: T('Kennzahl'), cyp: T('Vergleichsjahr'), crng: T('Zeitraum Verbrauch'), alg: T('Lademodus'), bkp: T('Backup-Modus') };
 R.querySelectorAll('button').forEach(b => { if (b.getAttribute('type') !== 'button') b.setAttribute('type', 'button'); });
 R.querySelectorAll('.seg, .mp2, .crng').forEach(g => {
  if (!g.getAttribute('role')) g.setAttribute('role', 'group');
  if (!g.getAttribute('aria-label') && L[g.id]) g.setAttribute('aria-label', L[g.id]);
  [...g.children].forEach(b => { if (b.tagName === 'BUTTON') { const on = b.classList.contains('on'); if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', on ? 'true' : 'false'); } });
 });
 R.querySelectorAll('.clist .crow').forEach(r => {
  if (r.getAttribute('role') !== 'button') { r.setAttribute('role', 'button'); r.setAttribute('tabindex', '0'); }
  const on = r.classList.contains('sel');
  if (r.getAttribute('aria-pressed') !== String(on)) r.setAttribute('aria-pressed', on ? 'true' : 'false');
  if (!r.getAttribute('aria-label')) r.setAttribute('aria-label', ((r.querySelector('.l') || {}).textContent || '') + ' ' + ((r.querySelector('.v') || {}).textContent || '') + ' – ' + T('Verlauf anzeigen'));
 });
}
_obsAria() {
 const R = this.shadowRoot; if (!R || this._ariaObs) return;
 try {
  this._ariaObs = new MutationObserver(() => this._ariaSync());
  this._ariaObs.observe(R, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-pressed'] });
 } catch (e) {}
 this._syncAria();
}
_reducedSetup() {
 if (this._rmq) return;
 try {
  this._rmq = window.matchMedia('(prefers-reduced-motion: reduce)');
  this._rm = !!this._rmq.matches;
  this._rmc = () => { this._rm = !!this._rmq.matches; this._stopRing(); this._start(); };
  if (this._rmq.addEventListener) this._rmq.addEventListener('change', this._rmc); else if (this._rmq.addListener) this._rmq.addListener(this._rmc);
  this._vc = () => { if (document.hidden) this._stopRing(); else { this._dayRollover(); this._today(); this._start(); } };
  document.addEventListener('visibilitychange', this._vc);
 } catch (e) {}
}
_visDraw() { if (this._g && this._cv) { try { this._draw(0); } catch (e) {} } }
_fitMobile() {
 const mq = window.matchMedia('(max-width: 768px)');
 if (!this._fitMq) {
  this._fitMq = mq;
  this._fitFn = () => this._fitApply();
  if (mq.addEventListener) mq.addEventListener('change', this._fitFn); else if (mq.addListener) mq.addListener(this._fitFn);
 }
 this._fitApply();
}
_fitApply() {
 try {
  let rfs = 16; try { rfs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; } catch (e) {}
  const big = rfs > 17.5, on = (this._fitMq ? this._fitMq.matches : false) || big;
  if (this.dataset) { if (big) this.dataset.plBig = '1'; else delete this.dataset.plBig; }
  const hc = this.closest && this.closest('hui-card');
  const cardEl = hc && hc.parentElement, wrap = cardEl && cardEl.parentElement, cont = wrap && wrap.parentElement;
  if (!cardEl || !cont) { if (this.dataset) { if (on) this.dataset.plAutoh = '1'; else delete this.dataset.plAutoh; } return; }
  if (this._fitCards && (this._fitCards.cardEl !== cardEl || this._fitCards.cont !== cont)) this._fitRestore();
  if (!this._fitCards) this._fitCards = { cardEl, cont, cardH: cardEl.style.height, cardRow: cardEl.style.gridRow, cardMin: cardEl.style.minHeight, contRows: cont.style.gridTemplateRows };
  const F = this._fitCards;
  if (on) {
   if (F.cardEl.style.height !== 'auto') F.cardEl.style.height = 'auto';
   if (F.cardEl.style.gridRow !== 'auto') F.cardEl.style.gridRow = 'auto';
   if (F.cardEl.style.minHeight !== '0px') F.cardEl.style.minHeight = '0';
   if (F.cont.style.gridTemplateRows !== 'none') F.cont.style.gridTemplateRows = 'none';
  } else if (F.cardEl.style.height === 'auto') {
   F.cardEl.style.height = F.cardH || ''; F.cardEl.style.gridRow = F.cardRow || ''; F.cardEl.style.minHeight = F.cardMin || ''; F.cont.style.gridTemplateRows = F.contRows || '';
  }
  if (this.dataset) { if (on) this.dataset.plAutoh = '1'; else delete this.dataset.plAutoh; }
 } catch (e) {}
}
_fitRestore() {
 const F = this._fitCards; if (!F) return;
 try {
  if (F.cardEl && F.cardEl.style) { F.cardEl.style.height = F.cardH || ''; F.cardEl.style.gridRow = F.cardRow || ''; F.cardEl.style.minHeight = F.cardMin || ''; }
  if (F.cont && F.cont.style) F.cont.style.gridTemplateRows = F.contRows || '';
 } catch (e) {}
 this._fitCards = null;
}
_renderInvalid() {
this._badBuilt = true;
const sec = this._sec || 'ring';
const nm = T(({ ring: 'Übersicht', details: 'Details', money: 'Kosten', year: 'Jahresvergleich', tech: 'Anlage', cons: 'Verbraucher' }[sec] || sec));
const en = LANG === 'en';
this.shadowRoot.innerHTML = '<style>' + CSS + '</style><ha-card><div class="cnt"><div class="hdr"><div class="ttl"><i class="ic">' + ICON.pv + '</i>'
 + '<span>PowerLoop</span><b>' + nm + '</b></div></div>'
 + '<div style="padding:18px;display:flex;flex-direction:column;gap:6px">'
 + '<div style="font-size:13px;font-weight:600">' + (en ? 'No entities assigned yet' : 'Noch keine Entitäten zugewiesen') + '</div>'
 + '<div style="font-size:12px;line-height:1.55;color:var(--secondary-text-color)">' + (en ? 'Open the card editor and select at least <b>PV generation</b> and <b>house consumption</b>. Everything else is optional.' : 'Öffne den Karten-Editor und wähle mindestens <b>PV-Erzeugung</b> und <b>Hausverbrauch</b>. Alle weiteren Werte sind optional.') + '</div>'
 + '</div></div></ha-card>';
}
static getStubConfig(hass) {
return {};
}
static getConfigElement() { return document.createElement('powerloop-card-editor'); }
getConfigElement() { return document.createElement('powerloop-card-editor'); }
getCardSize() { const s = this._sec || 'ring'; return s === 'details' ? 12 : 10; }
connectedCallback() { this._reducedSetup(); this._initThemeWatch(); this._autoTheme(true); this._obsAria(); this._fitMobile(); if (this._invalid) return; if (this._built) { installTr(this); this._reObserve(); this._plSegAttach(); } this._watchSeen(); this._start(); if (this._seen) { this._wake(); if (!this._tTimer && this._c && this._c.year) this._tSched(300000); } }
disconnectedCallback() {
 this._stopRing();
 [this._yt, this._mt, this._tTimer].forEach(clearTimeout); this._tTimer = 0;
 this._tSeq = (this._tSeq || 0) + 1; this._tP = null;
 this._ySeq = (this._ySeq || 0) + 1; this._yearBusy = false;
 if (this._kAnimRaf) cancelAnimationFrame(this._kAnimRaf); this._kAnimRaf = 0;
 Object.values(this._areaA || {}).forEach(a => { if (a && a.raf) cancelAnimationFrame(a.raf); }); this._areaA = {};
 if (this._yTipDoc) document.removeEventListener('pointerdown', this._yTipDoc, true); this._yTipDoc = null;
 if (this._plSegs && this._plSegs.destroy) this._plSegs.destroy(); this._plSegs = null;
 [this._vo, this._ro, this._io, this._cro, this._kro, this._pro, this._ariaObs, this._thMo, this.__tr].forEach(o => { if (o) o.disconnect(); });
 this._vo = this._ariaObs = this._thMo = this.__tr = null; this._thW = false;
 [[this._thMq, this._thMc], [this._rmq, this._rmc], [this._fitMq, this._fitFn]].forEach(([mq, fn]) => {
  if (!mq || !fn) return; if (mq.removeEventListener) mq.removeEventListener('change', fn); else if (mq.removeListener) mq.removeListener(fn);
 });
 this._thMq = this._thMc = this._rmq = this._rmc = this._fitMq = this._fitFn = null;
 if (this._vc) document.removeEventListener('visibilitychange', this._vc); this._vc = null;
 this._fitRestore();
}

_autoMini() {
if (this._autoTried || !this._h || !this._c) return;
if (this._c._auto !== true) return;
const keys = ['pv', 'pv_strings', 'load', 'grid', 'grid_import', 'grid_export', 'battery', 'battery_in', 'battery_out', 'soc', 'year', 'price', 'feed_in_price', 'devices', 'day', 'month'];
for (let i = 0; i < keys.length; i++) if (this._c[keys[i]] !== undefined) return;
this._autoTried = true;
const initialConfig=this._c;
this._h.callWS({ type: 'energy/get_prefs' }).then(prefs => {
if(this._c!==initialConfig||keys.some(k=>this._c[k]!==undefined))return;
const src = (prefs && prefs.energy_sources) || [];
const mini = {};
const solar = src.filter(s => s.type === 'solar' && s.stat_rate);
if (solar.length) mini.pv_strings = solar.map((s, i) => ({ name: 'String ' + (i + 1), entity: s.stat_rate }));
const grid = src.find(s => s.type === 'grid');
if (grid && grid.stat_rate) mini.grid = grid.stat_rate;
const batt = src.find(s => s.type === 'battery');
if (batt && batt.stat_rate) mini.battery = batt.stat_rate;
if (!Object.keys(mini).length) return;
this.setConfig(Object.assign({}, this._c, mini));
}).catch(() => {});
}
_watchSeen() {
if (this._seen || this._vo) return;
if (typeof IntersectionObserver === 'undefined') { this._seen = true; return; }
this._vo = new IntersectionObserver(es => { for (let i = 0; i < es.length; i++) { if (!es[i].isIntersecting) continue; this._seen = true; try { this._vo.disconnect(); } catch (e) {} this._vo = null; this._wake(); return; } }, { rootMargin: '250px' });
try { this._vo.observe(this); } catch (e) { this._seen = true; }
}
_wake() {
const c = this._c; if (!c || !this._h || !c.year) return;
this._dayRollover();
this._today();
if (this._Y) return;
const sec = this._sec || 'ring';
if (sec === 'year' || sec === 'tech') this._year();
else if (sec === 'details') this._year(true);
else if (sec === 'ring' && !this._yerr) { clearTimeout(this._yt); this._yt = setTimeout(() => { this._yt = 0; if (this._h && this._c && !this._Y && !this._yerr) this._year(true); }, 1200); }
}
_reObserve() {
const R = this.shadowRoot; if (!R) return;
const rw = R.getElementById('rw');
if (rw && this._ro) this._ro.observe(rw);
if (rw && this._io) this._io.observe(rw);
if (this._cro) R.querySelectorAll('.chartbox').forEach(b => this._cro.observe(b));
if (this._kro) { const kc = R.querySelector('.kchart'); if (kc) this._kro.observe(kc); }
}
_stopRing() {
 this._run = false; cancelAnimationFrame(this._raf); this._raf = 0; this._lt = undefined;
}
_start() {
 if (!this.isConnected || this._invalid || this._sec !== 'ring' || !this._cv || document.hidden || this._vis === false || this._run) return;
 this._run = true;
 if (this._rm) { this._raf = 0; this._visDraw(); return; }
 let last = 0;
 const f = ts => {
  if (!this._run || document.hidden || !this.isConnected || this._vis === false) { this._stopRing(); return; }
  if (ts - last > 33) { last = ts; this._draw(ts / 1000); }
  if (this._run) this._raf = requestAnimationFrame(f);
 };
 this._raf = requestAnimationFrame(f);
}

_f(v, d) { const q = d || 0; v = +v; if (Math.abs(v) < 0.5 * Math.pow(10, -q)) v = 0; return v.toLocaleString(this._loc(), { minimumFractionDigits: q, maximumFractionDigits: q }); }
_pw(v) { return v >= 1000 ? this._f(v / 1000, 1) + '<small>kW</small>' : this._f(v, 0) + '<small>W</small>'; }
_pcol(p, ink) { const t = this._tk || { bad: [239, 83, 80], pv: [255, 167, 38], batt: [38, 166, 154] }; const q = Math.max(0, Math.min(100, p || 0)); const pv = ink ? (t.pvInk || t.pv) : t.pv, bt = ink ? (t.battInk || t.batt) : t.batt; const a = q <= 50 ? t.bad : pv; const b = q <= 50 ? pv : bt; const k = (q <= 50 ? q : q - 50) / 50; return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',') + ')'; }
_en(v, yr) { return Math.abs(v) >= 1000 ? this._f(v / 1000, yr ? 1 : 0) + '<small>MWh</small>' : this._f(v, Math.abs(v) === 0 ? 0 : (Math.abs(v) < 10 ? 1 : 0)) + '<small>kWh</small>'; }
_rndMin(v, d) {
const x = Math.max(0, +v || 0), p = Math.pow(10, d || 0);
const r = Math.round(x * p) / p;
return (x > 0 && r === 0) ? 1 / p : r;
}
_enMin(v) {
const h = this._en(v);
if (!(v > 0)) return h;
const m = /^([^<]*)<small>(.*?)<\/small>$/.exec(h);
if (!m) return h;
const sm = /[.,](\d+)$/.exec(m[1]);
const dec = sm ? sm[1].length : 0;
if (parseFloat(m[1].replace(',', '.')) === 0) return this._f(1 / Math.pow(10, dec), dec) + '<small>' + m[2] + '</small>';
return h;
}
_enMode(v, mode) {
const x = Math.max(0, +v || 0);
if (mode === 'year') return this._f(this._rndMin(x / 1000, 1), 1) + '<small>MWh</small>';
if (mode === 'month') return x >= 1000 ? this._f(this._rndMin(x / 1000, 0), 0) + '<small>MWh</small>' : this._f(this._rndMin(x, 0), 0) + '<small>kWh</small>';
return this._enMin(x);
}
_uW(v, u) {
 v = finiteNumber(v); if (v === null) return NaN;
 u = String(u || 'W').trim();
 if (u === 'kW') return v * 1000;
 if (u === 'MW') return v * 1e6;
 if (u === 'mW') return v / 1000;
 if (u === 'W' || u === 'w') return v;
 return NaN; // A non-power unit must not silently be interpreted as watts.
}
_rgba(c, a) {
return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + a + ')';
}
_edge(wIn) {
if ((this._sec || 'ring') !== 'ring') return;
const R = this.shadowRoot, el = R && R.querySelector('.hero'); if (!el) return;
const tg = wIn || this._tgt || [0, 0, 0];
const s = tg[0] + tg[1] + tg[2];
let k = 0; for (let i = 1; i < 3; i++) if (tg[i] > tg[k]) k = i;
const w = s > 0.001 ? tg.map(x => x / s) : [0, 0, 0];
const cyv = (this._cyPct || 50).toFixed(2) + '%';
if (this._cyCss !== cyv) { this._cyCss = cyv; el.style.setProperty('--ring-cy', cyv); }
const key = w.map(x => Math.round(x * 200)).join('|');
if (this._rcKey === key) return; this._rcKey = key;
const bstops = [];
const segs = [];
let acc = 0;
for (let i = 0; i < 3; i++) {
const a = acc, b = acc + w[i]; acc = b;
if (w[i] < 0.004) continue;
segs.push({ a: a * 360, b: b * 360, c: SRC[i].c });
}
if (!segs.length) {
el.style.setProperty('--ring-bg', 'none');
el.style.setProperty('--ring-glow', 'rgba(128,128,128,0)');
return;
}
const F = 10;
segs.forEach(g => {
const e = Math.min(F, (g.b - g.a) / 3);
const sa = (g.a + e).toFixed(1) + 'deg ' + (g.b - e).toFixed(1) + 'deg';
bstops.push(this._rgba(g.c, 1) + ' ' + sa);
});
bstops.push(this._rgba(segs[0].c, 1) + ' 360deg');
el.style.setProperty('--ring-bg', 'conic-gradient(at 50% var(--ring-cy,50%),' + bstops.join(',') + ')');
el.style.setProperty('--ring-glow', this._rgba(SRC[k].c, 0.30));
}
_zones() {
const R = this.shadowRoot; if (!R) return [];
const rw = R.getElementById('rw'); if (!rw) return [];
const rr = rw.getBoundingClientRect();
const nl = rw.classList.contains('nolive');
const top = nl ? R.querySelector('.kc.kfd') : R.querySelector('.kc.k5');
const sides = [...R.querySelectorAll('.side')];
const key = (nl ? 'n' : 'l') + '|' + (this._g ? this._g.W : '') + '|' + Math.round(rr.width) + 'x' + Math.round(rr.height) + '|' + (top ? top.textContent + '|' + top.offsetWidth + 'x' + top.offsetHeight + '|' + top.style.left + '|' + top.style.top : '') + '|' + sides.map(e => e.textContent + '|' + e.offsetWidth + 'x' + e.offsetHeight).join('|');
if (this._zk === key && this._zr) return this._zr;
const out = [];
const rng = document.createRange();
const addRange = (el, pad, live) => {
if (!el || !el.textContent.trim()) return;
try { rng.selectNodeContents(el); const q = rng.getBoundingClientRect(); if (q.width > 0 && q.height > 0) out.push({ l: q.left - rr.left - pad, t: q.top - rr.top - pad, r: q.right - rr.left + pad, b: q.bottom - rr.top + pad, live: live }); } catch (e) {}
};
const addBox = (el, pad, live) => {
if (!el || !el.textContent.trim()) return;
const q = el.getBoundingClientRect();
if (q.width > 0 && q.height > 0) out.push({ l: q.left - rr.left - pad, t: q.top - rr.top - pad, r: q.right - rr.left + pad, b: q.bottom - rr.top + pad, live: live });
};
sides.forEach(el => el.querySelectorAll('.tl,.kbv,.ksub').forEach(ch => addRange(ch, 2, 0)));
if (top) {
if (nl) top.querySelectorAll('.tl,.kbv,.ksub').forEach(ch => addRange(ch, 2, 0));
else top.querySelectorAll('.tl,.kbv,.kbs').forEach(ch => addBox(ch, 2, 1));
}
this._zk = key; this._zr = out;
return out;
}
_build() {
[this._ro, this._io, this._cro, this._kro, this._pro].forEach(o => { if (o) o.disconnect(); });
this._stopRing(); this._vis = undefined;
installTr(this);
this._autoTheme(true);
this._built = true; const c = this._c, sec = this._sec || 'ring'; this.classList.toggle('cons', sec === 'cons'); this.classList.toggle('ring', sec === 'ring'); if (this.dataset) { this.dataset.sec = sec; if (sec === 'details') this.dataset.tint = this._ptab || 'all'; else if (sec === 'year') this.dataset.tint = this._ym || 'pv'; else if (sec === 'tech') this.dataset.tint = 'base'; }
const hico = sec === 'cons' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.6 10.7 12 3.6l8.4 7.1"/><path d="M5.8 9.6V20h12.4V9.6"/><path d="M10 20v-5h4v5"/></svg>' : sec === 'money' ? ICON.eu : sec === 'year' ? ICON.ch : ICON.pv;
const hcol = sec === 'cons' ? 'var(--pl-cons)' : sec === 'money' ? 'var(--pl-money)' : sec === 'year' ? 'var(--secondary-text-color)' : 'var(--pl-pv)';
const htl = escapeHTML(c.title || (sec === 'cons' ? 'Verbraucher' : sec === 'money' ? 'Kostenbilanz' : sec === 'year' ? 'Jahresvergleich' : sec === 'tech' ? 'Anlage' : 'Details'));
const hsb = escapeHTML(c.subtitle || '');
const hrt = sec === 'cons' ? '<div class="pn kbal" id="chdr"></div>' : sec === 'money' ? '<div class="pn kbal" id="kbal"></div>' : (sec === 'year' ? '<span class="ylab" id="yl"></span>' : (sec === 'tech' ? '<div class="pn kbal" id="thdr"></div>' : (sec === 'details' ? '<div class="pn kbal" id="dhdr"></div>' : '')));
const HDR2 = '<div class="hdr"><div class="ttl"><i class="ic" style="color:' + hcol + '">' + hico + '</i><span>' + htl + '</span>' + (hsb ? '<b>' + hsb + '</b>' : '') + '</div><div class="r">' + hrt + '</div></div>';
const HDR = '<div class="hdr">' + (c.title ? '<div class="ttl"><i class="ic">' + ICON.pv + '</i><span>' + escapeHTML(c.title) + '</span>' + (c.subtitle ? '<b>' + escapeHTML(c.subtitle) + '</b>' : '') + '</div>' : '') + '<div class="r"><div class="sun" id="sun">' + ICON.sun + '<span></span><b></b></div></div></div>';
const RING = '<div class="hero">' + HDR + '<div class="rw" id="rw"><canvas id="cv" aria-hidden="true"></canvas><svg class="arcs" id="arcs" aria-hidden="true" focusable="false"></svg><div class="ctr"><div class="big" id="big"></div><div class="lbl" id="lbl"></div></div><div class="ov pv off" id="li1"><i class="ic">' + ICON.pv + '</i><b id="lv1"></b></div><div class="ov gr off" id="li2"><i class="ic">' + ICON.gr + '</i><b id="lv2"></b></div><div class="ov ba off" id="li3"><i class="ic">' + ICON.ba + '<span id="bbt">' + ICON.bo + '</span></i><b id="lv3"></b></div>' +
'<div class="kc k4"><div class="tl" id="k4l">PV</div><div class="kbv" id="k4"></div></div>' +
'<div class="kc k3"><div class="tl" id="k3l">BATTERIE</div><div class="kbv" id="k3"></div></div>' +
'<div class="kc k1"><div class="tl" id="k1l">AUTARKIE HEUTE</div><div class="kbv" id="k1"></div></div>' +
'<div class="kc k2"><div class="tl" id="k2l">SELBSTVERBRAUCH HEUTE</div><div class="kbv" id="k2"></div></div>' +
'<div class="kc k5 ktc"><div class="tl" id="k5l">HAUPTVERBRAUCHER</div><div class="k5v"><div class="kbv" id="k5"></div><div class="kbs" id="k5s"></div></div></div>' +
'<div class="kc kfd"><div class="tl" id="fdl">EINSPEISEVERG\u00dcTUNG</div><div class="kbv" id="fdv"></div><div class="ksub" id="fdw"></div></div>' +
'<div class="side lf"><div class="tl">GESPART</div><div class="kbv" id="sdL"></div><div class="ksub" id="sdLs"></div></div>' +
'<div class="side rt"><div class="tl" id="sdRl">KOSTEN</div><div class="kbv" id="sdR"></div><div class="ksub" id="sdRs"></div></div>' +
'<div class="sr" id="ringsum"></div>' +
'</div>' +
(c.show_periods === false ? '' : '<div class="segwrap segbot"><div class="seg" id="mseg"><button data-m="live" class="on">Live</button><button data-m="day">Tag</button><button data-m="month">Monat</button><button data-m="year">Jahr</button></div></div>') +
'</div>';
const DET = '<div class="ptabwrap pv" id="ptw"><div class="segwrap psegwrap"><div class="seg" id="pseg"><button data-p="all" class="on">Alle</button><button data-p="pv">Photovoltaik</button><button data-p="nz">Netz</button><button data-p="ba">Batterie</button></div></div>' +
'<div class="ptab">' +
'<div class="pan all act" data-p="all">' +
'<div class="ph"><div class="pt">ALLE WERTE</div><div class="pn" id="allSt"></div></div>' +
'<div class="allk">' +
'<div class="kst"><div class="krow"><span class="l"><i class="cat pv"></i>PHOTOVOLTAIK</span><span class="v" id="a1"></span></div><div class="cmpx" id="a1s"></div></div>' +
'<div class="kst"><div class="krow"><span class="l"><i class="cat nz"></i>NETZ</span><span class="v" id="a3"></span></div><div class="cmpx" id="a3s"></div></div>' +
'<div class="kst"><div class="krow"><span class="l"><i class="cat ba"></i><span id="a5l">BATTERIE</span></span><span class="v" id="a5"></span></div><div class="cmpx" id="a5s"></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kst"><div class="krow"><span class="l">HAUSVERBRAUCH</span><span class="v" id="a7"></span></div></div>' +
'</div>' +
'<div class="chartbox"><canvas id="h24" tabindex="0" role="img"></canvas><div class="sr"></div></div>' +
'</div>' +
'<div class="pan pv" data-p="pv">' +
'<div class="ph"><div class="pt">PHOTOVOLTAIK</div><div class="pn" id="pvSt"></div></div>' +
'<div class="pvtop"><div class="big2" id="pvBig"></div><div class="bsub" id="pvSub"></div></div>' +
'<div class="allk"><div class="kgt">ERTRAG</div>' +
'<div class="kst"><div class="krow"><span class="l">ERTRAG HEUTE</span><span class="v" id="pvD"></span></div></div>' +
'</div>' +
'<div class="allk"><div class="kgt">STRINGS</div>' +
'<div class="kst" id="psw1"><div class="krow"><span class="l"><i class="cat s1"></i><span id="ps1l">STRING 1</span></span><span class="v" id="ps1"></span></div></div>' +
'<div class="kst" id="psw2"><div class="krow"><span class="l"><i class="cat s2"></i><span id="ps2l">STRING 2</span></span><span class="v" id="ps2"></span></div></div>' +
'<div class="kst" id="psw3"><div class="krow"><span class="l"><i class="cat s3"></i><span id="ps3l">STRING 3</span></span><span class="v" id="ps3"></span></div></div>' +
'</div>' +
'<div class="chartbox pvc"><canvas id="h24s" tabindex="0" role="img"></canvas><div class="sr"></div></div>' +
'</div>' +
'<div class="pan nz" data-p="nz">' +
'<div class="ph"><div class="pt">NETZ</div><div class="pn" id="nzSt"></div></div>' +
'<div class="pvtop"><div class="big2" id="nzBig"></div><div class="bsub" id="nzSub"></div></div>' +
'<div class="allk"><div class="kgt">HEUTE</div>' +
'<div class="kst"><div class="krow"><span class="l"><i class="cat nzi"></i>BEZUG</span><span class="v" id="nzD"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l"><i class="cat nze"></i>EINSPEISUNG</span><span class="v" id="nzF"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">KOSTEN</span><span class="v" id="nzC"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">ERL\u00d6S</span><span class="v" id="nzE"></span></div></div>' +
'</div>' +
'<div class="chartbox"><canvas id="h24n" tabindex="0" role="img"></canvas><div class="sr"></div></div>' +
'</div>' +
'<div class="pan ba" data-p="ba">' +
'<div class="ph"><div class="pt">BATTERIE</div><div class="pn" id="bst"></div></div>' +
'<div class="pvtop"><div class="big2" id="bsoc2"></div><div class="bsub" id="bcapv"></div></div>' +
'<div class="allk"><div class="kgt">HEUTE</div>' +
'<div class="kst"><div class="krow"><span class="l">GELADEN</span><span class="v" id="bchg"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">ENTLADEN</span><span class="v" id="bdis"></span></div></div>' +
'</div>' +
'<div class="allk"><div class="kgt">SPEICHER</div>' +
'<div class="kst"><div class="krow"><span class="l">GESPEICHERT</span><span class="v" id="bstored"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">LEISTUNG</span><span class="v" id="bpow"></span></div></div>' +
'</div>' +
'<div class="ctl">' +
'<div class="cg"><div class="cl">LADEMODUS</div><div class="mp2" id="alg"></div></div>' +
'<div class="cg"><div class="cl">BACKUP-MODUS</div><div class="mp2" id="bkp"></div></div>' +
'</div>' +
'</div>' +
'</div></div>';
const TEC = '<div class="tcard"><div class="segwrap tsegwrap"><div class="seg" id="tseg">' +
'<button data-t="base" class="on">Anlage</button><button data-t="tech">Technik</button><button data-t="cost">Kosten</button>' +
'</div></div>' +
'<div class="ttab">' +
'<div class="pan base act" data-t="base">' +
'<div class="kgt">KENNDATEN</div>' +
'<div class="kst"><div class="krow"><span class="l">INBETRIEBNAHME</span><span class="v" id="tbIbn"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">BETRIEBSDAUER</span><span class="v" id="tbAge"></span></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kgt">LEISTUNGSDATEN</div>' +
'<div class="kst"><div class="krow"><span class="l">PV-GR\u00d6SSE</span><span class="v" id="tbKwp"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">SPEICHER</span><span class="v" id="tbCap"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">WECHSELRICHTER</span><span class="v" id="tbInv"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">STRINGS</span><span class="v" id="tbStr"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">GESAMTERTRAG</span><span class="v" id="tbTot"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">ERTRAG PRO JAHR</span><span class="v" id="tbAvg"></span></div></div>' +
'</div>' +
'<div class="pan tech" data-t="tech">' +
'<div class="kgt">GER\u00c4TE</div>' +
'<div class="kst"><div class="krow"><span class="l">MODELL</span><span class="v txt" id="ttModel"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">SERIENNUMMER</span><span class="v txt" id="ttSerial"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">SPEICHERTYP</span><span class="v txt" id="ttType"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">EINSPEISEBEGRENZUNG</span><span class="v" id="ttLimit"></span></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kgt">SOFTWARE</div>' +
'<div class="kst"><div class="krow"><span class="l">PMS</span><span class="v txt" id="ttPms"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">BUILD</span><span class="v txt" id="ttBuild"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">PCS</span><span class="v txt" id="ttPcs"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">BMS</span><span class="v txt" id="ttBms"></span></div></div>' +
'</div>' +
'<div class="pan cost" data-t="cost">' +
'<div class="kgt">INVESTITION UND TARIFE</div>' +
'<div class="kst"><div class="krow"><span class="l">ANSCHAFFUNG</span><span class="v" id="tbCost"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">STROMPREIS</span><span class="v" id="tbPr"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">EINSPEISESATZ</span><span class="v" id="tbFv"></span></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kgt">ERTR\u00c4GE UND PROGNOSE</div>' +
'<div class="kst"><div class="krow"><span class="l">STROMKOSTEN GESPART</span><span class="v" id="tkSaved"></span></div><div class="kue" id="tkSavedU"></div></div>' +
'<div class="kst"><div class="krow"><span class="l">EINSPEISEVERG\u00dcTUNG</span><span class="v" id="tkFeed"></span></div><div class="kue" id="tkFeedU"></div></div>' +
'<div class="kst"><div class="krow"><span class="l">ERTRAG PRO JAHR</span><span class="v" id="tkRate"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">RESTBETRAG</span><span class="v" id="tkRest"></span></div></div>' +
'<div class="kst"><div class="krow"><span class="l">AMORTISATION</span><span class="v" id="tkAmort"></span></div></div>' +
'</div>' +
'</div></div>';
const MON = '<div class="panels">' +
'<div class="pan money">' +
'<div class="kstats">' +
'<div class="kgt">EINSPARUNG UND EINSPEISUNG</div>' +
'<div class="kst"><div class="krow"><span class="l">STROMKOSTEN GESPART</span><span class="v" id="kSav"></span></div><div class="kue" id="kSavU"></div><div class="cmp" id="cSav"></div></div>' +
'<div class="kst"><div class="krow"><span class="l">EINSPEISEVERG\u00dcTUNG</span><span class="v" id="kFee"></span></div><div class="kue" id="kFeeU"></div><div class="cmp" id="cFee"></div></div>' +
'<div class="kdiv"></div>' +
'<div class="kgt">KOSTEN</div>' +
'<div class="kst"><div class="krow"><span class="l">NETZKOSTEN</span><span class="v" id="kCst"></span></div><div class="kue" id="kCstU"></div><div class="cmp" id="cCst"></div></div>' +
'</div>' +
'<div class="kwrap"><div class="khead"><span class="klab" id="kcalb"></span><span class="kleg"><i class="up"></i>Überschuss<i class="dn"></i>Defizit</span></div><div class="kchart"><canvas id="kcv" tabindex="0" role="img"></canvas><div class="kld" id="kld">Lädt …</div><div class="ktip" id="kctip" role="status" aria-live="polite"></div><div class="klv" id="klv"></div><div class="sr" id="kctb"></div></div></div>' +
'<div class="segwrap ksegbot"><div class="seg" id="kseg">' +
'<button data-k="live" class="on">Live</button><button data-k="day">Tag</button><button data-k="month">Monat</button><button data-k="year">Jahr</button><button data-k="gesamt">Gesamt</button>' +
'</div></div>' +
'</div>' +
'</div>';
const YR = (c.year ? '<div class="yr"><div class="segwrap ycatseg"><div class="seg segcats" id="mp"></div></div><div class="ygrp" id="ys"></div><div class="ybrw"><div class="yax" id="yax" aria-hidden="true"></div><div class="ybars" id="yb"></div></div><div class="ylg" id="ylg"></div><div class="sr" id="ybtb"></div><div class="segwrap ysegwrap"><div class="seg" id="cyp"></div></div></div>' : '');
this.shadowRoot.innerHTML = '<style>' + CSS + '</style><ha-card><div class="cnt">' + (sec === 'ring' ? RING : sec === 'details' ? HDR2 + DET : sec === 'tech' ? HDR2 + TEC : sec === 'money' ? HDR2 + MON : sec === 'cons' ? HDR2 + '<div class="cpanel"><div class="clist" id="csL" role="group"></div><div class="cmore" id="cMore" hidden></div><div class="cempty" id="cE" hidden><span class="ceico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0V8z"/><path d="M12 17v5"/></svg></span><span id="cEt"></span></div><div class="cchart" id="cc"><div class="chdr"><div class="cwho"><span class="cl" id="ccn">Verbrauch</span><span class="cv" id="ccv">\u2013</span></div><div class="crng" id="crng"><button type="button" data-r="24h" class="on">24 h</button><button type="button" data-r="7d">7 T</button></div></div><div class="cplot" id="ccp" tabindex="0" role="group" aria-label="Verbrauchsverlauf"><svg id="ccs" preserveAspectRatio="none" aria-hidden="true"></svg><div class="ctip" id="cct" role="status" aria-live="polite"></div><div class="sr" id="cctb"></div></div></div></div>' : HDR2 + YR) + '</div></ha-card>';
this._autoTheme(true); this._obsAria(); this._syncAria();
this.shadowRoot.querySelectorAll('.ov').forEach(e => { e.style.opacity = '0'; });
const R = this.shadowRoot; this._cv = R.getElementById('cv');
R.querySelectorAll('#mseg button').forEach(b => b.addEventListener('click', () => {
if (this._mode === b.dataset.m) return;
const prev = this._mode;
this._tr = { from: (this._tgt || [0, 0, 0]).slice(), t0: null };
this._mode = b.dataset.m;
R.querySelectorAll('#mseg button').forEach(x => x.classList.toggle('on', x === b));
if ((this._mode === 'year' || this._mode === 'month') && this._c.year && (!this._Y || Date.now() - this._yl > 900000)) this._year(true);
this._modeFade(prev); this._read(); this._ui(); if (!this._rm) this._mfHold();
if (this._mode === 'day') this._cmpDay();
}));
R.querySelectorAll('#kseg button').forEach(b => b.addEventListener('click', () => {
if (this._km === b.dataset.k) return;
this._km = b.dataset.k;
this._kAnimReq = this._km !== 'live';
R.querySelectorAll('#kseg button').forEach(x => x.classList.toggle('on', x === b));
if (this._km === 'year' && !this._Y && !this._yg) { this._yg = 1; this._year(); }
this._ui();
}));
R.querySelectorAll('#pseg button').forEach(b => b.addEventListener('click', () => {
if (this._ptab === b.dataset.p) return;
this._ptab = b.dataset.p;
R.querySelectorAll('#pseg button').forEach(x => { const on = x === b; if (x.classList.contains('on') !== on) x.classList.toggle('on', on); });
R.querySelectorAll('.ptab>.pan').forEach(p => { const on = p.dataset.p === this._ptab; if (p.classList.contains('act') !== on) p.classList.toggle('act', on); });
const ptwEl = R.getElementById('ptw'); if (ptwEl) { const cl = 'ptabwrap ' + this._ptab; if (ptwEl.className !== cl) ptwEl.className = cl; }
if (this.dataset && this.dataset.tint !== this._ptab) this.dataset.tint = this._ptab;
this._ui();
const chId = this._ptab === 'all' ? 'h24' : this._ptab === 'pv' ? 'h24s' : this._ptab === 'nz' ? 'h24n' : null;
if (chId) requestAnimationFrame(() => this._areaAnimate(chId));
}));
R.querySelectorAll('#tseg button').forEach(b => b.addEventListener('click', () => {
R.querySelectorAll('#tseg button').forEach(x => x.classList.toggle('on', x === b));
R.querySelectorAll('.ttab>.pan').forEach(p => p.classList.toggle('act', p.dataset.t === b.dataset.t));
if (this.dataset) this.dataset.tint = b.dataset.t;
}));
if (c.year && sec === 'year') {
R.getElementById('mp').innerHTML = MET.map(m => '<button data-m="' + m.k + '">' + m.s + '</button>').join('');
R.querySelectorAll('#mp button').forEach(b => b.addEventListener('click', () => { if (this._ym === b.dataset.m) return; this._ym = b.dataset.m; this._yui(); }));
}
if (sec === 'cons') {
this._pro = new ResizeObserver(() => { if (this._sec === 'cons') this._consDraw(); });
const cp0 = R.querySelector('.cplot'); if (cp0) { this._pro.observe(cp0); this._chint(cp0); }
}
if (sec === 'money') {
this._kro = new ResizeObserver(() => { if (this._kAnimRaf) { try { cancelAnimationFrame(this._kAnimRaf); } catch (e) {} this._kAnimRaf = 0; this._kAnimReq = true; } this._kdraw(); });
const kc = R.querySelector('.kchart'); if (kc) this._kro.observe(kc);
const kcv = R.getElementById('kcv');
if (kcv && !kcv._plBound) { kcv._plBound = true; kcv.addEventListener('pointerdown', e => this._kHoverAt(e)); kcv.addEventListener('pointermove', e => this._kHoverAt(e)); kcv.addEventListener('pointerleave', e => { if (!e || e.pointerType !== 'touch') this._kHideHover(); }); kcv.addEventListener('pointercancel', () => this._kHideHover()); kcv.addEventListener('blur', () => this._kHideHover()); kcv.addEventListener('keydown', e => this._kKey(e)); }
this._chint(kc);
}
this._ro = new ResizeObserver(en => {
const aw = Math.floor(en[0].contentRect.width); if (aw < 140) return;
const R = this.shadowRoot;
const W = Math.min(1400, aw), H = Math.max(100, Math.floor(en[0].contentRect.height)); if (this._g && this._g.W === W && this._g.H === H && this._g.cv === this._cv) return;
const nar = W <= 520;
const k5el = R.querySelector('.kc.k5');
const band = nar ? 0 : ((k5el && getComputedStyle(k5el).display !== 'none') ? (k5el.offsetHeight || 56) + 12 : 0);
const Rh = nar ? Math.min(H * 0.375, W * 0.22) : Math.min(H * 0.42, H / 2 - band), SH = Rh / 0.485, cx = W / 2, cy = H / 2;
this._nar = nar; this._ovt = []; this._ovm = {}; this._ap = null; this._off = [0, 0, 0]; this._sp = [];
this._S = SH; this._W = W; this._H = H; this._dpr = window.devicePixelRatio || 1;
this._g = { W, H, cx, cy, Rh, SH, band, pad: H * 0.5 - Rh, cv: this._cv };
this._off = [0, 0, 0]; this._oq = [0, 0, 0];
const heroEl = R.querySelector('.hero'), cb = this._cv ? this._cv.getBoundingClientRect() : null;
const hb = heroEl ? heroEl.getBoundingClientRect() : null;
this._cyPct = (hb && cb && hb.height) ? ((cb.top + cb.height / 2) - hb.top) / hb.height * 100 : 50;
this._rcKey = null;
this._cv.width = Math.round(W * this._dpr); this._cv.height = Math.round(H * this._dpr);
const put = (el, x, y, w, h) => { if (!el) return; el.style.transform = 'none'; el.style.left = Math.round(x) + 'px'; el.style.top = Math.round(y) + 'px'; el.style.width = Math.round(w) + 'px'; el.style.height = Math.round(h) + 'px'; };
put(R.querySelector('.ctr'), cx - SH / 2, cy - SH / 2, SH, SH);
const Rs = Rh + (nar ? 10 : 18);
this._satFn = () => {
const sat = (cls, deg, tx, ty, al, up) => {
const e = R.querySelector('.kc.' + cls); if (!e) return;
const a = deg * Math.PI / 180, x = cx + Math.cos(a) * Rs; let y = cy + Math.sin(a) * Rs;
if (cls === 'k5') y = Math.max((e.offsetHeight || 44) + 6, y - 12); else if (up) y = Math.max((e.offsetHeight || 50) - 6, y);
e.style.maxWidth = Math.round(tx === -50 ? W * 0.74 : Math.max(60, (tx < 0 ? x : W - x) - 4)) + 'px';
e.style.left = Math.round(x) + 'px'; e.style.top = Math.round(y) + 'px';
e.style.transform = 'translate(' + tx + '%,' + ty + '%)'; e.style.textAlign = al;
};
sat('k5', -90, -50, -100, 'center', true);
};
this._g.k5w = (k5el && k5el.offsetWidth) || 130;
this._satFn();
const rwR = (R.getElementById('rw') || k5el || R).getBoundingClientRect();
this._zk = ''; this._zr = null;
this._arcGeo(W, H, cx, cy, Rh, nar);
const fs = (id, v) => { const e = R.getElementById(id); if (e) e.style.fontSize = Math.max(9, Math.round(v)) + 'px'; };
fs('big', SH * 0.20); fs('lbl', Math.max(11, SH * 0.05)); fs('leg', SH * 0.0335);
this._draw(performance.now() / 1000);
});
const rwEl = R.getElementById('rw'); if (rwEl) this._ro.observe(rwEl);
if (typeof IntersectionObserver !== 'undefined') {
 this._io = new IntersectionObserver(en => { this._vis = en[0].isIntersecting; if (this._vis) this._start(); else this._stopRing(); }, { rootMargin: '150px' }); if (rwEl) this._io.observe(rwEl);
}
if (sec === 'cons') { const cp = R.querySelector('.cplot'); if (cp && this._pro) this._pro.observe(cp); }
if (sec === 'details') {
const boxes = R.querySelectorAll('.chartbox');
if (boxes.length) { this._cro = new ResizeObserver(() => { this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt(); }); boxes.forEach(b => this._cro.observe(b)); }
this._h24();
this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt();
}
this._watchSeen();
if (sec === 'ring' && c.year && !this._Y && this._seen && !this._yerr) { clearTimeout(this._yt); this._yt = setTimeout(() => { this._yt = 0; if (this._h && this._c && !this._Y && !this._yerr) this._year(true); }, 1200); }
this._plSegAttach();
this._ch = {};
if (sec === 'year' && !this._Y) this._ySkeleton();
if (this._d) this._ui();
}
_plSegAttach() { try { if (this._plSegs && this._plSegs.destroy) this._plSegs.destroy(); this._plSegs = plAttachSegs(this.shadowRoot, this); } catch (e) {} }
_read() {
const c = this._c, states = this._h.states;
const raw = e => typeof e === 'number' ? finiteNumber(e) : finiteNumber(e && states[e] && states[e].state);
const configured = e => e !== null && e !== undefined && e !== '';
const n = e => raw(e) ?? 0;
const power = e => { const v = raw(e); if (v === null) return null; if (typeof e === 'number') return v; const st = states[e]; const w = this._uW(v, st && st.attributes && st.attributes.unit_of_measurement); return Number.isFinite(w) ? w : null; };
const ovNum = e => {
 if (Array.isArray(e)) { const vals = e.map(ovNum); return vals.length && vals.every(v => v !== null) ? sum(vals) : null; }
 const v = raw(e); if (v === null) return null;
 return typeof e === 'number' ? v : v * this._escale(e);
};
const mergeOv = (ov, auto) => {
 const out = {}, keys = ['pv', 'grid', 'feed', 'load', 'batt_charge', 'batt_discharge'];
 const autoKeys = keys.concat(['pvDirect', 'gridDirect', 'gridCharge', 'pvCharge']);
 if (auto) autoKeys.forEach(k => { if (Number.isFinite(auto[k])) out[k] = auto[k]; });
 let invalidateSplit = false;
 if (ov && typeof ov === 'object') keys.forEach(k => {
  const v = ovNum(ov[k]); if (v === null) return;
  if (k !== 'load' && (!Number.isFinite(out[k]) || Math.abs(v - out[k]) > Math.max(0.5, Math.abs(v) * 0.05))) invalidateSplit = true;
  out[k] = v; // A valid zero is still a measurement, not a missing value.
 });
 if (invalidateSplit) ['pvDirect', 'gridDirect', 'pvCharge', 'gridCharge'].forEach(k => delete out[k]);
 return out;
};
const d = mergeOv(Object.assign({ batt_charge: c.battery_charge }, c.day), this._dmd), m = mergeOv(c.month, this._dmm);
const missingLive = [];
const need = (e, label) => { if (e == null || e === '') return 0; const w = power(e); if (w === null) { missingLive.push(label); return 0; } return w; };
const stringIds = (c.pv_strings || []).map(x => typeof x === 'string' ? x : x && x.entity).filter(Boolean);
const stringPowers = stringIds.map(power);
let pv = configured(c.pv) ? power(c.pv) : null;
if (pv === null && stringPowers.length && stringPowers.every(v => v !== null)) pv = sum(stringPowers);
if (pv === null) { if (configured(c.pv) || stringIds.length) missingLive.push('pv'); pv = 0; }
pv = Math.max(0, pv);
const bp = c.battery != null && c.battery !== '' ? need(c.battery, 'battery') : (need(c.battery_out, 'battery_out') - need(c.battery_in, 'battery_in'));
const C = Math.max(0, -bp), D = Math.max(0, bp);
const measuredLoad = c.load != null && c.load !== '' ? power(c.load) : null;
if (c.load != null && c.load !== '' && measuredLoad === null) missingLive.push('load');
let B, E;
if (c.grid != null && c.grid !== '') {
 const gn = need(c.grid, 'grid'); B = Math.max(0, gn); E = Math.max(0, -gn);
} else {
 B = Math.max(0, need(c.grid_import, 'grid_import')); E = Math.max(0, need(c.grid_export, 'grid_export'));
 if (!configured(c.grid_import) && !configured(c.grid_export) && measuredLoad !== null) { const gn = measuredLoad - pv - bp; B = Math.max(0, gn); E = Math.max(0, -gn); }
}
const liveFlow = allocateLoad(pv, B, E, C, D);
const live = [liveFlow.pv, liveFlow.battery, liveFlow.grid];
const L = measuredLoad === null ? sum(live) : Math.max(0, measuredLoad), Lc = L;
const Ld = n(d.load), Dd = n(d.batt_discharge), Bd = n(d.grid), Fd = n(d.feed);
const dChg = n(d.batt_charge), dDis = Dd;
const dFlow = allocateLoad(n(d.pv), Bd, Fd, dChg, Dd, d.pvCharge);
const day = [dFlow.pv, dFlow.battery, dFlow.grid];
const mPv = n(m.pv), mG = n(m.grid), mF = n(m.feed), mL = n(m.load), mChg = n(m.batt_charge), mDis = n(m.batt_discharge);
const mFlow = allocateLoad(mPv, mG, mF, mChg, mDis, m.pvCharge);
const month = [mFlow.pv, mFlow.battery, mFlow.grid];
const Yv = this._Y, ytd = k => (Yv && Yv[k] ? Yv[k].ytd : 0);
const yPv = ytd('pv'), yBuy = ytd('buy'), ySell = ytd('sell'), yLoad = ytd('load'), yChg = Yv ? (Yv.__chg || 0) : 0, yDis = Yv ? (Yv.__dis || 0) : 0;
const yFlow = Yv && Yv.__flow ? Yv.__flow : allocateLoad(yPv, yBuy, ySell, yChg, yDis);
const year = [yFlow.pv, yFlow.battery, yFlow.grid];
const periodHasData = (o, config) => ['pv', 'grid', 'load'].some(k => Number.isFinite(o[k])) &&
 ['pv','grid','feed','load','batt_charge','batt_discharge'].every(k => !configured(config && config[k]) || Number.isFinite(o[k]));
const available = { live: missingLive.length === 0, day: periodHasData(d, Object.assign({ batt_charge: c.battery_charge }, c.day)), month: periodHasData(m, c.month), year: !!Yv && !!Yv.__hasCurrent };
const periodLoad = { day: Number.isFinite(d.load) ? Math.max(0, d.load) : sum(day), month: Number.isFinite(m.load) ? Math.max(0, m.load) : sum(month), year: Yv && Yv.__hasCurrent ? Math.max(0, yLoad) : sum(year) };
const pr = n(c.price), fv = n(c.feed_in_price);
this._pmax = Math.max(this._pmax || 0, pv);
const rated = raw(c.pv_capacity_entity), ratedUnit=String(states[c.pv_capacity_entity]?.attributes?.unit_of_measurement||'W').trim();
const ratedW=rated===null?null:typeof c.pv_capacity_entity==='number'?rated:ratedUnit.toLowerCase()==='kwp'?rated*1000:ratedUnit.toLowerCase()==='wp'?rated:this._uW(rated,ratedUnit);
this._mp = Math.max(1, (finiteNumber(c.max_power)>0?Number(c.max_power):0) || (Number.isFinite(ratedW)&&ratedW>0?ratedW:0) || this._pmax || 1000);
const ySum = k => { const Q = this._Y; if (!Q || !Q[k]) return 0; const q = Q[k]; let t = 0; for (let i = 0; i < 12; i++) t += q.m2[i] || 0; Object.keys(q.yr).forEach(y => { const a = q.yr[y].m; for (let i = 0; i < 12; i++) t += a[i] || 0; }); return t; };
// Grid-charged energy is not PV savings. The estimate cannot know the
// provenance of energy already in the battery at the start of the period.
const savedE = flow => flow.pv + Math.max(0, flow.battery - flow.gridCharge);
const svNowW = savedE(liveFlow), svDayE = savedE(dFlow);
const svMonE = savedE(mFlow), svYearE = savedE(yFlow);
const totalFlow = Yv && Yv.__totalFlow || allocateLoad(ySum('pv'), ySum('buy'), ySum('sell'), Yv ? (Yv.__totalChg || 0) : 0, Yv ? (Yv.__totalDis || 0) : 0);
const svTotE = savedE(totalFlow);
const feTotE = ySum('sell'), buyTotE = ySum('buy');
const svNow = svNowW / 1000 * pr, svDay = svDayE * pr;
const svMon = svMonE * pr, svYear = svYearE * pr;
const svTot = svTotE * pr;
const feNow = Math.max(0, E) / 1000 * fv, feDay = Fd * fv, feMon = mF * fv, feYear = ySell * fv, feTot = feTotE * fv;
this._d = { pv, L, Lc, B, E, C, D, live, day, month, year, Ld, Dd, Bd, Fd, price: pr, fv: fv, hasPrice: raw(c.price) !== null, hasFeed: raw(c.feed_in_price) !== null, available, periodLoad, missingLive, socAvailable: raw(c.soc) !== null, aut: n(c.autarky), self: n(c.self_consumption), mL, mG, mF, mPv, mChg, mDis, yPv, yBuy, ySell, yChg, yLoad, yDis, soc: n(c.soc), pvDay: n(d.pv),
bChg: ovNum(c.battery_charge) ?? dChg, bDis: ovNum(c.battery_discharge) ?? dDis, bbs: n(c.backup_soc), bsf: n(c.safety_soc),
svTot: svTot, svNow: svNow, svDay: svDay, svMon: svMon, svYear: svYear,
feTot: feTot, feNow: feNow, feDay: feDay, feMon: feMon, feYear: feYear,
svNowW: svNowW, svDayE: svDayE, svMonE: svMonE, svYearE: svYearE, svTotE: svTotE, feTotE: feTotE, buyTotE: buyTotE,
bChgDay: dChg, bDisDay: dDis, bChgMon: mChg, bDisMon: mDis, bChgYear: yChg, bDisYear: yDis,
bStat: (this._h.states[c.battery_status] || {}).state || '', pvCap: n(c.pv_capacity_entity), bCap: n(c.battery_capacity_entity), invCap: n(c.inverter_power_entity),
algSt: this._h.states[c.charge_mode] || {}, bkpSt: this._h.states[c.backup_mode] || {}, win: (this._h.states[c.winter_mode] || {}).state || '',
str: stringPowers.map(v => v ?? 0) };
const src = { live, day, month, year }, arr = src[this._mode] || day, tot = arr.reduce((a, b) => a + b, 0);
this._tot = available[this._mode] ? tot : 0; this._tgt = this._tot > 0 ? arr.map(x => x / tot) : [0, 0, 0];
this._inten = Math.min(1, Math.max(0, (L - 500) / 3500));
}
_ui() {
const sec0 = this._sec || 'ring'; if (sec0 === 'year') return;
const R = this.shadowRoot, c = this._c, d = this._d, f = (v, k) => this._f(v, k), mode = this._mode, live = mode === 'live';
const ch = this._ch || (this._ch = {}); const set = (id, t) => { if (ch[id] === t) return; ch[id] = t; const e = R.getElementById(id); if (e) e.innerHTML = t; };
const dec = v => Math.abs(v) >= 100 ? 0 : (Math.abs(v) >= 10 ? 1 : 1); const evu = v => Math.abs(v) >= 1000 ? { n: f(v / 1000, 1), u: 'MWH' } : { n: f(v, v === 0 ? 0 : dec(v)), u: 'KWH' };
if (live) { set('big', d.Lc >= 1000 ? f(d.Lc / 1000, 1) : f(d.Lc, 0)); set('lbl', d.Lc >= 1000 ? 'KILOWATT' : 'WATT'); }
else {
const sg = a => a[0] + a[1] + a[2];
const q = evu(mode === 'month' ? sg(d.month) : (mode === 'year' ? sg(d.year) : sg(d.day)));
set('big', q.n); set('lbl', q.u);
}
const pvUse = d.live[0], gIn = d.live[2];
const dim = (id, on) => { const e = R.getElementById(id); if (e) e.classList.toggle('off', !on); };
const breakdown = (d[mode] || d.day);
const L3 = [breakdown[0], breakdown[2], breakdown[1]];
const lr = (a, t) => { const fl = a.map(v => Math.floor(v)), o = fl.slice();
const ord = a.map((v, i) => [v - fl[i], i]).sort((p, q) => q[0] - p[0]);
for (let i = 0; i < t - fl[0] - fl[1] - fl[2] && i < 3; i++) o[ord[i][1]]++;
return o; };
const s3 = L3[0] + L3[1] + L3[2];
const isMonth = mode === 'month';
const unitM = (live ? s3 : Math.max(s3, d.periodLoad[mode] || 0)) >= 1000;
const uStep = unitM ? 100 : (s3 >= 100 || isMonth ? 1 : 0.1);
const ud = unitM ? (isMonth ? 0 : 1) : (s3 >= 100 || isMonth ? 0 : 1);
const LVd = lr(L3.map(v => v / uStep), Math.round(s3 / uStep)).map(v => v * uStep);
const lvDec = unitM ? (isMonth ? 0 : 1) : ud;
const lv = i => (unitM ? f(LVd[i] / 1000, lvDec) + '<small>MWh</small>' : f(LVd[i], lvDec) + '<small>kWh</small>');
if (!live) { const sv = d.periodLoad[mode]; set('big', unitM ? f(sv / 1000, lvDec) : f(sv, lvDec)); set('lbl', unitM ? 'MWH' : 'KWH'); }
if (live) {
set('lv1', this._pw(pvUse)); dim('li1', pvUse >= 20);
set('lv2', this._pw(gIn)); dim('li2', gIn >= 20);
} else {
set('lv1', lv(0)); dim('li1', L3[0] >= 0.05);
set('lv2', lv(1)); dim('li2', L3[1] >= 0.05);
}
const socRaw = Math.min(100, Math.max(0, d.soc || 0));
const socV = socRaw > 0 ? Math.max(1, Math.round(socRaw)) : 0;
const chg = live && d.C > 40, dis = live && d.D > 40;
const bbt = R.getElementById('bbt'); if (bbt) bbt.style.opacity = chg ? '1' : '0';
set('k3', d.socAvailable ? f(socV, 0) + '<small>%</small>' : '\u2013');
const k3e = R.getElementById('k3'); if (k3e) k3e.style.color = this._pcol(socV);
set('k3l', 'BATTERIE' + (chg ? '<span class="kbolt">' + ICON.bo + '</span>' : ''));
const bEl = R.getElementById('li3');
if (bEl) bEl.classList.toggle('on', dis);
this._bShow = live ? (this._bOn ? d.D > 25 : d.D > 60) : (L3[2] >= 0.05);
if (live) this._bOn = this._bShow;
this._bm = chg ? 1 : (dis ? -1 : 0); this._bsoc = socV;
if (live) { const bpw = chg ? d.C : d.live[1]; set('lv3', this._pw(bpw)); dim('li3', this._bShow); }
else { set('lv3', lv(2)); dim('li3', this._bShow); }
set('allSt', 'JETZT');
set('a1', this._pw(Math.max(0, d.pv))); set('a1s', d.pv > 20 ? 'Erzeugt' : 'Ruht');
const nIn = Math.max(0, d.B), nOut = Math.max(0, d.E);
set('a3', this._pw(nIn > 20 ? nIn : (nOut > 20 ? nOut : 0)));
set('a3s', nIn > 20 ? 'Bezug' : (nOut > 20 ? 'Einspeisung' : 'Ausgeglichen'));
const bAct = d.C > 40 ? d.C : (d.D > 40 ? d.D : 0);
set('a5l', 'BATTERIE (' + f(socV, 0) + '%)');
set('a5', this._pw(bAct)); set('a5s', d.C > 40 ? 'Lädt' : (d.D > 40 ? 'Entlädt' : 'Ruht'));
set('a7', this._pw(d.Lc));
const kq = (id, v) => {
set(id, f(v, 0) + '<small>%</small>');
const e = R.getElementById(id); if (e) e.style.color = this._pcol(v);
};
const per = live ? 'JETZT' : (mode === 'month' ? 'MONAT' : (mode === 'year' ? 'JAHR' : 'HEUTE'));
const ptwS = R.getElementById('ptw'); if (ptwS) ptwS.className = 'ptabwrap ' + (this._ptab || 'all');
const ktEl = R.querySelector('.rw'); if (ktEl) ktEl.classList.toggle('nolive', !live);
set('k1l', 'AUTARKIE ' + per); set('k2l', 'SELBSTVERBRAUCH ' + per);
const pvE = live ? Math.max(0, d.pv) : (mode === 'month' ? d.mPv : (mode === 'year' ? d.yPv : d.pvDay));
set('k4l', live ? 'PV' : 'PV ' + per);
set('k4', live ? this._pw(pvE) : this._enMode(pvE, mode));
const k4e = R.getElementById('k4'); if (k4e) k4e.style.color = 'var(--pl-pv)';
let aut = d.aut, slf = d.self;
if (live) {
aut = sum(d.live) > 0 ? Math.min(100, Math.max(0, (d.live[0] + d.live[1]) / sum(d.live) * 100)) : 0;
slf = d.pv > 20 ? Math.min(100, Math.max(0, (d.pv - Math.max(0, d.E)) / d.pv * 100)) : 0;
}
else if (mode === 'month') { const sM = d.month[0] + d.month[1] + d.month[2]; aut = sM > 0 ? Math.max(0, (sM - d.month[2]) / sM * 100) : 0; slf = d.mPv > 0 ? Math.max(0, (d.mPv - d.mF) / d.mPv * 100) : 0; }
else if (mode === 'year') { const sY = d.year[0] + d.year[1] + d.year[2]; aut = sY > 0 ? Math.max(0, (sY - d.year[2]) / sY * 100) : 0; slf = d.yPv > 0 ? Math.max(0, (d.yPv - d.ySell) / d.yPv * 100) : 0; }
else { const sD = d.day[0] + d.day[1] + d.day[2]; aut = sD > 0 ? Math.max(0, (sD - d.day[2]) / sD * 100) : 0; slf = d.pvDay > 0 ? Math.max(0, (d.pvDay - d.Fd) / d.pvDay * 100) : 0; }
kq('k1', aut); kq('k2', slf); this._kp = { aut, slf };
let top = null, tv = 0; (Array.isArray(c.devices)?c.devices:[]).forEach(item => {
 const x=typeof item==='string'?{entity:item}:item;
 if(!x||!x.entity)return; const st=this._h.states[x.entity],v=st?this._uW(st.state,st.attributes?.unit_of_measurement):NaN;
 if(Number.isFinite(v)&&v>tv){tv=v;top={...x,name:x.name||st.attributes?.friendly_name||x.entity};}
});
const k5n = top && tv > 5 ? (top.name || 'Sonstiges') : ''; if (this._k5n !== k5n) { this._k5n = k5n; this._k5d = true; }
set('k5', top && tv > 5 ? this._pw(tv) : '\u2013'); set('k5s', top && tv > 5 ? escapeHTML(top.name || 'Sonstiges') : '&nbsp;');
const sdSv = live ? d.svNow : (mode === 'month' ? d.svMon : (mode === 'year' ? d.svYear : d.svDay));
const sdCost = live ? Math.max(0, d.B) / 1000 * d.price : (mode === 'month' ? d.mG * d.price : (mode === 'year' ? d.yBuy * d.price : d.Bd * d.price));
const sdFee = live ? Math.max(0, d.E) / 1000 * d.fv : (mode === 'month' ? d.feMon : (mode === 'year' ? d.feYear : d.feDay));
const sdU = live ? '\u20ac/h' : '\u20ac';
const sdF = v => (Math.abs(v) >= 100 ? f(v, 0) : f(v, 2)) + '<small>' + sdU + '</small>';
const sdFeedWins = sdFee > sdCost;
const tri = (dir, good) => dir === 0 ? '' : '<span class="tri ' + (dir > 0 ? 'up' : 'down') + '" style="color:' + (good ? 'var(--pl-ok)' : 'var(--pl-bad)') + '">' + (dir > 0 ? '▲' : '▼') + '</span>';
let sdDir = 0, sdCDir = 0;
if (mode === 'day' && this._d24) {
if (isFinite(this._d24.saved)) { const dd = (sdSv || 0) - this._d24.saved; if (Math.abs(dd) > 0.01) sdDir = dd > 0 ? 1 : -1; }
if (!sdFeedWins && isFinite(this._d24.cost)) { const dc = sdCost - this._d24.cost; if (Math.abs(dc) > 0.01) sdCDir = dc > 0 ? 1 : -1; }
}
set('sdL', d.hasPrice ? (sdF(sdSv || 0) + tri(sdDir, sdDir > 0)) : '\u2013');
set('sdRl', sdFeedWins ? 'VERG\u00dcTUNG' : 'NETZKOSTEN');
set('sdR', (!d.hasPrice && !d.hasFeed) ? '\u2013' : (sdF(sdFeedWins ? sdFee : sdCost) + (sdFeedWins ? '' : tri(sdCDir, sdCDir < 0))));
const sdLe = R.getElementById('sdL'); if (sdLe) sdLe.style.color = sdSv > 0.004 ? 'var(--pl-ok)' : '';
const sdRe = R.getElementById('sdR'); if (sdRe) sdRe.style.color = sdFeedWins ? (sdFee > 0.004 ? 'var(--pl-ok)' : '') : (sdCost > 0.004 ? 'var(--pl-bad)' : '');
const showEn = c.show_energy_values !== false;
let sdSavE = 0, sdRightE = 0, fdE = 0;
if (live) { sdSavE = d.svNowW; sdRightE = sdFeedWins ? Math.max(0, d.E) : Math.max(0, d.B); fdE = Math.max(0, d.E); }
else if (mode === 'month') { sdSavE = d.svMonE; sdRightE = sdFeedWins ? d.mF : d.mG; fdE = d.mF; }
else if (mode === 'year') { sdSavE = d.svYearE; sdRightE = sdFeedWins ? d.ySell : d.yBuy; fdE = d.ySell; }
else { sdSavE = d.svDayE; sdRightE = sdFeedWins ? d.Fd : d.Bd; fdE = d.Fd; }
const fmtSub = v => live ? this._pw(Math.max(0, v)) : this._enMode(Math.max(0, v), mode);
set('sdLs', (showEn && d.hasPrice) ? fmtSub(sdSavE) : '');
set('sdRs', (showEn && (sdFeedWins ? d.hasFeed : (d.hasPrice || d.hasFeed))) ? fmtSub(sdRightE) : '');
try {
let fdDir = 0;
if (mode === 'day' && this._d24 && isFinite(this._d24.feed)) { const dfd = sdFee - this._d24.feed; if (Math.abs(dfd) > 0.01) fdDir = dfd > 0 ? 1 : -1; }
set('fdl', 'EINSPEISEVERG\u00dcTUNG');
set('fdv', d.hasFeed ? (sdF(sdFee) + tri(fdDir, fdDir > 0)) : '\u2013');
set('fdw', (showEn && d.hasFeed) ? fmtSub(fdE) : '');
const fde = R.getElementById('fdv'); if (fde) fde.style.color = sdFee > 0.004 ? 'var(--pl-ok)' : '';
if (this._nlz !== (live ? 'l' : 'n')) { this._nlz = live ? 'l' : 'n'; }
} catch (e) { }
const maxP = this._mp || 1000;
const pvP = Math.max(0, d.pv), nzI = Math.max(0, d.B), nzE = Math.max(0, d.E), nzV = Math.max(nzI, nzE);
set('pvBig', this._pw(pvP)); set('pvSt', pvP >= 20 ? 'Erzeugt' : 'Ruht');
const pvCap = d.pvCap || 0;
set('pvSub', pvCap > 0 ? 'von ' + f(pvCap / 1000, 1) + ' kWp' : '');
set('pvD', this._en(d.pvDay)); 
const strs = c.pv_strings || [];
for (let i = 0; i < 3; i++) {
const w = R.getElementById('psw' + (i + 1)); if (!w) continue;
if (i >= strs.length) { w.style.display = 'none'; continue; }
w.style.display = '';
set('ps' + (i + 1) + 'l', escapeHTML(String(strs[i].name || ('String ' + (i + 1))).toUpperCase()));
set('ps' + (i + 1), this._pw(Math.max(0, d.str[i] || 0)));
}
const nzDir = nzI > 20 ? 'Bezug' : (nzE > 20 ? 'Einspeisung' : 'Ausgeglichen');
set('nzBig', this._pw(nzV)); set('nzSt', nzDir); set('nzSub', 'von ' + f(maxP / 1000, 1) + ' kW');
set('nzD', this._en(d.Bd, 1));
set('nzF', this._en(d.Fd, 1));
set('nzC', f(d.Bd * d.price, 2) + '<small>\u20ac</small>');
set('nzE', f(d.feDay, 2) + '<small>\u20ac</small>');
const bsocRaw = Math.min(100, Math.max(0, d.soc || 0));
const bsoc = bsocRaw > 0 ? Math.max(1, Math.round(bsocRaw)) : 0;
set('bst', escapeHTML((d.bStat || '\u2013').replace(/(\d)\.(\d)/g, '$1,$2')));
set('bsoc2', f(bsoc, 0) + '<small>%</small>');
const capWh = d.bCap > 0 ? d.bCap : (+c.battery_capacity || 0) * 1000, capK = capWh / 1000;
const etaC = this._etaClock(this._battEta(bsocRaw, d.C > 40 ? d.C : (d.D > 40 ? -d.D : 0)));
set('bcapv', etaC ? 'bis ' + etaC : (capWh > 0 ? 'von ' + f(capK, 1) + ' kWh' : ''));
set('bstored', capWh > 0 ? f(capK * bsoc / 100, 1) + '<small>kWh</small>' : '\u2013');
set('bpow', this._pw(d.C > 40 ? d.C : (d.D > 40 ? d.D : 0)));
set('bchg', this._en(d.bChg)); set('bdis', this._en(d.bDis));
const dah = this._ptab || 'all';
const dh = R.getElementById('dhdr');
if (dh) {
if (dah === 'ba') dh.innerHTML = f(bsoc, 0) + '<small>%</small>';
else { const pw = dah === 'pv' ? Math.max(0, d.pv) : (dah === 'nz' ? Math.max(0, d.B, d.E) : d.Lc); dh.innerHTML = this._pw(pw); }
}
const ao = d.algSt && d.algSt.attributes ? d.algSt.attributes.options : null;
const bo = d.bkpSt && d.bkpSt.attributes ? d.bkpSt.attributes.options : null;
this._pills('alg', c.charge_mode, ao, d.algSt && d.algSt.state || '', { battery_care: 'Pflege', fast_charge: 'Schnell', weather_forecast: 'Prognose' });
this._pills('bkp', c.backup_mode, bo, d.bkpSt && d.bkpSt.state || '', { on: 'Ein', simple: 'Einfach', off: 'Aus' });
if (sec0 === 'money') this._uiMoney(R, set, f, d);
if (sec0 === 'ring' && !d.available[mode]) {
 set('big', '\u2013'); set('lbl', this.__lang === 'en' ? 'NO DATA' : 'KEINE DATEN');
 ['lv1','lv2','lv3','k1','k2','k4','sdL','sdR','fdv'].forEach(id => set(id, '\u2013'));
 ['sdLs','sdRs','fdw'].forEach(id => set(id, ''));
 ['li1','li2','li3'].forEach(id => dim(id, false));
 this._kp = { aut: 0, slf: 0 }; this._tgt = [0, 0, 0]; this._bShow = false;
}
if (sec0 === 'ring') { if (this._k5d) { this._k5d = false; if (this._satFn) this._satFn(); } this._arcs(); const sm = R.getElementById('ringsum'); if (sm) { const tx = id => { const e = R.getElementById(id); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; }; const pr = []; const pvT = T('Photovoltaik'), grT = T('Netz'), baT = T('Batterie'); if (live) { pr.push(pvT + ' ' + tx('lv1'), grT + ' ' + tx('lv2')); if (this._bShow) pr.push(baT + ' ' + tx('lv3')); } else { pr.push(pvT + ' ' + tx('lv1'), grT + ' ' + tx('lv2'), baT + ' ' + (tx('agl3b') || tx('lv3'))); } pr.push(T('Hausverbrauch') + ' ' + tx('big') + ' ' + tx('lbl'));
 const extra = []; if (tx('sdL')) extra.push(T('Gespart') + ' ' + tx('sdL')); if (tx('sdR')) extra.push(T('Kosten') + ' ' + tx('sdR')); if (tx('k1')) extra.push(T('Autarkie') + ' ' + tx('k1')); if (tx('k2')) extra.push(T('Selbstverbrauch') + ' ' + tx('k2'));
 sm.textContent = T(({ live: 'Live', day: 'Tag', month: 'Monat', year: 'Jahr' }[mode] || mode)) + ': ' + pr.concat(extra).join(', ') + '.'; } }
this._uiSun(R);
if (this._mf && !this._rm) this._mfHold();
if (sec0 === 'ring' && this._rm && this._g && this._cv) this._visDraw();
}
_uiMoney(R, set, f, d) {
const eur = (v, u) => f(v, 2) + '<small>' + u + '</small>';
const km = this._km || 'live', ku = km === 'live' ? '\u20ac/h' : '\u20ac';
R.querySelectorAll('#kseg button').forEach(x => x.classList.toggle('on', x.dataset.k === km));
let gcost, ksv, kfe, savE, feeE, cstE;
if (km === 'gesamt') {
const Q = this._Y; let tb = null;
if (Q && Q.buy) { tb = Q.buy.ytd || 0; Object.keys(Q.buy.yr).forEach(yy => { const Z = Q.buy.yr[yy] || {}; tb += (Z.ytd || 0) + (Z.rem || 0); }); }
ksv = d.svTot; kfe = d.feTot; savE = d.svTotE; feeE = d.feTotE; cstE = d.buyTotE;
if (tb === null) { if (!this._yg) { this._yg = 1; this._year(); } gcost = null; } else gcost = tb * d.price;
} else {
gcost = (km === 'live' ? Math.max(0, d.B) / 1000 : (km === 'day' ? d.Bd : (km === 'month' ? d.mG : d.yBuy))) * d.price;
ksv = km === 'live' ? d.svNow : (km === 'day' ? d.svDay : (km === 'month' ? d.svMon : d.svYear));
kfe = km === 'live' ? d.feNow : (km === 'day' ? d.feDay : (km === 'month' ? d.feMon : d.feYear));
if (km === 'live') { savE = d.svNowW; feeE = Math.max(0, d.E); cstE = Math.max(0, d.B); }
else if (km === 'day') { savE = d.svDayE; feeE = d.Fd; cstE = d.Bd; }
else if (km === 'month') { savE = d.svMonE; feeE = d.mF; cstE = d.mG; }
else { savE = d.svYearE; feeE = d.ySell; cstE = d.yBuy; }
}
const kbal = gcost === null ? null : ksv + kfe - gcost;
set('kSav', d.hasPrice ? eur(ksv, ku) : '\u2013'); set('kFee', d.hasFeed ? eur(kfe, ku) : '\u2013');
set('kCst', (!d.hasPrice || gcost === null) ? '\u2013' : eur(gcost, ku));
const showEn = this._c.show_energy_values !== false;
const fmtE = v => km === 'live' ? this._pw(Math.max(0, v)) : this._en(Math.max(0, v), (km === 'year' || km === 'gesamt') ? 1 : 0);
set('kSavU', (showEn && d.hasPrice) ? fmtE(savE) : '');
set('kFeeU', (showEn && d.hasFeed) ? fmtE(feeE) : '');
set('kCstU', (showEn && d.hasPrice && gcost !== null) ? fmtE(cstE) : '');
set('kbal', (kbal === null || !d.hasPrice || !d.hasFeed) ? '\u2013' : (kbal >= 0 ? '+' : '\u2212') + f(Math.abs(kbal), 2) + '<small>' + ku + '</small>');
const kbe = R.getElementById('kbal'); if (kbe) kbe.style.color = kbal === null ? 'var(--secondary-text-color)' : (kbal >= 0 ? 'var(--pl-ok)' : 'var(--pl-bad)');
this._cmpNow = { km, sav: ksv, fee: kfe, grd: gcost, bal: kbal };
this._cmpRender();
this._cmpFetch(km);
const kcalb = R.getElementById('kcalb');
if (kcalb) kcalb.textContent = ({ live: 'Jetzt \u00b7 Aufteilung der Last', day: 'Bilanz \u00b7 pro Stunde', month: 'Bilanz \u00b7 pro Tag', year: 'Bilanz \u00b7 pro Monat', gesamt: 'Bilanz \u00b7 pro Jahr' })[km] || 'Bilanz';
this._kcLoad(km);
}
_uiSun(R) {
const c=this._c;if(!c||!R)return;
const sun=this._h.states[c.sun||'sun.sun'], holder=R.querySelector('#sun'), ssp=holder?.querySelector('span'), ssb=holder?.querySelector('b');
if(!holder||!ssp||!ssb)return;
const up=sun?.state==='above_horizon', down=sun?.state==='below_horizon';
const iso=up?sun?.attributes?.next_setting:down?sun?.attributes?.next_rising:null;
const time=iso?new Date(iso):null,valid=time&&Number.isFinite(+time);
holder.style.display=valid?'':'none';
if(!valid){ssp.textContent='';ssb.textContent='';return;}
ssp.textContent=up?'SONNENUNTERGANG':'SONNENAUFGANG';ssb.textContent=time.toLocaleTimeString(this._loc(),{hour:'2-digit',minute:'2-digit'});
const si=holder.querySelector('svg');if(si)si.style.color=up?'var(--pl-pv)':'var(--secondary-text-color)';
}
async _cmpDay() {
if(this._dayBusy)return;
const c=this._c,h=this._h;if(!h||!c||this._mode!=='day')return;
if(this._d24&&Date.now()-this._d24.at<180000&&(isFinite(this._d24.saved)||isFinite(this._d24.cost)||isFinite(this._d24.feed)))return;
if(this._dayT&&Date.now()-this._dayT<30000)return;
this._dayBusy=true;
const at=Date.now()-24*3600e3,d=this._d||{};
const price=d.hasPrice?d.price:null,fvp=d.hasFeed?d.fv:null;
const out={at:Date.now(),saved:NaN,cost:NaN,feed:NaN};
try {
 const src={...c.day};if(!Object.prototype.hasOwnProperty.call(src,'batt_charge'))src.batt_charge=c.battery_charge;
 const fields=['pv','feed','batt_charge','batt_discharge','grid'],ids=[...new Set(fields.flatMap(k=>Array.isArray(src[k])?src[k].flat(Infinity):[src[k]]).filter(x=>typeof x==='string'&&x))];
 if(ids.length){
  const res=await this._valsAt(ids,[at]),o=res?.[0]?.v||{};
  const value=v=>{if(Array.isArray(v)){const arr=v.map(value);return arr.length&&arr.every(x=>x!==null)?arr.reduce((a,b)=>a+b,0):null;}if(v===undefined||v===null||v==='')return 0;if(typeof v!=='string')return null;const n=finiteNumber(o[v]);return n===null?null:n*this._escale(v);};
  const vals=Object.fromEntries(fields.map(k=>[k,value(src[k])]));
  if(price!==null&&(src.pv||src.feed)&&['pv','feed','batt_charge','batt_discharge'].every(k=>vals[k]!==null))out.saved=Math.max(0,vals.pv-vals.feed-vals.batt_charge+vals.batt_discharge)*price;
  if(price!==null&&src.grid&&vals.grid!==null)out.cost=vals.grid*price;
  if(fvp!==null&&src.feed&&vals.feed!==null)out.feed=vals.feed*fvp;
 }
} catch(e){}
if(!isFinite(out.saved)||!isFinite(out.cost)||!isFinite(out.feed)){
 try{const sb=await this._cmpDayStats(price,fvp);for(const k of ['saved','cost','feed'])if(!isFinite(out[k])&&isFinite(sb[k]))out[k]=sb[k];}catch(e){}
}
if(this._c===c){this._dayT=(isFinite(out.saved)||isFinite(out.cost)||isFinite(out.feed))?0:Date.now();this._d24=out;this._ui();}
this._dayBusy=false;
}
async _cmpDayStats(price,fvp) {
const c=this._c,h=this._h;if(!c||!h||(!Number.isFinite(price)&&!Number.isFinite(fvp)))return {};
const y=c.year||{},pvIds=Array.isArray(y.pv)?y.pv.filter(Boolean):y.pv?[y.pv]:[];
const ids=[...new Set([...pvIds,y.buy,y.sell,y.charge,y.discharge].filter(Boolean))];if(!ids.length)return {};
const now=new Date(),start=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1),end=new Date(now.getTime()-24*3600e3);
let r;try{r=await h.callWS({type:'recorder/statistics_during_period',start_time:start.toISOString(),end_time:end.toISOString(),statistic_ids:ids,period:'hour',types:['change']});}catch(e){return {};}
const g=id=>{if(!id)return 0;const rows=r?.[id];if(!rows?.some(x=>Number.isFinite(x?.change)))return null;return rows.reduce((a,x)=>a+(Number.isFinite(x?.change)?x.change:0),0)*this._escale(id);};
const pvs=pvIds.map(g),pv=pvs.every(v=>v!==null)?pvs.reduce((a,b)=>a+b,0):null,sell=g(y.sell),charge=g(y.charge),dis=g(y.discharge),buy=g(y.buy),out={};
if(Number.isFinite(price)&&(pvIds.length||y.sell)&&[pv,sell,charge,dis].every(v=>v!==null))out.saved=Math.max(0,pv-sell-charge+dis)*price;
if(Number.isFinite(price)&&y.buy&&buy!==null)out.cost=buy*price;
if(Number.isFinite(fvp)&&y.sell&&sell!==null)out.feed=sell*fvp;
return out;
}
async _valsAt(ids, stamps) {
const h = this._h;
return Promise.all(stamps.map(async s => {
const ts = +s, o = { at: ts, v: {} };
const from = new Date(ts - 6 * 3600e3), to = new Date(ts);
try {
const r = await h.callWS({ type: 'history/history_during_period', start_time: from.toISOString(), end_time: to.toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true });
ids.forEach(id => {
const arr = r && r[id]; if (!arr || !arr.length) return;
for (let k = arr.length - 1; k >= 0; k--) {
const lu = arr[k].lu ? arr[k].lu * 1000 : 0;
if (lu <= ts + 60000) { const v = parseFloat(arr[k].s); if (isFinite(v)) { o.v[id] = v; break; } }
}
if (o.v[id] === undefined) { const v = parseFloat(arr[arr.length - 1].s); if (isFinite(v)) o.v[id] = v; }
});
} catch (e) { }
const miss = ids.filter(id => o.v[id] === undefined);
if (miss.length) {
try {
const r2 = await h.callWS({ type: 'recorder/statistics_during_period', start_time: from.toISOString(), end_time: to.toISOString(), statistic_ids: miss, period: 'hour', types: ['state'] });
miss.forEach(id => {
const arr = r2 && r2[id]; if (!arr || !arr.length) return;
for (let k = arr.length - 1; k >= 0; k--) {
if ((arr[k].start || 0) <= ts) { const v = parseFloat(arr[k].state); if (isFinite(v)) { o.v[id] = v; break; } }
}
});
} catch (e) { }
}
return o;
}));
}
async _cmpFetch(km) {
const c = this._c, h = this._h; if (!c || !h) return;
if (km === 'gesamt') return;
if (km === 'year' && !this._Y && !this._yg) { this._yg = 1; this._year(); }
const now = new Date(), key = km + '|' + now.toISOString().slice(0, 13) + '|' + (this._Y ? 'Y' : '-');
if (this._cmpK === key || this._cmpP) return;
const svE = km === 'live' ? c.cost_saved_now : km === 'day' ? c.cost_saved_day : km === 'month' ? c.cost_saved_month : km === 'year' ? c.cost_saved_year : c.cost_saved_total;
const feE = km === 'live' ? c.feed_in_now : km === 'day' ? c.feed_in_day : km === 'month' ? c.feed_in_month : km === 'year' ? c.feed_in_year : c.feed_in_total;
const grE = km === 'live' ? c.grid_import : km === 'day' ? (c.day && c.day.grid) : km === 'month' ? (c.month && c.month.grid) : (c.year && c.year.buy);
if (!svE || !feE) return;
this._cmpK = key; this._cmpP = true;
const price = (this._d && this._d.price) || 0;
const back = (k, n) => { const x = new Date(now); if (k === 'day') x.setDate(x.getDate() - (n || 1)); else if (k === 'month') x.setMonth(x.getMonth() - (n || 1)); else x.setFullYear(x.getFullYear() - (n || 1)); return x; };
const pTs = (km === 'live' || km === 'day') ? back('day') : km === 'month' ? back('month') : back('year');
const yTs = km === 'year' ? back('year', 2) : back('year');
const ids = [svE, feE]; if (grE) ids.push(grE);
try {
const rs = await this._valsAt(ids, [pTs, yTs]), P = rs[0] || { v: {} }, Q = rs[1] || { v: {} };
const val = (o, id) => (o && o.v && o.v[id] !== undefined ? o.v[id] : null);
const pack = (s, f, g) => ({ sav: s, fee: f, grd: g, bal: (s !== null && f !== null && g !== null) ? s + f - g : null });
let gp = null, gy = null;
if (km === 'year') {
const yy = now.getFullYear();
const ytd = n => { const W = this._Y; if (!W || !W.buy || !W.buy.yr) return null; const Z = W.buy.yr[n]; return Z ? (Z.ytd || 0) : null; };
const a = ytd(yy - 1), b = ytd(yy - 2);
gp = a === null ? null : a * price; gy = b === null ? null : b * price;
} else {
const gv = o => { if (!grE) return null; const g = val(o, grE); if (g === null) return null; return km === 'live' ? Math.max(0, g) / 1000 * price : g * price; };
gp = gv(P); gy = gv(Q);
}
this._cmpC = { km: km, prev: pack(val(P, svE), val(P, feE), gp), y1: pack(val(Q, svE), val(Q, feE), gy) };
this._ui();
} catch (e) { this._cmpK = null; }
this._cmpP = false;
}
_cmpRender() {
const R = this.shadowRoot, N = this._cmpNow, C = this._cmpC;
if (!R || !N) return;
const km = N.km, f = (v, d) => this._f(v, d);
if (km === 'gesamt') {
const D = this._kcD, n = D && D.sav ? D.sav.length : 0;
const avg = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const row = (id, arr) => {
const e = R.getElementById(id); if (!e) return;
if (!n) { e.innerHTML = ''; return; }
e.innerHTML = '<div><b class="eq">\u00d8 ' + f(avg(arr), 0) + '</b><small>\u20ac/JAHR</small><span class="lb">' + n + (n === 1 ? ' JAHR' : ' JAHRE') + '</span></div>';
};
row('cSav', D && D.sav || []); row('cFee', D && D.fee || []); row('cCst', D && D.grd || []);
return;
}
const lab = ({ live: 'GESTERN', day: 'GESTERN', month: 'VORMONAT', year: 'VORJAHR', gesamt: 'VORJAHR' })[km] || 'VORHER';
const lab2 = km === 'year' ? 'VOR 2 JAHREN' : 'LETZTES JAHR';
const un = km === 'live' ? '\u20AC/h' : '\u20AC';
const line = (cur, prev, high, label) => {
if (cur === null || cur === undefined || prev === null || prev === undefined || !isFinite(cur) || !isFinite(prev)) return '';
const dl = cur - prev, flat = Math.abs(dl) < 0.005;
const good = flat ? 0 : ((dl > 0) === !!high ? 1 : -1);
const cls = good > 0 ? 'up' : good < 0 ? 'dn' : 'eq';
return '<div><b class="' + cls + '">' + (flat ? '\u2013' : (dl > 0 ? '+' : '\u2212')) + ' ' + f(Math.abs(dl), 2) + '</b><small>' + un + '</small><span class="lb">' + label + '</span></div>';
};
const put = (id, cur, k, high) => {
const e = R.getElementById(id); if (!e) return;
if (!C || C.km !== km) { e.innerHTML = ''; return; }
e.innerHTML = line(cur, C.prev[k], high, lab) + (km === 'gesamt' ? '' : line(cur, C.y1[k], high, lab2));
};
put('cSav', N.sav, 'sav', true);
put('cFee', N.fee, 'fee', true);
put('cCst', N.grd, 'grd', false);
}
_kLive(show) {
const R = this.shadowRoot; if (!R) return;
const cv = R.getElementById('kcv'), lv = R.getElementById('klv'), lg = R.querySelector('.kleg'), ld = R.getElementById('kld');
if (ld && show) ld.style.display = 'none';
if (show) { this._kHover = null; const kt = R.getElementById('kctip'); if (kt) kt.classList.remove('on'); }
if (cv) cv.style.display = show ? 'none' : '';
if (lv) lv.style.display = show ? 'flex' : 'none';
if (lg) lg.style.display = show ? 'none' : '';
if (!show || !lv) return;
const d = this._d; if (!d) return;
const a = d.live || [0, 0, 0], t = a[0] + a[1] + a[2];
if (!(t > 1)) { lv.innerHTML = '<div class="klvemp">' + T('Momentan keine Last') + '</div>'; return; }
const cols = [this._hex ? this._hex.pvViv : '#ffa726', this._hex ? this._hex.batt : '#26a69a', this._hex ? this._hex.grid : '#4d8dff'], names = [T('PV'), T('Batterie'), T('Netz')];
const pc = a.map(x => Math.round(x / t * 100));
lv.innerHTML = '<div class="klvbar" role="img" aria-label="' + T('Aufteilung der Last') + ': ' + a.map((x, i) => names[i] + ' ' + pc[i] + ' %').join(', ') + '">' + a.map((x, i) => '<i style="width:' + (x / t * 100) + '%;background:' + cols[i] + '"></i>').join('') + '</div>' +
'<div class="klvleg">' + a.map((x, i) => '<span><b style="background:' + cols[i] + '"></b>' + names[i] + ' ' + pc[i] + '%</span>').join('') + '</div>';
}
async _kcLoad(km) {
const c = this._c, h = this._h;
if (km === 'live') { this._kLive(true); return; }
this._kLive(false);
if (!c || !h) return;
const key = 'k' + km + '|' + Math.floor(Date.now() / 36e5);
if (this._kcK === key) { if (this._kAnimReq) this._kdraw(); return; }
if (this._kcQ === key) return;
this._kcQ = key;
const svE = c.cost_saved_day, feE = c.feed_in_day;
const grE = km === 'month' ? (c.month && c.month.grid) : (km === 'year' || km === 'gesamt') ? (c.year && c.year.buy) : (c.day && c.day.grid);
if (!svE || !feE || !grE) { this._kcQ = null; return; }
const price = (this._d && this._d.price) || parseFloat((h.states[c.price] || {}).state) || 0;
const now = new Date();
let per = 'hour', from = new Date(now.getFullYear(), now.getMonth(), now.getDate());
if (km === 'live') from = new Date(+now - 24 * 36e5);
else if (km === 'month') { per = 'day'; from = new Date(now.getFullYear(), now.getMonth(), 1); }
else if (km === 'year') { per = 'month'; from = new Date(now.getFullYear(), 0, 1); }
else if (km === 'gesamt') { per = 'month'; from = new Date((c.year && c.year.start_year) || 2023, 0, 1); }
if (this._kcKm !== km) { this._kcKm = km; this._kcD = null; this._kdraw(); }
try {
const r = await h.callWS({ type: 'recorder/statistics_during_period', start_time: from.toISOString(), end_time: now.toISOString(), statistic_ids: [svE, feE, grE], period: per, types: ['change'] });
const rows = {};
[svE, feE, grE].forEach(id => (r[id] || []).forEach(x => {
const k = km === 'gesamt' ? new Date(x.start).getFullYear() : +new Date(x.start);
const o = rows[k] || (rows[k] = {});
o[id] = (o[id] || 0) + (x.change || 0);
}));
const at = t => { const o = rows[t]; if (!o) return 0; return (o[svE] || 0) + (o[feE] || 0) - (o[grE] || 0) * price; };
const v = [], lb = [], yv = {};
if (km === 'live' || km === 'day') {
const a = km === 'live' ? Math.floor((+now - 24 * 36e5) / 36e5) * 36e5 : +new Date(now.getFullYear(), now.getMonth(), now.getDate());
const b = Math.floor(+now / 36e5) * 36e5;
for (let t = a; t <= b; t += 36e5) { v.push(at(t)); lb.push(new Date(t).getHours()); }
} else if (km === 'month') {
for (let d = 1; d <= now.getDate(); d++) { v.push(at(+new Date(now.getFullYear(), now.getMonth(), d))); lb.push(d); }
} else if (km === 'year') {
for (let m = 0; m <= now.getMonth(); m++) { v.push(at(+new Date(now.getFullYear(), m, 1))); lb.push('JFMAMJJASOND'.charAt(m)); }
} else {
let ys = from.getFullYear(), fs = null;
Object.keys(rows).forEach(k => { const o = rows[k]; if (o && (o[svE] || o[feE])) { const y = +k; if (fs === null || y < fs) fs = y; } });
if (fs !== null && fs > ys) ys = fs;
for (let y = ys; y <= now.getFullYear(); y++) { v.push(at(y)); lb.push(String(y).slice(2)); }
yv.sav = []; yv.fee = []; yv.grd = [];
for (let y = ys; y <= now.getFullYear(); y++) { const o = rows[y] || {}; yv.sav.push(o[svE] || 0); yv.fee.push(o[feE] || 0); yv.grd.push((o[grE] || 0) * price); }
}
if (this._km !== km) { this._kcQ = null; return; }
this._kcK = key;
this._kcD = { km: km, v: v, lb: lb, price: price, sav: yv.sav, fee: yv.fee, grd: yv.grd };
this._cmpRender();
this._kdraw();
} catch (e) { if (this._km === km) { this._kcD = { km: km, v: [], lb: [], price: price || 0, sav: [], fee: [], grd: [] }; this._kAnimReq = false; this._kdraw(); } }
this._kcQ = null;
}
_kAnimate() {
 const D = this._kcD; if (!D || !D.v || !D.v.length) { this._kAnimReq = true; return; }
 this._kAnimReq = false;
 if (this._kAnimRaf) { try { cancelAnimationFrame(this._kAnimRaf); } catch (e) {} this._kAnimRaf = 0; }
 if (plSegReduce() || document.hidden) { this._kdraw(1); return; }
 this._kdraw(0);
 const R = this.shadowRoot, cv = R && R.getElementById('kcv'), box = cv && cv.parentElement;
 const S = box && box._plKScene; if (!S) return;
 const dur = 1200, t0 = performance.now();
 const ease = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
 const step = ts => {
  const p = Math.min(1, Math.max(0, (ts - t0) / dur));
  this._kFrame(S, ease(p));
  if (p < 1) this._kAnimRaf = requestAnimationFrame(step);
  else { this._kAnimRaf = 0; this._kFrame(S, 1); }
 };
 this._kAnimRaf = requestAnimationFrame(step);
}
_kFrame(S, prog) {
 const g = S.cv.getContext('2d'); if (!g) return;
 const p = Math.max(0, Math.min(1, prog));
 g.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
 g.clearRect(0, 0, S.w, S.hh);
 g.drawImage(S.base, 0, 0, S.w, S.hh);
 const D = S.D, n = S.n, zy = S.zy, ph = S.ph, span = S.span, ox = S.ox, bw = S.bw, gap = S.gap;
 const growAt = i => { if (p >= 1) return 1; const q = Math.max(0, Math.min(1, (p - (i / Math.max(1, n)) * 0.22) / 0.78)); return 1 - Math.pow(1 - q, 3); };
 for (let i = 0; i < n; i++) {
  const x = D.v[i]; if (!isFinite(x) || Math.abs(x) < 0.005) continue;
  const grow = growAt(i); if (grow <= 0.001) continue;
  const hgt = Math.max(1, Math.abs(x) / span * ph) * grow;
  const px = ox + i * (bw + gap);
  g.fillStyle = x >= 0 ? S.cOk : S.cBad;
  g.beginPath();
  if (x >= 0) g.rect(px, zy - hgt, bw, hgt); else g.rect(px, zy, bw, hgt);
  g.fill();
 }
 const hi = this._kHover;
 if (hi !== null && hi !== undefined) {
  const xv = D.v[hi], growH = growAt(hi);
  if (growH > 0.001) {
   const px = ox + hi * (bw + gap), hgt = Math.max(1, Math.abs(xv) / span * ph) * growH;
   g.strokeStyle = S.hcolor; g.lineWidth = 1.5; g.setLineDash([]);
   const yy = xv >= 0 ? zy - hgt : zy;
   g.strokeRect(px - 1.5, yy - 1.5, bw + 3, hgt + 3);
  }
 }
}
_kdraw(animP) {
 const R = this.shadowRoot; if (!R) return;
 const cv = R.getElementById('kcv'); if (!cv) return;
 const box = cv.parentElement; if (!box) return;
 const isAnimP = typeof animP === 'number';
 if (!isAnimP) {
  if (this._kAnimRaf) { try { cancelAnimationFrame(this._kAnimRaf); } catch (e) {} this._kAnimRaf = 0; }
  if (this._kAnimReq && this._kcD && this._kcD.v && this._kcD.v.length) { this._kAnimate(); return; }
 }
 const prog = isAnimP ? Math.max(0, Math.min(1, animP)) : 1;
 const w = Math.floor(box.clientWidth), hh = Math.floor(box.clientHeight);
 if (!w || !hh) return;
 const dpr = window.devicePixelRatio || 1;
 const cw = Math.round(w * dpr), ch = Math.round(hh * dpr);
 if (cv.width !== cw) cv.width = cw;
 if (cv.height !== ch) cv.height = ch;
 const g = cv.getContext('2d'); if (!g) return;
 g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, hh);
 const D = this._kcD;
 const kmNow = this._km || 'live';
 const ld = R.getElementById('kld');
 if (ld) { const loaded = !!(D && D.km === kmNow), hasV = !!(loaded && D.v && D.v.length); if (kmNow === 'live' || hasV) ld.style.display = 'none'; else { ld.textContent = loaded ? T('Keine Daten verfügbar') : T('Daten werden geladen \u2026'); ld.style.display = ''; } }
 const tipE = R.getElementById('kctip');
 if (!D || !D.v || !D.v.length) { if (tipE) tipE.classList.remove('on'); this._kL = null; box._plKScene = null; return; }
 cv.setAttribute('role', 'img');
 if (this._kHover !== null && this._kHover !== undefined && (this._kHover < 0 || this._kHover >= D.v.length)) this._kHover = null;
 const cs = getComputedStyle(this);
 const sec = (cs.getPropertyValue('--secondary-text-color') || '').trim() || '#8a8a8a';
 const divc = (cs.getPropertyValue('--divider-color') || '').trim() || 'rgba(128,128,128,.28)';
 const baseFs = parseFloat(getComputedStyle(document.documentElement).fontSize) || parseFloat(cs.fontSize) || 16; const fsp = Math.max(12, Math.round(baseFs * 0.8));
 const fmtY = v => this._f(v, Math.abs(v) >= 10 ? 1 : 2) + ' \u20ac';
 let mx = 0, mn = 0;
 for (let i = 0; i < D.v.length; i++) { if (D.v[i] > mx) mx = D.v[i]; if (D.v[i] < mn) mn = D.v[i]; }
 const flat0 = mx === 0 && mn === 0, span = (mx - mn) || 1;
 const yls = [{ v: mx }, { v: 0, dash: 1 }]; if (mn < -1e-9) yls.push({ v: mn });
 const baseCv = document.createElement('canvas'); baseCv.width = cw; baseCv.height = ch;
 const b = baseCv.getContext('2d');
 b.setTransform(dpr, 0, 0, dpr, 0, 0); b.font = fsp + 'px ' + (cs.fontFamily || 'ui-sans-serif,system-ui,sans-serif'); b.textBaseline = 'middle';
 const maxLabelW = yls.reduce((m, q) => Math.max(m, b.measureText(fmtY(q.v)).width), 0);
 const padL = Math.max(56, Math.ceil(maxLabelW) + 12), padR = 8, padT = Math.max(18, Math.round(fsp * 1.3)), padB = Math.max(24, Math.round(fsp * 1.8)), ph = hh - padT - padB, pw = w - padL - padR;
 if (pw < 30) { box._plKScene = null; this._kL = null; return; }
 const zy = flat0 ? padT + ph / 2 : padT + (mx / span) * ph;
 let lastLy = -1e9;
 yls.forEach(q => {
  const y = flat0 && q.v === mx ? zy : (padT + (mx - q.v) / span * ph);
  const ly = Math.max(padT - 3, Math.min(padT + ph + 3, y));
  if (Math.abs(ly - lastLy) < fsp + 2) return;
  lastLy = ly;
  b.strokeStyle = q.dash ? 'rgba(128,128,128,.5)' : divc;
  b.lineWidth = 1; b.setLineDash(q.dash ? [4, 4] : []);
  b.beginPath(); b.moveTo(padL, Math.round(y) + .5); b.lineTo(w - padR, Math.round(y) + .5); b.stroke();
  b.setLineDash([]);
  b.fillStyle = sec; b.textAlign = 'right'; b.textBaseline = 'middle';
  b.fillText(fmtY(q.v), padL - 7, Math.max(8, Math.min(hh - padB - 2, ly)));
 });
 const n = D.v.length;
 const gap = n > 20 ? 1.5 : n > 12 ? 2 : 3;
 let bw = Math.max(1, (pw - gap * (n - 1)) / n);
 if (bw > 44) bw = 44;
 const ox = padL + Math.max(0, (pw - (n * bw + gap * (n - 1))) / 2);
 const cOk = this._hex ? this._hex.ok : '#66bb6a', cBad = this._hex ? this._hex.bad : '#ef5350';
 b.fillStyle = sec; b.textBaseline = 'top';
 const step = Math.max(1, Math.ceil(n / Math.max(3, Math.floor(pw / 34))));
 let lastLx = -1e9;
 for (let i = 0; i < n; i++) {
  if (i % step) continue;
  const px = Math.min(w - padR - fsp, Math.max(padL + fsp, ox + i * (bw + gap) + bw / 2));
  if (px < lastLx + fsp * 2.4) continue;
  lastLx = px;
  b.textAlign = 'center';
  b.fillText(String(D.lb[i]), px, hh - padB + 5);
 }
 const hcolor = (cs.getPropertyValue('--primary-text-color') || '').trim() || '#888';
 const S = { cv: cv, base: baseCv, dpr: dpr, w: w, hh: hh, D: D, ox: ox, bw: bw, gap: gap, n: n, zy: zy, ph: ph, span: span, cOk: cOk, cBad: cBad, hcolor: hcolor };
 box._plKScene = S;
 this._kL = { cv, D, ox, bw, gap, n, padL, padR, padT, padB, zy, ph, pw, w, hh, fsp };
 this._kFrame(S, prog);
 const kmN = T(({ live: 'Live', day: 'Tag', month: 'Monat', year: 'Jahr', gesamt: 'Gesamt' })[D.km] || '');
 const fmtV = v => this._f(v, 2) + ' \u20ac';
 let hi = 0, loi = 0;
 for (let i = 1; i < n; i++) { if (D.v[i] > D.v[hi]) hi = i; if (D.v[i] < D.v[loi]) loi = i; }
 const last = D.v[n - 1];
 const unitLb = D.km === 'live' ? T('pro Stunde') : D.km === 'day' ? T('pro Tag') : D.km === 'month' ? T('pro Monat') : D.km === 'year' ? T('pro Monat') : T('pro Jahr');
 const sum = T('Kostenbilanz') + ' ' + kmN + ' (' + unitLb + '): ' + T('Maximum') + ' ' + fmtV(D.v[hi]) + ' (' + D.lb[hi] + '), ' + T('Minimum') + ' ' + fmtV(D.v[loi]) + ' (' + D.lb[loi] + '), ' + T('zuletzt') + ' ' + fmtV(last) + '.';
 cv.setAttribute('aria-label', sum);
 const tb = R.getElementById('kctb');
 if (tb) {
  const sig = D.km + '|' + n + '|' + D.lb[0] + '|' + D.lb[n - 1] + '|' + Math.round((mx + mn) * 100);
  if (tb._sig !== sig) {
   tb._sig = sig;
   const rows = D.v.map((v, i) => '<tr><td>' + D.lb[i] + '</td><td>' + fmtV(v) + '</td></tr>').slice(0, 400).join('');
   tb.innerHTML = '<table><caption>' + T('Kostenbilanz') + ' ' + kmN + ', ' + unitLb + '</caption><thead><tr><th>' + T('Zeitraum') + '</th><th>' + T('Saldo') + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }
 }
 if (this._kHover !== null && this._kHover !== undefined) this._kShow(this._kHover); else if (tipE) tipE.classList.remove('on');
}
_kHoverAt(e) {
 const L = this._kL; if (!L) return;
 const r = L.cv.getBoundingClientRect(), x = e.clientX - r.left;
 let i = Math.round((x - L.ox - L.bw / 2) / (L.bw + L.gap));
 i = Math.max(0, Math.min(L.n - 1, i));
 if (i !== this._kHover) { this._kHover = i; this._kdraw(); }
 this._kShow(i);
}
_kHideHover() {
 this._kHover = null;
 const R = this.shadowRoot, t = R && R.getElementById('kctip'); if (t) t.classList.remove('on');
 this._kdraw();
}
_kKey(e) {
 const L = this._kL; if (!L) return;
 if (e.key === 'Escape') { this._kHideHover(); return; }
 if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
 e.preventDefault();
 let i = this._kHover;
 if (i === null || i === undefined) i = e.key === 'Home' ? 0 : e.key === 'End' ? L.n - 1 : Math.floor(L.n / 2);
 else if (e.key === 'Home') i = 0;
 else if (e.key === 'End') i = L.n - 1;
 else i += e.key === 'ArrowRight' ? 1 : -1;
 i = Math.max(0, Math.min(L.n - 1, i));
 this._kHover = i; this._kdraw(); this._kShow(i);
}
_kShow(i) {
 const L = this._kL; if (!L) return;
 const R = this.shadowRoot, tip = R && R.getElementById('kctip'); if (!tip) return;
 const D = L.D, lb = D.lb[i], km = D.km; let tl = String(lb);
 if (km === 'live' || km === 'day') tl = ('0' + lb).slice(-2) + ':00';
 else if (km === 'month') tl = T('Tag') + ' ' + lb;
 else if (km === 'year') { const mn = Array.from({ length: 12 }, (_, m) => new Intl.DateTimeFormat(this._loc(), { month: 'short' }).format(new Date(2020, m, 1))); tl = mn[lb] || String(lb); }
 else tl = String(lb).length === 2 ? '20' + lb : String(lb);
 tip.innerHTML = '<div class="ctt">' + tl + '</div><div class="tr"><span>' + T('Saldo') + '</span><b>' + this._f(D.v[i], 2) + ' \u20ac</b></div>';
 tip.classList.add('on');
 const tw = tip.offsetWidth, th = tip.offsetHeight;
 const cx = L.ox + i * (L.bw + L.gap) + L.bw / 2;
 let left = cx + 12; if (left + tw > L.w - 4) left = cx - tw - 12; left = Math.max(4, Math.min(L.w - tw - 4, left));
 tip.style.left = left + 'px'; tip.style.top = '4px';
}


_cui() {
const R = this.shadowRoot, c = this._c, h = this._h;
if (!R || !c || !h) return;
const el = R.getElementById('csL'); if (!el) return;
if (!el._clickBound) {
 el._clickBound = 1;
 el.addEventListener('click', e => {
  const row = e.target && e.target.closest ? e.target.closest('.crow[data-entity]') : null; if (!row) return;
  e.stopPropagation();
  const dev = row.dataset.entity; if (!dev) return;
  if (this._selCons !== dev) { this._consHide(); this._cdata = null; this._selCons = dev; this._consAnim = true; }
  el.querySelectorAll('.crow').forEach(r => { const on = r.dataset.entity === dev; r.classList.toggle('sel', on); r.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  this._consLoad(dev, false);
  this._consDraw();
 });
}
const cc = R.getElementById('cc');
if (cc && !cc._bound) {
 cc._bound = 1;
 cc.addEventListener('click', e => {
  const b = e.target && e.target.closest ? e.target.closest('button[data-r]') : null; if (!b) return;
  this._consAnim = true;
  this._crange = b.dataset.r; this._consHide();
  cc.querySelectorAll('button[data-r]').forEach(x => x.classList.toggle('on', x === b));
  if (this._selCons) this._consLoad(this._selCons, true);
 });
}
const ccp = R.getElementById('ccp');
if (ccp && !ccp._bound) {
 ccp._bound = 1;
 ccp.addEventListener('pointerdown', e => this._consHover(e));
 ccp.addEventListener('pointermove', e => this._consHover(e));
 ccp.addEventListener('pointerleave', e => { if (!e || e.pointerType !== 'touch') this._consHide(); });
 ccp.addEventListener('pointercancel', () => this._consHide());
 ccp.addEventListener('keydown', e => this._consKey(e));
 ccp.addEventListener('blur', () => this._consHide());
}
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const all = (c.devices || []).map(d => {
 const st = d && d.entity ? h.states[d.entity] : null;
 const v = st ? this._uW(st.state, st.attributes && st.attributes.unit_of_measurement) : NaN;
 return { n: (d && (d.name || d.entity)) || '', v: isFinite(v) ? v : 0, u: 'W', entity: d && d.entity };
}).filter(x => x.entity && x.v > 0.5).sort((a, b) => b.v - a.v);
const top = all.slice(0, 5);
const sig = top.map(x => x.entity + '|' + x.n).join('||') + '#' + (c.devices || []).length;
if (this._corder !== sig) {
 this._corder = sig; el._ord = '';
 el.innerHTML = top.map(x => '<button type="button" class="crow" data-entity="' + esc(x.entity) + '"><span class="cico">' + CICO_SVG + '</span><span class="cmain"><span class="crow-top"><span class="l">' + esc(x.n) + '</span><span class="v"><span class="vv"></span><small>' + esc(x.u) + '</small></span></span><span class="cb"><b></b></span></span></button>').join('');
}
const nodes = {};
el.querySelectorAll('.crow').forEach(r => { if (r.dataset.entity) nodes[r.dataset.entity] = r; });
const emp = R.getElementById('cE'), more = R.getElementById('cMore'), hd = R.getElementById('chdr');
if (!top.length) {
 if (cc) cc.style.display = 'none';
 if (more) { more.hidden = true; more.textContent = ''; }
 if (emp) { emp.hidden = false; const et = R.getElementById('cEt'); if (et) et.textContent = (c.devices && c.devices.length) ? T('Momentan keine Verbraucher aktiv') : T('Keine Ger\u00e4te konfiguriert'); }
 if (hd) hd.innerHTML = '0<small>W</small>';
 this._selCons = null; this._cdata = null; this._consDraw(); return;
}
if (cc && cc.style.display === 'none') cc.style.display = '';
if (emp) emp.hidden = true;
const order = top.map(x => x.entity).join('|');
if (el._ord !== order) {
 const focusIn = R.activeElement && el.contains(R.activeElement);
 if (!focusIn) { el._ord = order; top.forEach(x => { const row = nodes[x.entity]; if (row) el.appendChild(row); }); }
}
const mx = top[0].v || 1;
top.forEach(x => {
 const row = nodes[x.entity]; if (!row) return;
 const vEl = row.querySelector('.vv'); if (vEl) { const sv = this._f(x.v, 0); if (vEl.textContent !== sv) vEl.textContent = sv; }
 const uEl = row.querySelector('small'); if (uEl && uEl.textContent !== x.u) uEl.textContent = x.u;
 const bar = row.querySelector('.cb b'); const w = Math.max(7, Math.round(x.v / mx * 100)) + '%';
 if (bar && bar.style.width !== w) bar.style.width = w;
 const al = x.n + ' ' + this._f(x.v, 0) + ' ' + x.u + ' \u2013 ' + T('Verlauf anzeigen');
 if (row.getAttribute('aria-label') !== al) row.setAttribute('aria-label', al);
});
const total = all.reduce((a, x) => a + x.v, 0);
if (hd) hd.innerHTML = total >= 1000 ? this._f(total / 1000, 1) + '<small>kW</small>' : this._f(total, 0) + '<small>W</small>';
if (more) {
 const rest = all.length - top.length;
 if (rest > 0) { more.hidden = false; more.textContent = '+' + rest + ' ' + T(rest === 1 ? 'weiteres Ger\u00e4t' : 'weitere Ger\u00e4te'); }
 else { more.hidden = true; more.textContent = ''; }
}
if (this._sec === 'cons') {
 if (!this._selCons || !top.some(x => x.entity === this._selCons)) { if (!this._selCons) this._consAnim = true; this._selCons = top[0].entity; }
 el.querySelectorAll('.crow').forEach(r => { const on = r.dataset.entity === this._selCons; r.classList.toggle('sel', on); r.setAttribute('aria-pressed', on ? 'true' : 'false'); });
 if (this._selCons) this._consLoad(this._selCons, false);
 this._consDraw();
}
}

  _consDraw() {
    const R = this.shadowRoot; if (!R || this._sec !== 'cons') return;
    const svg = R.getElementById('ccs'), plot = R.getElementById('ccp');
    if (!svg || !plot) return;
    const nameEl = R.getElementById('ccn'), valEl = R.getElementById('ccv');
    const dev = this._selCons;
    if (!dev) {
      svg.innerHTML = '<text class="cempty" x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">' + T('Verbraucher wählen') + '</text>';
      if (nameEl) nameEl.textContent = 'Verbrauch';
      if (valEl) valEl.textContent = '\u2013';
      plot.setAttribute('aria-label', T('Verbrauchsverlauf') + ': ' + T('kein Gerät gewählt'));
      this._cP = null; return;
    }
    const cfg = this._c, devCfg = (cfg.devices || []).find(x => x.entity === dev);
    const dname = devCfg ? devCfg.name : dev;
    if (nameEl) nameEl.textContent = dname;
    const pts = ((this._cdata && this._cdata[dev]) || []).map(x => [this._consTs(x), parseFloat(x.s !== undefined ? x.s : x.state)]).filter(p => p[0] && Number.isFinite(p[1])).sort((a, b) => a[0] - b[0]);
    const _n = id => { const st = this._h && this._h.states[id]; const v = st ? this._uW(st.state, st.attributes && st.attributes.unit_of_measurement) : NaN; return Number.isFinite(v) ? v : null; };
    const live = _n(dev);
    if (live !== null) { if (!pts.length || pts[pts.length - 1][1] !== live) pts.push([Date.now(), live]); else pts.push([Date.now(), pts[pts.length - 1][1]]); }
    const nowP = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    let cAnim = false;
    if (pts.length > 1) {
      const akey = dev + '|' + (this._crange || '24h') + '|' + pts.length + '|' + pts[pts.length - 1][0];
      if (this._consAnim) { this._consAnim = false; this._consAnimKey = akey; this._consAnimUntil = nowP + 800; cAnim = true; }
      else if (this._consAnimUntil && nowP < this._consAnimUntil && this._consAnimKey === akey) cAnim = true;
    }
    const rect = plot.getBoundingClientRect();
    const W = Math.round(rect.width), H = Math.round(rect.height);
    if (W < 60 || H < 40) return;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    const baseFs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16, fsp = Math.max(12, Math.round(baseFs * 0.8));
    const L = Math.max(54, Math.round(fsp * 4.2)), Rr = 10, Tp = Math.max(18, Math.round(fsp * 1.3)), B = Math.max(24, Math.round(fsp * 1.8)), w = W - L - Rr, h = H - Tp - B;
    const t1 = Date.now(), t0 = t1 - (this._crange === '7d' ? 7 : 1) * 864e5;
    let mx = 1;
    for (let i = 0; i < pts.length; i++) if (pts[i][1] > mx) mx = pts[i][1];
    const X = t => L + Math.max(0, Math.min(1, (t - t0) / (t1 - t0))) * w;
    const Y = v => Tp + (mx - v) / (mx - 0) * h;
    const lab = this._crange === '7d'
      ? t => new Date(t).toLocaleDateString(this._loc(), { day: '2-digit', month: '2-digit' })
      : t => new Date(t).toLocaleTimeString(this._loc(), { hour: '2-digit', minute: '2-digit' });
    const fmtAx = v => Math.abs(v) >= 1000 ? this._f(v / 1000, 1) + ' kW' : this._f(v, 0) + ' W';
    let g = '';
    for (let i = 0; i <= 2; i++) { const y = Tp + h * i / 2; g += '<line class="gl" x1="' + L + '" y1="' + y.toFixed(1) + '" x2="' + (L + w) + '" y2="' + y.toFixed(1) + '" style="opacity:.5"/>'; }
    const xTicks = w < fsp * 15 ? [[t0, 'start'], [t1, 'end']] : [[t0, 'start'], [t0 + (t1 - t0) / 2, 'middle'], [t1, 'end']];
    xTicks.forEach(q => { g += '<text class="ax" x="' + X(q[0]).toFixed(1) + '" y="' + (H - 5) + '" text-anchor="' + q[1] + '">' + lab(q[0]) + '</text>'; });
    const y0 = Y(0);
    g += '<line class="zero" x1="' + L + '" y1="' + y0.toFixed(1) + '" x2="' + (L + w) + '" y2="' + y0.toFixed(1) + '"/>';
    g += '<text class="ax" x="' + (L - 7) + '" y="' + (Tp + 4) + '" text-anchor="end">' + fmtAx(mx) + '</text>';
    g += '<text class="ax" x="' + (L - 7) + '" y="' + (y0 - 2) + '" text-anchor="end">0</text>';
    let d = '';
    if (pts.length > 1) {
      d = 'M' + X(pts[0][0]).toFixed(1) + ' ' + Y(pts[0][1]).toFixed(1);
      for (let i = 1; i < pts.length; i++) { const x0 = X(pts[i - 1][0]), y0p = Y(pts[i - 1][1]), x1 = X(pts[i][0]), y1 = Y(pts[i][1]), cx = (x0 + x1) / 2; d += ' C' + cx.toFixed(1) + ' ' + y0p.toFixed(1) + ' ' + cx.toFixed(1) + ' ' + y1.toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1); }
    }
    const gid = 'ccg-' + this._uid;
    const ccol = this._hex ? this._hex.nav : '#7f838c';
    let defs = '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ccol + '" stop-opacity=".16"/><stop offset="1" stop-color="' + ccol + '" stop-opacity=".02"/></linearGradient>';
    let paths = '';
    if (pts.length > 1) {
      paths += '<path class="' + (cAnim ? 'pl-area-in' : '') + '" d="' + d + ' L' + X(pts[pts.length - 1][0]).toFixed(1) + ' ' + y0.toFixed(1) + ' L' + X(pts[0][0]).toFixed(1) + ' ' + y0.toFixed(1) + ' Z" fill="url(#' + gid + ')" stroke="none"/>';
      paths += '<path class="' + (cAnim ? 'pl-line-in' : '') + '" pathLength="1" d="' + d + '" fill="none" stroke="' + ccol + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
      const p = pts[pts.length - 1];
      paths += '<circle class="' + (cAnim ? 'pl-dot-in' : '') + '" cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="3.2" fill="' + ccol + '" stroke="var(--ha-card-background,#fff)" stroke-width="2"/>';
    } else {
      g += '<text class="cempty" x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">' + T(this._cdata ? 'Keine Daten in den letzten 24 Stunden' : 'Daten werden geladen \u2026') + '</text>';
    }
    svg.innerHTML = '<defs>' + defs + '</defs>' + g + paths + '<g id="hgc"></g>';
    const unit = 'W';
    const inR = pts.filter(p => p[0] >= t0 && p[0] <= t1);
    let hi = inR[0], lo = inR[0];
    for (let i = 1; i < inR.length; i++) { if (inR[i][1] > hi[1]) hi = inR[i]; if (inR[i][1] < lo[1]) lo = inR[i]; }
    const last = pts.length ? pts[pts.length - 1][1] : live;
    const fmtV = v => this._f(v, Math.abs(v) >= 100 ? 0 : 1) + ' ' + unit;
    const rlab = this._crange === '7d' ? T('letzte 7 Tage') : T('letzte 24 Stunden');
    if (hi) {
      const tH = new Date(hi[0]).toLocaleString(this._loc(), { weekday: 'short', hour: '2-digit', minute: '2-digit' });
      const sum = dname + ', ' + rlab + ': ' + T('zuletzt') + ' ' + (last === null ? T('unbekannt') : fmtV(last)) + ', ' + T('Maximum') + ' ' + fmtV(hi[1]) + ' (' + tH + '), ' + T('Minimum') + ' ' + fmtV(lo[1]) + '.';
      svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', sum);
      plot.setAttribute('aria-label', dname + ', ' + T('Verbrauchsverlauf') + ' ' + rlab + '. ' + T('Mit den Pfeiltasten Werte abfragen.'));
      const tb = R.getElementById('cctb');
      if (tb) {
        const sig = dev + '|' + this._crange + '|' + inR.length + '|' + Math.round(hi[0] / 3e5) + '|' + Math.round((inR[inR.length - 1] || hi)[0] / 3e5);
        if (tb._sig !== sig) {
          tb._sig = sig;
          const stepN = Math.max(1, Math.ceil(inR.length / 24));
          let rows = '';
          for (let i = 0; i < inR.length; i += stepN) {
            const p = inR[i];
            rows += '<tr><td>' + new Date(p[0]).toLocaleString(this._loc(), { weekday: 'short', hour: '2-digit', minute: '2-digit' }) + '</td><td>' + fmtV(p[1]) + '</td></tr>';
          }
          tb.innerHTML = '<table><caption>' + escapeHTML(dname) + ', ' + rlab + '</caption><thead><tr><th>' + T('Zeit') + '</th><th>' + T('Leistung') + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
        }
      }
    }
    this._cP = { box: plot, svg, pts, t0, t1, X, Y, W, H, L, w, Tp, h, mx, unit };
    if (this._lp) this._consHover({ clientX: this._lp.x, clientY: this._lp.y }); else this._consHide();
    if (valEl) valEl.textContent = last === null ? '\u2013' : fmtV(last);
  }
  _consShow(best, px) {
    const P = this._cP; if (!P) return;
    const g = P.svg.querySelector('#hgc');
    if (g) g.innerHTML = '<line x1="' + px.toFixed(1) + '" y1="' + P.Tp + '" x2="' + px.toFixed(1) + '" y2="' + (P.Tp + P.h) + '" stroke="' + (this._hex ? this._hex.nav : '#7f838c') + '" stroke-opacity=".45" stroke-width="1" stroke-dasharray="3 3"/>' + '<circle cx="' + P.X(best[0]).toFixed(1) + '" cy="' + P.Y(best[1]).toFixed(1) + '" r="4" fill="' + (this._hex ? this._hex.nav : '#7f838c') + '" stroke="var(--ha-card-background,#fff)" stroke-width="2"/>';
    const tip = this.shadowRoot.getElementById('cct'); if (!tip) return;
    const d = new Date(best[0]);
    const tt = this._crange === '7d' ? d.toLocaleDateString(this._loc(), { weekday: 'short', day: '2-digit', month: '2-digit' }) + ' \u00b7 ' + d.toLocaleTimeString(this._loc(), { hour: '2-digit', minute: '2-digit' }) : d.toLocaleTimeString(this._loc(), { hour: '2-digit', minute: '2-digit' });
    tip.innerHTML = '<div class="ctt">' + tt + '</div><div class="tr"><b>' + this._f(best[1], Math.abs(best[1]) >= 100 ? 0 : 1) + ' ' + P.unit + '</b></div>';
    tip.classList.add('on');
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = px + 12; if (left + tw > P.W - 4) left = px - tw - 12; left = Math.max(4, Math.min(P.W - tw - 4, left));
    let top = P.Y(best[1]) - th / 2; top = Math.max(4, Math.min(P.H - th - 4, top));
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  _consHover(e) {
    const P = this._cP; if (!P) return;
    this._lp = { x: e.clientX, y: e.clientY };
    const r = P.box.getBoundingClientRect();
    const px = Math.max(P.L, Math.min(P.L + P.w, e.clientX - r.left));
    const t = P.t0 + ((px - P.L) / P.w) * (P.t1 - P.t0);
    let best = null, bd = Infinity;
    for (const p of P.pts) { if (p[0] < P.t0 || p[0] > P.t1) continue; const d = Math.abs(p[0] - t); if (d < bd) { bd = d; best = p; } }
    if (!best) { this._consHide(); return; }
    this._consShow(best, px);
  }
  _consKey(e) {
    const P = this._cP; if (!P) return;
    if (e.key === 'Escape') { this._consHide(); return; }
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const pts = P.pts.filter(p => p[0] >= P.t0 && p[0] <= P.t1);
    if (!pts.length) return;
    let k = this._cIdx;
    if (e.key === 'Home') k = 0;
    else if (e.key === 'End') k = pts.length - 1;
    else if (k === null || k === undefined) k = Math.floor(pts.length / 2) + (e.key === 'ArrowRight' ? 1 : -1);
    else k += e.key === 'ArrowRight' ? 1 : -1;
    k = Math.max(0, Math.min(pts.length - 1, k));
    this._cIdx = k;
    const p = pts[k];
    this._consShow(p, P.X(p[0]));
  }
  _consHide() {
    this._lp = null; this._cIdx = null;
    const P = this._cP; if (P && P.svg) { const g = P.svg.querySelector('#hgc'); if (g) g.innerHTML = ''; }
    const tip = this.shadowRoot && this.shadowRoot.getElementById('cct');
    if (tip) tip.classList.remove('on');
  }
  _consTs(x) {
    const n = v => typeof v === 'number' ? (v < 1e12 ? v * 1000 : v) : NaN;
    let t = n(x.lu !== undefined ? x.lu : (x.last_updated || x.lc || x.last_changed));
    if (!t) t = Date.parse(x.lu || x.last_updated || x.lc || x.last_changed || 0);
    return t;
  }
  _consDown(pts, maxN) {
    const n = pts.length;
    if (n <= maxN) return pts;
    const out = [];
    for (let i = 0; i < maxN; i++) {
      const a = Math.floor(i * n / maxN), b = Math.floor((i + 1) * n / maxN);
      let best = pts[a];
      for (let j = a + 1; j < b; j++) if (pts[j][1] > best[1]) best = pts[j];
      out.push(best);
    }
    if (out[out.length - 1] !== pts[n - 1]) out.push(pts[n - 1]);
    return out;
  }
  _consLoad(dev, force) {
    if (!dev || !this._h) return;
    const cache = this._ccache || (this._ccache = {});
    const key = dev + '|' + (this._crange || '24h');
    const now = Date.now();
    if (!force && cache[key] && now - cache[key].t < 300000) { this._cdata = cache[key].d; this._consDraw(); return; }
    const days = this._crange === '7d' ? 7 : 1;
    const start = new Date(now - days * 864e5);
    const stD = this._h.states[dev];
    const du = (stD && stD.attributes && stD.attributes.unit_of_measurement) || 'W';
    const done = r => { cache[key] = { t: Date.now(), d: r || {} }; if (this._selCons === dev) { this._cdata = cache[key].d; this._consDraw(); } };
    this._h.callWS({ type: 'recorder/statistics_during_period', start_time: start.toISOString(), end_time: new Date(now).toISOString(), statistic_ids: [dev], period: '5minute', types: ['mean'] })
      .then(r => {
        const raw = (r && r[dev]) || [];
        if (!raw.length) throw new Error('no statistics');
        const all = raw.map(x => [this._consTs({ lu: x.start }), this._uW(x.mean, du)]).filter(p => p[0] && Number.isFinite(p[1])).sort((a, b) => a[0] - b[0]);
        done({ [dev]: this._consDown(all, 1200).map(p => ({ lu: p[0], s: p[1] })) });
      })
      .catch(() => {
        this._h.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), end_time: new Date(now).toISOString(), entity_ids: [dev], minimal_response: true, no_attributes: true, significant_changes_only: false })
          .then(r => {
            const raw = (r && r[dev]) || [];
            const all = raw.map(x => [this._consTs(x), this._uW(x.s !== undefined ? x.s : x.state, du)]).filter(p => p[0] && Number.isFinite(p[1])).sort((a, b) => a[0] - b[0]);
            done({ [dev]: this._consDown(all, 1200).map(p => ({ lu: p[0], s: p[1] })) });
          })
          .catch(() => { done({}); });
      });
  }
_yTotals() {
const Q = this._Y; if (!Q) return null;
const n = id => { if (typeof id === 'number') return id; const s = this._h && this._h.states[id]; const v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? 0 : v; };
const pr = n(this._c.price) || 0, fv = n(this._c.feed_in_price) || 0;
const sum = k => { if (!Q[k]) return 0; const q = Q[k]; let t = 0; for (let i = 0; i < 12; i++) t += q.m2[i] || 0; Object.keys(q.yr).forEach(y => { const a = q.yr[y].m; for (let i = 0; i < 12; i++) t += a[i] || 0; }); return t; };
const flow = Q.__totalFlow || allocateLoad(sum('pv'), sum('buy'), sum('sell'), Q.__totalChg || 0, Q.__totalDis || 0);
const savedE = flow.pv + Math.max(0, flow.battery - flow.gridCharge);
return { saved: savedE * pr, feed: sum('sell') * fv, savedE, feedE: sum('sell') };
}
_tui() {
const R = this.shadowRoot, c = this._c, h = this._h;
if (!R || !c || !h) return;
const n = id => { if (typeof id === 'number') return id; const s = id && h.states[id]; const v = s ? parseFloat(s.state) : NaN; return isNaN(v) ? 0 : v; };
const ss = id => { const s = id && h.states[id]; return s && s.state !== 'unknown' && s.state !== 'unavailable' && s.state !== '' ? s.state : ''; };
const set = (id, t) => { const e = R.getElementById(id); if (e) e.innerHTML = t; };
const f = (v, d) => this._f(v, d);
const p = c.commissioned ? String(c.commissioned).split('-') : null;
const dt = p && p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null;
set('tbIbn', dt ? ('0' + p[2]).slice(-2) + '.' + ('0' + p[1]).slice(-2) + '.' + p[0] : '\u2013');
const days = dt ? Math.max(1, (Date.now() - dt.getTime()) / 864e5) : 0;
const age = days / 365.25;
set('tbAge', dt ? f(age, 1) + '<small>Jahre</small>' : '\u2013');
set('thdr', dt ? f(age, 1) + '<small>Jahre</small>' : '');
const kwp = n(c.pv_capacity_entity) / 1000, cap = n(c.battery_capacity_entity) / 1000, cost = +c.cost || 0;
set('tbCost', cost > 0 ? f(cost, 2) + '<small>\u20ac</small>' : '\u2013');
set('tbKwp', kwp > 0 ? f(kwp, 1) + '<small>kWp</small>' : '\u2013');
set('tbCap', cap > 0 ? f(cap, 1) + '<small>kWh</small>' : '\u2013');
set('tbInv', n(c.inverter_power_entity) > 0 ? f(n(c.inverter_power_entity), 1) + '<small>kW</small>' : '\u2013');
const strs = c.strings != null ? +c.strings : (c.pv_strings || []).length;
set('tbStr', strs > 0 ? String(strs) : '\u2013');
const tot = (c.pv_total_entities || []).reduce((a, id) => a + n(id), 0);
set('tbTot', tot > 0 ? f(tot / 1000, 1) + '<small>MWh</small>' : '\u2013');
set('tbAvg', tot > 0 && age > 0 ? f(tot / 1000 / age, 1) + '<small>MWh/Jahr</small>' : '\u2013');
set('tbPr', n(c.price) > 0 ? f(n(c.price), 2) + '<small>\u20ac/kWh</small>' : '\u2013');
set('tbFv', n(c.feed_in_price) > 0 ? f(n(c.feed_in_price), 2) + '<small>\u20ac/kWh</small>' : '\u2013');
const yT = this._yTotals(), sv = yT ? yT.saved : n(c.cost_saved_total), fe = yT ? yT.feed : n(c.feed_in_total), sum = sv + fe;
set('tkSaved', f(sv, 2) + '<small>\u20ac</small>');
set('tkFeed', f(fe, 2) + '<small>\u20ac</small>');
const showEnT = this._c.show_energy_values !== false;
set('tkSavedU', (showEnT && yT) ? this._en(yT.savedE, 1) : '');
set('tkFeedU', (showEnT && yT) ? this._en(yT.feedE, 1) : '');
const perDay = days > 0 ? sum / days : 0, rate = perDay * 365.25, rest = Math.max(0, cost - sum);
set('tkRate', rate > 0 ? f(rate, 0) + '<small>\u20ac/Jahr</small>' : '\u2013');
set('tkRest', rest > 0 ? f(rest, 2) + '<small>\u20ac</small>' : f(0, 2) + '<small>\u20ac</small>');
const MON = Array.from({ length: 12 }, (_, i) => { const t = new Intl.DateTimeFormat(this._loc(), { month: 'long' }).format(new Date(2024, i, 1)); return t.charAt(0).toUpperCase() + t.slice(1); });
let am = '\u2013';
if (cost > 0 && sum >= cost) am = 'erreicht';
else if (perDay > 0) { const t = new Date(Date.now() + rest / perDay * 864e5); am = MON[t.getMonth()] + ' ' + t.getFullYear(); }
set('tkAmort', am);
const txt = (id, s) => set(id, s ? escapeHTML(s) : '\u2013');
txt('ttModel', ss(c.inverter_model_entity));
txt('ttSerial', ss(c.inverter_serial_entity));
txt('ttType', ss(c.battery_type_entity).toUpperCase());
set('ttLimit', n(c.feed_limit_entity) > 0 ? f(n(c.feed_limit_entity), 0) + '<small>%</small>' : '\u2013');
txt('ttPms', ss(c.pms_version_entity));
txt('ttBuild', ss(c.pms_build_entity));
txt('ttPcs', ss(c.pcs_version_entity));
txt('ttBms', ss(c.bms_version_entity));
}
_pills(boxId, entId, opts, cur, labels) {
const R = this.shadowRoot, box = R.getElementById(boxId); if (!box || !entId) return;
const key = '_sg_' + boxId, sig = (opts || []).join(',') + '|' + cur;
if (this[key] === sig) return;
this[key] = sig;
box.innerHTML = (opts || []).map(o => '<button data-v="' + escapeHTML(o) + '"' + (o === cur ? ' class="on"' : '') + '>' + escapeHTML(labels[o] || o) + '</button>').join('');
box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
const onB = box.querySelector('button.on');
if (boxId === 'bkp' && onB && onB !== b && !confirm('Backup-Modus auf „' + (labels[b.dataset.v] || b.dataset.v) + '“ stellen?')) return;
box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
this._h.callService('select', 'select_option', { entity_id: entId, option: b.dataset.v });
}));
}
_escale(id) {
const s = this._h && this._h.states && this._h.states[id];
const u = s && s.attributes && s.attributes.unit_of_measurement;
const x = typeof u === 'string' ? u.trim().toLowerCase() : '';
if (x === 'wh') return 0.001;
if (x === 'mwh') return 1000;
if (x === 'gwh') return 1e6;
if (x === 'kj') return 1 / 3600;
if (x === 'mj') return 1 / 3.6;
return 1;
}
_hourSplits(rh, pvIds, y) {
const buckets = new Map();
const add = (id, kind) => {
if (!id) return;
const rows = rh && rh[id]; if (!rows || !rows.length) return;
const sc = this._escale(id);
for (const x of rows) {
const t = +new Date(x.start); if (!isFinite(t)) continue;
let o = buckets.get(t);
if (!o) { o = { pv: 0, buy: 0, sell: 0, charge: 0, discharge: 0 }; buckets.set(t, o); }
o[kind] += (x && isFinite(x.change) ? x.change : 0) * sc;
}
};
(pvIds || []).forEach(id => add(id, 'pv'));
add(y && y.buy, 'buy'); add(y && y.sell, 'sell'); add(y && y.charge, 'charge'); add(y && y.discharge, 'discharge');
const out = [];
for (const [t, o] of buckets) {
const flow = allocateLoad(o.pv, o.buy, o.sell, o.charge, o.discharge);
const { pv: pvDirect, grid: gridDirect, pvCharge, gridCharge } = flow;
out.push({ t: t, pv: o.pv, buy: o.buy, sell: o.sell, charge: o.charge, discharge: o.discharge, pvCharge: pvCharge, gridCharge: gridCharge, pvDirect: pvDirect, gridDirect: gridDirect });
}
return out;
}
_dayKey(d) {
const x = d || new Date();
return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}
_dayRollover() {
const c = this._c, h = this._h;
if (!c || !h || !c.year) return false;
const dk = this._dayKey();
if (!this._dk) { this._dk = dk; return false; }
if (this._dk === dk) return false;
this._dk = dk; this._dmd = null; this._dmm = null; this._Y = null; this._ySeq = (this._ySeq || 0) + 1; this._yearBusy = false; this._yl = 0;
if (!this.isConnected || !this._seen) return true;
this._today(true);
if (this._Y || (this._sec || 'ring') === 'ring') this._year(this._yqk !== false);
return true;
}
_tSched(ms) {
if (this._tTimer) { clearTimeout(this._tTimer); this._tTimer = 0; }
this._tTimer = setTimeout(() => {
this._tTimer = 0;
if (!this.isConnected || !this._c || !this._h) return;
if (this._dayRollover()) return;
this._today(true);
 if ((this._mode === 'year' || this._mode === 'month') && this._vis !== false && !document.hidden && (!this._yl || Date.now() - this._yl > 900000)) this._year(true);
}, ms);
}
_today(force) {
const c = this._c, h = this._h, y = c && c.year;
if (!c || !h || !y) return Promise.resolve();
const now = new Date(), dk = this._dayKey(now);
const pvIds = Array.isArray(y.pv) ? y.pv : (y.pv ? [y.pv] : []);
const ids = [...pvIds, y.buy, y.sell, y.charge, y.discharge].filter(Boolean);
if (!ids.length) return Promise.resolve();
const sk = ids.join('|') + '|' + dk;
if (!force) {
if (this._tP && this._tK === sk) return this._tP;
if (this._tK === sk && this._tT && Date.now() - this._tT < 20000) return Promise.resolve();
}
const seq = (this._tSeq = (this._tSeq || 0) + 1);
this._tK = sk;
const p = Promise.resolve().then(() => h.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: 'day', types: ['change'] })).then(async r => {
if (seq !== this._tSeq || this._c !== c) return;
const g = id => { if (!id) return 0; const rows = r && r[id]; if (!rows || !rows.some(x => x && Number.isFinite(x.change))) return null; return rows.reduce((a, x) => a + (x && Number.isFinite(x.change) ? x.change : 0), 0) * this._escale(id); };
if (ids.some(id => g(id) === null)) { this._tP = null; this._tT = 0; this._tK = ''; this._tSched(60000); return; }
const pv = pvIds.reduce((a, id) => a + g(id), 0), buy = g(y.buy), sell = g(y.sell), charge = g(y.charge), dis = g(y.discharge);
const fresh = { pv, grid: buy, feed: sell, batt_charge: charge, batt_discharge: dis, load: Math.max(0, pv + buy + dis - sell - charge) };
if (charge > 0.05) {
 try {
  const hours = await h.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: 'hour', types: ['change'] });
  if (seq !== this._tSeq || this._c !== c) return;
  const hs = this._hourSplits(hours, pvIds, y), total = k => hs.reduce((a, x) => a + (x[k] || 0), 0);
  const close = (k, v) => Math.abs(total(k) - v) <= Math.max(0.5, Math.abs(v) * 0.05);
  if (hs.length && close('pv', pv) && close('buy', buy) && close('sell', sell) && close('charge', charge) && close('discharge', dis)) {
   fresh.pvCharge = total('pvCharge'); fresh.gridCharge = total('gridCharge'); fresh.pvDirect = total('pvDirect'); fresh.gridDirect = total('gridDirect');
  }
 } catch (e) { /* Aggregate fallback remains energy-conserving. */ }
}
if (seq !== this._tSeq || this._c !== c) return;
this._dmd = fresh;
this._tT = Date.now(); this._tDk = dk; this._tP = null;
try { if (this.isConnected && !this._invalid) { this._read(); this._ui(); if ((this._sec || 'ring') === 'tech') this._tui(); } } catch (e) {}
this._tSched(300000);
}).catch(() => {
if (seq !== this._tSeq) return;
this._tP = null; this._tT = 0; this._tK = '';
this._tSched(60000);
});
this._tP = p;
return p;
}
async _year(quick) {
const c = this._c, y = c && c.year, h = this._h;
if (!y || !h || this._yearBusy) return;
const yPv = Array.isArray(y.pv) ? y.pv.filter(Boolean) : (y.pv ? [y.pv] : []);
const ids = [...new Set([...yPv, y.buy, y.sell, y.charge, y.discharge].filter(Boolean))];
if (!ids.length) return;
this._yearBusy = true; this._yl = Date.now(); const seq = (this._ySeq = (this._ySeq || 0) + 1);
try {
const now = new Date(), Y0 = now.getFullYear(), cm = now.getMonth(), s = quick ? new Date(Y0, 0, 1) : new Date(y.start_year || (Y0 - 3), 0, 1);
const dkey = this._dayKey(now);
const key = ids.join('|') + '|' + s.getFullYear() + (quick ? '|q' : '') + '|' + dkey;
let r;
const st = (function () { try { return window.localStorage; } catch (e) { return null; } })();
const sKey = 'pl:y2:' + key;
let cachedY = null;
if (YC && YC.key === key && Date.now() - YC.t < 15 * 60000) r = YC.r;
else if (YCP && YCP.key === key) r = await YCP.p;
else if (st && (cachedY = (function () { try { const o = JSON.parse(st.getItem(sKey) || 'null'); return o && o.t && o.r && Date.now() - o.t < 900000 ? o : null; } catch (e) { return null; } })())) {
 r = cachedY.r; YC = { key: key, r: r, t: cachedY.t };
 if (!quick && Date.now() - cachedY.t > 600000 && !this._yrf) { this._yrf = true; setTimeout(() => { this._yrf = false; if (this.isConnected && this._h && this._c && this._Y) { try { if (st) st.removeItem(sKey); } catch (e) {} this._yl = 0; YC = null; this._year(false); } }, 1200); }
}
else {
const q = (a, b, per) => h.callWS({ type: 'recorder/statistics_during_period', start_time: a.toISOString(), end_time: b.toISOString(), statistic_ids: ids, period: per, types: ['change'] });
const p = (async () => {
const jobs = [q(s, now, 'month')];
for (let yy = s.getFullYear(); yy <= Y0; yy++) jobs.push(q(new Date(yy, cm, 1), yy === Y0 ? now : new Date(yy, cm + 1, 1), 'day'));
const rs = await Promise.all(jobs), out = {};
ids.forEach(id => { let a = (rs[0][id] || []).filter(x => new Date(x.start).getMonth() !== cm); for (let k = 1; k < rs.length; k++) a = a.concat(rs[k][id] || []); out[id] = a; });
return out;
})();
YCP = { key: key, p: p };
try { r = await p; } finally { YCP = null; }
YC = { key: key, r: r, t: Date.now() };
try { if (st) { st.setItem(sKey, JSON.stringify({ t: Date.now(), r: r })); for (let i = st.length - 1; i >= 0; i--) { const k2 = st.key(i); if (k2 && k2.indexOf('pl:y2:') === 0 && k2 !== sKey) { const o2 = JSON.parse(st.getItem(k2) || 'null'); if (!o2 || !o2.t || Date.now() - o2.t > 86400000) st.removeItem(k2); } } } } catch (e) {}
}
if (seq !== this._ySeq || this._c !== c) return;
const days = {};
const dmD = { pv: 0, buy: 0, sell: 0, charge: 0, discharge: 0 }, dmM = { pv: 0, buy: 0, sell: 0, charge: 0, discharge: 0 };
const coveredYear = new Set(), coveredMonth = new Set(), coveredDay = new Set();
ids.forEach(id => (r[id] || []).forEach(x => {
 if (!x || !Number.isFinite(x.change)) return;
 const dt = new Date(x.start); if (!Number.isFinite(+dt)) return;
 (days[x.start] = days[x.start] || {})[id] = x.change * this._escale(id);
 if (dt.getFullYear() === Y0) { coveredYear.add(id); if (dt.getMonth() === cm) { coveredMonth.add(id); if (dt.getDate() === now.getDate()) coveredDay.add(id); } }
}));
const Y = now.getFullYear(), md = now.getMonth() * 100 + now.getDate();
const out = {};
MET.forEach(m => { out[m.k] = { m2: new Array(12).fill(0), ytd: 0, yr: {} }; });
out.__chg = 0; out.__dis = 0; out.__totalChg = 0; out.__totalDis = 0; out.__hasCurrent = ids.every(id => coveredYear.has(id));
out.__flow = { pv: 0, battery: 0, grid: 0, gridCharge: 0 }; out.__totalFlow = { ...out.__flow };
const addFlow = (target, flow) => Object.keys(target).forEach(k => { target[k] += flow[k] || 0; });
Object.keys(days).forEach(k => {
const dt = new Date(isNaN(+k) ? k : +k), o = days[k], g = id => o[id] || 0;
const pv = yPv.reduce((a, id) => a + g(id), 0), buy = g(y.buy), sell = g(y.sell);
const load = Math.max(0, pv + buy + g(y.discharge) - sell - g(y.charge));
const v = { pv, load, buy, sell }, mo = dt.getMonth(), cur = dt.getFullYear() === Y, dmd = mo * 100 + dt.getDate();
if (cur && mo === cm) { const _ch = g(y.charge), _di = g(y.discharge); const add = o => { o.pv += pv; o.buy += buy; o.sell += sell; o.charge += _ch; o.discharge += _di; }; add(dmM); if (dt.getDate() === now.getDate()) add(dmD); }
const flow = allocateLoad(pv, buy, sell, g(y.charge), g(y.discharge));
if (cur && dmd <= md) { out.__chg += g(y.charge); out.__dis += g(y.discharge); addFlow(out.__flow, flow); }
out.__totalChg += g(y.charge); out.__totalDis += g(y.discharge); addFlow(out.__totalFlow, flow);
MET.forEach(m => {
const q = out[m.k], x = v[m.k];
if (cur) { q.m2[mo] += x; if (dmd <= md) q.ytd += x; }
else { const yy = dt.getFullYear(), Z = q.yr[yy] || (q.yr[yy] = { m: new Array(12).fill(0), ytd: 0, rem: 0, first: mo }); Z.m[mo] += x; if (dmd <= md) Z.ytd += x; else Z.rem += x; if (mo < Z.first) Z.first = mo; }
});
});
const dmd0 = { pv: dmD.pv, grid: dmD.buy, feed: dmD.sell, batt_charge: dmD.charge, batt_discharge: dmD.discharge, load: Math.max(0, dmD.pv + dmD.buy + dmD.discharge - dmD.sell - dmD.charge) };
if (ids.every(id => coveredDay.has(id)) && (!this._dmd || this._tDk !== dkey)) { this._dmd = dmd0; this._tDk = dkey; }
this._dmm = ids.every(id => coveredMonth.has(id)) ? { pv: dmM.pv, grid: dmM.buy, feed: dmM.sell, batt_charge: dmM.charge, batt_discharge: dmM.discharge, load: Math.max(0, dmM.pv + dmM.buy + dmM.discharge - dmM.sell - dmM.charge) } : null;
if (this._dmm && dmM.charge > 0.05) {
try {
const rh = await h.callWS({ type: 'recorder/statistics_during_period', start_time: new Date(Y, cm, 1).toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: 'hour', types: ['change'] });
if (seq !== this._ySeq || this._c !== c) return;
const hs = this._hourSplits(rh, yPv, y);
if (hs.length) {
const sumK = k => hs.reduce((a, x) => a + (x[k] || 0), 0);
const close = (a, b) => Math.abs(a - b) <= Math.max(0.5, Math.abs(b) * 0.05);
if (close(sumK('pv'), dmM.pv) && close(sumK('buy'), dmM.buy) && close(sumK('sell'), dmM.sell) && close(sumK('charge'), dmM.charge) && close(sumK('discharge'), dmM.discharge)) {
const sg = k => sumK(k);
this._dmm.pvDirect = sg('pvDirect'); this._dmm.gridDirect = sg('gridDirect'); this._dmm.gridCharge = sg('gridCharge'); this._dmm.pvCharge = sg('pvCharge');
const td = new Date(), ty = td.getFullYear(), tm = td.getMonth(), tday = td.getDate();
const hsD = hs.filter(x => { const dd = new Date(x.t); return dd.getFullYear() === ty && dd.getMonth() === tm && dd.getDate() === tday; });
if (hsD.length && this._dmd) {
const sumD = k => hsD.reduce((a, x) => a + (x[k] || 0), 0);
this._dmd.pvDirect = sumD('pvDirect'); this._dmd.gridDirect = sumD('gridDirect'); this._dmd.gridCharge = sumD('gridCharge'); this._dmd.pvCharge = sumD('pvCharge');
}
}
}
} catch (e) {}
}
this._refMonth = Math.max(1, ...out.pv.m2, ...Object.keys(out.pv.yr).flatMap(y2 => out.pv.yr[y2].m));
this._refYear = Math.max(1, out.pv.m2.reduce((a, b) => a + b, 0), ...Object.keys(out.pv.yr).map(y2 => out.pv.yr[y2].m.reduce((a, b) => a + b, 0)));
let _dmx = 0; Object.keys(days).forEach(k => { const dt = new Date(isNaN(+k) ? k : +k); if (dt.getMonth() !== cm) return; const o = days[k]; const pvD = yPv.reduce((a, id) => a + (o[id] || 0), 0); if (pvD > _dmx) _dmx = pvD; });
this._refDay = Math.max(1, _dmx, dmD.pv);
if (seq !== this._ySeq || this._c !== c) return;
this._Y = out; this._yy = Y; this._yqk = !!quick;
setTimeout(() => { if (seq === this._ySeq && this._c === c && this.isConnected && !this._invalid) { this._read(); this._ui(); if ((this._sec || 'ring') === 'tech') this._tui(); } }, 0);
const yrs0 = Object.keys(out.pv.yr).map(Number).filter(z => z < Y).sort();
if (this._cy === undefined || yrs0.indexOf(this._cy) < 0) this._cy = yrs0.indexOf(Y - 1) >= 0 ? Y - 1 : (yrs0.length ? yrs0[yrs0.length - 1] : Y - 1);
this._yui();
} catch (e) { if (seq !== this._ySeq || this._c !== c) return; if (!this._Y) { const R = this.shadowRoot, ysE = R && R.getElementById('ys'), ybE = R && R.getElementById('yb'); if (ysE) ysE.innerHTML = '<div class="st" style="grid-column:1/-1"><div class="l">JAHRESVERGLEICH</div><div class="v" style="font-size:14px;font-weight:500;color:var(--secondary-text-color)">' + T('Daten konnten nicht geladen werden') + '</div></div>'; if (ybE) { ybE.removeAttribute('aria-busy'); ybE.innerHTML = ''; } const ylE = R && R.getElementById('yl'); if (ylE) ylE.textContent = T('Daten konnten nicht geladen werden'); const yaxE = R && R.getElementById('yax'); if (yaxE) yaxE.innerHTML = ''; const cypE = R && R.getElementById('cyp'); if (cypE) cypE.innerHTML = ''; } }
this._yq = !!quick;
this._yg = 0;
if (seq === this._ySeq) this._yearBusy = false;
}
_yui() {
 const R = this.shadowRoot, Q = this._Y; if (!Q || !R.getElementById('mp')) return;
 const k = this._ym, m = MET.find(x => x.k === k), f = (v, d) => this._f(v, d), Y = this._yy, CY = this._cy || (Y - 1), Q0 = Q[k];
 const yrs = Object.keys(Q.pv.yr).map(Number).filter(z => z < Y).sort();
 const Z = Q0.yr[CY] || { m: new Array(12).fill(0), ytd: 0, rem: 0, first: 0 };
 const q = { m1: Z.m, m2: Q0.m2, ytd: Q0.ytd, ytdL: Z.ytd, remL: Z.rem }, fac = q.ytdL > 0 ? Math.min(1.5, Math.max(0.5, q.ytd / q.ytdL)) : 1;
 q.tot1 = q.ytdL + q.remL; q.exp = q.ytd + q.remL * fac;
 const setH = (el, html) => { if (el && el._plH !== html) { el._plH = html; el.innerHTML = html; } };
 const cyp = R.getElementById('cyp');
 const oldY = cyp.querySelectorAll('button[data-y]');
 const sameY = oldY.length === yrs.length && yrs.every((z, i) => +oldY[i].dataset.y === z);
 if (!sameY) cyp.innerHTML = yrs.map(z => '<button type="button" data-y="' + z + '">' + z + '</button>').join('');
 cyp.querySelectorAll('button[data-y]').forEach(b => {
  const z = +b.dataset.y, on = z === CY, ttl = Q.pv.yr[z].first > 0 ? T('Daten erst ab Monat') + ' ' + (Q.pv.yr[z].first + 1) : T('vollst\u00e4ndig');
  if (b.classList.contains('on') !== on) b.classList.toggle('on', on);
  if (b.title !== ttl) b.title = ttl;
 });
 if (!cyp._plYBound) {
  cyp._plYBound = true;
  cyp.addEventListener('click', e => {
   const b = e.target && e.target.closest ? e.target.closest('button[data-y]') : null; if (!b) return;
   const yv = +b.dataset.y; if (yv === this._cy) return;
   this._cy = yv; this._yui();
  });
 }
 R.querySelectorAll('#mp button').forEach(b => { const on = b.dataset.m === k; if (b.classList.contains('on') !== on) b.classList.toggle('on', on); });
 const yrEl = R.querySelector('.yr'); if (yrEl) { const cl = 'yr ' + k; if (yrEl.className !== cl) yrEl.className = cl; }
 if (this.dataset && this.dataset.tint !== k) this.dataset.tint = k;
 const ylEl = R.getElementById('yl');
 if (ylEl) { const ylTx = CY + ' ' + T('gegen') + ' ' + Y + (Z.first > 0 ? ' (' + T('Daten') + ' ' + CY + ' ' + T('Daten erst ab Monat') + ' ' + (Z.first + 1) + ')' : ''); if (ylEl.textContent !== ylTx) ylEl.textContent = ylTx; }
 const dl = q.ytdL > 0 ? (q.ytd / q.ytdL - 1) * 100 : 0;
 const kw = v => Math.abs(v) >= 1000 ? f(v / 1000, 1) + '<small>MWh</small>' : f(v, 0) + '<small>kWh</small>';
 const dz = q.tot1 > 0 ? (q.exp / q.tot1 - 1) * 100 : 0;
 const cls = v => Math.abs(v) < 0.5 ? 'eq' : ((v > 0) === (m.good > 0) ? 'up' : 'dn');
 const dl2 = (v, lab2) => '<div><b class="' + cls(v) + '">' + (Math.abs(v) < 0.5 ? '\u2013' : (v > 0 ? '+' : '\u2212')) + f(Math.abs(v), 1) + ' %</b><span class="lb">' + lab2 + '</span></div>';
 setH(R.getElementById('ys'),
  '<div class="ycap">' + Y + ' \u00b7 laufend</div>' +
  '<div class="kst"><div class="krow"><span class="l">BIS HEUTE</span><span class="v">' + kw(q.ytd) + '</span></div><div class="cmp">' + (q.ytdL > 0 ? dl2(dl, 'GEGEN\u00dcBER ' + CY) : '') + '</div></div>' +
  '<div class="kst"><div class="krow"><span class="l">ERWARTET</span><span class="v">' + kw(q.exp) + '</span></div><div class="cmp">' + (q.tot1 > 0 ? dl2(dz, 'GEGEN\u00dcBER GESAMTJAHR ' + CY) : '') + '</div></div>' +
  '<div class="ydiv"></div>' +
  '<div class="ycap">' + CY + ' \u00b7 vorjahr</div>' +
  '<div class="kst"><div class="krow"><span class="l">GLEICHER ZEITRAUM</span><span class="v">' + kw(q.ytdL) + '</span></div></div>' +
  '<div class="kst"><div class="krow"><span class="l">GESAMTJAHR</span><span class="v">' + kw(q.tot1) + '</span></div></div>');
 const mo = new Date().getMonth(), mx = Math.max(1, ...q.m1, ...q.m2), lab = 'JFMAMJJASOND';
 const mn = Array.from({ length: 12 }, (_, i) => { try { return new Intl.DateTimeFormat(this._loc(), { month: 'long' }).format(new Date(2020, i, 1)); } catch (e) { return lab[i]; } });
 let b = '', trs = '', tPrev = 0, tCur = 0;
 const specs = [];
 for (let i = 0; i < 12; i++) {
  const v1 = q.m1[i] || 0, v2 = q.m2[i] || 0, a = v1 / mx * 100, c = v2 / mx * 100, has = i <= mo;
  tPrev += v1; tCur += has ? v2 : 0;
  const desc = mn[i] + ': ' + CY + ' ' + f(v1, 0) + ' kWh' + (has ? ', ' + Y + ' ' + f(v2, 0) + ' kWh' : ', ' + Y + ' ' + T('noch keine Daten'));
  const tip = has ? (Y + ': ' + f(v2, 0) + ' kWh \u00b7 ' + CY + ': ' + f(v1, 0) + ' kWh') : (Y + ': ' + T('noch keine Daten') + ' \u00b7 ' + CY + ': ' + f(v1, 0) + ' kWh');
  const h1 = (v1 > 0 ? Math.max(3, a) : 0), h2 = (has && v2 > 0 ? Math.max(3, c) : 0);
  specs.push({ cur: i === mo, h1: h1 + '%', h2: h2 + '%', desc: desc, tip: tip });
  b += '<div class="mg' + (i === mo ? ' cur' : '') + '" style="--i:' + i + '" role="img" tabindex="0" aria-label="' + desc + '" data-tip="' + tip + '"><div class="mb"><i class="p" style="height:' + h1 + '%"></i><i class="c" style="background:' + m.c + ';height:' + h2 + '%"></i></div><span>' + lab[i] + '</span></div>';
  trs += '<tr><td>' + mn[i] + '</td><td>' + f(v1, 0) + ' kWh</td><td>' + (has ? f(v2, 0) + ' kWh' : '\u2013') + '</td></tr>';
 }
 setH(R.getElementById('yax'), '<span>' + f(mx, 0) + '</span><span>' + f(mx / 2, 0) + '</span><span>0 kWh</span>');
 const ybEl = R.getElementById('yb');
 if (ybEl) {
  const ybLabel = T(m.n) + ': ' + T('Monatsvergleich') + ' ' + CY + ' ' + T('und') + ' ' + Y + ', ' + T('Skala 0 bis') + ' ' + f(mx, 0) + ' kWh';
  if (ybEl.hasAttribute('aria-busy')) ybEl.removeAttribute('aria-busy');
  if (ybEl.getAttribute('role') !== 'group') ybEl.setAttribute('role', 'group');
  if (ybEl.getAttribute('aria-label') !== ybLabel) ybEl.setAttribute('aria-label', ybLabel);
  const bars = ybEl.querySelectorAll('.mg');
  if (bars.length !== 12) {
   ybEl.innerHTML = b;
  } else {
   specs.forEach((s, i) => {
    const el = bars[i];
    if (el.classList.contains('cur') !== s.cur) el.classList.toggle('cur', s.cur);
    const p = el.querySelector('.mb .p'), c = el.querySelector('.mb .c');
    if (p && p.style.height !== s.h1) p.style.height = s.h1;
    if (c) {
     if (c.style.height !== s.h2) c.style.height = s.h2;
     if (c._plCol !== m.c) { c._plCol = m.c; c.style.background = m.c; }
    }
    if (el.getAttribute('aria-label') !== s.desc) el.setAttribute('aria-label', s.desc);
    if (el.dataset.tip !== s.tip) el.dataset.tip = s.tip;
   });
  }
  if (this._yTipIdx != null) { const ab = ybEl.querySelectorAll('.mg[data-tip]')[this._yTipIdx]; if (ab) { if (!ab.classList.contains('tipon')) ab.classList.add('tipon'); } else this._yTipIdx = null; }
  if (!ybEl._plTipBound) {
   ybEl._plTipBound = true;
   ybEl.addEventListener('pointerdown', e => { const bar = e.target && e.target.closest ? e.target.closest('.mg[data-tip]') : null; if (!bar) return; const bars2 = Array.from(ybEl.querySelectorAll('.mg[data-tip]')); const idx = bars2.indexOf(bar); ybEl.querySelectorAll('.mg.tipon').forEach(x => { if (x !== bar) x.classList.remove('tipon'); }); bar.classList.add('tipon'); this._yTipIdx = idx; });
  }
  if (!this._yTipDoc) {
   this._yTipDoc = ev => { try { const r = this.shadowRoot; if (!r) return; const path = ev.composedPath ? ev.composedPath() : []; const hit = path.some(n => n && n.classList && n.classList.contains && n.classList.contains('mg')); if (!hit) { r.querySelectorAll('#yb .mg.tipon').forEach(x => x.classList.remove('tipon')); this._yTipIdx = null; } } catch (e) {} };
   document.addEventListener('pointerdown', this._yTipDoc, true);
  }
 }
 setH(R.getElementById('ylg'), '<span><b class="swp"></b>' + CY + ' \u00b7 ' + f(tPrev, 0) + ' kWh</span><span><b style="background:' + m.c + '"></b>' + Y + ' \u00b7 ' + f(tCur, 0) + ' kWh</span><span class="yunit">' + T('Skala') + ' 0\u2013' + f(mx, 0) + ' kWh</span>');
 setH(R.getElementById('ybtb'), '<table><caption>' + T(m.n) + ', ' + T('Monatswerte in kWh') + '</caption><thead><tr><th>' + T('Monat') + '</th><th>' + CY + '</th><th>' + Y + '</th></tr></thead><tbody>' + trs + '</tbody></table>');
}
_ySkeleton() {
 const R = this.shadowRoot; if (!R) return;
 const ysE = R.getElementById('ys');
 if (ysE) ysE.innerHTML = '<div class="ysk" aria-hidden="true"><div class="sk skcap"></div><div class="skrow"><span class="sk"></span><span class="sk"></span></div><div class="skrow"><span class="sk"></span><span class="sk"></span></div><div class="sk skcap"></div><div class="skrow"><span class="sk"></span><span class="sk"></span></div><div class="skrow"><span class="sk"></span><span class="sk"></span></div></div>';
 const ybE = R.getElementById('yb');
 if (ybE) { ybE.setAttribute('aria-busy', 'true'); ybE.innerHTML = '<div class="ysk" style="width:100%;padding:0" aria-hidden="true"><div class="skbars">' + Array.from({ length: 12 }, (_, i) => '<span class="sk" style="height:' + (18 + ((i * 37) % 58)) + '%"></span>').join('') + '</div></div>'; }
 const ylg = R.getElementById('ylg'); if (ylg) ylg.innerHTML = '';
 const yaxE = R.getElementById('yax'); if (yaxE) yaxE.innerHTML = '<span class="sk"></span><span class="sk"></span><span class="sk"></span>';
 const cyp = R.getElementById('cyp'); if (cyp) cyp.innerHTML = '<span class="sk" style="width:58px;height:36px;border-radius:999px;display:inline-block" aria-hidden="true"></span>';
 const yl = R.getElementById('yl'); if (yl) yl.textContent = T('Daten werden geladen \u2026');
}
_effW(tgA) {
const a = tgA || []; let s = 0; for (let i = 0; i < 3; i++) s += a[i] || 0;
if (!(s > 0.001)) return [0, 0, 0];
const MIN = 0.02, wr = [(a[0] || 0) / s, (a[1] || 0) / s, (a[2] || 0) / s], act = [];
let need = 0;
for (let i = 0; i < 3; i++) if ((a[i] || 0) > 0.000001) { act.push(i); if (wr[i] < MIN) { need += MIN - wr[i]; wr[i] = MIN; } }
if (need > 0) {
const donors = act.filter(i => wr[i] > MIN + 1e-9);
const avail = donors.reduce((x, i) => x + wr[i] - MIN, 0);
if (avail > 0) { const take = Math.min(need, avail); donors.forEach(i => { wr[i] -= (wr[i] - MIN) * (take / avail); }); }
}
const tt = wr[0] + wr[1] + wr[2];
return tt > 0.001 ? [wr[0] / tt, wr[1] / tt, wr[2] / tt] : [0, 0, 0];
}
_col(f, w) {
const act = []; let acc = 0;
for (let i = 0; i < 3; i++) { if (w[i] > 0.004) act.push({ i, lo: acc, hi: acc + w[i] }); acc += w[i]; }
if (!act.length) return [120, 135, 165];
let k = act.findIndex(s => f < s.hi); if (k < 0) k = act.length - 1;
return SRC[act[k].i].c;
}
_draw(t) {
const cv = this._cv, G = this._g; if (!cv || !G) return;
const ctx = cv.getContext('2d'), dpr = this._dpr;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, G.W, G.H);
const tg = this._tgt || [0, 0, 0];
const nz = a => { const s = a[0] + a[1] + a[2]; return s > 0.001 ? a.map(x => x / s) : [0, 0, 0]; };
const gr = [120, 135, 165], cw = (ff, ww) => (ww[0] + ww[1] + ww[2] > 0.001) ? this._col(ff, ww) : gr;
const wc = this._wc || (this._wc = [0, 0, 0]);
const rm = !!this._rm;
if (rm) { for (let i = 0; i < 3; i++) wc[i] = tg[i] || 0; this._hold = false; this._fl = null; this._zd = null; this._I = this._inten || 0; this._ph = 0; }
const tr = rm ? null : this._tr;
const dt = rm ? 0 : Math.min(0.1, Math.max(0, (t || 0) - (this._lt === undefined ? (t || 0) : this._lt))); this._lt = t || 0;
const tau = tr ? 0.32 : 0.9;
for (let i = 0; i < 3; i++) {
  if ((tg[i] || 0) <= 0.000001) {
    this._zd = this._zd || [];
    let z = this._zd[i];
    if (!z) z = this._zd[i] = { from: wc[i], u: 0 };
    z.u = Math.min(1, z.u + dt / 0.80);
    wc[i] = z.from * (1 - z.u);
    if (z.u >= 1) wc[i] = 0;
  } else {
    if (this._zd) this._zd[i] = null;
    wc[i] += (tg[i] - wc[i]) * (1 - Math.exp(-dt / tau));
  }
}
if (this._hold) {
  let md = 0; for (let i = 0; i < 3; i++) md = Math.max(md, Math.abs((tg[i] || 0) - wc[i]));
  if (md < 0.006 || Date.now() - (this._holdT || 0) > 3000) { for (let i = 0; i < 3; i++) wc[i] = tg[i] || 0; this._hold = false; }
}
if (this._fl && this._fl.u >= 0.86) { for (let i = 0; i < 3; i++) wc[i] = tg[i] || 0; }
const wS = nz(wc); let p = 0, wF = gr;
const wR = this._effW(this._tgt || []);
const wT = wR;
this._edge(wR);
if (tr) {
if (tr.t0 === null) { tr.t0 = t; tr.dur = Math.max(0.26, 1.2 * 2.8 / 6.2832 * (2.2 - 1.0 * (this._I || 0))); }
p = Math.min(1.12, (t - tr.t0) / (tr.dur || 0.8)); wF = nz(tr.from);
if (p >= 1.12) this._tr = null;
}
const TAU = 6.2832, cx = G.cx, cy = G.cy, Rh = G.Rh, SH = G.SH, tt = rm ? 0 : (t || 0);
this._I = (this._I || 0) + ((this._inten || 0) - (this._I || 0)) * (1 - Math.exp(-dt / 3));
const I = this._I;
const per = 2.4 - 1.2 * I; this._ph = (this._ph || 0) + dt * TAU / per; const ph = this._ph;
const wSz = 0.46 + 0.30 * I, wAl = 0.26 + 0.24 * I;
const rIn = SH * 0.315, gd = (SH * 0.56 - rIn) / 6;
const gld = ctx.createRadialGradient(cx, cy, 0, cx, cy, rIn);
gld.addColorStop(0, 'rgba(150,175,225,.05)'); gld.addColorStop(1, 'rgba(150,175,225,0)');
ctx.fillStyle = gld; ctx.beginPath(); ctx.arc(cx, cy, rIn, 0, TAU); ctx.fill();
for (let k = 0; k < 7; k++) {
const kk = k / 6, r0 = rIn + k * gd;
const wave = Math.pow(0.5 + 0.5 * Math.sin(ph - kk * 2.8), 2.0) * (1 - 0.3 * kk);
const th = kk;
const base = SH * (0.0114 - 0.0026 * kk);
const n = Math.max(10, Math.round(TAU * r0 / (base * 5.2)));
const al0 = (0.58 + 0.32 * (1 - kk)) * (1 - 0.38 * Math.pow(kk, 1.6));
for (let j = 0; j < n; j++) {
const seedKey = k * 4096 + j, seeds = this._particleSeeds || (this._particleSeeds = {});
const seed = seeds[seedKey] || (seeds[seedKey] = [fr(Math.sin(j * 12.9898 + k * 78.233) * 43758.5453), fr(Math.sin(j * 39.3467 + k * 11.135) * 43758.5453)]);
const h1 = seed[0], h2 = seed[1];
const a = (j + (k % 2) * 0.5) / n * TAU - 1.5708;
const f = (((a + 1.5708) / TAU) % 1 + 1) % 1;
let col;
if (this._tr) col = (p > th ? cw(f, wT) : cw(f, wF));
else col = cw(f, wT);
const dk = k * 4096 + j, dcm = this._dc || (this._dc = {}), cur = dcm[dk] || (dcm[dk] = col.slice()), ka = rm ? 1 : 1 - Math.exp(-dt / 0.45);
cur[0] += (col[0] - cur[0]) * ka; cur[1] += (col[1] - cur[1]) * ka; cur[2] += (col[2] - cur[2]) * ka; col = cur;
const shim = 0.5 + 0.5 * Math.cos(2 * a - tt * 0.8 + kk * 0.5);
const sz = Math.max(0.55, base * (1 + wSz * wave) * (1 + 0.10 * shim) * (1 + 0.12 * (h1 - 0.5)));
const al = Math.min(1, al0 * (1 + wAl * wave) * (1 + 0.15 * shim) * (0.94 + 0.06 * Math.sin(tt * 0.7 + h2 * 6.28)));
const lit = Math.min(0.5, wave * 0.5);
const cc = lit > 0.01 ? mix(col, [255, 255, 255], lit * 0.2) : col;
ctx.fillStyle = 'rgba(' + (cc[0] | 0) + ',' + (cc[1] | 0) + ',' + (cc[2] | 0) + ',' + al.toFixed(3) + ')';
ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, sz, 0, TAU); ctx.fill();
}
}
this._batt(t);
const initLab = this._init && !!this._d && (tg[0] + tg[1] + tg[2] > 0.001);
if (initLab) { this._ovl(nz(tg), dt); this._init = false; }
else if (!this._init) this._ovl(wS, dt);
}
_arcGeo(W, H, cx, cy, Rh, nar) {
const svg = this.shadowRoot.getElementById('arcs'); if (!svg) return;
const D = Math.PI / 180;
let Ra = Rh + (nar ? 94 : 138), t1 = 12, t2 = 55;
for (; Ra > Rh + 44; Ra -= 4) {
const sm = Math.min(0.9, (H / 2 - 6) / (Ra + 26)), cm = Math.min(1, (W / 2 - 6) / (Ra + 26));
t2 = Math.min(58, Math.asin(sm) / D); t1 = Math.max(12, Math.acos(cm) / D);
if (t2 - t1 >= 20) break;
}
this._g.Ra = Ra;
const pt = (r, a) => (cx + Math.cos(a * D) * r).toFixed(1) + ' ' + (cy + Math.sin(a * D) * r).toFixed(1);
const arc = (r, a, b) => 'M ' + pt(r, a) + ' A ' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 0 ' + (b > a ? 1 : 0) + ' ' + pt(r, b);
const G = [
{ k: 'k4', fs: -180 + t1, fe: -180 + t2, ts: -180 + t1, te: -180 + t2, top: true },
{ k: 'k3', fs: -t1, fe: -t2, ts: -t2, te: -t1, top: true },
{ k: 'k1', fs: 180 - t1, fe: 180 - t2, ts: 180 - t1, te: 180 - t2, top: false },
{ k: 'k2', fs: t1, fe: t2, ts: t2, te: t1, top: false }
];
let h = '';
G.forEach(g => {
const rt = g.top ? Ra + 12 : Ra + 18;
h += '<g class="ag ' + g.k + '"><path class="agt" d="' + arc(Ra, g.fs, g.fe) + '"/>' +
'<path class="agf" id="agf_' + g.k + '" pathLength="100" d="' + arc(Ra, g.fs, g.fe) + '" stroke-dasharray="0 100"/>' +
(g.k === 'k3' ? '<path class="agw agwo" id="agw_k3" pathLength="100" d="' + arc(Ra, g.fs, g.fe) + '"/><path class="agw agwi" id="agw2_k3" style="stroke:url(#g3c)" pathLength="100" d="' + arc(Ra, g.fs, g.fe) + '"/>' : '') +
'<path id="agp_' + g.k + '" d="' + arc(rt, g.ts, g.te) + '" fill="none" stroke="none"/>' +
'<text><textPath href="#agp_' + g.k + '" startOffset="50%" text-anchor="middle"><tspan class="agl" id="agl_' + g.k + '"></tspan><tspan class="agv" id="agv_' + g.k + '" dx="6"></tspan></textPath></text>' +
(g.k === 'k3' ? '<path id="agp3b" d="' + arc(rt - 32, g.ts - 18, g.te + 18) + '" fill="none" stroke="none"/><text class="agtm"><textPath href="#agp3b" startOffset="50%" text-anchor="middle"><tspan id="agl3b"></tspan></textPath></text>' : '') + '</g>';
});
svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.innerHTML = h; const g3s = G.find(q => q.k === 'k3'); if (g3s) { const NSy = 'http://www.w3.org/2000/svg', Dg = Math.PI / 180; const df = document.createElementNS(NSy, 'defs'); const mkG = (id, c0, c1, rev) => { const g = document.createElementNS(NSy, 'linearGradient'); g.setAttribute('id', id); g.setAttribute('gradientUnits', 'userSpaceOnUse'); g.setAttribute('x1', (cx + Math.cos((rev ? g3s.fe : g3s.fs) * Dg) * Ra).toFixed(1)); g.setAttribute('y1', (cy + Math.sin((rev ? g3s.fe : g3s.fs) * Dg) * Ra).toFixed(1)); g.setAttribute('x2', (cx + Math.cos((rev ? g3s.fs : g3s.fe) * Dg) * Ra).toFixed(1)); g.setAttribute('y2', (cy + Math.sin((rev ? g3s.fs : g3s.fe) * Dg) * Ra).toFixed(1)); [c0, c1].forEach((c, ix) => { const st = document.createElementNS(NSy, 'stop'); st.setAttribute('offset', ix ? '1' : '0'); st.setAttribute('stop-color', c); g.appendChild(st); }); df.appendChild(g); }; const tkg = this._hex || { batt: '#26a69a', bad: '#f87171' }; mkG('g3c', tkg.batt, this._plTheme === 'light' ? '#5eead4' : '#a8f7ec'); mkG('g3r', this._plTheme === 'light' ? '#fca5a5' : '#ffb0aa', tkg.bad, true); svg.insertBefore(df, svg.firstChild); const bmid = (g3s.fs + g3s.fe) / 2, ba = bmid * Dg, br = Ra; const bEl = document.createElementNS(NSy, 'path'); bEl.setAttribute('class', 'agb'); bEl.setAttribute('id', 'agb_k3'); bEl.setAttribute('transform', 'translate(' + (cx + Math.cos(ba) * br).toFixed(1) + ' ' + (cy + Math.sin(ba) * br).toFixed(1) + ') rotate(' + (bmid + 90).toFixed(0) + ') scale(1.4)'); bEl.setAttribute('d', 'M 0 -5.6 L -3.2 0.6 L -0.3 0.6 L -1.3 5.6 L 3.2 -0.6 L 0.3 -0.6 Z'); (svg.querySelector('g.k3') || svg).appendChild(bEl); }
this._ag = { G, Ra, W, arc, cx, cy, D }; this._ap3 = -1;
this._arcs();
}
_arcs() {
const R = this.shadowRoot, A = this._ag, d = this._d; if (!A || !d || !R) return;
const c = this._c, mode = this._mode, nar = this._nar;
const txt = id => { const e = R.getElementById(id); return e ? e.innerHTML.replace(/<small>/g, '\u2009').replace(/<[^>]+>/g, '') : ''; };
const maxP = this._mp || 1000;
let pvp;
if (mode === 'live') pvp = Math.max(0, d.pv) / maxP;
else if (mode === 'month') pvp = d.mPv / (c.ref_month || this._refMonth || d.mPv || 1);
else if (mode === 'year') pvp = d.yPv / (c.ref_year || this._refYear || d.yPv || 1);
else pvp = d.pvDay / (c.ref_day || this._refDay || d.pvDay || 1);
const kp = this._kp || { aut: 0, slf: 0 };
const V = {
k4: { l: 'PV', v: txt('k4'), p: pvp, col: 'var(--pl-pv)' },
k3: (() => { const sr = Math.min(100, Math.max(0, d.soc || 0)), sd = sr > 0 ? Math.max(1, Math.round(sr)) : 0; return { l: nar ? 'BATT.' : 'BATTERIE', v: txt('k3'), p: sd / 100, col: this._pcol(sd) }; })(),
k1: { l: 'AUTARKIE', v: txt('k1'), p: kp.aut / 100, col: this._pcol(kp.aut) },
k2: { l: nar ? 'SELBSTVERBR.' : 'SELBSTVERBRAUCH', v: txt('k2'), p: kp.slf / 100, col: this._pcol(kp.slf) }
};
A.G.forEach(g => {
const q = V[g.k], p = Math.max(0, Math.min(1, q.p || 0));
const f = R.getElementById('agf_' + g.k), l = R.getElementById('agl_' + g.k), v = R.getElementById('agv_' + g.k);
if (f) { f.style.strokeDasharray = (p * 100).toFixed(1) + ' 100'; f.style.stroke = q.col; f.style.strokeOpacity = p > 0.004 ? '1' : '0'; }
if (g.k === 'k3') {
const gg = R.querySelector('g.k3'), cg = R.getElementById('agw_k3');
const chg3 = mode === 'live' && (d.C || 0) > 40 && p < 0.985;
const dis3 = mode === 'live' && (d.D || 0) > 40 && (d.C || 0) <= 40 && p > 0.015;
if (cg) { const pk = Math.round(p * 1000) / 1000; if (this._ap3 !== pk + (dis3 ? 'd' : 'c')) { this._ap3 = pk + (dis3 ? 'd' : 'c'); const dd = A.arc(A.Ra, dis3 ? g.fs : g.fs + (g.fe - g.fs) * p, dis3 ? g.fs + (g.fe - g.fs) * p : g.fe); cg.setAttribute('d', dd); const wg = R.getElementById('agw_k3'); if (wg) wg.setAttribute('d', dd); const w2 = R.getElementById('agw2_k3'); if (w2) w2.setAttribute('d', dd); const g3r = R.getElementById('g3r'); if (g3r) { const a4 = (g.fs + (g.fe - g.fs) * p) * A.D; g3r.setAttribute('x1', (A.cx + Math.cos(a4) * A.Ra).toFixed(1)); g3r.setAttribute('y1', (A.cy + Math.sin(a4) * A.Ra).toFixed(1)); } const gr3 = R.getElementById('g3c'); if (gr3) { const a3 = (g.fs + (g.fe - g.fs) * p) * A.D; gr3.setAttribute('x1', (A.cx + Math.cos(a3) * A.Ra).toFixed(1)); gr3.setAttribute('y1', (A.cy + Math.sin(a3) * A.Ra).toFixed(1)); }  } }
if (gg) { gg.classList.toggle('chg', chg3); gg.classList.toggle('dis', dis3); } const w3i = R.getElementById('agw2_k3'); if (w3i) w3i.style.stroke = dis3 ? 'url(#g3r)' : 'url(#g3c)';
const t3 = R.getElementById('agl3b');
if (t3) {
let bt = '';
if (mode === 'live') {
const chg = (d.C || 0) > 40, dis = (d.D || 0) > 40;
const ec = this._etaClock(this._battEta(d.soc || 0, chg ? d.C : (dis ? -d.D : 0)));
bt = ec ? ('bis ' + ec) : '';
t3.style.letterSpacing = '';
} else {
const bChgE = Math.max(0, mode === 'month' ? (d.bChgMon || 0) : (mode === 'year' ? (d.bChgYear || 0) : (d.bChgDay || 0)));
const bDisE = Math.max(0, mode === 'month' ? (d.bDisMon || 0) : (mode === 'year' ? (d.bDisYear || 0) : (d.bDisDay || 0)));
if (bChgE >= 0.05 || bDisE >= 0.05) {
if (mode === 'month') {
const um = Math.max(bChgE, bDisE) >= 1000;
const mn = v => this._f(this._rndMin(Math.max(0, v) / (um ? 1000 : 1), 0), 0);
bt = '\u2191 ' + mn(bChgE) + '  \u2193 ' + mn(bDisE) + ' ' + (um ? 'MWh' : 'kWh');
} else {
const parseE = v => { const h = this._enMode(Math.max(0, v), mode); const m = /^(.*?)<small>(.*?)<\/small>$/.exec(h); return m ? { n: m[1], u: m[2] } : { n: h.replace(/<[^>]+>/g, ''), u: '' }; };
const ce = parseE(bChgE), de = parseE(bDisE);
bt = ce.u && ce.u === de.u ? ('\u2191 ' + ce.n + '  \u2193 ' + de.n + ' ' + ce.u) : ('\u2191 ' + ce.n + (ce.u ? ' ' + ce.u : '') + '  \u2193 ' + de.n + (de.u ? ' ' + de.u : ''));
}
}
t3.style.letterSpacing = '.02em';
}
if (t3.textContent !== bt) t3.textContent = bt;
t3.style.fill = q.col;
const tx3 = t3.closest('text'), p3 = R.getElementById('agp3b');
if (tx3 && p3) {
tx3.removeAttribute('textLength'); tx3.removeAttribute('lengthAdjust');
try { const pl3 = p3.getTotalLength(), tl3 = tx3.getComputedTextLength(); if (tl3 > pl3 - 3) { tx3.setAttribute('textLength', (pl3 - 3).toFixed(1)); tx3.setAttribute('lengthAdjust', 'spacingAndGlyphs'); } } catch (e) {}
}
}
}
if (l) l.textContent = q.l;
if (v) { v.textContent = q.v; v.style.fill = q.col; }
const tx = l && l.closest('text'), pth = R.getElementById('agp_' + g.k);
if (tx && pth) {
tx.removeAttribute('textLength'); tx.removeAttribute('lengthAdjust');
const pl = pth.getTotalLength();
const TH = { k1: [[104, 'AUTARKIE'], [0, 'AUT.']], k2: [[122, 'SELBSTVERBRAUCH'], [0, 'SV']], k3: [[96, 'BATTERIE'], [0, 'BATT.']], k4: [[0, 'PV']] };
const THE = { k1: ['AUTARKIE', 'AUT.'], k2: ['SELBSTVERBRAUCH', 'SV'], k3: ['BATTERIE', 'BATT.'], k4: ['PV'] };
const TEN = { k1: 220, k2: 230, k3: 110, k4: 0 };
const rl = TH[g.k], re = THE[g.k];
if (LANG === 'en' && re) {
  l.textContent = T(re.length === 1 || pl >= TEN[g.k] ? re[0] : re[1]);
} else if (rl) { let pick = rl[rl.length - 1][1]; for (let ri = 0; ri < rl.length; ri++) { if (pl >= rl[ri][0]) { pick = rl[ri][1]; break; } } l.textContent = T(pick); }
if (tx.getComputedTextLength() > pl - 3) { tx.setAttribute('textLength', (pl - 3).toFixed(1)); tx.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
}
});
}
_battEta(soc, p) {
const c = this._c, h = this._h; if (!c) return null;
const P = Math.abs(p || 0); if (P < 60) return null;
const win = !!(c.winter_mode && h && h.states[c.winter_mode] && h.states[c.winter_mode].state === 'on');
const capK = +c.battery_capacity || 0; if (capK <= 0) return null; const cap = capK * (win ? 1 - (+c.winter_reserve || 0) : 1);
const s = Math.min(100, Math.max(0, soc || 0));
const kW = P / 1000;
return ((p > 0 ? 100 - s : s) / 100 * cap) / kW;
}
_etaClock(h) {
if (h === null || !isFinite(h) || h <= 0) return null;
const t = new Date(Math.round((Date.now() + h * 3600e3) / 300000) * 300000);
return ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2);
}
_batt(t) {
const R = this.shadowRoot; if (!R) return;
const el = R.querySelector('.ov.ba .baf'); if (!el) return;
const m = this._bm || 0, soc = this._bsoc || 0, MAXW = 12.8;
let w;
if (this._rm || !m) w = MAXW * soc / 100;
else {
const per = m > 0 ? 2.4 : 2.8;
let p = (t / per) % 1;
p = Math.min(1, Math.max(0, (p - 0.06) / 0.82));
p = p * p * (3 - 2 * p);
w = MAXW * (m > 0 ? p : 1 - p);
}
const s = w.toFixed(2);
if (s !== this._bw) { this._bw = s; el.setAttribute('width', s); }
}
_ovl(w, dt) {
const G = this._g; if (!G || !this.shadowRoot) return;
if (this._rm) { this._fl = null; this._sp = null; this._hold = false; this._off = [0, 0, 0]; }
try { const fdk = this.shadowRoot.querySelector('.kc.kfd'); if (fdk && isFinite(G.cy) && isFinite(G.Ra)) { const fh = fdk.offsetHeight || 30; const ft = Math.max(Math.round(G.cy - G.Ra) + 12, Math.round(fh / 2) + 10), fl = Math.round(G.cx); if (this._fdkP !== ft + '|' + fl) { this._fdkP = ft + '|' + fl; fdk.style.left = fl + 'px'; fdk.style.top = ft + 'px'; fdk.style.transform = 'translate(-50%,-50%)'; fdk.style.textAlign = 'center'; if (G.W) fdk.style.maxWidth = Math.round(G.W * 0.55) + 'px'; } } } catch (e) { }
const fl = this._fl;
if (fl) {
fl.u = Math.min(1, fl.u + (dt || 0.016) / fl.dur);
if (!fl.sw && fl.u >= 0.20) { this._off = [0, 0, 0]; this._oq = [0, 0, 0]; fl.sw = true; this._flSwap(); }
}
const R0 = G.Rh + (this._nar ? 18 : 28), TAU = 6.2832;
const k5e = this.shadowRoot.querySelector('.kc.k5');
if (fl) {
const u = fl.u;
const ease = v => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
const seg = (a, b) => ease((u - a) / (b - a));
const wasLive = this._mfPrev === 'live', toLive = this._mode === 'live';
let k5op = 0, kfdop = 0;
if (wasLive && !toLive) {
k5op = 1 - seg(0.02, 0.34);
kfdop = seg(0.26, 0.58);
if (this._mfK5 && u >= 0.36) this._mfK5 = null;
} else if (!wasLive && toLive) {
kfdop = 1 - seg(0.02, 0.36);
k5op = seg(0.32, 0.74);
if (this._mfFd && u >= 0.38) this._mfFd = null;
} else if (!wasLive && !toLive) {
k5op = 0;
kfdop = u < 0.20 ? 1 - seg(0.02, 0.16) : seg(0.22, 0.44);
} else {
k5op = 1; kfdop = 0;
}
if (k5e) k5e.style.opacity = k5op.toFixed(3);
const fdke = this.shadowRoot.querySelector('.kc.kfd'); if (fdke) fdke.style.opacity = kfdop.toFixed(3);
} else if (k5e && this._mode !== 'live' && (k5e.style.opacity || k5e.style.transition)) { k5e.style.opacity = ''; k5e.style.transition = ''; }
if (!this._ap) this._ap = [];
let acc = 0;
const wt = (() => { const tg = this._tgt; if (!tg) return w; const s = tg[0] + tg[1] + tg[2]; return s > 0.001 ? tg.map(x => x / s) : w; })();
const tW = (() => { const tg = this._tgt; if (!tg) return null; const s = tg[0] + tg[1] + tg[2]; return s > 0.001 ? tg.map(x => x / s) : [0, 0, 0]; })();
const wtE = this._effW(wt);
for (let i = 0; i < 3; i++) {
const el = this.shadowRoot.getElementById('li' + [1, 3, 2][i]); if (!el) continue;
const wi = wtE[i] || 0, mid = acc + wi / 2; acc += wi;
const targetZero = tW ? (tW[i] || 0) <= 0.000001 : false;
const hideB = i === 1 && (this._bShow === false || (this._mode !== 'live' && targetZero && wi < 0.0015));
const hideNow = targetZero ? wi < 0.0015 : false;
el.classList.toggle('z', (i === 1 ? hideB : false) || hideNow);
let a = -1.5708 + mid * TAU;
const txt = el.textContent;
if (!this._ovm) { this._ovm = {}; this._ovt = []; }
if (!this._ovmT) this._ovmT = {};
if (this._ovt[i] !== txt) { this._ovt[i] = txt; const q = el.getBoundingClientRect(); this._ovmT[i] = [q.width, q.height]; if (!this._ovm[i]) this._ovm[i] = [q.width, q.height]; }
const mt = this._ovmT[i] || [60, 18];
if (!this._ovm[i]) this._ovm[i] = [mt[0], mt[1]];
const md = this._ovm[i], mk = 1 - Math.exp(-Math.min(dt || 0.016, 0.05) / 0.14);
if (Math.abs(md[0] - mt[0]) > 0.1 || Math.abs(md[1] - mt[1]) > 0.1) { md[0] += (mt[0] - md[0]) * mk; md[1] += (mt[1] - md[1]) * mk; } else { md[0] = mt[0]; md[1] = mt[1]; }
const bw = md[0] || 60, bh = md[1] || 18;
const pd = this._nar ? 18 : 3, pv = this._nar ? 8 : 3;
const rpAt = aa => R0 + Math.abs(Math.cos(aa)) * bw / 2 + Math.abs(Math.sin(aa)) * bh / 2;
const posAt = aa => [G.cx + Math.cos(aa) * rpAt(aa), G.cy + Math.sin(aa) * rpAt(aa)];
const sz = this._zones();
const hits = (x, y) => {
if (sz && sz.some(q => q && !(q.live && this._mode !== 'live') && x + bw / 2 > q.l && x - bw / 2 < q.r && y + bh / 2 > q.t && y - bh / 2 < q.b)) return true;
const ap = this._apt, om = this._ovm;
for (let j = 0; j < i; j++) {
if (!ap || !ap[j]) continue;
const oel = this.shadowRoot.getElementById('li' + [1, 3, 2][j]);
if (!oel || oel.classList.contains('z') || oel.classList.contains('off')) continue;
const m = (om && om[j]) || [60, 18], ow = m[0] || 60, oh = m[1] || 18;
if (Math.abs(x - ap[j][0]) < (bw + ow) / 2 + 2 && Math.abs(y - ap[j][1]) < (bh + oh) / 2 + 2) return true;
}
return false;
};
if (!this._off) this._off = [0, 0, 0];
if (!this._oq) this._oq = [0, 0, 0];
let off = this._off[i] || 0;
const freeAt = aa => { const q = posAt(aa); return !hits(q[0], q[1]); };
const MAXO = 2.2;
let need = off;
if (!hideB && !hideNow && !freeAt(a)) {
let best = null;
for (let k = 1; k * 0.012 <= MAXO && best === null; k++) {
const st = 0.012 * k, d1 = st, d2 = -st, f1 = freeAt(a + d1), f2 = freeAt(a + d2);
if (f1 && f2) { const left = posAt(a)[0] < G.cx, x1 = posAt(a + d1)[0], x2 = posAt(a + d2)[0]; best = left ? (x1 < x2 ? d1 : d2) : (x1 > x2 ? d1 : d2); }
else if (f1) best = d1; else if (f2) best = d2;
}
if (best !== null) need = best; else need = Math.abs(off) <= MAXO ? off : 0;
} else need = 0;
this._oq[i] = 0;
const koff = (this._fl || this._hold || this._rm) ? 1 : 1 - Math.exp(-Math.min(dt || 0.016, 0.05) / 0.22);
off += (need - off) * koff;
if (Math.abs(off) > MAXO) off = Math.sign(off) * MAXO;
if (Math.abs(off) < 0.001) off = 0;
this._off[i] = off;
const pt0 = posAt(a + off);
let tx = Math.max(bw / 2 - pd, Math.min(G.W - bw / 2 + pd, pt0[0]));
let ty = Math.max(bh / 2 - pv, Math.min(G.H - bh / 2 + pv, pt0[1]));
if (!this._apt) this._apt = [];
if (!this._rp) this._rp = [];
if (!this._rpt) this._rpt = [];
const f = this._fl;
let rp = this._rp[i];
if (f) { rp = null; this._rp[i] = null; }
else if (rp) { rp.u = Math.min(1, rp.u + (dt || 0.016) / 1.05); if (rp.u >= 1) { this._rp[i] = null; rp = null; } }
let px = tx, py = ty, uf = null, ufk = '';
if (f && f.from && f.from[i]) {
if (f.vis && f.vis[i] === false) { px = tx; py = ty; }
else {
const fu = Math.min(1, f.u / 0.94);
if (fu >= 1) { px = tx; py = ty; }
else {
const ef = fu < 0.5 ? 16 * Math.pow(fu, 5) : 1 - Math.pow(-2 * fu + 2, 5) / 2;
const fx = f.from[i][0], fy = f.from[i][1];
const oa = Math.atan2(fy - G.cy, fx - G.cx), orad = Math.hypot(fx - G.cx, fy - G.cy);
let da = (a + off) - oa; da = ((da + Math.PI) % TAU + TAU) % TAU - Math.PI;
const trad = Math.hypot(tx - G.cx, ty - G.cy);
const ang = oa + da * ef, rad = orad + (trad - orad) * ef;
px = G.cx + Math.cos(ang) * rad; py = G.cy + Math.sin(ang) * rad;
}
}
uf = f.u; ufk = 'fl';
}
else if (rp) {
const u = rp.u; let e = 0;
if (u >= 0.58) e = 1; else if (u > 0.30) { const t = (u - 0.30) / 0.28; e = t * t * (3 - 2 * t); }
px = rp.from[0] + (tx - rp.from[0]) * e;
py = rp.from[1] + (ty - rp.from[1]) * e;
uf = u; ufk = 'rp';
}
if (uf === null) {
if (!this._sp) this._sp = [];
if (!this._sp[i]) this._sp[i] = [px, py];
else { const kk = 1 - Math.exp(-Math.min(dt || 0.016, 0.05) / 0.20); this._sp[i][0] += (px - this._sp[i][0]) * kk; this._sp[i][1] += (py - this._sp[i][1]) * kk; px = this._sp[i][0]; py = this._sp[i][1]; }
} else { if (!this._sp) this._sp = []; this._sp[i] = [px, py]; }
px = Math.max(bw / 2 - pd, Math.min(G.W - bw / 2 + pd, px));
py = Math.max(bh / 2 - pv, Math.min(G.H - bh / 2 + pv, py));
const held = !this._fl && (hideB || el.classList.contains('z') || el.classList.contains('off'));
if (!held) el.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) translate(-50%,-50%)';
this._ap[i] = [px, py];
this._apt[i] = [tx, ty];
if (uf !== null) {
const u = uf; let op = 1;
if (ufk === 'rp') {
if (u < 0.30) op = 1 - u / 0.30; else if (u < 0.58) op = 0; else op = (u - 0.58) / 0.30;
} else {
if (f && f.vis) {
if (f.vis[i] === false) { op = u < 0.78 ? 0 : (u - 0.78) / 0.10; el.style.transition = 'opacity .18s ease'; }
else op = 1;
}
else if (u < 0.30) op = 1 - u / 0.30; else if (u < 0.70) op = 0; else op = (u - 0.70) / 0.18;
}
op = Math.max(0, Math.min(1, op)); op = op * op * (3 - 2 * op);
el.style.opacity = (hideB || el.classList.contains('z')) ? '0' : op.toFixed(3);
}
else if (el.style.opacity) el.style.opacity = '';
if (this._zd && this._zd[i] && this._zd[i].u > 0 && !el.classList.contains('z') && !el.classList.contains('off')) {
  const dz = Math.max(0, 1 - this._zd[i].u);
  const cur = parseFloat(el.style.opacity || '1'); const curOp = isNaN(cur) ? 1 : cur;
  el.style.opacity = Math.min(curOp, dz).toFixed(3);
}
}
if (this._mfStatic) {
  if (this._fl) this._stPrev = null;
  else {
    const p = this._ap || [];
    const active = [0, 1, 2].map(i => { const e = this.shadowRoot.getElementById('li' + [1, 3, 2][i]); return !!e && !e.classList.contains('z') && !e.classList.contains('off'); });
    if (this._stPrev) {
      let mv = 0, any = false;
      for (let i = 0; i < 3; i++) {
        const a = this._stPrev[i], b = p[i];
        if (active[i] && a && b) { any = true; mv = Math.max(mv, Math.hypot(b[0] - a[0], b[1] - a[1])); }
      }
      if (!any || mv < 0.5) this._stN++; else this._stN = 0;
    } else this._stN = 0;
    this._stPrev = p.map(q => q ? [q[0], q[1]] : null);
    if (this._stN >= 3 || Date.now() - this._stT > 6000) this._revealStatic();
  }
}
if (this._fl && this._fl.u >= 1) this._flEnd();
}
_h24() {
const nowMs = Date.now();
if (this._hcl && nowMs - this._hcl < (this._h24err ? 60000 : 600000)) return;
const c = this._c; if (!c || !this._h) return;
const sids = (c.pv_strings || []).map(s => s.entity).filter(Boolean);
const ids = [c.pv, c.grid_import, c.grid_export, c.grid, c.battery, c.battery_in, c.battery_out, ...sids].filter(Boolean);
if (!ids.length) return;
this._hcl = nowMs;
const now = new Date(), st = new Date(now.getTime() - 25 * 3600e3);
this._h.callWS({ type: 'recorder/statistics_during_period', start_time: st.toISOString(), end_time: now.toISOString(), statistic_ids: ids, period: 'hour', types: ['mean'] })
.then(r => { this._h24err = false; this._hc = r; this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt(); }).catch(() => { this._h24err = true; this._drawChart(); this._drawStrings(); this._drawGrid(); this._drawBatt(); });
}
_ser(id) {
if (!id || !this._hc) return [];
const now = Date.now(), t0 = now - 24 * 3600e3;
return (this._hc[id] || []).map(p => [+new Date(p.start), p.mean || 0]).filter(p => p[0] >= t0 - 1800e3);
}
_areaAnimate(cvId) {
 const R = this.shadowRoot; if (!R) return;
 const cv = R.getElementById(cvId); if (!cv) return;
 const box = cv.parentElement; if (!box) return;
 const S = box._plScene; if (!S) return;
 const A = this._areaA || (this._areaA = {});
 if (A[cvId] && A[cvId].raf) { try { cancelAnimationFrame(A[cvId].raf); } catch (e) {} }
 A[cvId] = null;
 const ctx = cv.getContext('2d');
 const draw = p => {
  ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
  ctx.clearRect(0, 0, S.W, S.H);
  ctx.drawImage(S.base, 0, 0, S.W, S.H);
  const wp = S.w * p;
  if (wp > 0.5) {
   ctx.save(); ctx.beginPath(); ctx.rect(S.L, 0, wp, S.H); ctx.clip();
   ctx.drawImage(S.data, 0, 0, S.W, S.H);
   ctx.restore();
  }
 };
 if (plSegReduce() || document.hidden) { draw(1); return; }
 const dur = 1200, t0 = performance.now();
 const ease = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
 const step = ts => {
  const p = Math.min(1, Math.max(0, (ts - t0) / dur));
  draw(ease(p));
  if (p < 1) A[cvId] = { raf: requestAnimationFrame(step) };
  else { A[cvId] = null; draw(1); }
 };
 draw(0);
 A[cvId] = { raf: requestAnimationFrame(step) };
}
_area(cvId, data, title, names) {
 const R = this.shadowRoot, cv = R && R.getElementById(cvId); if (!cv) return;
 const box = cv.parentElement;
 if (this._areaA && this._areaA[cvId] && this._areaA[cvId].raf) { try { cancelAnimationFrame(this._areaA[cvId].raf); } catch (e) {} this._areaA[cvId] = null; }
 delete box._plScene;
 let ov = box.querySelector('.chov'), tip = box.querySelector('.chtip'), msg = box.querySelector('.chmsg');
 if (!ov) { ov = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ov.setAttribute('class', 'chov'); ov.setAttribute('aria-hidden', 'true'); box.appendChild(ov); }
 if (!tip) { tip = document.createElement('div'); tip.className = 'chtip'; tip.setAttribute('role', 'status'); tip.setAttribute('aria-live', 'polite'); box.appendChild(tip); }
 if (!msg) { msg = document.createElement('div'); msg.className = 'chmsg'; box.appendChild(msg); }
 const br = box.getBoundingClientRect(), W = Math.round(br.width), H = Math.round(br.height);
 if (W < 80 || H < 60) return;
 const dpr = window.devicePixelRatio || 1;
 if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
 const mainCtx = cv.getContext('2d'); mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0); mainCtx.clearRect(0, 0, W, H);
 cv.setAttribute('role', 'img'); cv.setAttribute('tabindex', '0');
 const ttl = title || '24-Stunden-Verlauf'; const ttlT = T(ttl);
 data = (data || []).filter(s => s.pts && s.pts.length > 1);
 const sr = box.querySelector('.sr');
 const hideTip = () => { tip.classList.remove('on'); ov.innerHTML = ''; if (this._areaT) this._areaT[cvId] = null; };
 const state = this._areaP || (this._areaP = {});
 if (!data.length) {
  const m = this._h24err ? T('Keine Daten verfügbar') : (!this._hc ? T('Daten werden geladen \u2026') : T('Keine Daten in den letzten 24 Stunden'));
  msg.textContent = m; msg.hidden = false; cv.setAttribute('aria-label', ttlT + ': ' + m); if (sr) sr.innerHTML = ''; delete state[cvId]; hideTip(); return;
 }
 let mx = 0, mn = 0, tMin = Infinity, tMax = -Infinity;
 data.forEach(s => s.pts.forEach(p => { if (p[1] > mx) mx = p[1]; if (p[1] < mn) mn = p[1]; if (p[0] < tMin) tMin = p[0]; if (p[0] > tMax) tMax = p[0]; }));
 if (mx - mn < 1 || !(tMax > tMin)) {
  msg.textContent = T('Keine Messwerte für die letzten 24 Stunden'); msg.hidden = false; cv.setAttribute('aria-label', ttlT + ': ' + T('noch keine Messwerte für die letzten 24 Stunden')); if (sr) sr.innerHTML = ''; delete state[cvId]; hideTip(); return;
 }
 msg.hidden = true; msg.textContent = '';
 const layer = () => { const c = document.createElement('canvas'); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, x]; };
 const [baseCv, baseCtx] = layer(), [dataCv, dataCtx] = layer();
 let ctx = baseCtx;
 const cs = getComputedStyle(this);
 const secTxt = (cs.getPropertyValue('--secondary-text-color') || '').trim() || '#7a7a85';
 const divc = (cs.getPropertyValue('--divider-color') || '').trim() || 'rgba(128,128,128,.28)';
 const loc = this._loc();
 const baseFs = parseFloat(getComputedStyle(document.documentElement).fontSize) || parseFloat(cs.fontSize) || 16;
 const fsp = Math.max(12, Math.round(baseFs * 0.8));
 const Rr = 8, L = Math.max(54, Math.round(fsp * 4.2)), Tp = Math.max(16, Math.round(fsp * 1.3)), B = Math.max(24, Math.round(fsp * 1.8));
 const w = W - L - Rr, h = H - Tp - B;
 const X = t => L + (t - tMin) / (tMax - tMin) * w;
 const Y = v => Tp + (mx - v) / (mx - mn) * h;
 const fmt = v => Math.abs(v) >= 1000 ? this._f(v / 1000, 1) + ' kW' : this._f(v, 0) + ' W';
 ctx.font = fsp + 'px ' + (cs.fontFamily || 'ui-sans-serif,system-ui,sans-serif');
 ctx.lineJoin = 'round'; ctx.lineCap = 'round';
 const yls = [{ v: mx, main: 1 }, { v: 0, dash: 1 }]; if (mn < -1) yls.push({ v: mn, main: 1 });
 let lastLy = -1e9;
 yls.forEach(q => {
  const y = Y(q.v);
  const ly = Math.max(Tp + fsp / 2, Math.min(H - B - fsp / 2, y));
  if (Math.abs(ly - lastLy) < fsp + 2) return;
  lastLy = ly;
  ctx.strokeStyle = q.dash ? 'rgba(128,128,128,.55)' : divc;
  ctx.lineWidth = 1; ctx.setLineDash(q.dash ? [4, 4] : []);
  ctx.beginPath(); ctx.moveTo(L, Math.round(y) + .5); ctx.lineTo(W - Rr, Math.round(y) + .5); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = secTxt; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  ctx.fillText(fmt(q.v), L - 7, ly);
 });
 ctx.fillStyle = secTxt; ctx.textBaseline = 'top';
 const ticks = [];
 const stepT = 6 * 36e5;
 const td0 = new Date(tMin); td0.setMinutes(0, 0, 0); td0.setHours(Math.ceil((td0.getHours() - 0.001) / 6) * 6);
 let tt = td0.getTime();
 if (tt < tMin) tt += stepT;
 for (; tt < tMax - 25 * 6e4; tt += stepT) ticks.push([tt, ('0' + new Date(tt).getHours()).slice(-2) + ':00']);
 const nowLb = T('Jetzt'); ticks.push([tMax, nowLb]);
 let lastTx = -1e9;
 ticks.forEach(q => {
  let x = X(q[0]), al = 'center';
  if (q[1] === nowLb) { al = 'right'; x = W - Rr; }
  else if (x < L + fsp) { al = 'left'; x = L; }
  if (x < lastTx + (al === 'right' ? fsp * 3 : fsp * 2.5)) return;
  if (al === 'center' && x > W - Rr - fsp * 2.8) return;
  ctx.textAlign = al; ctx.fillText(q[1], x, H - B + 4);
  lastTx = al === 'right' ? x : x + (al === 'left' ? fsp * 2 : fsp * 1.2);
 });
 ctx = dataCtx;
 data.forEach((s, si) => {
  const pts = s.pts, col = s.col.join(','), di = si % 3;
  const trace = () => {
   ctx.beginPath();
   pts.forEach((p, k) => {
    const x = X(p[0]), y = Y(p[1]);
    if (!k) ctx.moveTo(x, y);
    else { const x1 = X(pts[k - 1][0]), y1 = Y(pts[k - 1][1]); ctx.quadraticCurveTo(x1, y1, (x1 + x) / 2, (y1 + y) / 2); }
   });
   const lp = pts[pts.length - 1]; ctx.lineTo(X(lp[0]), Y(lp[1]));
  };
  trace();
  const gr = ctx.createLinearGradient(0, Tp, 0, Tp + h);
  gr.addColorStop(0, 'rgba(' + col + ',' + (di === 0 ? '.18' : '.09') + ')');
  gr.addColorStop(.7, 'rgba(' + col + ',.04)');
  gr.addColorStop(1, 'rgba(' + col + ',0)');
  ctx.lineTo(X(pts[pts.length - 1][0]), Y(0)); ctx.lineTo(X(pts[0][0]), Y(0)); ctx.closePath();
  ctx.fillStyle = gr; ctx.fill();
  trace();
  ctx.strokeStyle = 'rgba(' + col + ',.95)'; ctx.lineWidth = 2;
  ctx.stroke();
  const lp = pts[pts.length - 1];
  if (di === 0) { ctx.fillStyle = 'rgb(' + col + ')'; ctx.fillRect(X(lp[0]) - 2.8, Y(lp[1]) - 2.8, 5.6, 5.6); }
  else if (di === 1) { ctx.beginPath(); ctx.arc(X(lp[0]), Y(lp[1]), 2.8, 0, 6.2832); ctx.fillStyle = 'rgb(' + col + ')'; ctx.fill(); }
  else { const x0 = X(lp[0]), y0 = Y(lp[1]); ctx.beginPath(); ctx.moveTo(x0, y0 - 3.6); ctx.lineTo(x0 + 3.6, y0); ctx.lineTo(x0, y0 + 3.6); ctx.lineTo(x0 - 3.6, y0); ctx.closePath(); ctx.fillStyle = 'rgb(' + col + ')'; ctx.fill(); }
 });
 const out = mainCtx;
 out.setTransform(dpr, 0, 0, dpr, 0, 0);
 out.clearRect(0, 0, W, H);
 out.drawImage(baseCv, 0, 0, W, H);
 out.drawImage(dataCv, 0, 0, W, H);
 box._plScene = { base: baseCv, data: dataCv, dpr: dpr, W: W, H: H, L: L, w: w };
 const nm = (names || []).map(x => T(x));
 const parts = data.map((s, i) => {
  const pts = s.pts; let hi = pts[0], lo = pts[0];
  pts.forEach(p => { if (p[1] > hi[1]) hi = p; if (p[1] < lo[1]) lo = p; });
  const last = pts[pts.length - 1];
  const tH = new Date(hi[0]).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
  return (nm[i] || T('Wert')) + ' ' + T('maximal') + ' ' + fmt(hi[1]) + ' ' + T('um') + ' ' + tH + ', ' + T('zuletzt') + ' ' + fmt(last[1]);
 }).join('; ');
 cv.setAttribute('aria-label', ttlT + ', ' + T('letzte 24 Stunden') + ': ' + parts + '. ' + T('Mit den Pfeiltasten Werte abfragen.'));
 const sig = ttl + '|' + data.map(s => s.pts.length + ':' + s.pts[0][0] + ':' + s.pts[s.pts.length - 1][0]).join('|');
 if (sr && box._sig !== sig) {
  box._sig = sig;
  const map = new Map();
  data.forEach((s, i) => s.pts.forEach(p => { const k = Math.round(p[0] / 6e4); const row = map.get(k) || []; row[i] = p[1]; map.set(k, row); }));
  const rows = [...map.entries()].sort((a, b) => a[0] - b[0]).map(([k, row]) => '<tr><td>' + new Date(k * 6e4).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }) + '</td>' + data.map((s, i) => '<td>' + (row[i] === undefined ? '–' : fmt(row[i])) + '</td>').join('') + '</tr>').join('');
  sr.innerHTML = '<table><caption>' + escapeHTML(ttlT) + ', ' + T('letzte 24 Stunden') + '</caption><thead><tr><th>' + T('Zeit') + '</th>' + data.map((s, i) => '<th>' + escapeHTML(nm[i] || (T('Wert') + ' ' + (i + 1))) + '</th>').join('') + '</tr></thead><tbody>' + rows + '</tbody></table>';
 }
 const tset = new Set(); data.forEach(s => s.pts.forEach(p => tset.add(p[0])));
 const P = { box, cv, ov, tip, data, names: nm, title: ttl, W, H, L, Rr, Tp, B, w, h, tMin, tMax, X, Y, fsp, fmt, loc, times: [...tset].sort((a, b) => a - b) };
 state[cvId] = P;
 if (!box._plBound) {
  box._plBound = true; const id = cvId;
  cv.addEventListener('pointerdown', e => this._areaHover(id, e));
  cv.addEventListener('pointermove', e => this._areaHover(id, e));
  cv.addEventListener('pointerleave', e => { if (!e || e.pointerType !== 'touch') this._areaHide(id); });
  cv.addEventListener('pointercancel', () => this._areaHide(id));
  cv.addEventListener('blur', () => this._areaHide(id));
  cv.addEventListener('keydown', e => this._areaKey(id, e));
 }
 hideTip();
 this._chint(box);
}
_chint(box) {
 if (!box) return;
 let s = box.querySelector('.chint');
 if (!s) { s = document.createElement('span'); s.className = 'chint'; box.appendChild(s); }
 const t = T('Pfeiltasten: Werte');
 if (s.textContent !== t) s.textContent = t;
 if (!box._hintBound) {
  box._hintBound = true;
  const on = () => { const c = box.querySelector('.chint'); if (c) { c.classList.add('on'); c.style.opacity = '1'; } };
  const off = () => { const c = box.querySelector('.chint'); if (c) { c.classList.remove('on'); c.style.opacity = ''; } };
  box.addEventListener('keydown', on); box.addEventListener('focusout', off); box.addEventListener('pointerdown', off);
 }
}
_areaSample(P, t) {
 const out = [];
 P.data.forEach((s, si) => {
  let best = null, bd = Infinity;
  for (const p of s.pts) { const d = Math.abs(p[0] - t); if (d < bd) { bd = d; best = p; } }
  if (best && bd <= 40 * 6e4) out.push({ si, name: P.names[si] || (T('Wert') + ' ' + (si + 1)), v: best[1], t: best[0], col: s.col });
 });
 return out;
}
_areaShow(cvId, t) {
 const P = this._areaP && this._areaP[cvId]; if (!P) return;
 this._areaT = this._areaT || {}; this._areaT[cvId] = t;
 const px = P.X(t), rows = this._areaSample(P, t);
 let g = '<line x1="' + px.toFixed(1) + '" y1="' + P.Tp + '" x2="' + px.toFixed(1) + '" y2="' + (P.Tp + P.h) + '" stroke="rgba(128,128,128,.65)" stroke-width="1" stroke-dasharray="3 3"/>';
 rows.forEach(r => {
  const x = P.X(t), y = P.Y(r.v), c = r.col.join(','), di = r.si % 3, sw = 'var(--ha-card-background,#fff)';
  if (di === 0) g += '<rect x="' + (x - 3.5).toFixed(1) + '" y="' + (y - 3.5).toFixed(1) + '" width="7" height="7" fill="rgb(' + c + ')" stroke="' + sw + '" stroke-width="1.5"/>';
  else if (di === 1) g += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4" fill="rgb(' + c + ')" stroke="' + sw + '" stroke-width="2"/>';
  else g += '<path d="M' + x.toFixed(1) + ' ' + (y - 4.5).toFixed(1) + ' L' + (x + 4.5).toFixed(1) + ' ' + y.toFixed(1) + ' L' + x.toFixed(1) + ' ' + (y + 4.5).toFixed(1) + ' L' + (x - 4.5).toFixed(1) + ' ' + y.toFixed(1) + ' Z" fill="rgb(' + c + ')" stroke="' + sw + '" stroke-width="1.5"/>';
 });
 P.ov.setAttribute('viewBox', '0 0 ' + P.W + ' ' + P.H);
 P.ov.innerHTML = g;
 const tl = new Date(t).toLocaleTimeString(P.loc, { hour: '2-digit', minute: '2-digit' });
 P.tip.innerHTML = '<div class="ctt">' + tl + '</div>' + rows.map(r => '<div class="tr"><span>' + escapeHTML(r.name) + '</span><b>' + P.fmt(r.v) + '</b></div>').join('');
 P.tip.classList.add('on');
 const tw = P.tip.offsetWidth, th = P.tip.offsetHeight;
 let left = px + 12; if (left + tw > P.W - 4) left = px - tw - 12; left = Math.max(4, Math.min(P.W - tw - 4, left));
 P.tip.style.left = left + 'px'; P.tip.style.top = '4px';
}
_areaHide(cvId) {
 const P = this._areaP && this._areaP[cvId]; if (!P) return;
 if (P.ov) P.ov.innerHTML = '';
 if (P.tip) P.tip.classList.remove('on');
 if (this._areaT) this._areaT[cvId] = null;
}
_areaHover(cvId, e) {
 const P = this._areaP && this._areaP[cvId]; if (!P || !P.times.length) return;
 const r = P.box.getBoundingClientRect();
 const x = Math.max(P.L, Math.min(P.L + P.w, e.clientX - r.left));
 let best = P.times[0], bd = Infinity;
 for (const t of P.times) { const d = Math.abs(P.X(t) - x); if (d < bd) { bd = d; best = t; } }
 this._areaShow(cvId, best);
}
_areaKey(cvId, e) {
 const P = this._areaP && this._areaP[cvId]; if (!P || !P.times.length) return;
 if (e.key === 'Escape') { this._areaHide(cvId); return; }
 if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
 e.preventDefault();
 const cur = this._areaT && this._areaT[cvId];
 let idx = 0;
 if (e.key === 'Home') idx = 0;
 else if (e.key === 'End') idx = P.times.length - 1;
 else {
  if (cur === null || cur === undefined) { idx = e.key === 'ArrowLeft' ? P.times.length - 1 : 0; }
  else {
   let bi = 0, bd = Infinity;
   for (let i = 0; i < P.times.length; i++) { const d = Math.abs(P.times[i] - cur); if (d < bd) { bd = d; bi = i; } }
   idx = Math.max(0, Math.min(P.times.length - 1, bi + (e.key === 'ArrowRight' ? 1 : -1)));
  }
 }
 this._areaShow(cvId, P.times[idx]);
}

_drawStrings() {
const c = this._c; if (!c) return;
const tk = this._tk || {}; const cols = [tk.s1 || [255, 183, 77], tk.s2 || [255, 167, 38], tk.s3 || [239, 108, 0]];
const strs = c.pv_strings || []; this._area('h24s', strs.map((s, k) => ({ col: cols[k % 3], pts: this._ser(s.entity) })), 'PV-Strings', strs.map((s, k) => (typeof s === 'string' ? ('String ' + (k + 1)) : (s.name || ('String ' + (k + 1))))));
}
_drawGrid() {
 const c = this._c; if (!c) return;
 const gi = this._ser(c.grid_import), ge = this._ser(c.grid_export);
 if (gi.length || ge.length) this._area('h24n', [{ col: (this._tk && this._tk.grid) || [77, 141, 255], pts: gi }, { col: (this._tk && this._tk.ok) || [102, 187, 106], pts: ge }], 'Netzbezug und Einspeisung', ['Netzbezug', 'Einspeisung']);
 else this._area('h24n', [{ col: (this._tk && this._tk.grid) || [77, 141, 255], pts: this._ser(c.grid) }], 'Netzleistung', ['Netz']);
}

_gridPts() {
const c = this._c; if (!c) return [];
const gi = this._ser(c.grid_import), ge = this._ser(c.grid_export);
if (!gi.length && !ge.length) return this._ser(c.grid);
const m = {};
gi.forEach(p => { m[p[0]] = (m[p[0]] || 0) + p[1]; });
ge.forEach(p => { m[p[0]] = (m[p[0]] || 0) - p[1]; });
return Object.keys(m).map(k => [+k, m[k]]).sort((a, b) => a[0] - b[0]);
}
_battPts() {
const c = this._c; if (!c) return [];
const b = this._ser(c.battery);
if (b.length) return b;
const bi = this._ser(c.battery_in), bo = this._ser(c.battery_out);
const m = {};
bo.forEach(p => { m[p[0]] = (m[p[0]] || 0) + p[1]; });
bi.forEach(p => { m[p[0]] = (m[p[0]] || 0) - p[1]; });
return Object.keys(m).map(k => [+k, m[k]]).sort((a, b) => a[0] - b[0]);
}
_pvPts() {
const c = this._c; if (!c) return [];
const direct = this._ser(c.pv);
if (direct.length) return direct;
const m = {};
(c.pv_strings || []).forEach(s => this._ser(typeof s === 'string' ? s : (s && s.entity)).forEach(p => { m[p[0]] = (m[p[0]] || 0) + p[1]; }));
return Object.keys(m).map(k => [+k, m[k]]).sort((a, b) => a[0] - b[0]);
}
_drawBatt() {
const c = this._c; if (!c) return;
this._area('h24b', [{ col: (this._tk && this._tk.batt) || [38, 166, 154], pts: this._battPts() }], 'Batterieleistung', ['Batterie']);
}
_drawChart() {
const c = this._c; if (!c || !this._hc) return;
this._area('h24', [
{ col: (this._tk && this._tk.pvLine) || [255, 167, 38], pts: this._pvPts() },
{ col: (this._tk && this._tk.grid) || [77, 141, 255], pts: this._gridPts() },
{ col: (this._tk && this._tk.batt) || [38, 166, 154], pts: this._battPts() }
], 'Leistungsverlauf', ['Photovoltaik', 'Netz', 'Batterie']);
}
_modeFade(prev) {
const R = this.shadowRoot; if (!R) return;
if (this._rm) { clearTimeout(this._mt); this._mf = false; this._fl = null; this._hold = false; return; }
this._mf = true;
this._mfPrev = prev || this._mode;
this._mfStatic = false;
this._hold = true; this._holdT = Date.now();
this._stT = Date.now(); this._stN = 0; this._stPrev = null;
const wasLive = this._mfPrev === 'live';
const k5el = R.querySelector('.kc.k5'); if (k5el) { k5el.style.transition = 'none'; k5el.style.opacity = wasLive ? '1' : '0'; }
const fdk0 = R.querySelector('.kc.kfd'); if (fdk0) { fdk0.style.transition = 'none'; fdk0.style.opacity = wasLive ? '0' : '1'; }
this._mfOld = [1, 2, 3].map(i => { const e = R.getElementById('lv' + i); return e ? e.innerHTML : ''; });
const bb = R.getElementById('bbt'); this._mfOldB = bb ? bb.style.opacity : '';
const q1 = R.getElementById('k5l'), q2 = R.getElementById('k5'), q3 = R.getElementById('k5s');
this._mfK5 = q1 && q2 && q3 ? [q1.innerHTML, q2.innerHTML, q3.innerHTML] : null;
const rwE = R.getElementById('rw'), f1 = R.getElementById('fdl'), f2 = R.getElementById('fdv');
this._mfFd = (rwE && rwE.classList.contains('nolive') && f1 && f2) ? [f1.innerHTML, f2.innerHTML, f2.style.color || ''] : null;
this._fl = { u: 0, dur: 1.60, from: this._ap ? this._ap.map(q => [q[0], q[1]]) : null, sw: false, vis: [1, 3, 2].map(n => { const e = this.shadowRoot.getElementById('li' + n); return !!e && !e.classList.contains('z') && !e.classList.contains('off'); }) }; this._rp = [];
clearTimeout(this._mt);
this._mt = setTimeout(() => { if (this._mf) { this._mfK5 = null; this._fl = null; this._flSwap(); this._flEnd(); } }, 2200);
}
_mfHold() {
const R = this.shadowRoot; if (!R || (!this._mfOld && !this._mfK5 && !this._mfFd)) return;
if (this._mfOld) [1, 2, 3].forEach(i => { const e = R.getElementById('lv' + i); if (e) e.innerHTML = this._mfOld[i - 1]; });
this._k5Hold();
if (this._mfFd) { const f1 = R.getElementById('fdl'), f2 = R.getElementById('fdv'); if (f1) f1.innerHTML = this._mfFd[0]; if (f2) { f2.innerHTML = this._mfFd[1]; f2.style.color = this._mfFd[2] || ''; } }
const bb = R.getElementById('bbt'); if (bb && this._mfOldB !== undefined) bb.style.opacity = this._mfOldB;
}
_k5Hold() {
if (!this._mfK5) return;
const R = this.shadowRoot; if (!R) return;
['k5l', 'k5', 'k5s'].forEach((id, i) => { const e = R.getElementById(id); if (e) e.innerHTML = this._mfK5[i]; });
}
_flSwap() {
const R = this.shadowRoot; if (!R) return;
if (this._ch) { [1, 2, 3].forEach(i => { delete this._ch['lv' + i]; }); delete this._ch['k5l']; delete this._ch['k5']; delete this._ch['k5s']; delete this._ch['fdl']; delete this._ch['fdv']; }
this._mfOld = null;
if (this._mode === 'live') this._mfK5 = null; else this._mfFd = null;
this._ui();
}
_revealStatic() {
this._mfStatic = false; this._stN = 0; this._stPrev = null;
const R = this.shadowRoot; if (!R) return;
['li1', 'li2', 'li3'].forEach(id => { const e = R.getElementById(id); if (e) e.style.opacity = ''; });
}
_flEnd() {
this._mf = false; this._fl = null; this._mfK5 = null; clearTimeout(this._mt);
if (this._mfStatic) this._revealStatic();
const oR = this.shadowRoot; if (oR) oR.querySelectorAll('.ov').forEach(e => { e.style.transition = ''; });
this._mfFd = null;
const k5 = this.shadowRoot && this.shadowRoot.querySelector('.kc.k5');
const kfd = this.shadowRoot && this.shadowRoot.querySelector('.kc.kfd');
if (k5) { k5.style.transition = 'none'; k5.style.opacity = this._mode === 'live' ? '1' : '0'; }
if (kfd) { kfd.style.transition = 'none'; kfd.style.opacity = this._mode === 'live' ? '0' : '1'; }
}
}
/* ------------------------------------------------------------------
   Visual editor
   ------------------------------------------------------------------ */
const clone = o => JSON.parse(JSON.stringify(o || {}));
const isEmpty = v => v === '' || v === undefined || v === null || (typeof v === 'number' && isNaN(v));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ENT = { entity: {} };
const ENT_SENSOR = { entity: { domain: ['sensor','number','input_number','counter'] } };
const ENT_STAT = { entity: { domain: ['sensor'] } };

/* Build-Zeit-Konstante: 'core' (nur Ring) oder 'extra' (die weiteren Karten) */
const PROFILE = 'core';

/* Kartentyp -> Abschnitt, damit der Editor den richtigen Eintrag vorauswählt */
const TYPE_SECTION = { 'custom:powerloop-card': 'ring', 'custom:rv-energy-card': 'ring' };

/* defaults shown in the editor even when they are not part of the YAML */
const DEFAULTS = { section: 'ring', locale: '', language: '', show_periods: true, show_energy_values: true, bg_spiral: false };

const SECTIONS = PROFILE === 'core'
  ? [{ value: 'ring', label: 'Ring (Live-Übersicht)' }]
  : [
    { value: 'details', label: 'Details (Verlaufsgrafen)' },
    { value: 'money', label: 'Kosten- und Einspeisebilanz' },
    { value: 'year', label: 'Jahresvergleich' },
    { value: 'tech', label: 'Anlage (technische Daten)' },
    { value: 'cons', label: 'Verbraucher (Geräteliste + Grafik)' }
  ];

/* Gruppen, die der reine Ring braucht (Ring nutzt Live-, Tages-, Monats- und Jahreswerte) */
const CORE_IDS = ['general', 'live', 'price', 'day', 'month', 'battery', 'year', 'scale', 'devices', 'strings'];

const ALL_GROUPS = [
  {
    id: 'general', title: 'Allgemein', fields: [
      { k: 'section', label: 'Kartentyp', sel: { select: { mode: 'dropdown', options: SECTIONS } } },
      { k: 'title', label: 'Titel', sel: { text: {} } },
      { k: 'subtitle', label: 'Untertitel', sel: { text: {} } },
      { k: 'locale', label: 'Zahlenformat (Locale)', sel: { text: {} } },
      { k: 'language', label: 'Sprache', sel: { select: { mode: 'dropdown', options: [
        { value: '', label: 'Automatisch (Home-Assistant-Sprache)' },
        { value: 'de', label: 'Deutsch' },
        { value: 'en', label: 'English' }
      ] } } },
      { k: 'show_periods', label: 'Zeitraum-Schalter anzeigen', sel: { boolean: {} } },
      { k: 'show_energy_values', label: 'Energiewerte unter Euro-Beträgen anzeigen', sel: { boolean: {} } },
      { k: 'bg_spiral', label: 'Farbspirale im Hintergrund', sel: { boolean: {} } }
    ]
  },
  {
    id: 'live', title: 'Live-Leistung (W)', fields: [
      { k: 'pv', label: 'PV-Erzeugung (Gesamtleistung)', sel: ENT_SENSOR },
      { k: 'load', label: 'Hausverbrauch', sel: ENT_SENSOR },
      { k: 'grid_import', label: 'Netzbezug (W)', sel: ENT_SENSOR },
      { k: 'grid_export', label: 'Netzeinspeisung (W)', sel: ENT_SENSOR },
      { k: 'grid', label: 'Netzleistung (Vorzeichen, + = Bezug)', sel: ENT_SENSOR },
      { k: 'battery', label: 'Batterieleistung (Vorzeichen, + = entladen)', sel: ENT_SENSOR },
      { k: 'battery_in', label: 'Batterie laden (W)', sel: ENT_SENSOR },
      { k: 'battery_out', label: 'Batterie entladen (W)', sel: ENT_SENSOR },
      { k: 'soc', label: 'Batterie-Ladestand (%)', sel: ENT_SENSOR },
      { k: 'sun', label: 'Sonne', sel: { entity: { domain: ['sun'] } } },
      { k: 'pv_capacity_entity', label: 'PV-Nennleistung (W / kWp)', sel: ENT_SENSOR },
      { k: 'max_power', label: 'Skala Maximalleistung (leer = automatisch)', sel: { number: { min: 500, max: 100000, step: 500, mode: 'box', unit_of_measurement: 'W' } } }
    ]
  },
  {
    id: 'price', title: 'Preise', fields: [
      { k: 'price', label: 'Strompreis', sel: ENT },
      { k: 'feed_in_price', label: 'Einspeisevergütung', sel: ENT }
    ]
  },
  {
    id: 'day', title: 'Tageswerte (kWh) (optional)', obj: 'day', fields: [
      { k: 'pv', label: 'PV-Erzeugung heute', sel: ENT_SENSOR },
      { k: 'load', label: 'Verbrauch heute', sel: ENT_SENSOR },
      { k: 'grid', label: 'Netzbezug heute', sel: ENT_SENSOR },
      { k: 'feed', label: 'Einspeisung heute', sel: ENT_SENSOR },
      { k: 'batt_charge', label: 'Batterieladung heute', sel: ENT_SENSOR },
      { k: 'batt_discharge', label: 'Batterie-Entladung heute', sel: ENT_SENSOR }
    ]
  },
  {
    id: 'month', title: 'Monatswerte (kWh) (optional)', obj: 'month', fields: [
      { k: 'pv', label: 'PV-Erzeugung Monat', sel: ENT_SENSOR },
      { k: 'load', label: 'Verbrauch Monat', sel: ENT_SENSOR },
      { k: 'grid', label: 'Netzbezug Monat', sel: ENT_SENSOR },
      { k: 'feed', label: 'Einspeisung Monat', sel: ENT_SENSOR },
      { k: 'batt_charge', label: 'Batterie-Ladung Monat', sel: ENT_SENSOR },
      { k: 'batt_discharge', label: 'Batterie-Entladung Monat', sel: ENT_SENSOR }
    ]
  },
  {
    id: 'battery', title: 'Batterie & Modi (optional)', fields: [
      { k: 'battery_capacity', label: 'Batteriekapazität', sel: { number: { min: 0, max: 200, step: 0.1, mode: 'box', unit_of_measurement: 'kWh' } } },
      { k: 'battery_status', label: 'Batterie-Status', sel: ENT },
      { k: 'charge_mode', label: 'Lademodus', sel: ENT },
      { k: 'backup_mode', label: 'Backup-Modus', sel: ENT },
      { k: 'winter_mode', label: 'Wintermodus', sel: ENT },
      { k: 'winter_reserve', label: 'Winter-Reserve (0–1)', sel: { number: { min: 0, max: 1, step: 0.05, mode: 'box' } } }
    ]
  },
  {
    id: 'year', title: 'Jahresvergleich (Statistiken)', obj: 'year', fields: [
      { k: 'pv', label: 'PV-Erzeugung – mehrere Statistik-IDs', list: true, addLabel: 'Statistik-ID', sel: ENT_SENSOR },
      { k: 'buy', label: 'Netzbezug', sel: ENT_SENSOR },
      { k: 'sell', label: 'Einspeisung', sel: ENT_SENSOR },
      { k: 'charge', label: 'Batterieladung (kWh-Zähler)', sel: ENT_SENSOR },
      { k: 'discharge', label: 'Batterieentladung (kWh-Zähler)', sel: ENT_SENSOR },
      { k: 'start_year', label: 'Startjahr', sel: { number: { min: 2000, max: 2100, step: 1, mode: 'box' } } }
    ]
  },
  {
    id: 'scale', title: 'Referenzwerte für Skalen (optional)', fields: [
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
    id: 'strings', title: 'PV-Strings (optional)', list: 'pv_strings', itemLabel: 'String', fields: [
      { k: 'name', label: 'Name', sel: { text: {} } },
      { k: 'entity', label: 'Leistungssensor', sel: ENT_SENSOR }
    ]
  },
  {
    id: 'devices', title: PROFILE === 'core' ? 'Hauptverbraucher (optional)' : 'Verbraucher (Kartentyp „Verbraucher“)', list: 'devices', itemLabel: 'Gerät', fields: [
      { k: 'name', label: 'Name', sel: { text: {} } },
      { k: 'entity', label: 'Leistungssensor', sel: ENT_SENSOR },
      { k: 'icon', label: 'Icon', sel: { icon: {} } }
    ]
  }
];

const GROUPS = ALL_GROUPS
  .filter(g=>PROFILE==='extra'||CORE_IDS.indexOf(g.id)>=0)
  .map(g=>{
    if(PROFILE==='extra')return g;
    if(g.id==='general')return {...g,fields:g.fields.filter(f=>f.k!=='section')};
    if(g.id==='devices')return {...g,fields:g.fields.filter(f=>f.k!=='icon')};
    if(g.id==='strings')return {...g,fields:g.fields.map(f=>f.k==='name'?{...f,label:'Bezeichnung (nur Editor)'}:f)};
    if(g.id==='year')return {...g,fields:g.fields.map(f=>f.k==='start_year'?f:{...f,sel:ENT_STAT})};
    return g;
  });

const L = (de, en) => (LANG === 'en' ? en : de);

/* Minimal-Konfiguration aus dem Energie-Dashboard: nur was der Ring live braucht. */
const AUTO_KEYS = ['pv', 'pv_strings', 'load', 'grid', 'grid_import', 'grid_export', 'battery', 'battery_in', 'battery_out', 'soc', 'year', 'price', 'feed_in_price', 'devices', 'day', 'month'];
function miniFromPrefs(prefs) {
  const src = (prefs && prefs.energy_sources) || [];
  const out = {};
  const solar = src.filter(s => s.type === 'solar' && s.stat_rate);
  if (solar.length) out.pv_strings = solar.map((s, i) => ({ name: 'String ' + (i + 1), entity: s.stat_rate }));
  const grid = src.find(s => s.type === 'grid');
  if (grid && grid.stat_rate) out.grid = grid.stat_rate;
  const batt = src.find(s => s.type === 'battery');
  if (batt && batt.stat_rate) out.battery = batt.stat_rate;
  return Object.keys(out).length ? out : null;
}
function isBareConfig(c) {
  c = c || {};
  return AUTO_KEYS.every(k => c[k] === undefined);
}

/* Kurzerklärung je Gruppe – was sie ist und ob sie gebraucht wird. */
const GROUP_HINTS = {
  general: 'Nur Darstellung – Titel, Sprache, Zeitraum-Schalter und Farbspirale im Hintergrund.',
  live: 'PV: <b>ein</b> Gesamtsensor <b>oder</b> die Strings unten. Hausverbrauch: eigener Sensor <b>oder</b> aus PV + Netz berechnet. Netz und Batterie: je <b>ein</b> Sensor mit Vorzeichen <b>oder zwei</b> getrennte.',
  price: 'Wird für Kosten, Ersparnis und Vergütung gebraucht – Zahl oder Entität. Ohne Preis zeigt die Karte keine Kosten an.',
  day: 'Nur nötig, wenn du eigene Tageszähler hast. Sonst kommen die Werte aus den Statistiken.',
  month: 'Nur nötig, wenn du eigene Monatszähler hast. Sonst kommen die Werte aus den Statistiken.',
  battery: 'Kapazität für Ladezeit und Winter-Reserve. Status und Modi gelten nur für die Detailkarte.',
  year: 'Langzeitstatistiken (kWh-Zähler). Daraus berechnet die Karte Tag, Monat, Jahr und die Amortisation. Ein Leistungssensor (W) allein liefert keine Tages- oder Jahreswerte.',
  scale: 'Nur wenn die Balken anders skaliert werden sollen als aus deinen Werten.',
  tech: 'Alles optional – leere Felder werden ausgeblendet.',
  strings: 'Optional: je String ein Leistungssensor. Ohne eigenen PV-Gesamtsensor summiert die Karte die Strings.',
  devices: 'Optional – der Ring zeigt den größten Verbraucher, die Verbraucherkarte alle.'
};

/* Welche Felder eine Karte tatsächlich liest (aus dem Render-Code abgeleitet). */
const SECTION_FIELDS = {
  ring: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_periods', 'show_energy_values', 'bg_spiral'],
    live: ['pv', 'load', 'grid_import', 'grid_export', 'grid', 'battery', 'battery_in', 'battery_out', 'soc', 'sun', 'pv_capacity_entity', 'max_power'],
    price: ['price', 'feed_in_price'],
    day: ['pv', 'load', 'grid', 'feed', 'batt_charge', 'batt_discharge'],
    month: ['pv', 'load', 'grid', 'feed', 'batt_charge', 'batt_discharge'],
    battery: ['battery_capacity', 'winter_mode', 'winter_reserve'],
    year: ['pv', 'buy', 'sell', 'charge', 'discharge'],
    scale: ['ref_day', 'ref_month', 'ref_year'],
    devices: ['*'],
    strings: ['*']
  },
  details: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_energy_values'],
    live: ['pv', 'load', 'grid_import', 'grid_export', 'grid', 'battery', 'battery_in', 'battery_out', 'soc'],
    price: ['price', 'feed_in_price'],
    day: ['pv', 'load', 'grid', 'feed', 'batt_discharge'],
    battery: ['battery_capacity', 'battery_status', 'charge_mode', 'backup_mode'],
    tech: { keys: ['pv_capacity_entity', 'battery_capacity_entity'], title: 'Anlagen-Kennzahlen' },
    year: ['pv', 'buy', 'sell', 'charge', 'discharge'],
    strings: ['*']
  },
  money: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_energy_values'],
    live: ['pv', 'load', 'grid_import', 'grid_export', 'grid', 'battery', 'battery_in', 'battery_out'],
    price: ['price', 'feed_in_price'],
    strings: ['*'],
    day: ['*'],
    month: ['*'],
    year: ['pv', 'buy', 'sell', 'charge', 'discharge', 'start_year']
  },
  year: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_energy_values'],
    year: ['*']
  },
  tech: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_energy_values'],
    price: ['price', 'feed_in_price'],
    tech: ['*']
  },
  cons: {
    general: ['title', 'subtitle', 'locale', 'language', 'show_energy_values'],
    devices: ['*']
  }
};

function groupsFor(sec) {
  const map = SECTION_FIELDS[sec];
  if (!map) return GROUPS;
  return GROUPS
    .filter(g => map[g.id])
    .map(g => {
      const spec = map[g.id];
      const keys = Array.isArray(spec) ? spec : spec.keys;
      const title = Array.isArray(spec) ? null : spec.title;
      if (g.list || keys[0] === '*') return title ? Object.assign({}, g, { title }) : g;
      const out = Object.assign({}, g, { fields: g.fields.filter(f => f.k === 'section' || keys.indexOf(f.k) >= 0) });
      if (title) out.title = title;
      return out;
    })
    .filter(g => !g.fields || g.fields.length);
}

/* Status je Kategorie – zeigt, was schon gesetzt oder berechnet ist. */
function statusItems(c, section) {
  c = c || {};
  const y = c.year || {};
  const strs = Array.isArray(c.pv_strings) ? c.pv_strings.filter(s => (typeof s === 'string' ? s : (s && s.entity))) : [];
  const hasGrid = !!(c.grid || c.grid_import || c.grid_export);
  const hasPv = !!c.pv || strs.length > 0;
  const hasLoad = !!c.load || (hasPv && hasGrid);
  const hasBat = !!(c.battery || c.battery_in || c.battery_out);
  const hasYear = !!(y.pv || y.buy || y.sell || y.charge || y.discharge);
  const devs = Array.isArray(c.devices) ? c.devices.filter(d => (typeof d === 'string' ? d : (d && d.entity))) : [];
  const it = (label, ok, val) => ({ label: label, ok: ok, val: val || '' });
  const map = SECTION_FIELDS[section] || {};
  const out = [];
  if (map.live) {
    out.push(it('PV', hasPv, c.pv ? 'Sensor' : (strs.length ? strs.length + ' Strings' : '')));
    out.push(it(L('Verbrauch', 'Consumption'), hasLoad, c.load ? 'Sensor' : (hasLoad ? L('berechnet', 'calculated') : '')));
    out.push(it(L('Netz', 'Grid'), hasGrid, c.grid ? L('Vorzeichen', 'signed') : (hasGrid ? L('2 Sensoren', '2 sensors') : '')));
    out.push(it(L('Batterie', 'Battery'), hasBat, c.battery ? L('Vorzeichen', 'signed') : (hasBat ? L('2 Sensoren', '2 sensors') : '')));
  }
  if (map.price) out.push(it(L('Preise', 'Prices'), !!c.price, ''));
  if (map.year) out.push(it(L('Jahr', 'Year'), hasYear, hasYear ? L('Statistiken', 'statistics') : ''));
  if (map.devices) out.push(it(L('Geräte', 'Devices'), devs.length > 0, devs.length ? devs.length + '' : ''));
  if (!out.length) out.push(it(L('Konfiguration', 'Configuration'), true, ''));
  return out;
}


const EDITOR_CSS = `:host{display:block;color:var(--primary-text-color);--ed-accent:var(--primary-color,#42698b);--ed-bad:var(--error-color,#b91c1c);--ed-ok:var(--success-color,#15803d);--ed-line:var(--divider-color,#d2d6dc);--ed-surface:var(--card-background-color,#fff);font-family:inherit}
*,*::before,*::after{box-sizing:border-box}
.wrap{display:flex;flex-direction:column;gap:10px;min-width:0}
.intro{display:grid;gap:6px;padding:4px 2px 6px}
.heading{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:600;line-height:1.35}
.heading ha-icon{color:var(--ed-accent);--mdc-icon-size:24px;flex:none}
.hint,.ghint,.subhint,.empty,.help,.impmsg{font-size:13px;line-height:1.45;color:var(--secondary-text-color);overflow-wrap:anywhere}
.st{display:flex;gap:6px;flex-wrap:wrap}
.chip{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--ed-line);border-radius:999px;padding:4px 9px;font-size:12px;line-height:1.35;color:var(--secondary-text-color)}
.chip.ok{color:color-mix(in srgb,var(--primary-text-color) 72%,var(--ed-ok));border-color:color-mix(in srgb,var(--ed-ok) 50%,var(--ed-line))}
.chip.miss{border-color:color-mix(in srgb,var(--ed-accent) 40%,var(--ed-line))}
.grp{border:1px solid var(--ed-line);border-radius:12px;min-width:0;padding:0 12px}
.grp>summary{cursor:pointer;min-height:48px;display:grid;grid-template-columns:20px minmax(0,1fr) auto 16px;align-items:center;column-gap:9px;list-style:none;padding:8px 0;font-weight:600;font-size:14px;line-height:1.32}
.grp>summary::-webkit-details-marker{display:none}
.grp>summary ha-icon{color:var(--secondary-text-color);--mdc-icon-size:20px}
.grp>summary .chevron{--mdc-icon-size:16px;transition:transform .18s ease}
.grp[open]>summary .chevron{transform:rotate(180deg)}
.summary-name{overflow-wrap:anywhere}
.count{font-size:12px;font-weight:400;color:var(--secondary-text-color);text-align:right}
.count.ready{color:color-mix(in srgb,var(--primary-text-color) 72%,var(--ed-ok))}
.body{display:flex;flex-direction:column;gap:12px;border-top:1px solid var(--ed-line);padding:10px 0 12px;min-width:0}
.body ha-form{display:block;min-width:0;width:100%;max-width:100%}
.ghint,.subhint{margin:0}
.subgroup{display:grid;gap:8px;min-width:0}
.subgroup+.subgroup{border-top:1px solid var(--ed-line);padding-top:12px}
.subheading{font-size:14px;font-weight:600;margin:0}
.list{display:grid;gap:8px;min-width:0}
.row{display:grid;gap:6px;border:1px solid var(--ed-line);border-radius:10px;padding:8px 10px;min-width:0}
.rowhead{display:flex;align-items:center;justify-content:space-between;gap:8px}
.rowname{font-size:13px;color:var(--secondary-text-color);min-width:0;overflow-wrap:anywhere}
button{font:inherit;color:var(--primary-text-color);border:1px solid var(--ed-line);border-radius:8px;background:transparent;padding:9px 12px;min-height:44px;cursor:pointer;max-width:100%;line-height:1.35;white-space:normal;overflow-wrap:anywhere}
button:disabled{opacity:.5;cursor:default}
button:hover:not(:disabled){background:color-mix(in srgb,var(--ed-accent) 8%,transparent)}
.del{padding:5px;flex:none;min-width:44px;font-size:13px;color:var(--ed-bad);border:0}
.del ha-icon{--mdc-icon-size:18px}
.add,.impbtn{color:var(--ed-accent);border-color:color-mix(in srgb,var(--ed-accent) 58%,var(--ed-line));font-weight:600;text-align:left;display:flex;align-items:center;gap:7px;justify-content:center}
.rstbtn{color:var(--ed-bad);text-align:left}
.impmsg{min-width:0}
.impmsg.ok{color:var(--ed-ok)}
.implist{display:grid;gap:7px;margin-top:8px}
.implist>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:8px;font-size:12px;color:var(--secondary-text-color)}
.implist code{white-space:normal;overflow-wrap:anywhere;word-break:break-word}
.impnote{margin-top:8px;color:var(--secondary-text-color)}
.fallback,.tariff{display:grid;gap:9px;min-width:0}
.fallback label,.tariff label{display:flex;flex-direction:column;gap:5px;color:var(--secondary-text-color);font-size:13px;min-width:0}
.fallback input:not([type=checkbox]),.fallback select,.tariff select,.tariff input{font:inherit;padding:10px;border:1px solid var(--ed-line);border-radius:8px;background:var(--ed-surface);color:var(--primary-text-color);width:100%;min-width:0;min-height:44px}
.fallback input[type=checkbox]{width:20px;height:20px;margin:0}
.fallback label.check{flex-direction:row;align-items:center;min-height:44px}
.tariff{border:1px solid var(--ed-line);border-radius:10px;padding:10px}
.tariff-title{font-size:14px;font-weight:600;margin:0}
.reset-confirm{display:grid;gap:8px;border:1px solid var(--ed-bad);border-radius:8px;padding:8px}
.reset-confirm[hidden]{display:none}
button:focus-visible,summary:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--ed-accent);outline-offset:2px}
@media (prefers-reduced-motion:reduce){.grp>summary .chevron{transition:none}}
@media (forced-colors:active){button,summary{forced-color-adjust:auto}}
`;
class PowerLoopCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = {};
    this._hass = null;
    this._imp = '';
    this._impOk = false;
    this._open = {};
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {}
  disconnectedCallback() {}

  _l(de, en) { return this.__lang === 'en' ? en : de; }
  _label(key) {
    const labels = {
      'PV-Nennleistung (W / kWp)':'Rated PV power (W / kWp)','Bezeichnung (nur Editor)':'Label (editor only)','Gerät':'Device','Eintrag':'entry','String':'String','Einspeisung':'Export','Sonne':'Sun', 'Batterieladung heute':'Battery charge today', 'Statistik-ID':'Statistic ID',
      'PV-Erzeugung (Gesamtleistung)':'PV generation (total power)',
      'Hausverbrauch':'House consumption', 'Batterie-Ladestand (%)':'Battery state of charge (%)',
      'Netzbezug (W)':'Grid import (W)', 'Netzeinspeisung (W)':'Grid export (W)',
      'Batterie laden (W)':'Battery charging (W)', 'Batterie entladen (W)':'Battery discharging (W)',
      'Name':'Name','Icon':'Icon','Titel':'Title','Untertitel':'Subtitle','Sprache':'Language',
      'Zahlenformat (Locale)':'Number format (locale)', 'Farbspirale im Hintergrund':'Background color spiral',
      'Skala Maximalleistung (leer = automatisch)':'Maximum power scale (blank = automatic)',
      'Winter-Reserve (0–1)':'Winter reserve (0–1)', 'Wintermodus':'Winter mode',
      'Batterie-Entladung heute':'Battery discharge today','Batterie-Ladung Monat':'Battery charged this month',
      'Batterie-Entladung Monat':'Battery discharged this month',
      'Leistungssensor':'Power sensor','Entität':'Entity','PV-Erzeugung – mehrere Statistik-IDs':'PV generation – multiple statistics',
      'Referenz Tag (kWh)':'Daily reference (kWh)','Referenz Monat (kWh)':'Monthly reference (kWh)','Referenz Jahr (kWh)':'Yearly reference (kWh)'
    };
    return this.__lang === 'en' ? (labels[key] || T(key,'en')) : key;
  }

  set hass(h) {
    const first = !this._hass;
    this._hass = h;
    const l = resolveLang(this._config, h);
    const nativeReady = !!customElements.get('ha-form');
    if (!this._built || l !== this.__lang || first || nativeReady !== this._nativeReady) {
      this.__lang = l;
      this._build();
    } else this.shadowRoot.querySelectorAll('ha-form').forEach(f => { f.hass = h; });
  }

  setConfig(c) {
    const next = clone(c);
    // Preserve the actual YAML shape. The ring is selected by card type, not a synthetic field.
    const lang = resolveLang(next, this._hass);
    const same = this._built && this.__lang === lang && JSON.stringify(next) === JSON.stringify(this._config);
    this._config = next;
    this.__lang = lang;
    if (!same) this._build();
  }

  _emit() {
    this._refreshSummary();
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: clone(this._config) }, bubbles: true, composed: true }));
  }

  _form(schema, data, onChange) {
    const lang = this.__lang;
    const schemas = schema.map(s => {
      if (!s.selector || !s.selector.select || !Array.isArray(s.selector.select.options)) return s;
      const options = s.selector.select.options.map(o => Object.assign({}, o, {label:this._label(o.label)}));
      return {...s,selector:{...s.selector,select:{...s.selector.select,options}}};
    });
    const previous = {...data};
    const update = (incoming) => {
      if (!incoming || typeof incoming !== 'object') return;
      const diff = {};
      schemas.forEach(s => {
        if (Object.prototype.hasOwnProperty.call(incoming,s.name)) {
          if (JSON.stringify(incoming[s.name]) !== JSON.stringify(previous[s.name])) diff[s.name] = incoming[s.name];
          previous[s.name] = incoming[s.name];
        } else if (schemas.length===1 && previous[s.name]!==undefined && !Object.keys(incoming).length) {
          diff[s.name]=undefined; previous[s.name]=undefined;
        }
      });
      if (Object.keys(diff).length) onChange(diff);
    };
    if (customElements.get('ha-form')) {
      const f = document.createElement('ha-form');
      f.hass = this._hass;
      f.schema = schemas;
      f.data = data;
      f.computeLabel = s => this._label(s.label || s.name);
      f.addEventListener('value-changed', ev => { ev.stopPropagation(); update(ev.detail && ev.detail.value); });
      return f;
    }
    const box=document.createElement('div');box.className='fallback';
    schemas.forEach(s=>{
      const label=document.createElement('label');
      const sel=s.selector||{};
      label.textContent=this._label(s.label||s.name);
      let input, read;
      if(sel.select){
        input=document.createElement('select');
        sel.select.options.forEach(o=>{const opt=document.createElement('option');opt.value=o.value;opt.textContent=o.label;input.append(opt);});
        input.value=data[s.name]??'';read=()=>input.value;
      }else{
        input=document.createElement('input');
        if(sel.boolean){input.type='checkbox';input.checked=!!data[s.name];label.className='check';read=()=>input.checked;}
        else if(sel.number){input.type='number';if(sel.number.min!==undefined)input.min=sel.number.min;if(sel.number.max!==undefined)input.max=sel.number.max;if(sel.number.step!==undefined)input.step=sel.number.step;input.value=data[s.name]??'';read=()=>input.value===''?undefined:input.valueAsNumber;}
        else{input.type='text';input.value=Array.isArray(data[s.name])?data[s.name].join(', '):data[s.name]??'';read=()=>sel.entity?.multiple?input.value.split(',').map(x=>x.trim()).filter(Boolean):input.value;
          if(sel.entity){
            const domains=Array.isArray(sel.entity.domain)?sel.entity.domain:sel.entity.domain?[sel.entity.domain]:[];
            const id='pl-entities-'+(domains.join('-')||'all');input.placeholder=(domains[0]||'sensor')+'.…';input.setAttribute('list',id);
            if(!this._fallbackLists.has(id)){const list=document.createElement('datalist');list.id=id;for(const [eid,state] of Object.entries(this._hass?.states||{})){if(domains.length&&!domains.includes(eid.split('.')[0]))continue;const option=document.createElement('option');option.value=eid;option.label=state.attributes?.friendly_name||eid;list.append(option);}this._fallbackLists.set(id,list);const rootWrap=this.shadowRoot.querySelector('.wrap');if(rootWrap)rootWrap.append(list);}
          }
        }
      }
      input.addEventListener('change',()=>{if(!input.checkValidity())return;const val=read();if(JSON.stringify(previous[s.name])===JSON.stringify(val))return;previous[s.name]=val;onChange({[s.name]:val});});
      if(sel.boolean)label.prepend(input);else label.append(input);
      box.append(label);
    });
    return box;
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
    const secBefore = this._section();
    const c = clone(this._config);
    const put = (o, k, val) => { if (isEmpty(val)) delete o[k]; else o[k] = val; };
    if (!g.obj) { g.fields.forEach(f => { if (Object.prototype.hasOwnProperty.call(v,f.k)) put(c, f.k, v[f.k]); }); }
    else {
      const o = Object.assign({}, c[g.obj] || {});
      g.fields.forEach(f => { if (Object.prototype.hasOwnProperty.call(v,f.k)) put(o, f.k, v[f.k]); });
      if (Object.keys(o).length) c[g.obj] = o; else delete c[g.obj];
    }
    this._config = c;
    this._emit();
    const lang = resolveLang(this._config,this._hass);
    if (this._section() !== secBefore || lang !== this.__lang) { this.__lang=lang; this._build(); }
  }

  _arr(g, key) {
    const v=this._src(g.obj)[key]; return Array.isArray(v)?v.slice():isEmpty(v)?[]:[v];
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

  _list(g,key,itemFields,addLabel) {
    const box=document.createElement('div');box.className='list';
    const arr=this._arr(g,key),schema=itemFields.map(f=>({name:f.k,label:f.label,selector:f.sel})),single=itemFields.length===1;
    if(!arr.length){const e=document.createElement('div');e.className='empty';e.textContent=this._l('Noch keine Einträge.','No entries yet.');box.append(e);}
    arr.forEach((item,i)=>{
      const row=document.createElement('div');row.className='row';
      const header=document.createElement('div');header.className='rowhead';
      const caption=document.createElement('span');caption.className='rowname';caption.textContent=this._label(addLabel||'Eintrag')+' '+(i+1)+(item?.name?' · '+item.name:'');
      const del=document.createElement('button');del.type='button';del.className='del';del.innerHTML='<ha-icon icon="mdi:close"></ha-icon>';
      del.title=this._l('Eintrag entfernen','Remove entry');del.setAttribute('aria-label',del.title+' '+(i+1));
      del.addEventListener('click',()=>{const list=this._arr(g,key);list.splice(i,1);this._setArr(g,key,list);this._build();this.shadowRoot.querySelector('[data-list="'+key+'"] .add')?.focus();});
      header.append(caption,del);row.append(header);
      const data=item&&typeof item==='object'?{...item}:{[single?itemFields[0].k:'entity']:item};
      const change=diff=>{
        const list=this._arr(g,key);
        if(single){if(Object.prototype.hasOwnProperty.call(diff,itemFields[0].k))list[i]=diff[itemFields[0].k]??'';}
        else {const old=list[i],clean=old&&typeof old==='object'?{...old}:{entity:old};for(const [k,v] of Object.entries(diff)){if(isEmpty(v))delete clean[k];else clean[k]=v;}list[i]=clean;}
        this._setArr(g,key,list);
      };
      if(g.obj==='year'&&key==='pv'&&single)this._sourceField(row,'entity',this._l('PV-Statistik','PV statistic'),data.entity,v=>change({entity:v}),{stat:true});
      else row.append(this._form(schema,data,change));
      box.append(row);
    });
    box.dataset.list=key;
    const add=document.createElement('button');add.type='button';add.className='add';
    const text=this._l((addLabel||'Eintrag')+' hinzufügen','Add '+this._label(addLabel||'entry'));
    add.innerHTML='<ha-icon icon="mdi:plus"></ha-icon>';add.append(document.createTextNode(text));
    add.addEventListener('click',()=>{const list=this._arr(g,key);list.push(single?'':{});this._setArr(g,key,list);this._build();this.shadowRoot.querySelector('[data-list="'+key+'"] .row:last-of-type .del')?.focus();});
    box.append(add);return box;
  }

  async _importEnergy() {
    if (!this._hass) return;
    this._impRan = true;
    const btn = this.shadowRoot.getElementById('pl-imp');
    if (btn) btn.disabled = true;
    let prefs;
    try {
      prefs = await this._hass.callWS({ type: 'energy/get_prefs' });
    } catch (e) {
      this._imp = this._l('Das Energie-Dashboard ist nicht eingerichtet – es wurde nichts übernommen.', 'The Energy dashboard is not set up – nothing was imported.');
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
    const importPrice = gf.entity_energy_price || topGrid.entity_energy_price || null;
    const exportPrice = (gtFlowAll.find(f => f.entity_energy_price) || {}).entity_energy_price
      || topGrid.entity_energy_price_export
      || null;
    const importNum = !importPrice && topGrid.number_energy_price !== null && topGrid.number_energy_price !== undefined
      ? topGrid.number_energy_price : null;
    const exportNum = !exportPrice && topGrid.number_energy_price_export !== null && topGrid.number_energy_price_export !== undefined
      ? topGrid.number_energy_price_export : null;

    const battCharge = (batts.find(b => b.stat_energy_to) || {}).stat_energy_to;
    const battDischarge = (batts.find(b => b.stat_energy_from) || {}).stat_energy_from;
    const topBatt = batts[0] || {};
    const battRate = topBatt.stat_rate || (topBatt.power_config && topBatt.power_config.stat_rate) || null;
    const battSoc = topBatt.stat_soc || null;
    const battCap = topBatt.capacity ? Math.round(topBatt.capacity / 100) / 10 : null;
    const gridRate = topGrid.stat_rate || null;
    const pvStrings = src.filter(s => s.type === 'solar' && s.stat_rate)
      .map((s, i) => ({ name: 'String ' + (i + 1), entity: s.stat_rate }));

    const wanted = [
      ['price', importPrice || importNum, this._l('Strompreis', 'Electricity price')],
      ['feed_in_price', exportPrice || exportNum, this._l('Einspeisevergütung', 'Feed-in tariff')],
      ['grid', gridRate, this._l('Netzleistung', 'Grid power')],
      ['battery', battRate, this._l('Batterieleistung', 'Battery power')],
      ['soc', battSoc, this._l('Batterie-Ladestand', 'Battery level')],
      ['battery_capacity', battCap, this._l('Batteriekapazität', 'Battery capacity')],
      ['pv_strings', pvStrings.length ? pvStrings : null, this._l('PV-Strings', 'PV strings')],
      PROFILE === 'extra' ? ['pv_total_entities', solar.length ? solar.slice() : null, this._l('PV-Gesamterzeugung', 'PV total')] : null,
      ['year.pv', solar.length ? solar.slice() : null, this._l('Jahr · PV', 'Year · PV')],
      ['year.buy', gf.stat_energy_from, this._l('Jahr · Netzbezug', 'Year · grid import')],
      ['year.sell', gt.stat_energy_to, this._l('Jahr · Einspeisung', 'Year · grid export')],
      ['year.charge', battCharge, this._l('Jahr · Batterieladung', 'Year · battery charge')],
      ['year.discharge', battDischarge, this._l('Jahr · Batterieentladung', 'Year · battery discharge')]
    ].filter(Boolean);

    const c = clone(this._config);
    const done = [];
    const removed = [];
    let kept = 0, skipped = 0;
    const map = SECTION_FIELDS[this._section()] || {};
    const keyGroup = {};
    GROUPS.forEach(g => {
      if (g.list) keyGroup[g.list] = g.id;
      (g.fields || []).forEach(f => { if (keyGroup[f.k] === undefined) keyGroup[f.k] = g.id; });
    });
    const allow = path => {
      const parts = path.split('.');
      const key = parts.length > 1 ? parts[1] : path;
      const group = parts.length > 1 ? parts[0] : (keyGroup[path] || path);
      const spec = map[group];
      if (!spec) return false;
      const keys = Array.isArray(spec) ? spec : spec.keys;
      return keys[0] === '*' || keys.indexOf(key) >= 0;
    };
    const marker = (c._energy_import && typeof c._energy_import === 'object') ? c._energy_import : {};
    const nextMark = {};
    const getDeep = (o, path) => path.split('.').reduce((a, k) => (a && typeof a === 'object' && a[k] !== undefined) ? a[k] : undefined, o);
    const putDeep = (o, path, v) => { const p = path.split('.'); let t = o; for (let i = 0; i < p.length - 1; i++) { if (!t[p[i]] || typeof t[p[i]] !== 'object') t[p[i]] = {}; t = t[p[i]]; } t[p[p.length - 1]] = v; };
    const dropDeep = (o, path) => { const p = path.split('.'); let t = o; for (let i = 0; i < p.length - 1; i++) { t = t[p[i]]; if (!t) return; } delete t[p[p.length - 1]]; };
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

    wanted.forEach(([path, val, label]) => {
      if (!allow(path)) { skipped++; return; }
      const cur = getDeep(c, path);
      const prev = marker[path];
      if (!isEmpty(val)) {
        if (isEmpty(cur) || (prev !== undefined && same(cur, prev))) { putDeep(c, path, val); done.push({ label, val }); nextMark[path] = val; }
        else kept++;
      } else if (prev !== undefined && same(cur, prev)) {
        dropDeep(c, path); removed.push(label);
      }
    });

    // devices: prefer the power sensor from the Energy dashboard, fall back to the device registry
    if (allow('devices')) {
      const reg = this._hass.entities || {};
      const pwByDev = {};
      Object.keys(reg).forEach(id => {
        const e = reg[id]; if (!e || !e.device_id) return;
        const st = this._hass.states[id]; if (!st) return;
        const u = st.attributes.unit_of_measurement, dc = st.attributes.device_class;
        if (dc === 'power' || u === 'W' || u === 'kW') (pwByDev[e.device_id] = pwByDev[e.device_id] || []).push(id);
      });
      const seen = {}, offered = [];
      (prefs.device_consumption || []).forEach(d => {
        const stat = d.stat_consumption; if (!stat) return;
        let pick = d.stat_rate || null;
        if (!pick) {
          const e = reg[stat], dev = e && e.device_id; if (!dev) return;
          const cands = (pwByDev[dev] || []).filter(id => id !== stat); if (!cands.length) return;
          pick = cands.find(id => /power$|_power_|leistung/i.test(id)) || cands[0];
        }
        if (pick === stat || seen[pick]) return;
        seen[pick] = 1;
        let nm = (d.name || '').trim();
        if (!nm) { const st = this._hass.states[stat]; nm = st && st.attributes.friendly_name ? String(st.attributes.friendly_name).replace(/\s*(energie|energy|verbrauch|consumption)\s*$/i, '').trim() : stat; }
        offered.push({ name: nm || stat, entity: pick });
      });
      if (offered.length) {
        const prevIds = Array.isArray(marker.devices) ? marker.devices : [];
        const offeredIds = offered.map(d => d.entity);
        const list = (Array.isArray(c.devices) ? c.devices.slice() : []).filter(d => {
          const id = typeof d === 'string' ? d : d.entity;
          if (prevIds.indexOf(id) < 0) return true;
          if (offeredIds.indexOf(id) >= 0) return true;
          removed.push(this._l('Gerät ', 'device ') + id);
          return false;
        });
        offered.forEach(d => { if (!list.some(x => (typeof x === 'string' ? x : x.entity) === d.entity)) { list.push(d); done.push({ label: this._l('Gerät', 'Device'), val: d.name + ' → ' + d.entity }); } });
        c.devices = list;
        nextMark.devices = offeredIds;
      } else if (Array.isArray(marker.devices) && marker.devices.length) {
        const prevIds = marker.devices;
        c.devices = (Array.isArray(c.devices) ? c.devices : []).filter(d => {
          const id = typeof d === 'string' ? d : d.entity;
          if (prevIds.indexOf(id) < 0) return true;
          removed.push(this._l('Gerät ', 'device ') + id);
          return false;
        });
        if (!c.devices.length) delete c.devices;
      }
    }

    if (Object.keys(nextMark).length) c._energy_import = nextMark; else delete c._energy_import;
    if (c.year && typeof c.year === 'object' && !Object.keys(c.year).length) delete c.year;

    const notes = [];
    const hasPvNow = !!c.pv || (Array.isArray(c.pv_strings) && c.pv_strings.length > 0);
    const hasGridNow = !!(c.grid || c.grid_import || c.grid_export);
    const miss = [];
    if (allow('pv') && !hasPvNow) miss.push(this._l('PV-Erzeugung', 'PV generation'));
    if (allow('load') && !c.load && !(hasPvNow && hasGridNow)) miss.push(this._l('Hausverbrauch', 'House consumption'));
    if (allow('grid') && !hasGridNow) miss.push(this._l('Netz', 'Grid'));
    if (allow('battery') && !(c.battery || c.battery_in || c.battery_out)) miss.push(this._l('Batterie', 'Battery'));
    if (miss.length) notes.push(this._l('Nicht im Energie-Dashboard gefunden – bitte selbst wählen: ', 'Not found in the Energy dashboard – please pick manually: ') + miss.join(', '));
    if (allow('pv') && !c.pv && Array.isArray(c.pv_strings) && c.pv_strings.length) notes.push(this._l('PV wird aus den Strings summiert – ein eigener Gesamtsensor ist nicht nötig.', 'PV is summed from the strings – no separate total sensor needed.'));
    if (removed.length) notes.push(this._l('Entfernt (im Energie-Dashboard nicht mehr vorhanden): ', 'Removed (no longer in the Energy dashboard): ') + removed.join(', '));
    if (gfAll.length > 1) notes.push(this._l('Mehrere Netzbezugs-Zähler gefunden – der erste wurde übernommen.', 'Several grid import meters found – the first one was imported.'));
    if (gtAll.length > 1) notes.push(this._l('Mehrere Einspeise-Zähler gefunden – der erste wurde übernommen.', 'Several grid export meters found – the first one was imported.'));
    if (batts.length > 1) notes.push(this._l('Mehrere Batterien gefunden – die erste wurde übernommen.', 'Several batteries found – the first one was imported.'));

    if (!done.length && !removed.length) {
      this._imp = (skipped
        ? this._l('Diese Karte nutzt keine der Werte aus dem Energie-Dashboard.', 'This card does not use any of the Energy dashboard values.')
        : (kept
          ? this._l('Alle passenden Werte sind bereits gesetzt – nichts überschrieben.', 'All matching values are already set – nothing overwritten.')
          : this._l('Im Energie-Dashboard sind keine passenden Quellen hinterlegt.', 'No matching sources found in the Energy dashboard.')))
        + (notes.length ? '<div class="impnote">' + notes.map(esc).join('<br>') + '</div>' : '');
      this._impOk = false;
      this._build();
      return;
    }

    this._config = c;
    this._impOk = true;
    const html = '<b>' + done.length + (done.length === 1
      ? this._l(' Wert übernommen', ' value imported')
      : this._l(' Werte übernommen', ' values imported')) + '</b>'
      + (kept ? this._l(', ' + kept + ' vorhandene unverändert', ', ' + kept + ' existing left unchanged') : '')
      + (removed.length ? this._l(', ' + removed.length + ' veraltete entfernt', ', ' + removed.length + ' stale removed') : '')
      + this._l('. Jedes Feld bleibt frei änderbar.', '. Every field stays freely editable.')
      + (skipped ? this._l(' ' + skipped + (skipped === 1 ? ' Wert passt' : ' Werte passen') + ' nicht zu dieser Karte.', ' ' + skipped + (skipped === 1 ? ' value does' : ' values do') + ' not belong to this card.') : '')
      + '<div class="implist">' + done.map(d =>
        '<div><span>' + esc(d.label) + '</span><code>' + esc(Array.isArray(d.val) ? d.val.map(v => (v && typeof v === 'object') ? (v.entity || v.name || '') : v).join(', ') : d.val) + '</code></div>'
      ).join('') + '</div>'
      + (notes.length ? '<div class="impnote">' + notes.map(esc).join('<br>') + '</div>' : '');
    this._imp = html;
    this._emit();
    this._build();
  }

  _autoMini() {
    if (this._autoTried || !this._hass) return;
    const c = this._config || {};
    if (c._auto !== true || !isBareConfig(c)) return;
    this._autoTried = true;
    this._hass.callWS({ type: 'energy/get_prefs' }).then(prefs => {
      if (!isBareConfig(this._config)) return;
      const mini = miniFromPrefs(prefs);
      if (!mini) return;
      this._config = Object.assign({}, this._config, mini);
      this._emit();
      this._build();
    }).catch(() => {});
  }

  _reset() {
    const c=clone(this._config);
    for(const g of groupsFor(this._section())){
      if(g.id==='general'||g.id==='scale')continue;
      if(g.list){delete c[g.list];continue;}
      const src=g.obj?{...(c[g.obj]||{})}:c;
      for(const f of g.fields){if(!['max_power'].includes(f.k))delete src[f.k];}
      if(g.obj){if(Object.keys(src).length)c[g.obj]=src;else delete c[g.obj];}
    }
    delete c._energy_import;
    delete c.battery_charge;
    this._config=c;this._impRan=false;this._imp='';this._emit();this._build();
  }

  _section() {
    return PROFILE === 'core' ? 'ring' : (this._config.section || DEFAULTS.section);
  }

  _panel(wrap, id, label, icon, intro, open, summaryFn) {
    const d=document.createElement('details');d.className='grp';d.dataset.group=id;
    if(this._open[id]===undefined)this._open[id]=open;d.open=!!this._open[id];
    d.addEventListener('toggle',()=>{this._open[id]=d.open;});
    const summary=document.createElement('summary');
    const ico=document.createElement('ha-icon');ico.setAttribute('icon',icon);
    const name=document.createElement('span');name.className='summary-name';name.textContent=label;
    const count=document.createElement('span');count.className='count';
    const chevron=document.createElement('ha-icon');chevron.className='chevron';chevron.setAttribute('icon','mdi:chevron-down');
    summary.append(ico,name,count,chevron);d.append(summary);
    if(summaryFn)this._summaryFns.push(()=>{const info=summaryFn();count.textContent=info.text||'';count.classList.toggle('ready',!!info.ready);});
    const body=document.createElement('div');body.className='body';
    if(intro){const h=document.createElement('p');h.className='ghint';h.textContent=intro;body.append(h);}
    d.append(body);wrap.append(d);return body;
  }
  _groupFields(group,keys) {
    return {...group,fields:group.fields.filter(f=>!keys||keys.includes(f.k))};
  }
  _count(group) {
    const source=this._src(group.obj);
    if(group.list)return this._countArray(source[group.list]);
    return group.fields.reduce((sum,f)=>sum+(f.list?this._countArray(source[f.k]):isEmpty(source[f.k])?0:1),0);
  }
  _countArray(v) { return (Array.isArray(v)?v:isEmpty(v)?[]:[v]).filter(x=>typeof x==='object'?x&&x.entity:!isEmpty(x)).length; }
  _summary(group){return ()=>{const count=this._count(group);return {text:count?this._l(count+' gesetzt',count+' set'):this._l('Optional','Optional'),ready:count>0};};}
  _sourceField(parent,key,label,value,onChange,{stat=false,multi=false}={}) {
    const box=document.createElement('div');box.className='tariff';
    const title=document.createElement('h4');title.className='tariff-title';title.textContent=label;box.append(title);
    let mode=stat?(typeof value==='string'&&value.includes(':')?'id':'entity'):(typeof value==='number'?'number':'entity');
    const labelNode=document.createElement('label');labelNode.textContent=this._l('Quelle','Source');
    const select=document.createElement('select');select.setAttribute('aria-label',label+' · '+this._l('Quelle','Source'));
    const opts=[['entity',multi?this._l('Eine oder mehrere Entitäten','One or more entities'):this._l('Entität','Entity')],...(stat?[['id',this._l('Externe Statistik-ID','External statistic ID')]]:[['number',this._l('Fester kWh-Wert','Fixed kWh value')]])];
    for(const [id,text] of opts){const o=document.createElement('option');o.value=id;o.textContent=text;select.append(o);}
    select.value=mode;labelNode.append(select);box.append(labelNode);
    const field=document.createElement('div');box.append(field);
    const mount=()=>{
      field.replaceChildren();
      const selector=mode==='id'?{text:{}}:mode==='number'?{number:{mode:'box',step:0.001,unit_of_measurement:'kWh'}}:stat?ENT_STAT:{entity:{...ENT_SENSOR.entity,multiple:true}};
      let src;
      if(mode==='id')src=typeof value==='string'&&value.includes(':')?value:undefined;
      else if(mode==='number')src=typeof value==='number'?value:undefined;
      else if(multi)src=Array.isArray(value)?value.filter(v=>typeof v==='string'):typeof value==='string'?[value]:[];
      else src=typeof value==='string'&&!value.includes(':')?value:undefined;
      field.append(this._form([{name:key,label,selector}],{[key]:src},diff=>{
        if(!Object.prototype.hasOwnProperty.call(diff,key))return;
        let v=diff[key];
        if(multi&&mode==='entity'&&Array.isArray(v))v=v.length>1?v:v[0];
        if(mode==='id'&&typeof v==='string')v=v.trim();
        value=v;onChange(v);
      }));
      if((mode==='id'&&typeof value==='string'&&!value.includes(':'))||(mode==='number'&&!isEmpty(value)&&typeof value!=='number')||(mode==='entity'&&typeof value==='number')){const note=document.createElement('div');note.className='help';note.textContent=this._l('Der bisherige Wert bleibt bis zur Eingabe erhalten.','The previous value stays until you enter a replacement.');field.append(note);}
      if(mode==='id'){const h=document.createElement('div');h.className='help';h.textContent=this._l('Exakte Home-Assistant-Statistik-ID, z. B. integration:counter. Externe Statistiken müssen kWh liefern.','Exact Home Assistant statistic ID, e.g. integration:counter. External statistics need to report kWh.');field.append(h);}
      if(multi&&mode==='entity'&&Array.isArray(value)&&value.some(v=>typeof v!=='string')){const h=document.createElement('div');h.className='help';h.textContent=this._l('Gemischte YAML-Werte bleiben erhalten, bis du die Zuordnung änderst.','Mixed YAML values stay unchanged until you edit this assignment.');field.append(h);}
    };
    select.addEventListener('change',()=>{mode=select.value;mount();});mount();parent.append(box);
  }
  _formFields(body,g) {
    const plain=g.fields.filter(f=>!f.list),lists=g.fields.filter(f=>f.list);
    if(g.obj==='day'||g.obj==='month'||g.obj==='year'){
      plain.forEach(f=>this._sourceField(body,f.k,this._label(f.label),this._src(g.obj)[f.k],val=>this._apply({...g,fields:[f]},{[f.k]:val}),{stat:g.obj==='year',multi:g.obj!=='year'}));
    }else if(plain.length)body.append(this._form(plain.map(f=>({name:f.k,label:f.label,selector:f.sel})),this._valueOf({...g,fields:plain}),v=>this._apply({...g,fields:plain},v)));
    lists.forEach(f=>{
      const title=document.createElement('h4');title.className='subheading';title.textContent=this._label(f.label);body.append(title);
      body.append(this._list(g,f.k,[{k:'entity',label:'Entität',sel:f.sel}],f.addLabel));
    });
  }
  _subgroup(body,title,hint,group) {
    const box=document.createElement('div');box.className='subgroup';const h=document.createElement('h4');h.className='subheading';h.textContent=title;box.append(h);
    if(hint){const p=document.createElement('p');p.className='subhint';p.textContent=hint;box.append(p);}
    this._formFields(box,group);body.append(box);
  }
  _refreshSummary() {
    if(!this.shadowRoot)return;
    const st=this.shadowRoot.querySelector('.st');
    if(st){
      const c=this._config, pv=!isEmpty(c.pv)||this._countArray(c.pv_strings)>0, grid=[c.grid,c.grid_import,c.grid_export].some(v=>!isEmpty(v)), load=!isEmpty(c.load)||(pv&&grid), bat=[c.battery,c.battery_in,c.battery_out,c.soc].some(v=>!isEmpty(v));
      const data=[[this._l('Solar','Solar'),pv,this._l('PV auswählen','Choose PV')],[this._l('Verbrauch','Consumption'),load,this._l('Verbrauch oder Netz wählen','Choose load or grid')],[this._l('Netz','Grid'),grid||(!isEmpty(c.load)&&pv),this._l('Optional','Optional')],[this._l('Speicher','Battery'),bat,this._l('Optional','Optional')]];
      st.replaceChildren();
      for(const [label,ok,missing] of data){const e=document.createElement('span');e.className='chip '+(ok?'ok':'miss');e.textContent=(ok?'✓ ':'')+label+(ok?'':': '+missing);st.append(e);}
    }
    (this._summaryFns||[]).forEach(fn=>fn());
  }
  _tariff(body,key,label) {
    let val=this._config[key];
    let mode=typeof val==='number'?'number':!isEmpty(val)?'entity':'none';
    const box=document.createElement('div');box.className='tariff';
    const title=document.createElement('h4');title.className='tariff-title';title.textContent=label;box.append(title);
    const lbl=document.createElement('label');lbl.textContent=this._l('Quelle','Source');
    const select=document.createElement('select');select.setAttribute('aria-label',label+' · '+this._l('Quelle','Source'));
    for(const [v,t] of [['none',this._l('Nicht gesetzt','Not set')],['entity',this._l('Preis-Sensor / Entität','Price sensor / entity')],['number',this._l('Festpreis (€/kWh)','Fixed rate (€/kWh)')]]){const opt=document.createElement('option');opt.value=v;opt.textContent=t;select.append(opt);}
    select.value=mode;lbl.append(select);box.append(lbl);
    const field=document.createElement('div');box.append(field);
    const draw=()=>{
      field.replaceChildren();
      if(mode==='none')return;
      const prev=this._config[key];
      const data=mode==='number'?(typeof prev==='number'?prev:undefined):(typeof prev==='string'?prev:undefined);
      const selector=mode==='number'?{number:{step:.0001,mode:'box',unit_of_measurement:'€/kWh'}}:ENT;
      field.append(this._form([{name:key,label,selector}],{[key]:data},v=>{if(!Object.prototype.hasOwnProperty.call(v,key))return;this._apply({fields:[{k:key}]},v);}));
      if(!isEmpty(prev)&&isEmpty(data)){const help=document.createElement('p');help.className='help';help.textContent=this._l('Der bisherige Wert bleibt bis zur Eingabe erhalten.','The previous value stays until you enter a replacement.');field.append(help);}
    };
    select.addEventListener('change',()=>{mode=select.value;if(mode==='none')this._apply({fields:[{k:key}]},{[key]:undefined});draw();});
    draw();body.append(box);
  }
  _build() {
    LANG=this.__lang=resolveLang(this._config,this._hass);
    this.shadowRoot.querySelectorAll('details[data-group]').forEach(d=>{this._open[d.dataset.group]=d.open;});
    this._built=true;this._nativeReady=!!customElements.get('ha-form');
    this._summaryFns=[];this._fallbackLists=new Map();
    this._autoMini();
    this.shadowRoot.innerHTML='<style>'+EDITOR_CSS+'</style><div class="wrap"><div class="intro"><div class="heading"><ha-icon icon="mdi:chart-donut"></ha-icon>PowerLoop · '+this._l('Energieübersicht','Energy overview')+'</div><div class="hint">'+this._l('Ordne zuerst die Leistungswerte zu. Historie, Kosten und Darstellung lassen sich danach ergänzen.','Assign live power readings first. Then add history, costs and appearance.')+'</div><div class="st" role="status" aria-live="polite"></div></div></div>';
    const wrap=this.shadowRoot.querySelector('.wrap'), groups=Object.fromEntries(groupsFor(this._section()).map(g=>[g.id,g])), live=groups.live;
    // Small native setup panel, without an always-visible destructive reset.
    const quick=this._panel(wrap,'quick',this._l('Schnelleinrichtung','Quick setup'),'mdi:lightning-bolt',this._l('Das Energie-Dashboard kann passende Quellen vorschlagen. Manuell gesetzte Werte bleiben erhalten; bereits importierte Quellen können beim Abgleich aktualisiert werden.','The Energy dashboard can suggest matching sources. Manual values are preserved; previously imported sources may be refreshed.'),!this._config.pv&&!this._countArray(this._config.pv_strings)&&!this._config.load);
    const imp=document.createElement('button');imp.type='button';imp.id='pl-imp';imp.className='impbtn';imp.innerHTML='<ha-icon icon="mdi:download"></ha-icon>';imp.append(document.createTextNode(this._l('Aus Energie-Dashboard übernehmen','Import from Energy dashboard')));imp.addEventListener('click',()=>{LANG=this.__lang;this._importEnergy();});quick.append(imp);
    const msg=document.createElement('div');msg.id='pl-impmsg';msg.className='impmsg'+(this._impOk?' ok':'');msg.setAttribute('role','status');msg.innerHTML=this._imp||'';quick.append(msg);
    // High priority source choices, no extra settings obscuring the core workflow.
    const power=this._groupFields(live,['pv','load']);
    const pvPanel=this._panel(wrap,'live',this._l('Messwerte · Solar & Haus','Live power · Solar & house'),'mdi:solar-power-variant',this._l('Wähle die PV-Gesamtleistung oder die PV-Strings weiter unten. Der Hausverbrauch wird aus PV, Netz und Speicher berechnet, wenn kein eigener Sensor gesetzt ist.','Choose total PV power or configure PV strings below. House consumption is calculated from solar, grid and battery if no dedicated meter is set.'),true,()=>{const c=this._config,p=!isEmpty(c.pv)||this._countArray(c.pv_strings)>0,h=!isEmpty(c.load)||(p&&[c.grid,c.grid_import,c.grid_export].some(v=>!isEmpty(v)));return{text:p&&h?this._l('Bereit','Ready'):this._l('Basis','Essential'),ready:p&&h};});
    this._formFields(pvPanel,power);
    const strings=groups.strings;
    if(strings){
      const sub=document.createElement('div');sub.className='subgroup';const h=document.createElement('h4');h.className='subheading';h.textContent=this._l('PV-Strings (optional)','PV strings (optional)');sub.append(h);
      const p=document.createElement('p');p.className='subhint';p.textContent=this._l('Nur zum Summieren, falls der PV-Gesamtsensor fehlt oder gerade nicht verfügbar ist. Die Bezeichnung hilft nur bei der Zuordnung im Editor.','Summed only if the total-power sensor is missing or unavailable. The label is for editor organization only.');sub.append(p);
      const details=document.createElement('details');details.className='grp';details.dataset.group='strings';if(this._open.strings===undefined)this._open.strings=!this._config.pv&&this._countArray(this._config.pv_strings)>0;details.open=this._open.strings;details.addEventListener('toggle',()=>this._open.strings=details.open);
      const summ=document.createElement('summary');summ.innerHTML='<ha-icon icon="mdi:solar-panel"></ha-icon><span class="summary-name">'+this._l('Strings zuordnen','Assign strings')+'</span><span class="count"></span><ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>';
      this._summaryFns.push(()=>{const n=this._countArray(this._config.pv_strings);summ.querySelector('.count').textContent=n?String(n):this._l('Optional','Optional');summ.querySelector('.count').classList.toggle('ready',n>0);});
      const inner=document.createElement('div');inner.className='body';inner.append(this._list(strings,strings.list,strings.fields,strings.itemLabel));details.append(summ,inner);sub.append(details);pvPanel.append(sub);
    }
    const grid=this._groupFields(live,['grid','grid_import','grid_export']);
    const netPanel=this._panel(wrap,'grid',this._l('Messwerte · Stromnetz','Live power · Grid'),'mdi:transmission-tower',this._l('Eine Messung mit Vorzeichen ODER getrennte Messungen. Wenn Netzleistung gesetzt ist, hat sie Vorrang.','Assign one signed sensor OR separate meters. A signed grid sensor takes precedence.'),!this._config.load&&!this._config.grid&&!this._config.grid_import&&!this._config.grid_export,this._summary(grid));
    this._subgroup(netPanel,this._l('Ein Sensor','One sensor'),this._l('Positiv = Netzbezug, negativ = Einspeisung.','Positive = import, negative = export.'),this._groupFields(grid,['grid']));
    this._subgroup(netPanel,this._l('Alternativ: getrennte Sensoren','Alternatively: separate sensors'),this._l('Verwende positive Werte für Bezug und Einspeisung.','Use positive readings for import and export.'),this._groupFields(grid,['grid_import','grid_export']));
    const bat=this._groupFields(live,['battery','battery_in','battery_out','soc']);
    const battery=this._panel(wrap,'battery',this._l('Messwerte · Speicher','Live power · Battery'),'mdi:battery-charging',this._l('Optional. Eine Batterieleistung mit Vorzeichen hat Vorrang vor getrennten Lade-/Entladeleistungen.','Optional. A signed battery power sensor takes precedence over separate charging and discharging meters.'),false,this._summary(bat));
    this._subgroup(battery,this._l('Batterieleistung','Battery power'),this._l('Positiv = Entladen, negativ = Laden.','Positive = discharging, negative = charging.'),this._groupFields(bat,['battery']));
    this._subgroup(battery,this._l('Alternativ: getrennte Sensoren','Alternatively: separate sensors'),'',this._groupFields(bat,['battery_in','battery_out']));
    this._subgroup(battery,this._l('Füllstand und Ladezeit','Battery level and charge time'),'',this._groupFields(bat,['soc']));
    if(groups.battery)this._formFields(battery,groups.battery);
    const year=groups.year;
    if(year){const history=this._panel(wrap,'year',this._l('Energiehistorie','Energy history'),'mdi:chart-timeline-variant',this._l('Langzeitstatistiken aus kWh-Zählern, nicht Live-Leistung in Watt. Diese Quellen versorgen auch Tag und Monat.','Long-term statistics from kWh counters, not live power in watts. These sources also feed daily and monthly views.'),false,this._summary(year));this._formFields(history,year);}
    const costs=this._panel(wrap,'price',this._l('Kosten & Vergütung','Costs & feed-in tariff'),'mdi:cash',this._l('Optional. Wähle eine Preis-Entität oder gib den Preis pro kWh direkt ein; ohne Preis bleiben Kostenwerte leer.','Optional. Choose a price entity or enter the rate per kWh directly; cost values stay blank without a rate.'),false,this._summary(groups.price));
    this._tariff(costs,'price',this._l('Strompreis','Electricity price'));
    this._tariff(costs,'feed_in_price',this._l('Einspeisevergütung','Feed-in tariff'));
    if(groups.devices){const devices=this._panel(wrap,'devices',this._l('Hauptverbraucher','Main consumer'),'mdi:power-plug-outline',this._l('Optional. Die Karte zeigt den aktuell größten dieser Verbraucher an.','Optional. The card displays the largest active consumer from this list.'),false,this._summary(groups.devices));devices.append(this._list(groups.devices,groups.devices.list,groups.devices.fields,groups.devices.itemLabel));}
    if(groups.general){const appearance=this._panel(wrap,'general',this._l('Darstellung','Appearance'),'mdi:palette-outline',this._l('Passe Titel, Zeitraum und die Sprache der Karte an.','Customize the title, available periods and card language.'),false);this._formFields(appearance,groups.general);}
    const advanced=this._panel(wrap,'advanced',this._l('Erweiterte Einstellungen','Advanced settings'),'mdi:tune-variant',this._l('Nur für eigene Zähler, den Sonnenverlauf oder eine manuelle Skalierung.','Only for dedicated counters, sun information or manual scaling.'),false);
    for(const [id,title,hint] of [['day',this._l('Tageszähler (kWh)','Daily counters (kWh)'),this._l('Optional. Eigene Tageszähler haben Vorrang vor Langzeitstatistiken.','Optional. Dedicated daily counters override long-term statistics.')],['month',this._l('Monatszähler (kWh)','Monthly counters (kWh)'),this._l('Optional. Eigene Monatszähler haben Vorrang vor Langzeitstatistiken.','Optional. Dedicated monthly counters override long-term statistics.')]]){
      const g=groups[id];if(!g)continue;
      this._subgroup(advanced,title,hint,g);
    }
    // Preserve the documented legacy battery charge assignment, without duplicating it for new configurations.
    if(!isEmpty(this._config.battery_charge)){const g={fields:[{k:'battery_charge'}]},box=document.createElement('div');box.className='subgroup';const title=document.createElement('h4');title.className='subheading';title.textContent=this._l('Bisheriger Tages-Ladezähler','Legacy daily charge counter');const hint=document.createElement('p');hint.className='subhint';hint.textContent=this._l('Nur aktiv, wenn kein eigener Tages-Ladezähler gesetzt ist.','Only active if no dedicated daily charge counter is set.');box.append(title,hint);this._sourceField(box,'battery_charge',this._l('Batterieladung (kWh)','Battery charge (kWh)'),this._config.battery_charge,v=>this._apply(g,{battery_charge:v}),{multi:true});advanced.append(box);}
    this._subgroup(advanced,this._l('Leistungsskala & Sonne','Power scale & sun'),this._l('Die feste Skala hat Vorrang vor der PV-Nennleistung. Ohne beide wird die beobachtete PV-Leistung genutzt. Ohne Sonnen-Entität wird sun.sun verwendet.','A fixed scale takes precedence over rated PV power. Without either, the observed PV peak is used. Without a sun entity, sun.sun is used.'),this._groupFields(live,['max_power','pv_capacity_entity','sun']));
    if(groups.scale)this._formFields(advanced,groups.scale);
    // Reset remains available but needs a second deliberate confirmation.
    const rst=document.createElement('button');rst.type='button';rst.className='rstbtn';rst.id='pl-rst';rst.textContent=this._l('Konfiguration zurücksetzen …','Reset configuration …');advanced.append(rst);
    const confirm=document.createElement('div');confirm.className='reset-confirm';confirm.hidden=true;
    const info=document.createElement('p');info.className='help';info.textContent=this._l('Entitätszuordnungen und Tarife werden aus der Kartenkonfiguration entfernt. Titel, Layout und Darstellung bleiben unverändert.','Entity assignments and tariffs will be removed from this card configuration. Title, layout and appearance stay unchanged.');
    const yes=document.createElement('button');yes.type='button';yes.className='rstbtn';yes.textContent=this._l('Ja, Zuordnungen entfernen','Yes, remove assignments');yes.addEventListener('click',()=>this._reset());
    const no=document.createElement('button');no.type='button';no.textContent=this._l('Abbrechen','Cancel');no.addEventListener('click',()=>{confirm.hidden=true;rst.focus();});
    confirm.append(info,yes,no);advanced.append(confirm);rst.addEventListener('click',()=>{confirm.hidden=false;no.focus();});
    this._fallbackLists.forEach(dl=>wrap.append(dl));
    this._refreshSummary();
  }

}

if (!customElements.get('powerloop-card-editor')) customElements.define('powerloop-card-editor', PowerLoopCardEditor);

const defineCard = (tag, sec) => {
if (customElements.get(tag)) return;
customElements.define(tag, class extends PowerLoopCard {
constructor() { super(); this._sec = sec; }
static getStubConfig(hass) {
const c = PowerLoopCard.getStubConfig(hass);
c.type = 'custom:' + tag;
c.section = sec;
c._auto = true;
return c;
}
});
};
defineCard('powerloop-card', 'ring');
window.customCards = window.customCards || [];
const DOC_URL = 'https://github.com/aLimp86/powerloop-card';
[['powerloop-card', 'PowerLoop Card', 'Animierter Energie-Ring: PV, Batterie und Netz – live, Tag, Monat, Jahr', true]].forEach(c => {
if (!window.customCards.some(x => x.type === c[0])) window.customCards.push({ type: c[0], name: c[1], description: c[2], preview: c[3], documentationURL: DOC_URL });
});
console.info('%c POWERLOOP %c v' + VERSION + ' ', 'background:#ffa726;color:#1a1a1a;font-weight:700;border-radius:4px 0 0 4px', 'background:#23242b;color:#e8e8ea;border-radius:0 4px 4px 0');
})();
