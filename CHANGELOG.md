# Changelog

## 2.8.0 – 2026-12-09

Battery: one signed sensor or two.

- The live group now offers **Batterieleistung (Vorzeichen)**, **Batterie laden (W)** and **Batterie entladen (W)**. Set either the signed one or the two split ones – the card calculates `discharge − charge` itself.
- **Import fix:** the Energy dashboard import now only fills fields the current card actually shows. Values that do not belong to the card are reported instead of being written invisibly.
- If a card uses none of the imported values (e.g. the consumer card), the editor says so.
- Editor hints make clear that day/month/year need **kWh counters** – a power sensor (W) alone has no energy history.

## 2.7.0 – 2026-12-08

Fewer entities again: the grid values are derived when they are missing.

- If neither `grid_import` nor `grid_export` is set, the card calculates them from `load − pv − battery`. The ring, autarky and costs then work with just **PV, load and battery**.
- Real grid sensors are still used when present – they are more accurate.

### Minimum setup

```yaml
type: custom:powerloop-card
pv: sensor.pv_power
load: sensor.house_power
battery: sensor.battery_power
price: 0.29
year:
  pv: [sensor.pv_total]
  buy: sensor.grid_import_total
```

## 2.6.1 – 2026-12-08

- The saved-cost calculation now also includes the energy discharged from the battery, not only the PV energy used directly. Applies to live, day, month, year and the payback.

## 2.6.0 – 2026-12-08

The visual editor explains itself.

- Every group now has a one-line note: what it is for and whether it is needed.
- Groups that are entirely optional are marked **“(optional)”** in the title.
- The top hint names the two required fields and lists what the card calculates on its own – so it is clear which entities you can skip.
- German and English.

## 2.5.1 – 2026-12-08

- A plain number is now accepted everywhere a price is allowed (`price: 0.29`), also in the plant card.

## 2.5.0 – 2026-12-08

Far fewer entities needed.

- **Costs, savings and feed-in revenue are calculated** from your power/energy values and the two prices. The fields `cost_saved_*` and `feed_in_*` are gone.
- **Self-sufficiency and self-consumption are calculated** for live, day, month and year. The `autarky` / `self_consumption` entities are gone.
- **Day and month figures come from the long-term statistics** when `year` is configured – `day.*` and `month.*` are now optional and only shown if you already use them.
- The editor no longer asks for the sun entity (it uses `sun.sun` by default) and no longer offers `backup_soc` / `safety_soc`.
- The plant card now calculates the payback from the statistics instead of needing `cost_saved_total` / `feed_in_total`.

## 2.4.0 – 2026-12-05

Less work for Home Assistant, faster reloads.

- **Browser cache:** the year figures are kept in `sessionStorage` for 15 minutes. A page reload no longer re-runs the statistics query – measured ~1.3 s faster until the year data is on screen.
- **Lazy loading:** cards only request statistics when they are (almost) visible. A card that sits far down the dashboard or in a hidden tab waits until it is scrolled into view.
- The ring's background preload follows the same rule.

## 2.3.0 – 2026-12-05

Faster year view on the ring.

- Switching to **Jahr** now only loads the current year instead of the whole history: about **1.9 s → 0.45 s** on a typical installation.
- The year figures are fetched **in the background** about 1.5 s after the card is built, so the click is usually instant.
- Results are cached for 15 minutes.
- The year card and the “Gesamt” view of the cost card still load the full history, as before.

## 2.2.0 – 2026-12-05

- **New:** the visual editor only offers the fields the selected card actually reads. A year card no longer asks for live sensors, the money card no longer asks for battery modes, and so on.
- Switching the **card type** re-filters the field list immediately. Hidden values stay in your config – nothing is deleted.
- Removed the two fields that no card ever displayed (`backup_soc`, `safety_soc`).
- The ring now also offers the **Kosten & Vergütung** fields (used by the “saved” and “grid cost” tiles) and the **main consumers** list (used by the “main consumer” tile).

## 2.1.0 – 2026-12-05

- **New:** language switch – German and English, following the Home Assistant language by default, overridable per card with `language: de | en`. Numbers and dates follow the language.
- **New:** the visual editor has a **Language** field.
- The whole editor is translated as well.

## 2.0.0 – 2026-12-05

Split into two packages. This repository now holds only the energy ring.

- **New:** import from the official Energy dashboard (`energy/get_prefs`) – PV, grid and battery statistics plus electricity and feed-in prices. Never overwrites values you set, and lists what was imported.
- **Removed:** details, cost, year comparison, plant and consumers – now in the optional [powerloop-extra](https://github.com/aLimp86/powerloop-extra) repository.
- The editor only shows the fields the ring needs.
- Bugfix: the cost calculation in the ring was replaced by an error card after a short while.

## 1.0.0 – 2026-12-05

First release with six cards in one bundle.
