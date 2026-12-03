Baue die Web-App «Glühwein-Challenge» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Über den Weihnachtsmarkt laufen und trinken, ohne zu verschütten und ohne zu frieren: Glühwein macht betrunken, Kinderpunsch gibt einen Zuckerschock.

Muss (MVP):
- Wahl Glühwein (ab 18) oder Kinderpunsch
- 2D-Markt mit Ständen, Feuerschalen und Gedränge, Kamera folgt, Minikarte
- Virtueller Joystick links, Trink-Knopf rechts (Multitouch)
- Schwapp-Physik und Rempler = verschüttet
- Getränk kühlt ab: über 65 °C verbrannt, 50–65 °C wärmt, darunter kaum
- Körperwärme sinkt immer schneller, bei 0 geht es nach Hause
- Leere Tasse am Stand nachkaufen
- Glühwein: Schwanken, Hicks, Doppelbilder; Punsch: zittrige Steuerung, Spurts, Farbflackern

Fertig ist die App, wenn: Eine Runde dauert 3–5 Minuten, und nach jeder Tasse fühlt sich die Steuerung anders an.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Multiplayer: zwei Spieler auf einem Gerät oder Rangliste per Link; Neigungssteuerung; Ins Handy pusten kühlt das Getränk; Depot-Tasse zurückbringen; Tages-Seed für den Markt.

Gib nur den kompletten Inhalt der `index.html` aus.
