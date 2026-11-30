Baue die Web-App «Müde-Koch» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Mehrere Koch-Timer, jeder mit eigener Farbe, eigenem Ton und Sprachansage.

Muss (MVP):
- Timer anlegen: Name, Minuten, Farbe (6), Ton (4)
- Kacheln im Vollbild-Raster, Start/Pause/Reset
- Ablauf: Ton + Sprachansage («Nudeln fertig»)
- Wake Lock, Presets lokal gespeichert

Fertig ist die App, wenn: Drei Timer laufen parallel, jeder klingt anders.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Timer-Sets als Rezept-Vorlagen; Stufen-Timer (erst anbraten, dann köcheln); Countdown im Tab-Titel; Sprachbefehl «Nudeln 9 Minuten».

Gib nur den kompletten Inhalt der `index.html` aus.
