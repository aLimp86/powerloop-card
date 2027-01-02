# PowerLoop Card

<p align="center">
  <a href="https://github.com/aLimp86/powerloop-card/releases/latest"><img src="https://img.shields.io/github/v/release/aLimp86/powerloop-card?style=flat-square&color=ffa726" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/aLimp86/powerloop-card?style=flat-square" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/Home%20Assistant-2024.6%2B-03a9f4?style=flat-square" alt="Home Assistant 2024.6 or newer">
  <img src="https://img.shields.io/badge/Energy%20dashboard-auto--configured-66bb6a?style=flat-square" alt="Configured from the Energy dashboard">
</p>

**Quick setup.**
PowerLoop can read the Energy Dashboard you already configured and suggest compatible live-power and energy sources. If no suitable inputs are configured, assign the missing sensors in the visual editor.

```yaml
type: custom:powerloop-card
```

With compatible Energy Dashboard power sources, that is enough to get started.

<p align="center">
  <a href="https://my.home-assistant.io/redirect/marketplace_repository/?owner=aLimp86&repository=powerloop-card"><img src="https://my.home-assistant.io/badges/marketplace_repository.svg" alt="Add to Home Assistant"></a>
</p>

<p align="center">
  <img src="docs/preview.gif" alt="PowerLoop Card in light mode: live ring, day, month and year views" width="458">
</p>
<p align="center"><sub>Light mode — Live · Day · Month · Year</sub></p>

<p align="center">
  <img src="docs/preview-dark-live.png" alt="PowerLoop Card in dark mode – Live view" width="230">
  <img src="docs/preview-dark-year.png" alt="PowerLoop Card in dark mode – Year comparison" width="230">
</p>
<p align="center"><sub>Dark mode — Live and Year comparison</sub></p>

## Highlights

- **Live ring** with an animated dot matrix: PV, battery and grid flow into the ring as particles.
- **Live · Day · Month · Year** in one card, with smooth transitions between the views.
- **Costs and feed-in** directly on the ring.
- **Auto-configured** from the Home Assistant Energy dashboard.
- **Visual editor** with mobile-friendly sections, native Home Assistant entity selectors, input status and an optional Energy Dashboard import.
- **No dependencies**, no build step; follows your Home Assistant theme in light and dark mode.
- **German and English**, following your Home Assistant language.
- Values are read-only – the card never writes to entities.

## Installation

### Home Assistant Marketplace (recommended)

1. Open **Marketplace** in the Home Assistant sidebar.
2. **Browse** → **Add via link** → paste `https://github.com/aLimp86/powerloop-card` → **Add**.
3. Open the entry → **Install** → reload Home Assistant and clear the browser cache.

Or use the **Add to Home Assistant** button above.

### Manual

1. Copy `dist/powerloop-card.js` to `config/www/powerloop-card.js`.
2. Open **Settings → Dashboards → Resources** and add:
   - URL: `/local/powerloop-card.js`
   - Type: **JavaScript module**
3. Reload the page.

## One-click setup

1. **Add the card.** Compatible PV, grid and battery power sources can be picked up from the Energy Dashboard.
2. **Quick setup (optional).** Open the editor and select **Import from Energy dashboard** (German: *Aus Energie-Dashboard übernehmen*) for available prices, long-term statistics and consumers. Manually assigned sources are preserved; previously imported sources can be refreshed.
3. **Review the live sources.** Choose PV generation (total or strings), household consumption and/or grid power as appropriate. Battery sources, prices, statistics and appearance are optional.

The redesigned editor separates live power (solar/house, grid and battery), energy history, costs, consumers, appearance and advanced settings. Optional sections are collapsed initially. Every active data source remains editable, and changing or resetting known source assignments does not remove unrelated YAML or layout settings.

See the [entity coverage matrix](ENTITY-AUDIT.md) for all supported sources, priorities, and legacy compatibility.

## What it calculates

| Figure | Source |
|---|---|
| House consumption | measured load sensor, or reconstructed from PV, grid and battery flows |
| Grid import / export | one signed sensor **or** two separate sensors |
| PV power | one total sensor **or** the sum of the strings |
| Costs, savings, feed-in | your power/energy values × your prices |
| Self-sufficiency, self-consumption | from the energy flows |
| Day, month and year figures | from long-term statistics |

