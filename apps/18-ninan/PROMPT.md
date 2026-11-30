Baue die Web-App «Ninan» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Knisterndes Lagerfeuer, das mit dem Einschlaf-Timer erlischt.

Muss (MVP):
- Feuer als Shader oder Partikel
- Knistern per WebAudio (Rauschen + zufällige Knacks)
- Timer 10/20/30/60 Min, Glut erlischt langsam, Helligkeit dimmt
- Wake Lock

Fertig ist die App, wenn: Läuft 30 Min ruhig ohne Ruckeln und erlischt sanft.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Holz nachlegen per Tipp; Marshmallow-Minispiel; Kamin statt Lagerfeuer; Regen-Geräusch dazu.

Gib nur den kompletten Inhalt der `index.html` aus.
