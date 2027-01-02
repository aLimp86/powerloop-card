# Changelog

## 4.1.3 – 2027-01-02

### Improved

- Redesigned the visual editor with focused live-power sections, Energy Dashboard quick setup, optional history and costs, native selectors and mobile-friendly disclosures.
- Added fixed tariff input, editable day/month overrides with multiple entity sources, external statistic IDs, configured-source indicators and guarded reset.
- Audited ring data dependencies and their editor coverage. Exposed the optional PV rating source and removed the unused main-consumer icon from the editor without deleting existing YAML fields.

### Fixed

- Calculate direct PV, grid and battery-to-home flows consistently across live and historical modes. Grid energy used to charge the battery and battery energy exported to the grid no longer count as household consumption. When a load meter is configured, its measured value takes precedence.
- Normalize live power units (W, kW, MW, mW), energy counters to kWh and PV reference ratings (W/Wp/kW/kWp). Invalid or unavailable configured sensors are distinct from a measured zero; historical data can fall back to valid statistics.
- Correctly handle legacy string-form consumers, refresh the configured or default sun source, and use the same day battery-charge source for the previous-day comparison.
- Guard the year view when no statistics are configured and refresh year/month statistics periodically while visible. Preserve the time-resolved daily charging split when available.
- Pause animation when the ring is outside the viewport or the browser is hidden; clean up animation frames, media-query listeners and observers on disconnect.
- Escape user-defined labels and sensor-derived text before inserting HTML.

### Compatibility

- Existing YAML remains compatible. Legacy fields that do not affect the main ring are preserved but not presented as active data sources in its editor.
- Add dependency-free Node regression tests and optional browser regressions for energy allocation, units, historical statistics, editor coverage and rendering.

## 4.1.2 – 2026-12-31

### Fixed

- **Grid-charged batteries no longer hide the PV segment:** month (and current-day) ring values now separate PV charging from grid charging using hourly statistics. Battery charging is only subtracted from PV up to the PV energy available in each hour; grid-charged energy is removed from the direct grid share instead. Grid-charged energy also no longer inflates the PV savings calculation.
- **Automatic energy unit conversion:** statistics and day/month override sensors are normalized from Wh/MWh (and kJ/MJ) to kWh using their `unit_of_measurement`. This fixes e.g. the SMA `Daily Yield` sensor (Wh) showing 173 MWh instead of about 173 kWh.
- **Fallback when hourly data is unavailable:** if the hourly statistics do not match the day/month totals, the previous calculation is retained.

## 4.1.1 – 2026-12-31

### Fixed

- **Month PV missing with partial manual overrides:** a `month:` block now merges with the automatic long-term statistics field by field instead of replacing them completely. Missing, unavailable or zero PV overrides fall back to the statistics, so the PV segment is no longer hidden while grid and battery remain visible. The same merge applies to `day:` overrides.
- **PV string lists in day/month overrides:** `day.pv` and `month.pv` now accept a list of sensors and sum them; `year.pv` also accepts a single entity as well as a list.
- **PV surplus fallback:** if manual feed-in or battery-charge overrides make the PV surplus zero or negative while the statistics show a positive surplus, the automatic PV, feed-in and battery-charge values are used for that period.

## 4.1.0 – 2026-12-30

### Added

- **Battery charge/discharge values on the ring:** in Tag, Monat and Jahr the battery arc now shows the charged and discharged energy beneath it (`↑ … ↓ … kWh`), with a single unit at the end. Month values use whole numbers; small positive values round up to the smallest display step, matching the battery callout and arc values. The values use the same state-of-charge colour as the battery percentage and arc.
- **Charging/discharging values coloured by state of charge:** the charge/discharge line under the battery arc follows the same red → orange → green colour blend as the battery percentage and arc.

### Changed

- **Energy values below euro amounts:** the numeric value now uses the bold primary text colour while the unit stays in the regular secondary colour, matching the main-consumer watt value. This applies consistently in Live, Tag, Monat and Jahr for savings, grid cost and feed-in tariff.
- **Ring callouts know their final positions immediately:** during Live → Tag/Monat/Jahr transitions the overlays are placed in a fixed priority order (PV → battery → grid) within the same frame, so newly appearing values start at their final position and the battery makes room for PV instead of PV moving afterwards.
- **Protected text zones:** keep-out zones are now computed per text line, including the new energy/watt subvalues, with a tight 2 px margin. Callouts stay clear of the main-consumer, feed-in, savings and grid-cost text, and may move sideways beyond their colour segment when no space remains inside it.

### Fixed

- **Ring callout overlaps on narrow cards:** PV, battery and grid values no longer overlap the euro/energy values or each other in Live, Tag, Monat and Jahr; the battery overlay remains visible in Tag/Monat/Jahr.

## 4.0.60 – 2026-12-30

### Added

- **Energy values below euro amounts (default on):** the ring now shows the matching physical value beneath the price values — live power in W/kW and energy in kWh/MWh for Tag, Monat and Jahr — for savings, feed-in tariff and grid cost. Can be turned off with the new editor option **„Energiewerte unter Euro-Beträgen anzeigen“**.

### Fixed

- **Editor categories stay open:** expanding a category and changing an option no longer collapses it on the next re-render. Categories now keep their open/closed state until the user closes them.

## 4.0.59 – 2026-12-29

### Fixed

- **Daily values after midnight:** the Tag/Heute view no longer turns empty after the first day. The year statistics cache key now includes the local date, so cached data from the previous day is ignored instead of being reused for up to 24 hours.
- **Fresh daily values:** today's PV, grid, feed-in, battery and consumption values are now fetched separately with a short in-memory cache, refreshed every 5 minutes, when the tab becomes visible and at midnight. Month/year history remains cached. Previously the day values were only derived from the cached year query and could stay empty or frozen until a reload.

## 4.0.58 – 2026-12-28

### Fixed

