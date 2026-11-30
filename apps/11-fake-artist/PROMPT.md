Baue die Web-App «Fake Artist» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Alle zeichnen dasselbe Wort, einer kennt es nicht. Wer ist der Fake?

Muss (MVP):
- 4–8 Spieler mit Namen und Farbe
- Kategorie + Wort; Rollen einzeln verdeckt zeigen (Handy weiterreichen)
- Gemeinsames Canvas, jeder ein Strich pro Runde, 2 Runden
- Abstimmung; der Fake darf das Wort raten

Fertig ist die App, wenn: Eine Partie zu fünft auf einem Handy funktioniert.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Wortlisten auf DE, FR und IT; Punktestand über mehrere Runden; Zeichnung speichern; Timer pro Strich.

Gib nur den kompletten Inhalt der `index.html` aus.
