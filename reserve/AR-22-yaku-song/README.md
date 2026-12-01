# 🎤 Yaku Song (Reserve AR-22)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Art

> Deine Stimme macht Wellen auf dem Wasser.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/AR-22-yaku-song/

## MVP / PoC

- [ ] Mikrofon → Tonhöhe (Autokorrelation) = Farbe
- [ ] Lautstärke = Wellenstärke
- [ ] Wasser-Ripple-Shader

**Fertig, wenn** Singen erzeugt sichtbare, farbige Wellen.

## Optionale Ziel-Funktionen

- [ ] Duett-Modus
- [ ] Aufnahme

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
