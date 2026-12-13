Baue die Web-App «Sleigh Run» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Ein-Tasten-Schlittenrennen auf einer täglich neuen Strecke.

Muss (MVP):
- Canvas-Runner, Tap = springen
- Hindernisse aus Tages-Seed: alle fahren am selben Tag dieselbe Strecke
- Tempo steigt, Score = Distanz
- Highscore lokal, Teilen-Text «Mein Score heute: 1234»

Fertig ist die App, wenn: Spielbar am Handy, gleiche Strecke für alle am selben Tag.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Geschenke einsammeln; Tag- und Nachtfahrt; Rangliste per Link-Code; Sound und Musik.

Gib nur den kompletten Inhalt der `index.html` aus.
