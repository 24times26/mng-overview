# 🍞 Brot auf Wolken (Reserve MG-65)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Minigame

> Wolken verschieben, damit das Brot trocken ankommt.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-65-brot-auf-wolken/

## MVP / PoC

- [ ] Raster mit Wind-Pfeilen
- [ ] Wolken verschieben, Regenwolken meiden
- [ ] 5 Levels

**Fertig, wenn** 5 Levels sind lösbar.

## Optionale Ziel-Funktionen

- [ ] 15 Levels
- [ ] Sterne
- [ ] Level-Editor

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
