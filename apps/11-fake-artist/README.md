# 🎨 Fake Artist

**Tür 11** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Freitag, 11. Dezember 2026 · Minigame

> Alle zeichnen dasselbe Wort, einer kennt es nicht. Wer ist der Fake?

## MVP / PoC

- [ ] 4–8 Spieler mit Namen und Farbe
- [ ] Kategorie + Wort; Rollen einzeln verdeckt zeigen (Handy weiterreichen)
- [ ] Gemeinsames Canvas, jeder ein Strich pro Runde, 2 Runden
- [ ] Abstimmung; der Fake darf das Wort raten

**Fertig, wenn** Eine Partie zu fünft auf einem Handy funktioniert.

## Optionale Ziel-Funktionen

- [ ] Wortlisten auf DE, FR und IT
- [ ] Punktestand über mehrere Runden
- [ ] Zeichnung speichern
- [ ] Timer pro Strich

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1h
- Technik: web · Risiko: Wortliste
- Ähnlichster bekannter Titel: 90% A Fake Artist Goes to New York

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e):
- Aktive Prompting-Zeit:
- Von Hand korrigiert:
- Bester Prompt:
- Link: https://24times26.github.io/11-fake-artist/
