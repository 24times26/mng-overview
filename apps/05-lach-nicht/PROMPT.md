Baue die Web-App «Lach nicht!» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Wer beim Katzen-Chaos zuerst lächelt, verliert.

Muss (MVP):
- Kamera-Freigabe, MediaPipe Face Landmarker (Blendshape `mouthSmile`)
- 3 s Kalibrierung auf neutrales Gesicht
- Zufällige Katzen-Gags aus Emoji/CSS-Animationen mit WebAudio-Geräuschen
- Lächeln über Schwelle → «Verloren» mit Zeit
- Highscore lokal

Fertig ist die App, wenn: Das Spiel erkennt ein Lächeln zuverlässig und stoppt.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt
- Kamera mit `getUserMedia`; nichts hochladen, alles bleibt auf dem Gerät.
- MediaPipe Tasks Vision per CDN; Ladezustand anzeigen, solange das Modell lädt.

Nicht bauen (kommt später): Zwei Gesichter gleichzeitig (Duell); Schwierigkeitsstufen; Foto vom Lach-Moment (nur lokal); Eigene Gag-Pakete.

Gib nur den kompletten Inhalt der `index.html` aus.
