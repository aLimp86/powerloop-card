# PowerLoop Card

**Ein animierter Energie-Ring für Home Assistant** – PV-Erzeugung, Batterie und Netz in einer Karte.
Live, Tag, Monat und Jahr: Werte, Farben und Skalen wechseln weich, Autarkie und Selbstverbrauch laufen als Bögen mit.

![PowerLoop Card](docs/preview.png)

> Die Beschriftungen der Karte sind deutsch. `locale` steuert nur Zahlen- und Datumsformatierung.

---

## Highlights

- **Live-Ring** mit Punktraster: Erzeugung, Batterie und Netz fließen als animierte Punkte in den Ring.
- **Autarkie und Selbstverbrauch** als Bögen am Ring, gespeist aus deinen Sensoren oder aus den Tageswerten.
- **Zeitraum-Schalter**: Live · Tag · Monat · Jahr – ein Klick, weiche Übergänge.
- **Kosten und Vergütung** direkt im Ring, berechnet aus Verbrauch und deinen Preisen.
- **Keine Abhängigkeiten**, kein Build beim Nutzer, jede Theme-Variable von Home Assistant wird respektiert.
- **Visueller Editor** für alle Entitäten – keine YAML-Pflicht.
- **Import aus dem Energie-Dashboard**: ein Klick holt alles, was dort hinterlegt ist.

## Installation

### HACS (empfohlen)

1. HACS → **Frontend** → Menü oben rechts → **Benutzerdefinierte Repositories**.
2. URL eintragen: `https://github.com/aLimp86/powerloop-card`, Kategorie **Dashboard**.
3. „PowerLoop Card“ installieren und Home Assistant neu laden (Browser-Cache leeren).

### Manuell

1. `dist/powerloop-card.js` nach `config/www/powerloop-card.js` kopieren.
2. Einstellungen → Dashboards → **Ressourcen** → Ressource hinzufügen:
   - URL: `/local/powerloop-card.js`
   - Typ: **JavaScript-Modul**
3. Seite neu laden.

## Schnellstart

```yaml
type: custom:powerloop-card
pv: sensor.pv_power
load: sensor.house_power
grid_import: sensor.grid_import
grid_export: sensor.grid_export
battery: sensor.battery_power
soc: sensor.battery_soc
max_power: 6000
```

Danach im Dashboard-Editor auf **Bearbeiten** → die Karte öffnet den visuellen Editor mit allen Feldern.

![Editor](docs/editor.png)

### Aus dem Energie-Dashboard übernehmen

Ist das offizielle **Energie-Dashboard** eingerichtet, füllt der Button *„Aus Energie-Dashboard übernehmen“* im Editor automatisch:

| Feld | Quelle im Energie-Dashboard |
|---|---|
| `price` | Netzbezug → Preis-Entität |
| `feed_in_price` | Einspeisung → Preis-Entität |
| `year.pv` | alle Solarquellen |
| `year.buy` / `year.sell` | Netzbezug / Einspeisung |
| `year.charge` / `year.discharge` | Batterie laden / entladen |

Übernommen wird nur, was noch **leer** ist – bereits gesetzte Entitäten bleiben unverändert, und der Editor zeigt danach genau an, was gesetzt wurde. Jedes Feld lässt sich weiterhin frei auf eine andere Entität zeigen.

> Live-Leistungen (W) und der Ladezustand stehen nicht im Energie-Dashboard – dort liegen nur Energie-Zähler (kWh). Diese Felder bleiben darum bei dir.

## Konfiguration

Alle Felder sind optional, außer `pv` und `load`.

### Allgemein

| Feld | Typ | Bedeutung |
|---|---|---|
| `title` / `subtitle` | Text | Überschrift der Karte |
| `locale` | Text | Zahlenformat, Standard `de-DE` |
| `show_periods` | Bool | Zeitraum-Schalter anzeigen (Standard `true`) |

### Live-Leistung (W)

| Feld | Bedeutung |
|---|---|
| `pv` | PV-Erzeugung |
| `load` | Hausverbrauch |
| `grid_import` / `grid_export` | Netzbezug / Einspeisung |
| `battery` | Batterieleistung, vorzeichenbehaftet (laden positiv) |
| `soc` | Batterie-Ladestand in % |
| `sun` | Sonnenstand, z. B. `sun.sun` |
| `max_power` | Obergrenze der Skala in W, Standard `6000` |

### Preise, Autarkie, Batterie

| Feld | Bedeutung |
|---|---|
| `price` | Strompreis (Entität oder Zahl) |
| `feed_in_price` | Einspeisevergütung (Entität oder Zahl) |
| `autarky` / `self_consumption` | Autarkie / Selbstverbrauch in % |
| `battery_capacity` | Kapazität in kWh (Zahl) |
| `battery_status`, `charge_mode`, `backup_mode`, `winter_mode` | Status- und Modus-Entitäten |
| `backup_soc`, `safety_soc`, `winter_reserve` | Reserven in % bzw. 0–1 |

### Tages- und Monatswerte (kWh)

`day.pv`, `day.load`, `day.grid`, `day.feed`, `day.batt_discharge` sowie
`month.pv`, `month.load`, `month.grid`, `month.feed`, `month.batt_charge`, `month.batt_discharge`.

Fehlen sie, rechnet die Karte die Werte aus dem Verlauf deiner Live-Sensoren.

### Jahresvergleich (Langzeitstatistiken)

```yaml
year:
  pv: [sensor.pv_string_1_total, sensor.pv_string_2_total]
  buy: sensor.grid_import_total
  sell: sensor.grid_export_total
  charge: sensor.battery_charge_total
  discharge: sensor.battery_discharge_total
```

Diese Werte brauchen **Langzeitstatistiken** (Recorder). Ohne sie bleibt die Jahresansicht leer.

### Referenzwerte für Skalen

`ref_day`, `ref_month`, `ref_year` legen die 100-%-Marke der Balken fest (kWh).

## Die weiteren Karten

Details, Kostenbilanz, Jahresvergleich als eigene Karte, Anlagendaten und Verbraucherliste liegen im optionalen Begleit-Repository:

**→ [powerloop-extra](https://github.com/aLimp86/powerloop-extra)**

Beide Pakete können parallel installiert werden; sie teilen sich keinen Code und stören sich nicht.

## Voraussetzungen und Grenzen

- Home Assistant 2024.6 oder neuer (Sections-Ansicht).
- Der Ring funktioniert mit reinen Live-Sensoren. Für Tag/Monat/Jahr sind Statistiken oder Tageszähler nötig.
- Werte werden nur gelesen, die Karte schreibt nichts.

## Entwicklung

Der ausgelieferte Stand ist `dist/powerloop-card.js` – ein einzelnes ES-Modul ohne Abhängigkeiten, direkt als Dashboard-Ressource nutzbar.

## Lizenz

MIT – siehe [LICENSE](LICENSE).
