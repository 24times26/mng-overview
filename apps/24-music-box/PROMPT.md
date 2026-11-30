Baue die Web-App «Music Box» als eine einzige, vollständige `index.html` (HTML, CSS und JavaScript in einer Datei).

Idee: Setz Punkte auf die Walze, die Spieluhr spielt deine Melodie.

Muss (MVP):
- Walze als Raster (16 Schritte × 12 Töne)
- Punkte setzen und löschen
- Abspielen: Walze dreht, Spieluhr-Klang (WebAudio)
- Tempo-Regler, Melodie als Link teilen
- Vorlage «Stille Nacht» (gemeinfrei)

Fertig ist die App, wenn: Melodie bauen, abspielen und als Link verschicken.

Rahmen:
- Mobile-first, funktioniert auf iPhone (Safari) und Android (Chrome), grosse Touch-Flächen
- Oberfläche auf Deutsch (Schweizer Schreibweise, «ss» statt «ß»)
- Kein Build-Schritt, kein eigener Server, kein Login; Bibliotheken nur per CDN, nur wenn nötig
- Daten nur lokal (localStorage oder URL-Parameter)
- Klare Fehlermeldung, wenn eine Berechtigung oder API fehlt

Nicht bauen (kommt später): Längere Walzen; Kurbel: Abspielen durch Drehen mit dem Finger; Spieluhr-Gehäuse mit Animation; Export als Audiodatei.

Gib nur den kompletten Inhalt der `index.html` aus.