Missing readings are distinguished from measured zero. Prices are only used when configured; without suitable counters or statistics the corresponding historical values are unavailable. Plant payback is part of the optional companion cards, not the main ring.

## Configuration

With compatible Energy Dashboard sources, manual assignments are optional. Otherwise, configure the needed live sensors below. You can use the visual editor or YAML.

### Live power (W)

| Field | Meaning |
|---|---|
| `pv` | PV generation (total). If missing or unavailable, valid `pv_strings` are summed |
| `pv_strings` | list of `{ name, entity }` per string (the optional name identifies the assignment in the editor) |
| `load` | house consumption sensor (optional; used to derive grid power when no grid sensor is set) |
| `grid` | signed grid power (`+` = import, `−` = export) |
| `grid_import` / `grid_export` | alternative: two separate sensors; ignored when `grid` is set |
| `battery` | signed battery power (`+` = discharging, `−` = charging) |
| `battery_in` / `battery_out` | alternative: charging and discharging separately |
| `soc` | battery level in % |
| `max_power` | fixed visual PV arc reference in W; if empty, the rating sensor or observed PV peak is used (not a household consumption limit) |
| `pv_capacity_entity` | optional PV rating sensor in W, Wp, kW or kWp |
| `sun` | optional sun entity; defaults to `sun.sun` for sunrise/sunset |

### Prices

`price` and `feed_in_price` – an entity **or** a plain number.

### Year comparison (long-term statistics)

```yaml
year:
  pv: [sensor.pv_string_1_total, sensor.pv_string_2_total]
  buy: sensor.grid_import_total
  sell: sensor.grid_export_total
  charge: sensor.battery_charge_total
  discharge: sensor.battery_discharge_total
```

The import button can fill these sources from the Energy Dashboard. The statistics also supply the day and month views unless you configure separate counters. The editor accepts native sensor selectors and external statistic IDs; external statistics must report kWh.

### Day and month overrides

Only needed if you have your own counters. Each input can be a single entity or a list of entities; the editor also supports an explicit fixed kWh value:

```yaml
day:
  pv: sensor.pv_today
  grid: sensor.grid_import_today
  batt_charge: [sensor.battery_a_charged_today, sensor.battery_b_charged_today]

month:
  pv: sensor.pv_this_month
  grid: sensor.grid_import_this_month
```

### Plant, consumers and scales

- `devices` – list of consumers for the **main consumer** tile, as entity IDs or objects with optional `name`
- `battery_capacity` (kWh), `winter_mode` (an entity), and `winter_reserve` (0–1) – for the estimated charge/discharge time; no device settings are changed
- `ref_day`, `ref_month`, `ref_year` – optional reference values; without them the best day/month/year is used

### Language

German and English are built in and follow your Home Assistant language. Override per card:

```yaml
type: custom:powerloop-card
language: en      # de | en
```

## Companion cards

History details, cost balance, a standalone year comparison, plant data and the consumer list live in the optional companion repository:

**[PowerLoop Extra Cards →](https://github.com/aLimp86/powerloop-extra)**

Both packages can be installed side by side and use the same design language.

## Requirements and limits

- Home Assistant **2024.6 or newer** (sections view).
- The Energy dashboard is recommended, not required – the card also works with plain sensors.
- Day and month can use dedicated counters or long-term recorder statistics; the year view requires long-term statistics.
- Values are read-only; the card never calls services or writes entity states.

## License

MIT – see [LICENSE](LICENSE).

## Development and tests

Run `node --test test/powerloop.test.cjs` (Node.js 18+). The tests exercise the standalone `dist/powerloop-card.js` directly; no build or runtime dependencies are needed. Open `test/preview.html` in a browser to visually inspect the card using synthetic Home Assistant data. Optional browser tests are available with Playwright installed: `node scripts/browser-smoke.cjs`, `node test/editor-browser.cjs`, and `node test/entity-audit-browser.cjs`. Set `CHROMIUM_EXECUTABLE_PATH` to a system Chromium executable when needed. The editor tests use a native-form interface mock and synthetic Home Assistant data.

Power source attribution uses the available meters and, where possible, hourly energy statistics. Without time-resolved measurements, the division between direct PV, grid and battery use is an estimate. In particular, stored energy may have been charged from the grid before the selected period, so reported savings should not be treated as an exact accounting ledger. Historical cost estimates use the configured tariff.
