# ⛲ Brunnen-Finder

**Tür 16** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Mittwoch, 16. Dezember 2026 · Lifehelp

> Der nächste Trinkbrunnen in deiner Nähe.

## MVP / PoC

- [ ] Standort
- [ ] Overpass-Abfrage `amenity=drinking_water` im Umkreis 1 km
- [ ] Die 5 nächsten mit Distanz und Richtungspfeil
- [ ] Leaflet-Karte, Link zur Navigation

**Fertig, wenn** In Zürich erscheinen die nächsten Brunnen in unter 5 s.

## Optionale Ziel-Funktionen

- [ ] Filter (Trinkwasser ja/nein, im Winter in Betrieb)
- [ ] Offline-Cache für die eigene Stadt
- [ ] Favoriten
- [ ] Brunnen-Infos und Fotos aus OSM/Wikimedia

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1h
- Technik: api, gps · Risiko: Overpass manchmal langsam
- Ähnlichster bekannter Titel: 50% Refill (Trinkwasser-Karte)

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e):
- Aktive Prompting-Zeit:
- Von Hand korrigiert:
- Bester Prompt:
- Link: https://24times26.github.io/16-brunnen-finder/
