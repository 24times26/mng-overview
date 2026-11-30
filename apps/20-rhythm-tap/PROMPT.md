Baue die Web-App «Rhythm Tap» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Tippe im Takt eines generierten Beats.

Muss (MVP):
- WebAudio-Scheduler mit Lookahead, 90–120 BPM
- Noten fallen auf 4 Spuren
- Zeitfenster ±80 ms: Perfect, Good, Miss
- Latenz-Kalibrierung vor dem Start
- Generierter 60-s-Song

Fertig ist die App, wenn: Das Timing fühlt sich nach der Kalibrierung am Handy fair an.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Mehrere Songs und Tempi; Gemeinfreie Weihnachtsmelodie; Combo-Multiplikator; Song-Editor.

Gib nur den kompletten Inhalt der `index.html` aus.
