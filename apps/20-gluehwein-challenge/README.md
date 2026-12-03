# 🍷 Glühwein-Challenge

**Tür 20** im App-Adventskalender [24times26](https://github.com/24times26/mng-overview) · Sonntag, 20. Dezember 2026 · Minigame

> Über den Weihnachtsmarkt laufen und trinken, ohne zu verschütten und ohne zu frieren: Glühwein macht betrunken, Kinderpunsch gibt einen Zuckerschock.

## MVP / PoC

- [ ] Wahl Glühwein (ab 18) oder Kinderpunsch
- [ ] 2D-Markt mit Ständen, Feuerschalen und Gedränge, Kamera folgt, Minikarte
- [ ] Virtueller Joystick links, Trink-Knopf rechts (Multitouch)
- [ ] Schwapp-Physik und Rempler = verschüttet
- [ ] Getränk kühlt ab: über 65 °C verbrannt, 50–65 °C wärmt, darunter kaum
- [ ] Körperwärme sinkt immer schneller, bei 0 geht es nach Hause
- [ ] Leere Tasse am Stand nachkaufen
- [ ] Glühwein: Schwanken, Hicks, Doppelbilder; Punsch: zittrige Steuerung, Spurts, Farbflackern

**Fertig, wenn** Eine Runde dauert 3–5 Minuten, und nach jeder Tasse fühlt sich die Steuerung anders an.

## Optionale Ziel-Funktionen

- [ ] Multiplayer: zwei Spieler auf einem Gerät oder Rangliste per Link
- [ ] Neigungssteuerung
- [ ] Ins Handy pusten kühlt das Getränk
- [ ] Depot-Tasse zurückbringen
- [ ] Tages-Seed für den Markt

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage oder URL), kein Login, kein eigener Server
- Max. 2h aktives Prompting · geschätzt 1.5h
- Technik: web · Risiko: Joystick-Gefühl, Balancing
- Ähnlichster bekannter Titel: 25% Kellner-/Tablett-Balance-Spiele

## Bauen

Den Inhalt von [`PROMPT.md`](PROMPT.md) in Claude, ChatGPT oder ein anderes Modell geben und das Ergebnis als `index.html` speichern.

## Log

- Modell(e):
- Aktive Prompting-Zeit:
- Von Hand korrigiert:
- Bester Prompt:
- Link: https://24times26.github.io/20-gluehwein-challenge/
