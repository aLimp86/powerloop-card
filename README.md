# PowerLoop Card

**One click. Done.**
PowerLoop reads the Energy dashboard you already filled in and configures itself – no entity picking, no YAML, no searching for sensors.

```yaml
type: custom:powerloop-card
```

That is the whole setup.

[![Add to Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=aLimp86&repository=powerloop-card)

![PowerLoop Card](docs/preview.gif)

![PowerLoop Card – light mode](docs/preview-light.png)

---

## One-click setup

1. **Add the card.** It immediately picks up PV, grid and battery from your Energy dashboard – the ring shows live consumption and the energy mix right away.
2. **Optional: one more click.** *“Aus Energie-Dashboard übernehmen”* in the editor adds electricity and feed-in prices, the year statistics and your consumers.
3. **Done.** Everything else – costs, savings, self-sufficiency, day/month figures – is calculated by the card.

No card in Home Assistant is faster to set up. If something is missing in your Energy dashboard, the editor tells you exactly what to add – and every value stays editable.

![Editor](docs/editor.png)

## What it calculates for you

| Figure | Source |
|---|---|
| House consumption | from PV + grid + battery, if you have no sensor for it |
| Grid import / export | from one signed sensor or two separate ones |
| PV power | one total sensor **or** the sum of your strings |
| Costs, savings, feed-in | your power/energy values × your prices |
| Self-sufficiency, self-consumption | from the energy flows |
| Day and month figures | from the long-term statistics |
| Payback of the plant | from the statistics and the purchase price |

Nothing is invented: without a price the card shows `–` instead of fake costs, and without statistics it simply leaves those views empty.

## Highlights

- **Live ring** with a dot matrix: generation, battery and grid flow in as animated particles.
- **Period switch**: Live · Day · Month · Year – one click, smooth transitions.
- **Cost and feed-in** right in the ring.
- **No dependencies**, no build step, every Home Assistant theme variable is respected.
- **German and English**, following your Home Assistant language.
- **Visual editor** with a status line: you see at a glance what is set, what is calculated and what is still missing.
- **RESET** button to start over.

## Installation

### Home Assistant Marketplace (recommended)

The Marketplace is the built-in successor of HACS.

1. Open **Marketplace** in the Home Assistant sidebar.
2. **Browse** → **Add via link** (at the bottom) → paste `https://github.com/aLimp86/powerloop-card` → **Add**.
3. Open the entry → **Install** → reload Home Assistant and clear the browser cache.

Or simply click the button above – it opens the repository directly in your Home Assistant.

### Manual

1. Copy `dist/powerloop-card.js` to `config/www/powerloop-card.js`.
2. Settings → Dashboards → **Resources** → add:
   - URL: `/local/powerloop-card.js`
   - Type: **JavaScript module**
3. Reload the page.

## Configuration

Everything is optional. The card works from the Energy dashboard alone – these fields are only for overriding individual values.

### Live power (W)

| Field | Meaning |
|---|---|
| `pv` | PV generation (total). If empty, the strings are summed |
| `pv_strings` | list of `{ name, entity }` per string |
| `load` | house consumption (calculated if empty) |
| `grid` | grid power, signed (+ = import) |
| `grid_import` / `grid_export` | alternative: two separate sensors |
| `battery` | battery power, signed (+ = discharging) |
| `battery_in` / `battery_out` | alternative: charging and discharging separately |
| `soc` | battery level in % |
| `max_power` | ring scale in W – empty = from plant size or observed peak |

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

Feeds the year view and – automatically – the day and month figures. The import button fills all five from the Energy dashboard.

### Daily and monthly values

Only needed if you have your own counters; otherwise they come from the statistics.

```yaml
day:
  pv: sensor.pv_today
  grid: sensor.grid_import_today
```

### Plant, consumers, scales

- `devices` – list of consumers for the “main consumer” tile
- `battery_capacity`, `winter_mode`, `winter_reserve` – for the charge-time estimate
- `ref_day`, `ref_month`, `ref_year` – optional reference values for the arc; without them the best day/month/year is used

## Language

German and English are built in, following your Home Assistant language. Override per card:

```yaml
type: custom:powerloop-card
language: en      # de | en
```

## The other cards

Details, cost balance, year comparison as its own card, plant data and the consumer list live in the optional companion repository:

**→ [powerloop-extra](https://github.com/aLimp86/powerloop-extra)**

Both packages can be installed side by side.

## Requirements and limits

- Home Assistant 2024.6 or newer (sections view).
- An Energy dashboard is recommended, not required – the card also runs on plain sensors.
- Day/month/year need long-term statistics (recorder). Without them those views stay empty.
- Values are read only, the card never writes.

## License

MIT – see [LICENSE](LICENSE).
