# Changelog

## 1.0.0 – 2026-12-05

Erste Veröffentlichung.

- Live-Ring mit Punktraster, Quellen PV/Batterie/Netz, Autarkie- und Selbstverbrauchsbögen
- Zeitraum-Schalter Live · Tag · Monat · Jahr
- Detailansicht mit Verlaufsgrafen (Statistiken, Fallback auf Recorder-Historie)
- Kosten- und Vergütungsbilanz
- Jahresvergleich mit Monatsbalken
- Anlagendaten inkl. Amortisation
- Verbraucherliste mit eigenem Grafen (24 h / 7 Tage)
- Visueller Editor mit Entitätsauswahl und wiederholbaren Listen
- Import aus dem offiziellen Energie-Dashboard (`energy/get_prefs`): PV-, Netz- und Batterie-Statistiken sowie Strom- und Einspeisepreis; überschreibt keine bereits gesetzten Werte
- `section`-Konfiguration und sechs eigene Karten-Tags; `rv-*`-Tags als Alias
