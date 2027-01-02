# PowerLoop main ring entity coverage audit

Entity coverage reference for v4.1.3.
Scope: the registered custom:powerloop-card entry point. Its setConfig always assigns _sec='ring'; sections for details/money/year/tech/consumer still exist as inactive legacy code but are not rendered by the main card. No service is called by the active main card. 

## Active data keys — editor ↔ runtime

| Key | Editor | Ring use and precedence/default |
|---|---|---|
| pv | Solar & house, native entity selector | Total instantaneous PV production, W/kW normalized; overrides string sum while valid; missing/invalid allows complete sum fallback. |
| pv_strings[].entity (or legacy string entry) | Solar & house → Strings, native numeric entity selector, repeated entries | Summed when no valid total PV sensor. Every string must be valid; no arbitrary partial sum. |
| pv_strings[].name | Editor-only label, explicitly indicated | Helps identify assignments in editor; not rendered by ring. |
| load | Solar & house | Measured instantaneous household consumption takes precedence; derived otherwise from PV, grid and battery allocation. |
| grid | Grid, signed input | Positive import / negative export; takes precedence over separate sensors. |
| grid_import | Grid, separate input | Positive import; ignored when signed grid configured. |
| grid_export | Grid, separate input | Positive export; ignored when signed grid configured. No grid sources: infer as measured household load minus PV and signed battery. |
| battery | Battery, signed input | Positive discharge, negative charge; takes precedence over split inputs. |
| battery_in | Battery, separate input | Positive charging; ignored when signed power configured. |
| battery_out | Battery, separate input | Positive discharging; ignored when signed power configured. |
| soc | Battery level | Percentage shown in ring arc; used in ETA calculations. |
| battery_capacity | Battery level & charge time, numeric kWh | Fixed capacity used by ring ETA. No capacity → no ETA. |
| winter_mode | Battery level & charge time, entity | The explicitly configured on state activates reserve adjustment for ring ETA. No service/control action. |
| winter_reserve | Battery level & charge time, 0–1 decimal | Reduces usable capacity when winter mode is on. Default 0. |
| price | Costs & feed-in, fixed amount or entity | Savings and grid costs, in all periods, previous-day comparison. Zero valid; absent means unavailable. |
| feed_in_price | Costs & feed-in, fixed amount or entity | Export earnings and comparison. Zero valid. Default absent. |
| devices[].entity (or legacy string entry) | Main consumer, numeric entity picker, repeated entries | Finds highest positive live consumer >5 W. Legacy string entry now works. |
| devices[].name | Main consumer, optional name | Custom label; otherwise entity friendly name or ID. |
| devices[].icon | Removed from main editor; existing YAML preserved | Not rendered in ring. Used by separate consumer card only. |
| pv_capacity_entity | Advanced → Power scale & sun, native numeric entity selector (new) | Optional live PV arc reference W/Wp/kW/kWp; fixed max_power wins. If absent or invalid, use observed PV peak. |
| sun | Advanced → Power scale & sun | Explicit sun entity, default sun.sun. Sunrise/set labels and attributes; changes now watched, missing entity hidden. |
| max_power | Advanced → Power scale & sun, numeric W | Only a visual PV arc reference; not a limit on household consumption. Explicit positive value wins over rated PV source and observed peak. |
| ref_day | Advanced, numeric kWh | Optional PV arc reference in Day; default observed/statistical reference. |
| ref_month | Advanced, numeric kWh | Optional PV arc reference in Month; default observed/statistical reference. |
| ref_year | Advanced, numeric kWh | Optional PV arc reference in Year; default observed/statistical reference. |
| day.pv | Advanced → Daily counters | Production energy; valid manual scalar or array replaces recorder-derived energy. |
| day.load | Advanced → Daily counters | Measured daily household energy; overrides derived total only. |
| day.grid | Advanced → Daily counters | Grid import energy; derived savings/cost and flow. |
| day.feed | Advanced → Daily counters | Feed-in energy; savings/earnings/flow. |
| day.batt_charge | Advanced → Daily counters | Battery charging energy; modern key preferred over legacy battery_charge; now used by previous-day comparison too. |
| day.batt_discharge | Advanced → Daily counters | Battery discharge energy, flow and historical comparison. |
| battery_charge (legacy top-level) | Advanced → Legacy daily charge counter, displayed only if present | Fallback for day.batt_charge when modern property absent, for existing YAML. |
| month.pv | Advanced → Monthly counters | PV generation energy. |
| month.load | Advanced → Monthly counters | Measured monthly household energy. |
| month.grid | Advanced → Monthly counters | Grid import energy. |
| month.feed | Advanced → Monthly counters | Feed-in energy. |
| month.batt_charge | Advanced → Monthly counters | Battery charged energy. |
| month.batt_discharge | Advanced → Monthly counters | Battery discharged energy. |
| day.* / month.* forms | All 12 now support native multi-entity selectors, single entity scalar, or optional fixed kWh numeric value | Runtime already supported arrays and numeric values; existing shape kept on unrelated edits. Actual manual zero is valid, invalid may fall back to recorder data. Mixed YAML arrays preserved until intentional edit. |
| year.pv | Energy history, list of native sensor or manually entered external statistic IDs | Recorder total PV changes across those IDs. Supports scalar/list historically; multiple summed. |
| year.buy | Energy history, sensor or external statistic ID | Total import change. |
| year.sell | Energy history, sensor or external statistic ID | Total export change. |
| year.charge | Energy history, sensor or external statistic ID | Total battery charge change and flow allocation. |
| year.discharge | Energy history, sensor or external statistic ID | Total battery discharge change and flow allocation. |
| year.* statistics | User-assigned, no concealed entity references | Current year statistics also derive day/month and aggregate references; actual state unit converts entity statistics to kWh. External nonentity statistic IDs assumed kWh (editor note). |

