# 🤫 Psst! (Reserve MG-79)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Minigame

> Wer bleibt am längsten still? Das Mikro hört zu.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-79-psst/

## MVP / PoC

- [ ] Mikrofon-Kalibrierung
- [ ] Timer läuft, solange es still ist
- [ ] Pegel-Anzeige, Rekord

**Fertig, wenn** Eine Gruppe spielt eine Stille-Runde.

## Optionale Ziel-Funktionen

- [ ] Teams
- [ ] Ablenkungs-Geräusche
- [ ] Kinder-Modus

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
