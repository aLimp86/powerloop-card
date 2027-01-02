# PowerLoop Card

**Quick setup.** PowerLoop can use compatible Energy Dashboard sources; additional sensors are configurable in the visual editor.

Import available prices, year statistics and consumers, then review the live measurements. The mobile-friendly editor uses native entity selectors and grouped optional inputs. Costs, savings, self-sufficiency and historical figures are calculated from the configured measurements.

Nothing is invented: without a price the card shows `–` instead of fake costs.

![PowerLoop Card](docs/preview.gif)

```yaml
type: custom:powerloop-card
```

With compatible Energy Dashboard sources, this is enough to get started.

German and English are built in. Details, cost balance, year comparison, plant data and consumers live in the optional companion repository [powerloop-extra](https://github.com/aLimp86/powerloop-extra).

Full documentation in the [README](README.md).
