# 💡 Gedanken-Netz (Reserve AR-53)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Art

> Ideen schweben als Netz; eine Lampe wirft ihre Schatten.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/AR-53-gedanken-netz/

## MVP / PoC

- [ ] Ideen eintippen → Knoten (d3-force)
- [ ] Verbindungen ziehen
- [ ] Lampe per Finger wirft Schatten
- [ ] Lokal speichern

**Fertig, wenn** Zehn Ideen bilden ein bewegtes Netz.

## Optionale Ziel-Funktionen

- [ ] Export
- [ ] Farben und Kategorien
- [ ] Präsentations-Modus

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
