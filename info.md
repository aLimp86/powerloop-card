# PowerLoop Card

**One click. Done.** PowerLoop reads the Energy dashboard you already filled in and configures itself – no entity picking, no YAML.

Add the card and it shows live consumption and the energy mix immediately. One more click adds prices, year statistics and consumers; costs, savings, self-sufficiency and day/month figures are calculated by the card.

Nothing is invented: without a price the card shows `–` instead of fake costs.

![PowerLoop Card](docs/preview.png)

```yaml
type: custom:powerloop-card
```

That is the whole setup.

German and English are built in. Details, cost balance, year comparison, plant data and consumers live in the optional companion repository [powerloop-extra](https://github.com/aLimp86/powerloop-extra).

Full documentation in the [README](README.md).
