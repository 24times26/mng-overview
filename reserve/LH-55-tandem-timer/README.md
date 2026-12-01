# 🗣️ Tandem-Timer (Reserve LH-55)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Lifehelp

> Sprachtandem mit Wechsel-Timer und Themenkarten.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/LH-55-tandem-timer/

## MVP / PoC

- [ ] Zwei Sprachen, Intervall
- [ ] Grosse Anzeige, wer dran ist; Wechselsignal
- [ ] 20 Themenkarten DE/ES

**Fertig, wenn** Ein Tandem läuft 20 Minuten mit Wechseln.

## Optionale Ziel-Funktionen

- [ ] Wortschatz-Notizen
- [ ] Mehr Sprachen
- [ ] Statistik

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
