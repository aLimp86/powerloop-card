# Changelog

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
