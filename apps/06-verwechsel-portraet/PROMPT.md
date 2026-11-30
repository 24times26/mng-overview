Baue die Web-App «Verwechsel-Porträt» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Dein Kamerabild als Schiebepuzzle mit vertauschten Augen und Mund.

Muss (MVP):
- Webcam-Standbild aufnehmen
- In 3×3 Kacheln teilen und mischen
- Tippen tauscht zwei Kacheln
- Gelöst → kleine Animation, Zeit und Züge

Fertig ist die App, wenn: Ich kann mein Gesicht zurücksortieren.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt
- Kamera mit `getUserMedia`; nichts hochladen, alles bleibt auf dem Gerät.

Nicht bauen (kommt später): Live-Modus: Kacheln bleiben Kamerabild; Mit Face-Landmarks nur Augen und Mund vertauschen; 4×4-Modus; Verwechseltes Porträt als Kunstbild speichern.

Gib nur den kompletten Inhalt der `index.html` aus.
