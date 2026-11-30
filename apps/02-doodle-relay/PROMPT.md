Baue die Web-App «Doodle Relay» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Satz, Zeichnung, Satz: Das Handy wandert im Kreis, am Ende kommt die ganze Kette raus.

Muss (MVP):
- 3–8 Spieler, Namen eingeben
- Zug 1: Satz tippen; dann abwechselnd zeichnen und beschreiben
- Immer nur der letzte Schritt ist sichtbar
- Canvas mit 3 Farben, Radierer, Undo
- 60 s pro Zug, Auflösung: ganze Kette zum Durchscrollen

Fertig ist die App, wenn: Vier Personen spielen eine Runde auf einem Handy durch.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Mehrere Ketten parallel (jeder startet eine); Kette als Bild exportieren; Start-Sätze mit Weihnachts- und Schweiz-Bezug; Modus «nur Emojis».

Gib nur den kompletten Inhalt der `index.html` aus.
