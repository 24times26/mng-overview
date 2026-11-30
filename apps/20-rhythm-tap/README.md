# 🥁 Rhythm Tap

**Tür 20** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Sonntag, 20. Dezember 2026 · Minigame

> Tippe im Takt eines generierten Beats.

## MVP / PoC

- [ ] WebAudio-Scheduler mit Lookahead, 90–120 BPM
- [ ] Noten fallen auf 4 Spuren
- [ ] Zeitfenster ±80 ms: Perfect, Good, Miss
- [ ] Latenz-Kalibrierung vor dem Start
- [ ] Generierter 60-s-Song

**Fertig, wenn** Das Timing fühlt sich nach der Kalibrierung am Handy fair an.

## Optionale Ziel-Funktionen

- [ ] Mehrere Songs und Tempi
- [ ] Gemeinfreie Weihnachtsmelodie
- [ ] Combo-Multiplikator
- [ ] Song-Editor

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1.5h
- Technik: web · Risiko: Audio-Latenz am Handy
- Ähnlichster bekannter Titel: 40% Rhythm Heaven

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e):
- Aktive Prompting-Zeit:
- Von Hand korrigiert:
- Bester Prompt:
- Link: https://24times26.github.io/20-rhythm-tap/
