Baue die Web-App «Familien-Höhenmeter» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Die Familie sammelt Treppen und Spaziergänge bis zum Eiger-Gipfel.

Muss (MVP):
- Familienmitglieder anlegen
- Eintrag: Stockwerke (× 3 m) oder Spaziergang mit Höhenmetern
- Gemeinsame Summe als Bergbild (Eiger 3967 m) mit Figur
- Rangliste in der Familie, lokal gespeichert

Fertig ist die App, wenn: Die Familie sieht ihren gemeinsamen Fortschritt am Berg.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Weitere Gipfel (Säntis, Matterhorn); Wochenziel; Stand per Code zwischen Handys übertragen; GPS-Höhe beim Spaziergang.

Gib nur den kompletten Inhalt der `index.html` aus.
