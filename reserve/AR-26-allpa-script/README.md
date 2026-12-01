# ⛰️ Allpa Script (Reserve AR-26)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Art

> Was du tippst, wird zur Bergkette.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/AR-26-allpa-script/

## MVP / PoC

- [ ] Buchstabe → Gipfelhöhe
- [ ] Warme Palette
- [ ] Zeilen stapeln sich zum Panorama, PNG-Export

**Fertig, wenn** Ein Satz wird als Bergkette sichtbar.

## Optionale Ziel-Funktionen

- [ ] Tageszeit-Licht
- [ ] Wander-Figur
- [ ] Teilen per Link

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
