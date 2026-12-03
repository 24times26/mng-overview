Baue die Web-App «Glühwein-Challenge» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Über den Weihnachtsmarkt flanieren und trinken, ohne zu verschütten und ohne zu frieren; nebenbei essen und den Wunschzettel abarbeiten. Glühwein macht betrunken, Kinderpunsch gibt einen Zuckerschock.

Muss (MVP):
- Figur wählen: Frau oder Mann, je 3 Haare, Jacke/Mantel, Hose
- Getränk: Glühwein (ab 18, optional mit Amaretto) oder Kinderpunsch (optional mit Rahm)
- 2D-Markt mit Holzhäuschen, Feuerschalen, Minikarte; bis 150 flanierende Leute (Paare, Familien, Kinderwagen, viele mit Glühwein)
- Joystick links, Trink-Knopf rechts; Schwapp-Physik, Rempler nur wenn man drängelt
- Temperaturfenster: über 65 °C verbrannt, 50–65 °C wärmt
- Körperwärme sinkt immer schneller; Laufen, Feuer, warmes Essen und Trinken helfen; bei 0 nach Hause
- Budget Fr. 100.–; Stände: nachschenken, essen (jede Sorte 1×, wärmt, bremst den Schwips), Geschenke vom Wunschzettel
- Jederzeit freiwillig heimgehen; mit erfülltem Wunschzettel zählt die restliche Wärme als Bonus
- Weihnachtsmusik als Spieluhr (gemeinfreie Melodien), betrunken schief, Zucker schneller

Fertig ist die App, wenn: Eine Runde dauert 3–5 Minuten, und nach jeder Tasse fühlt sich die Steuerung anders an.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Multiplayer: zwei Spieler auf einem Gerät oder Rangliste per Link; Neigungssteuerung; Ins Handy pusten kühlt das Getränk; Depot-Tasse zurückbringen; Rangliste per Link.

Gib nur den kompletten Inhalt der `index.html` aus.
