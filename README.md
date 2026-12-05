# PowerLoop Card

**Ein animierter Energie-Ring für Home Assistant** – PV-Erzeugung, Batterie und Netz in einer Karte.
Sechs Ansichten, ein Code: Live-Ring, Verlaufsgrafen, Kostenbilanz, Jahresvergleich, Anlagendaten und Verbraucherliste.

![PowerLoop Card](docs/preview.png)

> Hinweis: Die Beschriftungen der Karte sind deutsch. `locale` steuert nur Zahlen- und Datumsformatierung.

---

## Highlights

- **Live-Ring** mit Punktraster: Erzeugung, Batterie und Netz fließen als animierte Punkte in den Ring, Autarkie und Selbstverbrauch als Bögen.
- **Zeitraum-Schalter**: Live · Tag · Monat · Jahr – Werte, Farben und Skalen wechseln weich.
- **Details**: Verlaufsgrafen für PV (Strings), Netz und Batterie – als Long-Term-Statistik oder Recorder-Historie.
- **Kostenbilanz**: gesparte Stromkosten vs. Einspeisevergütung, mit Aufteilung der Last.
- **Jahresvergleich**: Monats-/Jahresbalken je PV, Verbrauch, Bezug und Einspeisung.
- **Anlage**: technische Fakten (kWp, Speicher, Wechselrichter, Versionen, Amortisation).
- **Verbraucher**: Geräteliste mit eigenem, selbst gezeichnetem Verbrauchsgrafen (24 h / 7 T).
- **Visueller Editor** für alle Entitäten, inkl. wiederholbarer Listen (Geräte, Strings).
- Keine Abhängigkeiten, kein Build beim Nutzer, jede Theme-Variable von Home Assistant wird respektiert.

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
| `year.pv` + `pv_total_entities` | alle Solarquellen |
| `year.buy` / `year.sell` | Netzbezug / Einspeisung |
| `year.charge` / `year.discharge` | Batterie laden / entladen |

Übernommen wird nur, was noch **leer** ist – bereits gesetzte Entitäten bleiben unverändert. Jedes Feld lässt sich danach weiterhin frei auf eine andere Entität zeigen.

> Nicht aus dem Energie-Dashboard übernommen werden Live-Leistungen (W), SOC und Tages-/Monatswerte: dort liegen nur Energie-Zähler (kWh). Verbraucher-Geräte im Energie-Dashboard sind ebenfalls kWh-Zähler und passen nicht zu den W-Sensoren der Verbraucherkarte.

## Kartentypen

Eine Datei, sechs Karten. Entweder eigener Tag oder `section:` in der Konfiguration.

| Tag | `section` | Inhalt |
|---|---|---|
| `custom:powerloop-card` | `ring` | Live-Ring mit Zeitraum-Schalter |
| `custom:powerloop-details-card` | `details` | Verlaufsgrafen PV / Netz / Batterie |
| `custom:powerloop-money-card` | `money` | Kosten- und Vergütungsbilanz |
| `custom:powerloop-year-card` | `year` | Jahresvergleich mit Monatsbalken |
| `custom:powerloop-tech-card` | `tech` | Technische Anlagendaten |
| `custom:powerloop-consumer-card` | `cons` | Geräteliste + Verbrauchsgraf |

Die alten Tags `rv-energy-card`, `rv-detail-card`, `rv-money-card`, `rv-year-card`, `rv-tech-card` und `rv-consumer-card` bleiben als Alias erhalten – bestehende Dashboards laufen unverändert weiter.

## Konfiguration

Alle Entitäten sind frei wählbar. Nur `pv` und `load` sind nötig; alles andere wird bei Bedarf ausgeblendet.

### Allgemein

| Schlüssel | Typ | Beschreibung |
|---|---|---|
| `section` | string | `ring`, `details`, `money`, `year`, `tech`, `cons` (Standard `ring`) |
| `title` / `subtitle` | string | Kopfzeile |
| `locale` | string | Zahlenformat, Standard `de-DE` |
| `show_periods` | bool | Zeitraum-Schalter anzeigen (Standard `true`) |

### Live-Leistung (W)

