# PowerLoop Card

Ein animierter Energie-Ring für Home Assistant: PV, Batterie und Netz live – dazu Tag, Monat, Jahr, Kosten, Anlagendaten und eine Verbraucherliste mit eigenem Grafen.

Sechs Ansichten, ein Bundle, keine Abhängigkeiten. Alle Entitäten werden im visuellen Editor oder per YAML zugewiesen.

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

Vollständige Dokumentation im [README](README.md).
