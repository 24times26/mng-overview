# 🍷 Glühwein-Challenge

**Tür 20** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Sonntag, 20. Dezember 2026 · Minigame

> Über den Weihnachtsmarkt flanieren und trinken, ohne zu verschütten und ohne zu frieren; nebenbei essen und den Wunschzettel abarbeiten. Glühwein macht betrunken, Kinderpunsch gibt einen Zuckerschock.

## MVP / PoC

- [ ] Figur wählen: Frau oder Mann, je 3 Haare, Jacke/Mantel, Hose
- [ ] Getränk: Glühwein (ab 18, optional mit Amaretto) oder Kinderpunsch (optional mit Rahm)
- [ ] 2D-Markt mit Holzhäuschen, Feuerschalen, Minikarte; bis 150 flanierende Leute (Paare, Familien, Kinderwagen, viele mit Glühwein)
- [ ] Joystick links, Trink-Knopf rechts; Schwapp-Physik, Rempler nur wenn man drängelt
- [ ] Temperaturfenster: über 65 °C verbrannt, 50–65 °C wärmt
- [ ] Körperwärme sinkt immer schneller; Laufen, Feuer, warmes Essen und Trinken helfen; bei 0 nach Hause
- [ ] Budget Fr. 100.–; Stände: nachschenken, essen (jede Sorte 1×, wärmt, bremst den Schwips), Geschenke vom Wunschzettel
- [ ] Jederzeit freiwillig heimgehen; mit erfülltem Wunschzettel zählt die restliche Wärme als Bonus
- [ ] Weihnachtsmusik als Spieluhr (gemeinfreie Melodien), betrunken schief, Zucker schneller

**Fertig, wenn** Eine Runde dauert 3–5 Minuten, und nach jeder Tasse fühlt sich die Steuerung anders an.

## Optionale Ziel-Funktionen

- [ ] Multiplayer: zwei Spieler auf einem Gerät oder Rangliste per Link
- [ ] Neigungssteuerung
- [ ] Ins Handy pusten kühlt das Getränk
- [ ] Depot-Tasse zurückbringen
- [ ] Rangliste per Link

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1.5h
- Technik: web · Risiko: Umfang (Figuren, Stände, Musik), Balancing
- Ähnlichster bekannter Titel: 25% Kellner-/Tablett-Balance-Spiele

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e):
- Aktive Prompting-Zeit:
- Von Hand korrigiert:
- Bester Prompt:
- Link: https://24times26.github.io/20-gluehwein-challenge/
