# PowerLoop Card

**An animated energy ring for Home Assistant** – PV generation, battery and grid in a single card.
Live, day, month and year: values, colours and scales shift smoothly while self-sufficiency and self-consumption run along the ring as arcs.

![PowerLoop Card](docs/preview.png)

English and German are built in – the card follows your Home Assistant language, or you pick one per card.

---

## Highlights

- **Live ring** with a dot matrix: generation, battery and grid flow into the ring as animated particles.
- **Self-sufficiency and self-consumption** as arcs, fed by your sensors or the daily values.
- **Period switch**: Live · Day · Month · Year – one click, smooth transitions.
- **Cost and feed-in** right in the ring, calculated from consumption and your prices.
- **No dependencies**, no build step for users, every Home Assistant theme variable is respected.
- **Visual editor** for every entity – YAML is optional.
- **Import from the Energy dashboard**: one click pulls in everything that is configured there.

## Installation

### HACS (recommended)

1. HACS → **Frontend** → top-right menu → **Custom repositories**.
2. URL: `https://github.com/aLimp86/powerloop-card`, category **Dashboard**.
3. Install “PowerLoop Card” and reload Home Assistant (clear the browser cache).

### Manual

1. Copy `dist/powerloop-card.js` to `config/www/powerloop-card.js`.
2. Settings → Dashboards → **Resources** → add a resource:
   - URL: `/local/powerloop-card.js`
   - Type: **JavaScript module**
3. Reload the page.

## Quick start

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

Then open the dashboard editor → **Edit**: the card offers a full visual editor. It only shows the fields the ring actually uses.

![Editor](docs/editor.png)

### Import from the Energy dashboard

If the official **Energy dashboard** is set up, the *“Import from Energy dashboard”* button in the editor fills in:

| Field | Source in the Energy dashboard |
|---|---|
| `price` | Grid import → price entity |
| `feed_in_price` | Grid export → price entity |
| `year.pv` | all solar sources |
| `year.buy` / `year.sell` | grid import / export |
| `year.charge` / `year.discharge` | battery charge / discharge |

Only **empty** fields are filled – values you already set stay untouched, and the editor lists exactly what was imported. Every field can still point at a different entity afterwards.

> Live power (W) and state of charge are not part of the Energy dashboard – it only knows energy meters (kWh). Those fields stay yours.

## Language

The card ships with **German and English**. By default it follows the language of Home Assistant; per card you can override it:

```yaml
type: custom:powerloop-card
language: en      # de | en  (omit to follow Home Assistant)
```

In the visual editor this is the **Language** field under *General*. Numbers and dates switch with it (`1.3 kW` vs `1,3 kW`), unless you set `locale` explicitly.

## Configuration

All fields are optional except `pv` and `load`.

> **Only what Home Assistant cannot know is asked for.** Costs, savings, feed-in revenue, self-sufficiency and self-consumption are calculated by the card from your power and energy values plus the two prices. Day and month figures come from the long-term statistics when `year` is configured – no extra daily/monthly counters needed.

### General

| Field | Type | Meaning |
|---|---|---|
| `title` / `subtitle` | text | card heading |
| `language` | `de` / `en` | UI language, defaults to Home Assistant |
| `locale` | text | number format, e.g. `de-DE` (default: derived from the language) |
| `show_periods` | bool | show the period switch (default `true`) |

### Live power (W)

| Field | Meaning |
|---|---|
| `pv` | PV generation |
| `load` | house consumption |
| `grid_import` / `grid_export` | grid import / export |
| `battery` | battery power, signed (charging positive) |
| `soc` | battery level in % |
| `max_power` | scale maximum in W, default `6000` |

### Prices and battery

| Field | Meaning |
|---|---|
| `price` | electricity price (entity or number) |
| `feed_in_price` | feed-in tariff (entity or number) |
| `battery_capacity` | capacity in kWh (number) |
| `battery_status`, `charge_mode`, `backup_mode`, `winter_mode` | status and mode entities |
| `winter_reserve` | winter reserve, 0–1 |

### Daily and monthly values (kWh) – optional

`day.*` and `month.*` are **not required**. If `year` is configured, the card derives today's and this month's values from the statistics. Only set them if you have your own counters:

```yaml
day:
  pv: sensor.pv_today
  grid: sensor.grid_import_today
month:
  pv: sensor.pv_month
```

### Year comparison (long-term statistics)

```yaml
year:
  pv: [sensor.pv_string_1_total, sensor.pv_string_2_total]
  buy: sensor.grid_import_total
  sell: sensor.grid_export_total
  charge: sensor.battery_charge_total
  discharge: sensor.battery_discharge_total
```

These values need **long-term statistics** (recorder). Without them the year view stays empty – and day/month are taken from your own counters instead.

### Reference values for scales

`ref_day`, `ref_month`, `ref_year` set the 100 % mark of the bars (kWh).

## The other cards

Details, cost balance, a standalone year comparison, plant data and the consumer list live in the optional companion repository:

**→ [powerloop-extra](https://github.com/aLimp86/powerloop-extra)**

Both packages can be installed side by side; they share no code and do not interfere.

## Requirements and limits

- Home Assistant 2024.6 or newer (sections view).
- The ring works with plain live sensors. Day/month/year need statistics or daily counters.
- Values are read only, the card never writes.

## Development

The shipped artefact is `dist/powerloop-card.js` – a single ES module with no dependencies, usable directly as a dashboard resource.

## License

MIT – see [LICENSE](LICENSE).
