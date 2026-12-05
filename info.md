# PowerLoop Card

An animated energy ring for Home Assistant: PV, battery and grid live – with a period switch for day, month and year, self-sufficiency and self-consumption arcs, and cost figures from your prices.

One card, one bundle, no dependencies. Every entity is assigned in the visual editor or in YAML – including an import from the Energy dashboard.

German and English are built in; the card follows your Home Assistant language or a per-card `language: de | en`.

![PowerLoop Card](docs/preview.png)

```yaml
type: custom:powerloop-card
pv: sensor.pv_power
load: sensor.house_power
grid_import: sensor.grid_import
grid_export: sensor.grid_export
battery: sensor.battery_power
soc: sensor.battery_soc
```

Details, cost balance, year comparison, plant data and the consumer list are available in the optional companion repository [powerloop-extra](https://github.com/aLimp86/powerloop-extra).

Full documentation in the [README](README.md).
