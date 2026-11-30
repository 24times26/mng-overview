# 🌦️ Trocken-Fenster

**Tür 1** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Dienstag, 1. Dezember 2026 · Lifehelp

> Zeigt minutengenau, wann es auf deinem Weg trocken bleibt.

## MVP / PoC

- [ ] Standort per Geolocation, Fallback: Ort suchen (Open-Meteo Geocoding)
- [ ] Open-Meteo `minutely_15` Niederschlag für die nächsten 2 h
- [ ] Balken in 15-Min-Schritten
- [ ] Klartext: «Jetzt trocken bis 16:30» oder «Trocken ab 17:15 für 40 Min»
- [ ] Schwelle für «trocken» einstellbar (Standard < 0.1 mm)

**Fertig, wenn** Beim Öffnen ist innert 3 s klar, ob und wann es trocken ist.

## Optionale Ziel-Funktionen

- [ ] Weg-Modus: Start und Dauer eingeben → «passt» / «nimm den Schirm»
- [ ] Gespeicherte Orte (Zuhause, Büro, Schule)
- [ ] Schnee und Eisregen unterscheiden
- [ ] Als PWA installierbar, Startbildschirm-Icon

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1h
- Technik: api · Risiko: 15-Min-Prognose nicht überall gut
- Ähnlichster bekannter Titel: 70% Apple Wetter (Minuten-Niederschlag, ehem. Dark Sky)

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e):
- Aktive Prompting-Zeit:
- Von Hand korrigiert:
- Bester Prompt:
- Link: https://24times26.github.io/01-trocken-fenster/
