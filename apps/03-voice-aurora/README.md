# 🌌 Voice Aurora

**Tür 3** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Donnerstag, 3. Dezember 2026 · Art

> Deine Stimme malt Nordlichter.

## MVP / PoC

- [ ] Start-Knopf mit Mikrofon-Freigabe
- [ ] FFT über AnalyserNode
- [ ] Polarlicht-Vorhänge (Shader oder Canvas): Tonhöhe = Farbe, Lautstärke = Höhe und Helligkeit
- [ ] Sternenhimmel und Bergsilhouette
- [ ] Screenshot-Knopf

**Fertig, wenn** Summen und Singen erzeugen sichtbar wechselnde Polarlichter.

## Optionale Ziel-Funktionen

- [ ] 10-s-Videoaufnahme (MediaRecorder)
- [ ] Farbpaletten
- [ ] Musikdatei statt Mikrofon
- [ ] Ruhemodus mit Atemführung

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1h
- Technik: mic · Risiko: Shader-Tuning
- Ähnlichster bekannter Titel: 40% iTunes-Visualizer

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e):
- Aktive Prompting-Zeit:
- Von Hand korrigiert:
- Bester Prompt:
- Link: https://24times26.github.io/03-voice-aurora/
