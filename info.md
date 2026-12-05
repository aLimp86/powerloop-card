# PowerLoop Card

Ein animierter Energie-Ring für Home Assistant: PV, Batterie und Netz live – mit Zeitraum-Schalter für Tag, Monat und Jahr, Autarkie- und Selbstverbrauchsbögen sowie Kosten aus deinen Preisen.

Eine Karte, ein Bundle, keine Abhängigkeiten. Alle Entitäten werden im visuellen Editor oder per YAML zugewiesen – inklusive Import aus dem Energie-Dashboard.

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

Details, Kostenbilanz, Jahresvergleich, Anlagendaten und Verbraucherliste gibt es optional im Begleit-Repository [powerloop-extra](https://github.com/aLimp86/powerloop-extra).

Vollständige Dokumentation im [README](README.md).
