Baue die Web-App «Trocken-Fenster» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Zeigt minutengenau, wann es auf deinem Weg trocken bleibt.

Muss (MVP):
- Standort per Geolocation, Fallback: Ort suchen (Open-Meteo Geocoding)
- Open-Meteo `minutely_15` Niederschlag für die nächsten 2 h
- Balken in 15-Min-Schritten
- Klartext: «Jetzt trocken bis 16:30» oder «Trocken ab 17:15 für 40 Min»
- Schwelle für «trocken» einstellbar (Standard < 0.1 mm)

Fertig ist die App, wenn: Beim Öffnen ist innert 3 s klar, ob und wann es trocken ist.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt
- Öffentliche APIs direkt per `fetch` aus dem Browser (kein eigener Server).

Nicht bauen (kommt später): Weg-Modus: Start und Dauer eingeben → «passt» / «nimm den Schirm»; Gespeicherte Orte (Zuhause, Büro, Schule); Schnee und Eisregen unterscheiden; Als PWA installierbar, Startbildschirm-Icon.

Gib nur den kompletten Inhalt der `index.html` aus.
