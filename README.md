# PowerLoop Card

<p align="center">
  <a href="https://github.com/aLimp86/powerloop-card/releases/latest"><img src="https://img.shields.io/github/v/release/aLimp86/powerloop-card?style=flat-square&color=ffa726" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/aLimp86/powerloop-card?style=flat-square" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/Home%20Assistant-2024.6%2B-03a9f4?style=flat-square" alt="Home Assistant 2024.6 or newer">
  <img src="https://img.shields.io/badge/Energy%20dashboard-auto--configured-66bb6a?style=flat-square" alt="Configured from the Energy dashboard">
</p>

**One click. Done.**
PowerLoop reads the Energy dashboard you already filled in and configures itself – no entity picking, no YAML, no searching for sensors.

```yaml
type: custom:powerloop-card
```

That is the whole setup.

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
- **Visual editor** with a status line showing what is set, what is calculated and what is missing.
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

1. **Add the card.** PV, grid and battery are picked up from your Energy dashboard immediately – the live ring works right away.
2. **Optional: one more click.** *“Aus Energie-Dashboard übernehmen”* in the editor adds electricity and feed-in prices, the year statistics and your consumers.
3. **Done.** Costs, savings, self-sufficiency, self-consumption and the day/month/year values are calculated by the card.

The editor tells you what is still missing, and every value stays editable.

![PowerLoop Card editor](docs/editor.png)

## What it calculates

| Figure | Source |
|---|---|
| House consumption | measured load sensor, or reconstructed from PV, grid and battery flows |
| Grid import / export | one signed sensor **or** two separate sensors |
| PV power | one total sensor **or** the sum of the strings |
| Costs, savings, feed-in | your power/energy values × your prices |
| Self-sufficiency, self-consumption | from the energy flows |
| Day, month and year figures | from long-term statistics |
| Payback of the plant | from the statistics and the purchase price |

Nothing is invented: without a price the card shows `–` instead of fake costs, and without statistics those views stay empty.

## Configuration

Everything is optional. The card works from the Energy dashboard alone – these fields only override individual values.

### Live power (W)

| Field | Meaning |
|---|---|
| `pv` | PV generation (total). If empty, `pv_strings` are summed |
| `pv_strings` | list of `{ name, entity }` per string |
| `load` | house consumption sensor (optional; used to derive grid power when no grid sensor is set) |
| `grid` | signed grid power (`+` = import, `−` = export) |
| `grid_import` / `grid_export` | alternative: two separate sensors; ignored when `grid` is set |
| `battery` | signed battery power (`+` = discharging, `−` = charging) |
| `battery_in` / `battery_out` | alternative: charging and discharging separately |
| `soc` | battery level in % |
| `max_power` | ring scale in W – empty = plant size or observed peak |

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

The import button fills all five from the Energy dashboard. These statistics also supply the day and month views unless you configure separate counters.

### Day and month overrides

Only needed if you have your own counters:

```yaml
day:
  pv: sensor.pv_today
  grid: sensor.grid_import_today

month:
  pv: sensor.pv_this_month
  grid: sensor.grid_import_this_month
```

### Plant, consumers and scales

- `devices` – list of consumers for the **main consumer** tile
- `battery_capacity`, `winter_mode`, `winter_reserve` – for the charge-time estimate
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
- Day/month/year need long-term statistics (recorder). Without them those views stay empty.
- Values are read-only; the card never calls services or writes entity states.

## License

MIT – see [LICENSE](LICENSE).

## Development and tests

Run `node --test test/powerloop.test.cjs` (Node.js 18+). The tests exercise the standalone `dist/powerloop-card.js` directly; no build or runtime dependencies are needed. Open `test/preview.html` in a browser to visually inspect the card using synthetic Home Assistant data. An optional browser smoke test is available with Playwright installed: `node scripts/browser-smoke.cjs` (set `CHROMIUM_EXECUTABLE_PATH` if using a system Chromium).

Power source attribution uses the available meters and, where possible, hourly energy statistics. Without time-resolved measurements, the division between direct PV, grid and battery use is an estimate. In particular, stored energy may have been charged from the grid before the selected period, so reported savings should not be treated as an exact accounting ledger. Historical cost estimates use the configured tariff.
