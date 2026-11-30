# ⏲️ Müde-Koch

**Tür 7** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Montag, 7. Dezember 2026 · Lifehelp

> Mehrere Koch-Timer, jeder mit eigener Farbe, eigenem Ton und Sprachansage.

## MVP / PoC

- [ ] Timer anlegen: Name, Minuten, Farbe (6), Ton (4)
- [ ] Kacheln im Vollbild-Raster, Start/Pause/Reset
- [ ] Ablauf: Ton + Sprachansage («Nudeln fertig»)
- [ ] Wake Lock, Presets lokal gespeichert

**Fertig, wenn** Drei Timer laufen parallel, jeder klingt anders.

## Optionale Ziel-Funktionen

- [ ] Timer-Sets als Rezept-Vorlagen
- [ ] Stufen-Timer (erst anbraten, dann köcheln)
- [ ] Countdown im Tab-Titel
- [ ] Sprachbefehl «Nudeln 9 Minuten»

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1h
- Technik: web
- Ähnlichster bekannter Titel: 60% iOS-Uhr (mehrere Timer seit iOS 17)

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e):
- Aktive Prompting-Zeit:
- Von Hand korrigiert:
- Bester Prompt:
- Link: https://24times26.github.io/07-muede-koch/
