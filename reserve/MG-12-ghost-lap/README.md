# 🏎️ Ghost Lap (Reserve MG-12)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Minigame

> Fahr gegen deinen eigenen Geist.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-12-ghost-lap/

## MVP / PoC

- [ ] Top-down-Strecke
- [ ] Auto mit Touch-Joystick oder Tilt
- [ ] Rundenzeit
- [ ] Geist der besten Runde

**Fertig, wenn** Ich fahre gegen meine beste Runde.

## Optionale Ziel-Funktionen

- [ ] Strecken-Editor
- [ ] Geist per Link teilen

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
