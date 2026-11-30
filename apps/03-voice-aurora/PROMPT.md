Baue die Web-App «Voice Aurora» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Deine Stimme malt Nordlichter.

Muss (MVP):
- Start-Knopf mit Mikrofon-Freigabe
- FFT über AnalyserNode
- Polarlicht-Vorhänge (Shader oder Canvas): Tonhöhe = Farbe, Lautstärke = Höhe und Helligkeit
- Sternenhimmel und Bergsilhouette
- Screenshot-Knopf

Fertig ist die App, wenn: Summen und Singen erzeugen sichtbar wechselnde Polarlichter.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt
- Mikrofon mit `getUserMedia` + Web Audio `AnalyserNode`; Start erst nach Tippen (Autoplay-Regeln).

Nicht bauen (kommt später): 10-s-Videoaufnahme (MediaRecorder); Farbpaletten; Musikdatei statt Mikrofon; Ruhemodus mit Atemführung.

Gib nur den kompletten Inhalt der `index.html` aus.
