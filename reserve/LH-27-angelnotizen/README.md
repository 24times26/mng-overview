# 🎣 Angelnotizen (Reserve LH-27)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Lifehelp

> Angelplätze mit Köder, Fang und Regeln merken.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/LH-27-angelnotizen/

## MVP / PoC

- [ ] Platz per GPS speichern, mit Name
- [ ] Köder, Fang, Foto
- [ ] Leaflet-Karte und Liste

**Fertig, wenn** Ich finde einen gespeicherten Platz samt Notizen wieder.

## Optionale Ziel-Funktionen

- [ ] Wetter beim Fang automatisch speichern
- [ ] Link zu den kantonalen Regeln
- [ ] Export als Datei

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
