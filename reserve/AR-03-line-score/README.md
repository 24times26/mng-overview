# 🎵 Line Score (Reserve AR-03)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Art

> Gezeichnete Linien werden Musik.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/AR-03-line-score/

## MVP / PoC

- [ ] Linien zeichnen, Y = Tonhöhe
- [ ] Abspielkopf läuft
- [ ] Vokal-Synth singt die Linien

**Fertig, wenn** Eine Zeichnung klingt als Melodie.

## Optionale Ziel-Funktionen

- [ ] Instrumente
- [ ] Teilen per Link
- [ ] Herzrhythmus tippen

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