## Presentation and editor metadata (not entity sources)

| Key | Editor and behavior |
|---|---|
| title | Appearance; header title. |
| subtitle | Appearance; header subtitle displayed with title. |
| locale | Appearance; number/time formatting. |
| language | Appearance; explicit de/en, otherwise HA locale. |
| show_periods | Appearance; hides period switches if false. Default true. |
| show_energy_values | Appearance; hides auxiliary W/kWh below price values if false. Default true. |
| bg_spiral | Appearance; visual background effect. Default false. |
| type | HA card type; fixed by registered entry point, not user data. |
| section | Legacy marker, ignored by this ring runtime. Preserved; no misleading selector. |
| grid_options / layout metadata | HA layout controlled outside card's custom configuration UI. Preserved on normal edits and reset. |
| _auto | Internal quick setup marker for new bare configs; reads only energy/get_prefs. |
| _energy_import | Internal marker for imports; existing manual keys preserved, previously imported sources may refresh. |

## Legacy YAML keys outside the active ring

These remain preserved to avoid destructive migration, but they must not be presented as necessary main-ring inputs. The ring renderer never mounts the markup targeted by other view-specific code.

| Legacy key(s) | Reason excluded |
|---|---|
| autarky, self_consumption | Read in shared bundle, immediately superseded by calculated ring values in **every** mode; configured entities have no effect. |
| backup_mode, charge_mode | Only the unmounted details panel's buttons would call select/select_option. Ring cannot act on these. |
| battery_status | Only details panel status label. |
| backup_soc, safety_soc | Loaded into legacy data fields, no ring use. |
| battery_discharge | Old top-level details discharge tile only; ring's day source is day.batt_discharge. |
| cost_saved_now, day, month, year, total (cost_saved_* keys) | Other-card historical comparison/technical code only. Main uses measured flows × price. |
| feed_in_now, day, month, year, total (feed_in_* keys, except feed_in_price) | Same; main uses measured feed-in × tariff. |
| battery_capacity_entity, inverter_power_entity | Legacy details/tech data, not ring ETA; ring uses fixed battery_capacity. |
| year.start_year | Legacy year view only; main always queries current-year quick mode. |
| commissioned, cost, strings, pv_total_entities, inverter_model_entity, inverter_serial_entity, battery_type_entity, feed_limit_entity, pms_version_entity, pms_build_entity, pcs_version_entity, bms_version_entity | Tech-only legacy keys. Not in the main editor. |

Only standard fallback entity sun.sun exists; configured alternate source takes precedence. All other active entity paths are user-specified or explicitly imported. No installation-specific dependencies. State update signature now observes the actual configured ring sources, not obsolete YAML fields. Energy import reads Home Assistant's energy preferences without changing devices; the selected IDs are stored in the visible configurable fields. Native pickers use numeric-capable domains when appropriate; stats also allow external typed IDs.

## Tests

- 21 unit/model tests passed from actual distributed JavaScript (including old 18, new PV rating precedence/unit normalization, modern-vs-legacy previous-day charge arrays/zero values, external statistic comparison).
- Native-editor mocked browser assertions cover 320px German, 390px German dark, and 840px English. Covers roundtrip and unknown field preservation, active selectors, unused device icon exclusion, multi-counter and external statistic manual assignments, import, reset, no overflow.
- Real-card browser test passed: observed dependencies, default/configured sun refresh and unavailable hiding, legacy string consumer, rating scale, winter ETA, no detail controls or legacy subscriptions.
- Existing browser smoke passed. Tests use synthetic data and mocked HA form interfaces, not a live Home Assistant instance.

