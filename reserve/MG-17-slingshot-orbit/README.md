# 🛰️ Slingshot Orbit (Reserve MG-17)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Minigame

> Sonde mit der Schleuder durch Gravitationsfelder schiessen.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-17-slingshot-orbit/

## MVP / PoC

- [ ] Sonde ziehen und loslassen
- [ ] 2–3 Gravitationsquellen
- [ ] Ziel treffen, 8 Levels

**Fertig, wenn** 8 Levels sind spielbar.

## Optionale Ziel-Funktionen

- [ ] Bahnvorschau
- [ ] Asteroiden
- [ ] Level-Editor

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
