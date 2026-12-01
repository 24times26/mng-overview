# 🎭 Tilt Charades (Reserve MG-07)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Minigame

> Handy an die Stirn, die anderen erklären.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-07-tilt-charades/

## MVP / PoC

- [ ] Wortpakete
- [ ] DeviceOrientation (Freigabe auf iOS)
- [ ] Nach vorn kippen = richtig, nach hinten = weiter
- [ ] 60-s-Runde, Ergebnisliste

**Fertig, wenn** Eine Runde Charades funktioniert auf iPhone und Android.

## Optionale Ziel-Funktionen

- [ ] Eigene Pakete
- [ ] Team-Punkte
- [ ] Dialekt-Paket

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
