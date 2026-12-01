# 🐱 Fenster-Katze (Reserve AR-35)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Art

> Eine Katze im Fenster folgt dir mit den Augen.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/AR-35-fenster-katze/

## MVP / PoC

- [ ] Fensterrahmen, SVG-Katze
- [ ] Augen folgen dem Finger
- [ ] Tag/Nacht draussen nach Uhrzeit

**Fertig, wenn** Die Katze reagiert flüssig auf den Finger.

## Optionale Ziel-Funktionen

- [ ] Live-Wetter draussen
- [ ] Schnurren beim Streicheln
- [ ] Schlafmodus

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
