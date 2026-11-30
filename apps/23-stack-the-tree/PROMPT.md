Baue die Web-App «Stack the Tree» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Staple wackelige Christbaumkugeln so hoch wie möglich.

Muss (MVP):
- matter.js-Physik
- Kugel pendelt oben, Tippen lässt sie fallen
- Stapeln auf Plattform; Turm fällt → Ende
- Höhe = Score, Highscore lokal

Fertig ist die App, wenn: Zwei Minuten Spass, Physik ist stabil.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt
- Physik mit matter.js per CDN.

Nicht bauen (kommt später): Verschiedene Formen und Gewichte; Wind; Stern auf der Spitze als Bonus; Ergebnis teilen.

Gib nur den kompletten Inhalt der `index.html` aus.