| Schlüssel | Beschreibung |
|---|---|
| `pv` | PV-Erzeugung |
| `load` | Hausverbrauch |
| `grid_import` / `grid_export` | Netzbezug / Einspeisung |
| `battery` | Batterieleistung, vorzeichenbehaftet |
| `soc` | Ladestand in % |
| `sun` | `sun.sun` für Sonnenauf-/-untergang |
| `max_power` | Skalenmaximum, Standard `6000` |

### Preise, Autarkie, Batterie

| Schlüssel | Beschreibung |
|---|---|
| `price` / `feed_in_price` | Strompreis / Einspeisevergütung |
| `autarky` / `self_consumption` | Autarkie / Selbstverbrauch heute |
| `battery_capacity` | Kapazität in kWh (Zahl) |
| `battery_status`, `charge_mode`, `backup_mode`, `winter_mode` | Statustexte und Modus-Auswahl |
| `backup_soc`, `safety_soc`, `winter_reserve` | Reserven für Ring und Prognose |

### Tages- und Monatswerte

```yaml
day:
  pv: sensor.pv_today
  load: sensor.load_today
  grid: sensor.grid_import_today
  feed: sensor.grid_export_today
  batt_discharge: sensor.battery_discharge_today
month:
  pv: sensor.pv_month
  load: sensor.load_month
  grid: sensor.grid_import_month
  feed: sensor.grid_export_month
  batt_charge: sensor.battery_charge_month
  batt_discharge: sensor.battery_discharge_month
```

### Jahresvergleich (Langzeitstatistiken)

```yaml
year:
  pv: [sensor.pv_string_1, sensor.pv_string_2]
  buy: sensor.grid_import_total
  sell: sensor.grid_export_total
  charge: sensor.battery_charge_total
  discharge: sensor.battery_discharge_total
  start_year: 2023
```

`year.pv` ist eine Liste, weil mehrere Strings summiert werden.

### Kosten & Vergütung

`cost_saved_now|day|month|year|total` und `feed_in_now|day|month|year|total` – jeweils Entitäten in €.

### Verbraucher

```yaml
devices:
  - name: Wärmepumpe
    entity: sensor.heatpump_power
    icon: mdi:heat-pump
  - name: Trockner
    entity: sensor.dryer_power
    icon: mdi:tumble-dryer
```

### PV-Strings

```yaml
pv_strings:
  - name: String 1
    entity: sensor.pv_string_1_power
```

### Anlage (technische Daten)

`commissioned` (JJJJ-MM-TT), `cost`, `strings`, `pv_capacity_entity`, `battery_capacity_entity`, `inverter_power_entity`, `pv_total_entities` (Liste), `inverter_model_entity`, `inverter_serial_entity`, `battery_type_entity`, `feed_limit_entity`, `pms_version_entity`, `pms_build_entity`, `pcs_version_entity`, `bms_version_entity`.

## Voraussetzungen und Grenzen

- **Tag/Monat/Jahr** lesen `recorder/statistics_during_period`. Ohne Recorder-Statistiken bleiben diese Ansichten leer – Live und Details funktionieren weiterhin.
- Die Detail-Grafen nutzen zuerst Statistiken und fallen auf `history/history_during_period` zurück. Beides braucht den Recorder (`recorder:` in der `configuration.yaml`, standardmäßig aktiv).
- Alle Entitäten werden aus der Konfiguration gelesen; es gibt keine fest verdrahteten IDs.
- Farben und Abstände kommen aus Home-Assistant-Theme-Variablen – hell und dunkel funktionieren ohne Anpassung.

## Entwicklung

```
build/editor.js   Quelltext des visuellen Editors
build/build.py    baut dist/powerloop-card.js aus dem PV-Modul + Editor
dist/              fertiges Bundle (wird veröffentlicht)
```

```powershell
python build/build.py
```

Das Bundle ist ein einzelnes IIFE ohne Imports. Es registriert seine Elemente nur, wenn sie noch nicht existieren, und kann deshalb parallel zu einer älteren Installation geladen werden.

## Lizenz

MIT – siehe [LICENSE](LICENSE).
