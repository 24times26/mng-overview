# 🌶️ Chili-Markt (Reserve MG-42)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Minigame

> Chilis ernten und Bestellungen aufs Boot liefern.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-42-chili-markt/

## MVP / PoC

- [ ] 4 Felder mit Wachstums-Timer
- [ ] Ernten, Bestellungen erfüllen
- [ ] Boot fährt nach Timer ab
- [ ] Geld → Upgrades

**Fertig, wenn** Ein Spielzyklus Ernten → Liefern → Upgrade funktioniert.

## Optionale Ziel-Funktionen

- [ ] Sorten
- [ ] Saisons
- [ ] Offline-Fortschritt

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