- **English ring sidebar label:** the right-hand side label on the ring now translates `VERGÜTUNG` to **FEED-IN** in English mode instead of staying German when feed-in exceeds grid cost.

## 4.0.57 – 2026-12-28

### Fixed

- **English ring abbreviations on iPhone:** English arc labels now use fixed path-length thresholds instead of browser text measurement, so Safari/iOS reliably shows **SELF-SUFF.** and **SELF-CONS.** on mobile and tablet rings instead of clipping `SELF-SUFFICIENCY`. Full English labels are used only on wide desktop rings.

## 4.0.56 – 2026-12-28

### Fixed

- **English ring labels no longer clip on iPhone:** English arc labels now switch to the short form (**SELF-SUFF.** / **SELF-CONS.**) based on the measured text width and a safety margin. The full `SELF-SUFFICIENCY` / `SELF-CONSUMPTION` labels are only used on wide rings where they fit without relying on SVG text compression.

## 4.0.55 – 2026-12-28

### Fixed

- **English translation completeness:** added missing translations for PV and grid status labels, battery charge/backup modes, cost-balance period headings, comparison labels and battery ETA (`until`).
- **English abbreviations and wording:** narrow ring labels now use **SELF-SUFF.** and **SELF-CONS.** instead of `AUT.`/`SV`; `BEREIT` is **READY** (distinct from `RUHT`/**IDLE**), `WEITERES GERÄT` is **MORE DEVICES**, `Eintrag` is **Entry**, and monthly chart labels use **kWh**.
- **Unconfigured card:** the empty-state and editor hint are now translated in English.

## 4.0.54 – 2026-12-24

### Fixed

- **Ring callouts keep clear of the main consumer on narrow cards:** the PV callout can now move up to 1.2 rad instead of staying behind the main-consumer keep-out zone on narrow rings.
- **Small active energy sources remain visible:** the ring, arcs and overlays keep a minimum share for active PV, grid and battery sources, and day/month ring weights no longer drop small active contributions during rounding.
- **Battery SOC display:** nonzero SOC is shown as at least 1%; 0% remains 0%, and the charge/discharge ETA uses the raw SOC.

## 4.0.51 – 2026-12-20

### Fixed

- **“Daten werden geladen …” no longer stays permanently on the Kostenbilanz chart:** `_kLive(false)` ran on every card update through `_kcLoad()` and unhid the loading label before the cached-key early return, so live sensor updates left it visible over the graph. Live updates now leave the loading state untouched (only the Live tab hides it) and the chart keeps showing its bars.
- **Clear empty/error states and animation resilience:** empty/failed Kostenbilanz statistics show “Keine Daten verfügbar”; the details 24 h chart retries every 60 s after a failure and shows the error instead of “Daten werden geladen …”; the year comparison clears its loading skeleton on error; the consumer chart shows “Keine Daten in den letzten 24 Stunden” when history is empty or fails. The Kostenbilanz ResizeObserver restarts a running animation on real size changes instead of cancelling it.

## 4.0.50 – 2026-12-19

### Fixed

- **Kostenbilanz chart animation restored and smoothed:** live state updates during an animation called `_kcLoad()` on the same cached hour, which redrew the chart and cancelled the running bar animation. Cached loads now leave a running animation alone, and clicking the already active range no longer replays it. The bars now grow over a 1.2 s ease-in-out animation while axes and labels come from a cached static layer, with no text/layout redraw per frame; reduced motion and hidden tabs show the chart instantly.

## 4.0.49 – 2026-12-19

### Changed

- **Details charts draw in smoothly again:** switching ALLE / PHOTOVOLTAIK / NETZ now reveals the chart line and area with a 1.2 s ease-in-out animation instead of an instant switch. Static axes and labels are rendered once into a cached layer and only the data layer is composited per frame, so the animation stays smooth without redrawing text or re-running layout. `prefers-reduced-motion` and hidden tabs show the chart instantly.

## 4.0.48 – 2026-12-19

### Changed

- **Details charts no longer redraw rapidly on tab switch:** switching between ALLE / PHOTOVOLTAIK / NETZ / BATTERIE no longer starts the 620 ms wipe animation that repainted each chart canvas on every frame, and ALLE no longer triggers an extra redraw. The pre-rendered charts are shown immediately; the unused `_areaAnimate` animation path and clip code were removed.

## 4.0.47 – 2026-12-19

### Fixed

- **Year comparison no longer reloads in a loop:** with a localStorage cache older than 10 minutes, the scheduled background refresh read the same stale cache entry again and rescheduled itself every 1.2 seconds. The stale entry is now removed before the refresh request, so it fetches fresh data once and stops.

### Changed

- **Year comparison updates in place:** switching the category or comparison year no longer rebuilds the whole chart DOM or replays the bar entrance animation. Only changed bar heights, colours, labels, tooltip texts and summary/legend/table contents are written; unchanged markup is skipped. The now-unused `pl-bars-in` / `plGBar` animation code was removed.

## 4.0.46 – 2026-12-19

### Changed

- **Colorloop frame removed:** the separate conic-gradient outline around the ring card (`hero::after` / `--ring-grad`) was removed. When `bg_spiral` is enabled, only the soft coloured background tint and inner glow show inside the card; the visible border, radius and shadow always come from the active Home Assistant theme. Dead ring-gradient code was removed.

## 4.0.44 – 2026-12-19

### Changed

- **Ring card follows the theme shape:** the ring frame, hero and spiral layers now use the same theme radius chain as `ha-card` (`--ha-card-border-radius` → `--lumina-card-radius` → `--ha-border-radius-lg` → 12px) instead of a fixed 24px fallback, so the coloured background stays inside the rounded theme card shape.
- **Background spiral is opt-in:** “Farbspirale im Hintergrund” (`bg_spiral`) now defaults to off when the option is not set – the card then uses the plain theme surface and frame. Only with `bg_spiral: true` are the coloured spiral background, ring outline and glow shown, overlaying the theme frame.

## 4.0.43 – 2026-12-19

### Fixed

- **Visible theme card border restored:** `ha-card` now falls back to HA's standard 1px border width when `--ha-card-border-width` is not set, instead of forcing 0px. The active theme's orange card border (`--ha-card-border-color`) is therefore visible around every PowerLoop card again, matching normal Home Assistant cards.

## 4.0.42 – 2026-12-19

### Fixed

- **Cards follow the active Home Assistant card frame again:** the forced `ha-card` styling now uses the standard HA theme variables in the right order – `--ha-card-background` before the legacy Lumina fallback, `--ha-card-border-radius` with `--ha-border-radius-lg` instead of a hardcoded 20px fallback, and `--ha-card-backdrop-filter` as well as `--ha-card-box-shadow` – so the theme's card frame, radius and glow are no longer overridden.

## 4.0.41 – 2026-12-19

### Fixed

- **Energy-dashboard device import uses the configured power sensors:** “Aus Energie-Dashboard übernehmen” now takes each device's `stat_rate` power sensor directly from the Energy dashboard configuration instead of guessing it through the device registry. Devices without a registry link (e.g. Netzwerktechnik) are now imported, and devices sharing a device ID (e.g. LWZ Heizen/Warmwasser/Kühlung) get their own power sensors instead of all picking the same compressor sensor. The registry lookup stays as fallback for older Energy dashboard configs without `stat_rate`.
- **Device power values respect sensor units:** consumer list, top-consumer display and history charts normalize `kW`/`MW`/`mW` device power sensors to watts, so mixed-unit devices sort, sum and plot correctly.

## 4.0.40 – 2026-12-19

### Changed

- **Classic theme removed:** the classic design is gone completely – the global design-switch card (`powerloop-theme-switch`), the saved classic preference (`powerloop_classic_design`), the per-card `classic_layout` option, all classic styles and the classic colour branch were removed. PowerLoop cards now always follow the active Home Assistant theme.
- **Ring background spiral kept as a card option:** the former classic background setting is now **“Farbspirale im Hintergrund”** (`bg_spiral`, enabled by default). It tints the ring card background with the theme-derived PV/battery/grid spiral and can be switched off in the editor.
- **Dead code cleanup:** removed CSS custom properties, rules, translations and editor fields left behind by the classic design, plus the theme-switch registration.

## 4.0.39 – 2026-12-19

### Fixed

- **No unstyled card flash on page reload:** `ha-card` now receives an immediate theme-based card surface (Lumina card variables when present, otherwise standard HA `--ha-card-*` variables) on first paint. Cards appear rounded with the theme background/glass effect right away instead of showing a square white outline until the theme injects its card CSS.

## 4.0.38 – 2026-12-19

### Fixed

- **Design switch card matches the other cards:** the theme switch now adopts the card-surface variables (`--ha-card-box-shadow`, background, border, radius) from the other PowerLoop cards on the dashboard. This fixes the case where a theme/extension injects a custom card shadow override into the PowerLoop cards but not into the design-switch element, leaving it with a darker/outlined fallback surface.

## 4.0.37 – 2026-12-19

### Changed

- **Cards follow the Home Assistant theme surface:** PowerLoop no longer paints its own opaque card background, section/category tint gradients, custom border/shadow or ring background-glow layer in HA-Theme mode. The standard `ha-card` now provides background, border, radius and shadow from the active theme (so transparent/glass themes show through). The design-switch card uses `ha-card` as well.
- **Classic mode keeps its original surfaces:** with "Klassisch" active, the fixed classic card backgrounds, borders, shadows and ring tint layer remain unchanged. Obsolete duplicate normal-mode surface rules were removed.

## 4.0.36 – 2026-12-19

### Changed

- **Code cleanup without behaviour changes:** removed unused CSS classes/rules (old stats, all-list, legend, hover-card and `clst` leftovers) and redundant opacity overrides; deleted dead helper methods/branches (`_consLockScroll`, `_setDeep`, unused ring `_fov`, unused `flyTo`/`isYr` and a disabled `if (false)` motion branch); and trimmed trivial properties from the segmented-thumb helper. Bundle size reduced by about 7 KB (card) and 6.6 KB (extra).

## 4.0.35 – 2026-12-19

### Added

- **Graph entrance animations on selection:** selecting a tab, period, metric, year or consumer now animates the graph instead of snapping. 24-hour detail charts reveal lines and areas from left to right; the consumer history draws its SVG line with a fading area and delayed end marker; Kostenbilanz bars grow from the baseline with a subtle left-to-right wave; Jahresvergleich bars grow with a short stagger. Hover, live refreshes and resizing still redraw instantly, and all animations respect `prefers-reduced-motion`.

## 4.0.34 – 2026-12-19

### Changed

- **Dragged thumb adopts the colour of the field under it:** while dragging, the thumb ring and subtle tint blend into the active colour of the field currently under the thumb (e.g. PV, grid, battery or metric colours), without activating intermediate fields or switching panels. On release it stays on the final target's colour.

## 4.0.33 – 2026-12-19

### Fixed

- **Reliable thumb dragging on touch devices:** pointer tracking now uses window-level move/up listeners instead of pointer capture, and the active pill disables browser panning (`touch-action: none`) while being dragged. This prevents iOS Safari from cancelling the gesture or leaving the thumb stuck.
- **Only the selected target is highlighted:** during a drag, intermediate tabs/fields no longer receive the active `.on` state, colour or zoom; the source stays selected until release, then only the release target becomes active and its panel/card is shown. This removes the brief flashing of intermediate dashboards while dragging or clicking.

## 4.0.32 – 2026-12-19

### Added

- **Animated draggable pill thumb for segmented switches:** every segmented pill control (period, details tabs, year metric/year, cost period, plant tabs, consumer range and design switch) now has a sliding thumb with spring animation to the active field. The thumb uses the active label colour as its 1 px ring with a subtle tint.
- **Touch/pen drag with stretch and snap:** on touch and pen the active thumb can be dragged; it follows the finger, morphs to the neighbour field width, highlights and slightly zooms the target once past the halfway point, and snaps to the chosen field on release. Mouse interaction stays click-only.
- **Keyboard and motion support:** Arrow keys (plus Home/End) move selection and focus; `prefers-reduced-motion` disables spring, zoom and colour transitions so changes snap immediately. Thumb colours adapt to HA theme, classic mode and high-contrast mode; forced-colors falls back to native Highlight styling.

## 4.0.31 – 2026-12-19

### Changed

- **Solid data-series lines in all 24-hour charts:** removed the index-based dash/dot strokes from the shared area chart, so Photovoltaik, Netz, Batterie, PV-Strings, Netzbezug/Einspeisung and Batterieleistung are all drawn as solid lines. Dashed guide lines (zero baseline, hover crosshair) remain only where they serve as a reference.
- **Clearly separated PV string colours:** String 1/2/3 now use distinctly spaced, contrast-checked warm tones derived from the PV hue anchor (gold, orange, rose-coral) instead of near-identical yellow/orange picks, so overlapping strings stay distinguishable by colour as well as by their legend markers. End-point and hover markers now use the same square/circle/diamond shapes as the legend.

## 4.0.30 – 2026-12-19

### Changed

- **Modern prior-year bars in Jahresvergleich:** replaced the diagonal hatching of previous-year bars and the legend swatch with a soft tonal gradient and subtle 1 px outline in the active metric colour. Current-year bars remain solid for clear contrast in light and dark themes (high-contrast mode strengthens the outline).
- **Consumer history chart matches the selected consumer:** the chart line, area fill, current-point marker, crosshair and plot surface now use the same theme navigation/primary colour as the highlighted consumer row. Classic mode automatically keeps the neutral white/black accent.

## 4.0.29 – 2026-12-19

### Fixed

- **iPhone tooltip flicker in the year chart:** tapping a month bar no longer relies on sticky iOS `:hover`, which briefly closed and reopened the overlay. On touch devices the tooltip is now opened explicitly via a persistent `tipon` state on pointerdown, stays open until tapping another bar or outside, survives live data re-renders, and only one tooltip is active at a time. Mouse hover styling is limited to fine-pointer devices; keyboard focus behaviour is unchanged.

## 4.0.28 – 2026-12-19

### Changed

- **Consumer selection highlight:** the selected consumer row now uses the theme navigation/primary colour for tint, border, icon, share bar and a subtle inner/outer glow instead of the dim neutral consumer tone, making it clearly stand out from the other rows. Classic mode uses its neutral white/black highlight automatically.

## 4.0.27 – 2026-12-19

### Fixed

- **Cost-chart Y-axis label clipping:** the left chart padding in the Kostenbilanz balance chart is now measured from the actual rendered label width (`measureText`), so long values such as `1.272,9 €` keep their leading digit fully visible instead of being clipped at the canvas edge.

## 4.0.26 – 2026-12-19

### Changed

- **Thinner pill outline and type:** selection pills now use a 1 px inset outline instead of 1.5 px (high-contrast mode keeps 1.5 px) and a medium 500 active font weight instead of semibold 600; inactive pills stay regular 400.

## 4.0.25 – 2026-12-19

### Changed

- **Selection pills 34 px:** visible pill height reduced from 36 px to 34 px; the invisible ::after hit zone is extended to ±5 px so the touch target stays 44 px high. Large-text mode still uses 44 px visual height.

## 4.0.24 – 2026-12-19

### Changed

- **Slimmer selection pills:** segmented-control pills are now 36 px high visually instead of 44 px (including the design switch card), while the tappable area remains 44 px high via an invisible ::after hit zone. Large-text mode keeps 44 px visual height. More compact look, HIG touch-target compliant.

## 4.0.23 – 2026-12-19

### Changed

- **Design switch pill styling:** the `HA-THEME` button now uses the same active-pill style as the other PowerLoop navigation pills – primary colour directly for text, 15 %/46 % tint and border in light themes (16 %/50 % dark), 11 px horizontal padding, normal weight inactive / 600 active. Classic mode keeps its neutral black/white/grey styling.

## 4.0.22 – 2026-12-19

### Fixed

- **Ring overlay crossfade:** reworked the transition between “Einspeisevergütung” and “Hauptverbraucher”. The fading-out overlay now keeps both its old value and its inline colour (green/red) until it is fully transparent, so the text no longer changes colour mid-fade. Both overlays are cross-faded with smooth JS-driven opacity curves without conflicting CSS transitions; the 0.5 s gap on switching back to Live is gone. Reduced-motion mode also drops transition delays immediately.

## 4.0.21 – 2026-12-18

### Changed

- **Theme-anchored semantic hues:** the PV/grid/battery colours now derive their hue from the active theme’s semantic colours when they fall in the correct family – PV from `--warning-color` clamped to 18–36°, grid from `--info-color`/primary clamped to 190–235°, battery from `--success-color` clamped to 115–165° – and fall back to 30°/208°/143° otherwise. Saturation cap, background blending and 4.5:1 contrast adjustment stay in place.

## 4.0.20 – 2026-12-18

### Changed

- **Design switch labels:** the global switch card now shows `DESIGN` on the left with the segmented options `HA-THEME` and `KLASSISCH`, matching the compact reference layout; the active label uses a toned mix of theme primary and text colour for better readability.

## 4.0.19 – 2026-12-18

### Changed

- **Fixed semantic colour families in theme mode:** PV is always an orange tone, grid always a bluish tone and battery always a green tone, regardless of the active Home Assistant theme. Tones are derived from the theme’s saturation/vividness and blended slightly with the card background, with automatic lightness adjustment to keep at least 4.5:1 contrast on light and dark surfaces – recognizable but not garish. Classic design keeps its original fixed palette.

## 4.0.18 – 2026-12-18

### Fixed

- **Design switch card shadow:** the global `powerloop-theme-switch` card now uses the same card shadow (`0 10px 30px rgba(0, 0, 0, .20)`) as the other PV dashboard cards in standard mode, so it no longer appears flat.

## 4.0.17 – 2026-12-18

### Fixed

- **Global classic switch in light themes:** theme detection for classic mode now reads the Home Assistant theme text colour from the document instead of the card’s overridden classic `--primary-text-color`, so all cards consistently switch to the light classic palette (`#fefaf8`, black text) when the active HA theme is light and to the dark classic palette (`#1f2027`, white text) when it is dark. The switch card uses the same detection.

## 4.0.16 – 2026-12-18

### Added

- **Global classic design switch:** new `custom:powerloop-theme-switch` card (placed in the PV dashboard) toggles the classic pre-theme design for **all** PowerLoop cards at once (ring, details, money, year, tech, consumer). State is stored per browser (`localStorage`) and broadcast live, so every card switches immediately without reload. Classic mode now covers fixed orange/blue/teal data palette, classic opaque card surfaces `#1f2027` / `#fefaf8`, classic borders/shadows, neutral white/black/grey typography, neutral selection pills across all cards, and existing per-card classic/background options still work.

## 4.0.15 – 2026-12-18

### Added

- **Classic ring background switch:** new card setting `classic_background` (editor toggle “Klassischer Hintergrund (folgt dem Ring)”, default on) controls the category-following background layer of the ring card: the radial-masked conic tint and inner glow follow the ring’s PV/grid/battery mix. Turning it off leaves a flat card surface (classic or theme) while keeping text, pills, ring and border unchanged. Works independently of the classic design switch.

## 4.0.14 – 2026-12-18

### Changed

- **Classic ring design typography & controls:** in classic mode, text now uses neutral white (dark theme) or black (light theme) with grey secondary/disabled tones instead of the active theme's text colours; the period selector pills use neutral white/black/grey instead of orange. Only the font family continues to follow the theme.

## 4.0.13 – 2026-12-18

### Added

- **Classic design switch for the ring card:** new card setting `classic_layout` (editor toggle “Klassisches Design (Orange, vor Theme-Umstellung)”) restores the pre-theme ring card look on demand: fixed orange/blue/teal palette, orange navigation pills, classic opaque surface `#1f2027` / `#fefaf8`, classic border, 20 px radius fallback and classic shadow, with matching high-contrast and forced-colors variants. Default remains the standard Home Assistant theme layout.

## 4.0.12 – 2026-12-18

### Fixed

- **Apple HIG review (PV dashboard):**
  - Details card: battery mode controls (`Lademodus` / `Backup-Modus`) use compact spacing in regular card widths so both groups stay on one row and are no longer clipped at the card bottom on wide theme fonts (e.g. Matrix). Buttons keep their 44 px targets.
  - Consumer card: device icons and usage bars now use the theme's secondary text colour instead of the very dim disabled tone, improving legibility/contrast while keeping the muted neutral look.

## 4.0.11 – 2026-12-18

### Changed

- **Navigation pills use the standard theme primary colour:** neutral active pills (period, range, mode and category-overview selectors) no longer inherit the PV/warning token (which looked orange); they now follow the theme's `--primary-color` via a dedicated `--pl-nav` token. Category-specific tabs keep their theme-derived category shades.

## 4.0.10 – 2026-12-18

### Fixed

- **Selection fields fit their outer edge again:** segmented controls no longer shrink inside flexible card layouts, so every active pill keeps its full 44px height with a uniform inset and concentric rounding inside the outer pill. On theme fonts with wider metrics (e.g. Matrix), the year-comparison card now adapts its bar-chart height to the available space instead of squashing the category and year selectors.

## 4.0.9 – 2026-12-18

### Fixed

- **Selection fields & tints:** fixed an invalid CSS variable reference in the `color-mix()` tints introduced in 4.0.6; active pills again show their background and border across category, period, range and year selectors, and all soft card/chart tints are restored.
- **Theme colours:** the adaptive battery/grid palette logic is applied reliably; stale compressed copies of the old bundle were removed so the current stylesheet and script load.

## 4.0.8 – 2026-12-18

### Changed

- **Battery/grid colours:** swapped the theme colour logic so the grid takes `--info-color` (the blue tone in standard themes) and the battery takes `--primary-color`; when info is unavailable, the grid falls back to primary and the battery to success. Distinct-shade fallback keeps ring categories separated.

## 4.0.7 – 2026-12-18

### Changed

- **Theme-derived palette:** removed fixed category colours; all accents are computed from standard Home Assistant theme colours (`--primary-color`, `--accent-color`, `--success-color`, `--warning-color`, `--error-color`, `--info-color`, text/background/divider tokens). When theme colours collide, distinct shades are derived automatically so PV, battery, grid and other series stay clearly distinguishable in the ring, charts and tabs; subtle surface differences use alpha/`color-mix()` tints and masks.

## 4.0.6 – 2026-12-18

### Changed

- **Theme colours:** all accents and graphics, including the ring card, charts, category tints and editor colours, now derive from standard Home Assistant theme variables (`--warning-color`, `--primary-color`, `--info-color`, `--accent-color`, `--success-color`, `--error-color`, `--disabled-text-color`, `--secondary-text-color`, `--divider-color`). Subtle distinctions are created with `color-mix()` alpha tints and masks instead of fixed energy colours.
- **Theme refresh:** card colours are recalculated when the card is attached or the theme changes.

## 4.0.5 – 2026-12-18

### Changed

- **Theme integration:** cards now use standard Home Assistant theme variables for surface (`--ha-card-background` / `--card-background-color`), corner radius (`--ha-card-border-radius`), border (`--ha-card-border-color` / `--ha-card-border-width`), shadow (`--ha-card-box-shadow`) and chart font (`--ha-font-family-body`), with opaque fallbacks.

## 4.0.4 – 2026-12-18

### Changed

- **Consumer card:** switched its accent, surface tint, icon tiles, bars and chart to neutral low-contrast grey tones instead of periwinkle.

## 4.0.3 – 2026-12-18

### Changed

- **Card surfaces:** cards are now fully opaque (`#fefaf8` light / `#1f2027` dark); the translucent glass fill was removed while keeping the subtle category tints, borders and shadows.

## 4.0.2 – 2026-12-18

### Fixed

- **Spacing:** unified outer padding and bottom gaps across all cards. The 2023/2024/2025 year selector keeps the same clear gap to the card edge at every width; the year bars and legend adapt in narrow grid columns without overflowing, and the cost card bottom navigation is anchored consistently.

## 4.0.1 – 2026-12-18

### Fixed

- **Ring arc labels:** long English labels (`SELF-SUFFICIENCY`, `SELF-CONSUMPTION`) and their percentages are now measured after translation and scaled to fit the arc, so they are no longer clipped.
- **Docs:** refreshed the README previews with the redesigned card: new animated light-mode GIF, new dark-mode Live and Year stills, and updated editor image.

## 4.0.0 – 2026-12-18

### Changed

- **Major redesign (4.0.0):** complete visual and accessibility overhaul focused on readability and design: frosted-glass card surfaces with subtle category tints, original ring colours with a category-tinted ring background, recoloured navigation pills, clearer typography and spacing, larger touch targets, full keyboard and touch chart access, light/dark/system contrast support, and a redesigned top-5 consumer card.
- **Ring card:** fixed the main-consumer callout colliding with the header divider and the PV/grid/battery arc labels. It is now a compact neutral line (value + device name) placed fully below the header, its collision zone expands around it instead of shrinking, and overlays near the top rotate further aside to keep a clear gap.
- **Consumer card redesigned:** the card now shows only the five largest active consumers without scrolling, using icon tiles, name/value rows and share bars, a subtle "+N more devices" note and a friendly empty state. The selected device's history chart sits below and keeps pointer/keyboard tooltips.
- **Consumer card accent:** the consumer card now uses a muted periwinkle accent (#737cc0 light / #a0a8d4 dark) with a very faint tinted glass surface, soft icon tiles and slim tinted bars instead of slate grey; text and controls keep full contrast.
- **Card tints:** cards with coloured category tabs (Details, Jahresvergleich, Anlage) now get an ultra-subtle background wash in the selected category's colour; neutral tabs keep the neutral glass surface. The Verbraucher card tint was reduced to the same very subtle level.
- **Ring background:** restored the category-tinted background, gradient border and soft centre glow of the original ring card (orange for PV, teal for battery, blue for grid), still disabled under reduced transparency and forced colours.
- **Original ring palette:** restored the original PowerLoop colours in normal light and dark mode — PV orange #ffa726, battery teal #26a69a, grid blue #4d8dff, load blue #42a5f5, positive green #66bb6a, negative red #ef5350 and money violet #a78bfa — replacing the extra theme-tinted red/green/teal variants.
- **Year comparison pill:** the short PV tab now has a minimum width, so its active pill has a clean, balanced pill shape instead of a narrow vertical oval; touch target and layout stay unchanged.
- **Accessibility review:** short navigation controls (Ein/Aus, 7 T) now keep a full 44 px hit target, and the light-mode Einspeisung/Kosten tab labels use readable ink colours for WCAG AA contrast; the ring keeps its original palette.
- **Navigation accents:** all remaining neutral navigation pills (period selectors in ring and cost cards, Alle, Anlage/Technik, year picker, consumer range, charge/backup pills) now use the same soft PV-orange active state as the PV tab; semantic category/metric colours stay unchanged.
- **Category tabs:** active category and metric tabs (Photovoltaik, Netz, Batterie; PV, Verbrauch, Bezug, Einspeisung; Kosten) now use a soft semantic tint with a matching border and readable ink text instead of solid fills. Neutral grey remains for time periods, ranges and neutral tabs (Alle, Anlage, Technik).
- **Bottom navigation:** the bottom period/year selectors keep a minimum gap to the card edge (about 19–26 px in tested layouts); the year comparison card has slightly flatter bars and a bottom margin so its year selector no longer nearly overlaps the card border.
- **Ring:** the feed-in revenue label (EINSPEISEVERGÜTUNG) sits lower with a clear gap below the header divider; its collision exclusion zone follows the new position.
- **Card layout:** the header now sits inside the card background on every card. All cards share a neutral, theme-adaptive frosted-glass surface (translucent, subtle border/shadow); accents stay on icons, values, active controls and charts. A subtle divider under the header separates it from the content, and the consumer list scrollbar uses the card-colour palette instead of the dark default. The consumer card accent changed from magenta to slate blue.
- **Consumer card:** removed the last magenta tints (chart panel background, chart divider and legacy list selection styles); every accent in the consumer card now uses the slate-blue palette.
- **Segmented controls:** Live/Tag/Monat/Jahr, category tabs, cost periods, year metrics, plant tabs, consumer range and charge/backup pills now use a neutral active state (subtle theme-coloured fill, border and semibold text) instead of saturated blocks; semantic colours remain on icons, values, charts and dots.
- **Contrast & colour:** semantic colour tokens for light and dark mode. The original colours are restored for PV orange (#ffa726), battery teal (#26c6a2), grid blue (#4d8dff) and load blue (#42a5f5) in both modes, including the coloured ring values and graphics. Selected pills use dark text on bright fills (5.7–9.4:1); neutral text and values keep at least 4.5:1 contrast. The temporary dark ink text and the dark outlines/underlays on lines, arcs, markers and bars were removed again because they looked broken; coloured accents on light glass are intentionally below the text contrast target.
- **Typography & scaling:** labels use `rem` with a legible floor and scale fully with the system root font size up to 200 %; large values, chart axes and editor text scale as well. In large-text mode cards wrap tabs and key/value rows, stack details rows, and replace the ring with a readable summary. Segmented controls, mode buttons and rows keep 44 px touch targets and visible `:focus-visible` rings.
- **Charts:** detail charts show axes, value labels, a zero line and markers that differ by shape as well as colour; multi-series lines use dash patterns. Detail, cost and consumer charts support pointer and keyboard exploration (arrow keys, Home/End, Esc) with an aria-live tooltip and a visible focus hint, plus loading/empty states. Year bars get a y-axis with ticks, a hover/focus tooltip per month, solid vs. hatched bars, a legend with totals and scale, and a data table. All charts provide summaries and screen-reader tables. On touch devices, tapping or dragging in a detail, cost or consumer chart now shows the crosshair tooltip directly; the arrow-key hint appears only for keyboard use and is hidden on touch devices. The card blur was removed (translucent neutral glass retained) to keep canvas charts rendering reliably in iOS WebKit.
- **System settings:** `prefers-contrast: more` uses stronger tokens and borders, `prefers-reduced-transparency` removes translucent gradients, and `forced-colors` shows the data tables instead of canvas/SVG charts. The ring animation respects `prefers-reduced-motion` and pauses in background tabs.
- **Localization:** new ARIA labels, chart messages, tooltips, hints and editor strings (including icon-button labels) are translated between German and English.
- **Year comparison:** instant cached display (localStorage, 24 h) with background refresh and a skeleton loading state.
- **Mobile & large text:** cards use their natural content height up to 768 px viewport width or when the system text is enlarged, and re-apply that layout via direct element styles if Home Assistant re-renders the section. Duplicate header totals are removed from the details and plant cards on all screen sizes.
- **Card editor:** themed colours, focus rings, 44 px controls, readable font sizes and labelled delete buttons.
- **Details card, battery tab:** optional theoretical usable battery SOC (`soc_theory`), see PowerLoop Extra 3.0.0.

## 3.2.11 — 2026-12-17

### Fixed

- A category with a very small but non-zero share now keeps its value label and gets a minimum segment width of 2 % on the ring, so it stays visible (for example 1 kWh battery in month view or 0.1 kWh in day view). Only categories whose target share is actually zero are dissolved and hidden.

## 3.2.10 — 2026-12-14

### Changed

- Newly appearing ring labels fade in faster: the fade starts earlier and uses a shorter 0.18 s opacity transition.

## 3.2.9 — 2026-12-12

### Changed

- The main-consumer safety zone now uses its inner visual box without extra padding, and the collision search resolves finer steps. Overlay labels can sit directly under or next to the main consumer instead of being pushed away.

## 3.2.8 — 2026-12-12

### Changed

- Reduced the safety margin around the main-consumer tile, so overlay labels can sit closer to it while still avoiding the tile itself.

## 3.2.7 — 2026-12-11

### Fixed

- Initial load: labels, values and icons now stay hidden until their final ring positions are known. They no longer appear stacked at the top edge and then disappear.

## 3.2.6 — 2026-12-11

### Fixed

- On first load, the labels and icons are placed directly at their final ring positions instead of sliding in while the ring builds.
- Month and day views: the displayed category totals are rounded with a largest-remainder distribution, so their values add up exactly to the centre total, just like the year view already did.

## 3.2.5 — 2026-12-11

### Changed

- Year view: the displayed category totals are rounded with a largest-remainder distribution, so their one-decimal values add up exactly to the centre total (for example 3.5 + 3.2 + 2.0 = 8.7 MWh).
- Energy values (W, kW, kWh, MWh) are rounded to at most one decimal place, including the centre house-consumption value. Monetary amounts and prices keep two decimals.

## 3.2.4 — 2026-12-11

### Fixed

- Live view: when an overlay label fades out because its share drops to zero, it now stays at its last position while fading instead of sliding to a new angle. Hidden labels also stop pushing the remaining labels aside. This makes the final fade-out of grid import (or battery) soft instead of a visible slide.
- Switching between Live, Tag, Monat and Jahr now eases the ring background and the particle colours instead of jumping to the new mix on the first frame. The conic gradient follows the same smoothed distribution as live changes, and the particle cross-fade lasts as long as the label transition.
- Ring labels follow their segment centre with less positional lag. Collision offsets are released immediately instead of after a 900 ms hold, and a resize recalculates them for the new geometry. A label no longer keeps an old exclusion-zone offset while the ring grows and then flies back to its real position.
- Sources that are not active in the selected view keep moving with their shrinking segment and dissolve over 0.8 s while their ring share runs linearly to exactly 0. No frozen tail and no final jump.
- The label flight along the ring orbit now uses a stronger ease-in-out curve (quintic): it starts gently, moves noticeably faster through the middle, and brakes softly at the destination.
- When a value changes unit (for example W to kWh or MWh), the new unit is applied early in the transition and the label's measured width and height are eased while it is still flying. The size is settled before it reaches the destination, so its position no longer jumps.
- When switching between any two views, visible labels fly along the ring orbit to their destination and stay visible on the way. Labels that were not visible before are placed at the destination immediately and fade in there earlier, so they no longer drift into place. The extra fade-out/fade-in during the flight is gone; categories that disappear still fade normally.
- When switching into Live, the main consumer tile is fully shown at the end of the transition instead of starting a delayed CSS fade afterwards. Overlay labels keep clear of its reserved area.
- Labels fly to their destination more slowly. The ring background reaches its final weights first, so the values now arrive after the background instead of arriving while it is still settling.
- After a view switch, the ring distribution is snapped to its final weights before the label hold is released, so the labels no longer drift slightly once they have arrived.
- A newly appearing label now checks its destination against all other visible labels, not only those earlier in the list, so it no longer overlaps an existing value near 12 o'clock.
- Segments thinner than 1.5 % now shrink and blend continuously instead of disappearing at a hard threshold, so their feathered edge is kept until the segment is fully gone.

## 3.2.3 — 2026-12-11

### Fixed

- Live view: a change in the PV/grid/battery mix now glides through the ring instead of snapping. The labels follow the same eased mix, and the coloured ring gradient follows every frame (it previously jumped to the new values on each sensor update and refreshed only five times a second).
- Ring labels that keep out of each other's way no longer jump sideways; their offset is eased too.
- Switching from Tag/Monat/Jahr to Live keeps the main consumer tile hidden until the old ring values have faded out, then fades it in. Switching away from Live fades the tile out before its value changes.
- When a signed grid sensor is configured together with separate import/export sensors, the signed sensor now wins. Grid import/export, the calculated house consumption and the battery flow then come from the same, current reading instead of a stale split sensor.

## 3.2.2 — 2026-12-09

### Changed

- Cost balance card: the comparison now uses `+` / `−` like the year comparison card instead of the ▲/▼ triangles.

## 3.2.1 — 2026-12-09

### Fixed

- Switching between live and day/month/year fades cleanly now: the feed-in revenue fades out with its old values first, then the main consumer fades in (and the other way round).
- Feed-in revenue sits 12 px lower on the outer track.

## 3.2.0 — 2026-12-09

### Added

- **Feed-in revenue in the ring.** In day, month and year view the amount is shown at 12 o'clock on the outer gauge track, styled like **Gespart** and **Netzkosten**.
- In day view it carries the same ▲/▼ trend against 24 hours earlier; the baseline comes from the daily feed sensor or, without one, from the long-term statistics.
- A small exclusion zone keeps the ring overlays clear of the new block.

## 3.1.1 — 2026-12-09

### Fixed

- Ring values are no longer rounded to whole kWh. The values around the ring keep their decimals (`0,41 kWh` instead of `1,0 kWh`) and always add up to the value in the centre.
- The centre value (house consumption) uses the same decimals as the ring, so the three segments and the total match.

### Added

- Battery, self-sufficiency and self-consumption follow one value scale: red below ~25 %, orange around 50 %, green/teal towards 100 %. The percentage text and the ring arcs use the same colour; the PV value keeps its orange.

### Internal

- Version string in the console banner updated.

## 3.1.0 — 2026-12-09

### Fixed

- Day view: the **▲/▼** markers next to **Gespart** and **Netzkosten** now also appear on cards set up from the Energy dashboard. Without daily sensors the 24-hour baseline is read from the long-term statistics, and the price falls back to the configured price entity.
- Values below 1 kWh show two decimals (`0,41 kWh` instead of `0`), so a small PV yield is no longer displayed as zero.
- kWh formatting uses one rule everywhere: exactly 0 → no decimals, below 1 → two, below 10 → one, otherwise none.

## 3.0.0 – 2026-12-10

**Milestone: every card configures itself from your Home Assistant Energy dashboard.**

### One-click setup

- Add the card and it immediately picks up **PV, grid and battery** from the Energy dashboard – live consumption and the energy mix work without any configuration.
- One button in the editor adds **prices, year statistics and consumers**. Everything else is calculated.
- The editor now shows a **status line** with a chip per category: what is set, what is calculated, what is still missing. A red chip only appears after an import and only for categories the current card actually uses.
- **RESET** button next to the import button: clears all entities but keeps title, subtitle, language and layout settings.

### Calculated instead of configured

- House consumption is derived from PV + grid + battery when no sensor exists.
- Grid import/export from one signed sensor or two separate ones.
- PV power from one total sensor **or** the sum of the strings.
- Costs, savings, feed-in and self-sufficiency from your values and prices.
- Day and month figures from the long-term statistics, so no daily/monthly counters are needed.
- Payback of the plant from the statistics.

### Fewer assumptions

- No more invented prices (0,29 / 0,08 €/kWh) – without a price the card shows `–`.
- No more invented battery capacity (8,8 kWh) for the charge-time estimate.
- Ring scale: configured value → plant size → observed peak.
- Arc references: best day of the month, best month, best year – from your own data.
- The start year defaults to “current year − 3” instead of a fixed 2023.

### Fixed

- Details card: the chart is drawn from the strings and the signed grid sensor when no totals are configured; “yield today” and “grid today” come from the statistics.
- Import mapping: `grid` was assigned to the wrong group and skipped for details and cost cards.
- Values below 10 kWh show one decimal (0,3 kWh instead of 0).

### Editor

- Chips and import button centred, RESET in red.
- Optional groups are marked and every group has a one-line explanation.
- All groups start collapsed; only categories that still need configuration open.

## 2.8.0 – 2026-12-09

- Battery: one signed sensor or two split ones (charge/discharge).
- Import only fills fields the current card shows and reports the rest.

## 2.7.0 – 2026-12-08

- Grid import/export derived from `load − pv − battery` when neither is configured.

## 2.6.1 – 2026-12-08

- Saved costs include the energy discharged from the battery.

## 2.6.0 – 2026-12-08

- Editor explains each group and marks optional ones.

## 2.5.1 – 2026-12-08

- Plain numbers are accepted for prices.

## 2.5.0 – 2026-12-08

- Costs, savings, self-sufficiency and day/month figures are calculated instead of configured.

## 2.4.0 – 2026-12-05

- Year data cached in the browser, statistics loaded only when the card is visible.

## 2.3.0 – 2026-12-05

- Year view loads only the current year and prefetches in the background.

## 2.2.0 – 2026-12-05

- The editor only asks for the fields the selected card actually uses.

## 2.1.0 – 2026-12-05

- German/English language switch.

## 2.0.0 – 2026-12-05

- Split into two packages: this repository holds only the energy ring.

## 1.0.0 – 2026-12-05

- First release.
