# 🪙 Token Bank (Reserve LH-04)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Lifehelp

> Kinder verdienen und lösen Bildschirmzeit-Tokens ein.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/LH-04-token-bank/

## MVP / PoC

- [ ] Kinder-Profile mit Token-Stand
- [ ] Eltern-PIN für + und −, mit Grund
- [ ] Einlösen startet Bildschirmzeit-Timer

**Fertig, wenn** Ein Kind sieht seinen Stand, die Eltern buchen Tokens.

## Optionale Ziel-Funktionen

- [ ] Wochenbudget
- [ ] Wunschliste
- [ ] Statistik

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
