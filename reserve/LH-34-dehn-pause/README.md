# 🧘 Dehn-Pause (Reserve LH-34)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Lifehelp

> Eigene kurze Dehn-Routine mit Timer und Ansage.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/LH-34-dehn-pause/

## MVP / PoC

- [ ] Übungen mit Name, Dauer, Emoji
- [ ] Zur Routine zusammenstellen
- [ ] Timer mit Sprachansage
- [ ] Pausen zwischen Übungen einstellbar

**Fertig, wenn** Eine 5-Minuten-Routine läuft mit Ansage durch.

## Optionale Ziel-Funktionen

- [ ] Vorlagen (Büro, Rücken, Nacken)
- [ ] Erinnerung bei offener App
- [ ] Fortschritt pro Woche

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
