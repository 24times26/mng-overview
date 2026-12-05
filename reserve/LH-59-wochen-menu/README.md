# 🍽️ Wochen-Menü (Reserve LH-59)

**Prototyp** · Kategorie: Lifehelp

> Automatischer Wochen-Menüplaner: 100 Gerichte aus aller Welt, die meisten mit vegetarischer 🌱, Extra-Ballaststoff- 🌾 oder Extra-Protein-Version 💪. Nährwerte pro Mahlzeit, tages- und wochenoptimiert.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/LH-59-wochen-menu/

## MVP / PoC

- [x] 100 Gerichte aus ~18 Küchen, mit kcal, Protein, KH, Fett, Ballaststoffen pro Portion
- [x] Varianten pro Gericht: vegetarisch / extra Ballaststoffe / extra Protein (Nährwerte jeweils gelistet)
- [x] Automatischer 7-Tage-Plan (Frühstück/Mittag/Abendessen), optimiert auf konfigurierbare Tagesziele (kcal, Protein, Ballaststoffe)
- [x] Tages- und Wochenübersicht mit Nährwerten und Balance-Score
- [x] Gericht pro Mahlzeit tauschbar, Variante pro Mahlzeit wählbar
- [x] Gerichtsbibliothek mit Suche und Küchenfilter
- [x] lokalStorage, kein Server

**Fertig, wenn** ein kompletter Wochenplan mit Nährwerten und Zielen auf einen Blick steht.

## Optionale Ziel-Funktionen

- [ ] Wocheneinkaufsliste aus dem Plan generieren
- [ ] Vorlieben/Abneigungen (z. B. "kein Fisch")
- [ ] Plan teilen (URL/Export)
- [ ] mehrere Personen/Haushalte

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0)
