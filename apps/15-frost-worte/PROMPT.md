Baue die Web-App «Frost-Worte» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Getippte Wörter frieren als Eiskristalle an die Scheibe.

Muss (MVP):
- Dunkle Glasscheibe (Canvas)
- Getippte Wörter werden zu Kristallkeimen
- Kristallwachstum mit Verzweigung über 5 s
- Wischen taut das Eis, Screenshot

Fertig ist die App, wenn: Text erscheint sichtbar als Eiskristall-Schrift.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Kamera als Fenster-Hintergrund; Als Link teilen (Text in URL, Wachstum spielt neu ab); Anhauchen ins Mikrofon lässt die Scheibe beschlagen; Nacht- und Morgenfarben.

Gib nur den kompletten Inhalt der `index.html` aus.
