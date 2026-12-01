# 🎁 Gift Ledger (Reserve LH-02)

**Prototyp** aus der Ersatzliste ([KALENDER.md](../KALENDER.md)) · Kategorie: Lifehelp

> Geschenke pro Person mit Budget und Status.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/LH-02-gift-ledger/

## MVP / PoC

- [ ] Personen mit Budget
- [ ] Ideen mit Preis, Status Idee → gekauft → verpackt
- [ ] Budget-Balken und Gesamtsumme
- [ ] JSON-Export

**Fertig, wenn** Alle Weihnachtsgeschenke sind auf einen Blick erfasst.

## Optionale Ziel-Funktionen

- [ ] Links und Fotos
- [ ] Mit Partner teilen (Export/Import)
- [ ] Verpackungs-Checkliste

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0) auf Basis der Spezifikation in `sim/app_specs.py`
