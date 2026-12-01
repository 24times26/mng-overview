# 🐕 Inti Gassi (Reserve LH-16)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Lifehelp

> Tageslicht-Countdown und Gassi-Log mit Streak.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/LH-16-inti-gassi/

## MVP / PoC

- [ ] Standort → Sonnenuntergang lokal berechnet
- [ ] Countdown «noch 47 Min hell»
- [ ] Gassi-Log per Tipp, Streak

**Fertig, wenn** Ich sehe, wie lange es noch hell ist, und logge die Runde.

## Optionale Ziel-Funktionen

- [ ] Wetter
- [ ] Mehrere Hunde
- [ ] Lieblingsrouten

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
