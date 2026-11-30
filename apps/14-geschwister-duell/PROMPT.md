Baue die Web-App «Geschwister-Duell» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Zwei Spieler, ein Handy: fünf blitzschnelle Mini-Duelle.

Muss (MVP):
- Split-Screen, Handy liegt flach zwischen zwei Spielern
- 5 Runden: Reaktion, Schnelltippen 5 s, Farbe-Wort-Falle, Emoji zählen, Ausweichen
- 3 Leben pro Spieler
- Gewinner-Bildschirm

Fertig ist die App, wenn: Fünf Runden laufen durch, Multitouch stört sich nicht gegenseitig.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Turnier-Modus; Mehr Mini-Runden; Handicap für Jüngere; Statistik.

Gib nur den kompletten Inhalt der `index.html` aus.
