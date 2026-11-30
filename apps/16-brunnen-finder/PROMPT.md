Baue die Web-App «Brunnen-Finder» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Der nächste Trinkbrunnen in deiner Nähe.

Muss (MVP):
- Standort
- Overpass-Abfrage `amenity=drinking_water` im Umkreis 1 km
- Die 5 nächsten mit Distanz und Richtungspfeil
- Leaflet-Karte, Link zur Navigation

Fertig ist die App, wenn: In Zürich erscheinen die nächsten Brunnen in unter 5 s.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt
- Öffentliche APIs direkt per `fetch` aus dem Browser (kein eigener Server).
- Standort mit `navigator.geolocation`; sauber reagieren, wenn die Freigabe fehlt.

Nicht bauen (kommt später): Filter (Trinkwasser ja/nein, im Winter in Betrieb); Offline-Cache für die eigene Stadt; Favoriten; Brunnen-Infos und Fotos aus OSM/Wikimedia.

Gib nur den kompletten Inhalt der `index.html` aus.
