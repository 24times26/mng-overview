# App-Specs: 24 Türen + Ersatz

Alle Kalender-Apps nach Tag und die Ersatz-Apps, jeweils mit MVP/PoC (was am Bautag laufen muss) und optionalen Ziel-Funktionen für später. Die Übersicht steht in [`KALENDER.md`](KALENDER.md).

**Gilt für alle**: eine einzelne HTML-Datei ohne Build-Schritt, läuft im Handy-Browser, Daten nur lokal (localStorage oder URL), kein Login, max. 2h Prompting. Ziel-Funktionen nur, wenn das MVP steht und Zeit übrig ist.

## Inhalt

- Tür 1, Di 1.12.: 🌦️ [Trocken-Fenster](#tür-1) (LH-26)
- Tür 2, Mi 2.12.: ✏️ [Doodle Relay](#tür-2) (MG-27)
- Tür 3, Do 3.12.: 🌌 [Voice Aurora](#tür-3) (AR-01)
- Tür 4, Fr 4.12.: 🚋 [Leave Now](#tür-4) (LH-01)
- Tür 5, Sa 5.12.: 😹 [Lach nicht!](#tür-5) (MG-31)
- Tür 6, So 6.12.: 🧩 [Verwechsel-Porträt](#tür-6) (AR-57)
- Tür 7, Mo 7.12.: ⏲️ [Müde-Koch](#tür-7) (LH-21)
- Tür 8, Di 8.12.: 🍷 [Glühwein-Challenge](#tür-8) (MG-85)
- Tür 9, Mi 9.12.: 🧩 Foto aus Fotos (ersetzt 🐟 [Challwa](#tür-9), AR-38, jetzt auf der Ersatzliste)
- Tür 10, Do 10.12.: ⛲ [Brunnen-Finder](#tür-10) (LH-46)
- Tür 11, Fr 11.12.: 🦙 [Alpaka-Treck](#tür-11) (MG-45)
- Tür 12, Sa 12.12.: 🕰️ [Odd Clocks](#tür-12) (AR-13)
- Tür 13, So 13.12.: 🧹 [Putz-Pegel](#tür-13) (LH-22)
- Tür 14, Mo 14.12.: ⚔️ [Geschwister-Duell](#tür-14) (MG-53)
- Tür 15, Di 15.12.: ❄️ [Frost-Worte](#tür-15) (AR-54)
- Tür 16, Mi 16.12.: 🦙️ [Lama-Bettzeit](#tür-16) (LH-28)
- Tür 17, Do 17.12.: 🛷 [Sleigh Run](#tür-17) (MG-02)
- Tür 18, Fr 18.12.: 🔥 [Ninan](#tür-18) (AR-24)
- Tür 19, Sa 19.12.: 🏔️ [Familien-Höhenmeter](#tür-19) (LH-35)
- Tür 20, So 20.12.: 🎨 [Fake Artist](#tür-20) (MG-28)
- Tür 21, Mo 21.12.: 🎆 [Fireworks Composer](#tür-21) (AR-16)
- Tür 22, Di 22.12.: 🎁 Santa's Workshop
- Tür 23, Mi 23.12.: 🦄 [X-Mas Unicorn](reserve/MG-86-xmas-unicorn/) (MG-86)
- Tür 24, Do 24.12.: 🎶 [Music Box](#tür-24) (AR-02)
- [Ersatzliste](#ersatzliste)

## Kalender

<a id="tür-1"></a>
### Tür 1 · Di 1.12. · 🌦️ Trocken-Fenster (LH-26)

> Zeigt minutengenau, wann es auf deinem Weg trocken bleibt.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** api · **Ähnlich** 70% Apple Wetter (Minuten-Niederschlag, ehem. Dark Sky) · **Risiko** 15-Min-Prognose nicht überall gut

**Warum dieser Tag** Starker Start, im Dezember sofort nützlich

**MVP / PoC (muss)**

- Standort per Geolocation, Fallback: Ort suchen (Open-Meteo Geocoding)
- Open-Meteo `minutely_15` Niederschlag für die nächsten 2 h
- Balken in 15-Min-Schritten
- Klartext: «Jetzt trocken bis 16:30» oder «Trocken ab 17:15 für 40 Min»
- Schwelle für «trocken» einstellbar (Standard < 0.1 mm)

**Fertig, wenn** Beim Öffnen ist innert 3 s klar, ob und wann es trocken ist.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Weg-Modus: Start und Dauer eingeben → «passt» / «nimm den Schirm»
- Gespeicherte Orte (Zuhause, Büro, Schule)
- Schnee und Eisregen unterscheiden
- Als PWA installierbar, Startbildschirm-Icon

<a id="tür-2"></a>
### Tür 2 · Mi 2.12. · ✏️ Doodle Relay (MG-27)

> Satz, Zeichnung, Satz: Das Handy wandert im Kreis, am Ende kommt die ganze Kette raus.

**Kategorie** 🎮 Minigame · **Aufwand** 1h · **Tech** web · **Ähnlich** 90% Gartic Phone

**Warum dieser Tag** Einziges Minigame, das alle drei Modelle in der Top 16 haben

**MVP / PoC (muss)**

- 3–8 Spieler, Namen eingeben
- Zug 1: Satz tippen; dann abwechselnd zeichnen und beschreiben
- Immer nur der letzte Schritt ist sichtbar
- Canvas mit 3 Farben, Radierer, Undo
- 60 s pro Zug, Auflösung: ganze Kette zum Durchscrollen

**Fertig, wenn** Vier Personen spielen eine Runde auf einem Handy durch.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Mehrere Ketten parallel (jeder startet eine)
- Kette als Bild exportieren
- Start-Sätze mit Weihnachts- und Schweiz-Bezug
- Modus «nur Emojis»

<a id="tür-3"></a>
### Tür 3 · Do 3.12. · 🌌 Voice Aurora (AR-01)

> Deine Stimme malt Nordlichter.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** mic · **Ähnlich** 40% iTunes-Visualizer · **Risiko** Shader-Tuning

**Warum dieser Tag** Gesetzt; schneller Wow-Effekt in Woche 1

**MVP / PoC (muss)**

- Start-Knopf mit Mikrofon-Freigabe
- FFT über AnalyserNode
- Polarlicht-Vorhänge (Shader oder Canvas): Tonhöhe = Farbe, Lautstärke = Höhe und Helligkeit
- Sternenhimmel und Bergsilhouette
- Screenshot-Knopf

**Fertig, wenn** Summen und Singen erzeugen sichtbar wechselnde Polarlichter.

**Optionale Ziel-Funktionen (nach dem MVP)**

- 10-s-Videoaufnahme (MediaRecorder)
- Farbpaletten
- Musikdatei statt Mikrofon
- Ruhemodus mit Atemführung

<a id="tür-4"></a>
### Tür 4 · Fr 4.12. · 🚋 Leave Now (LH-01)

> Grosser Countdown, wann du los musst, um Tram oder Zug zu erwischen.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** api · **Ähnlich** 70% Transit (Abfahrts-Countdown, «GO») · **Risiko** Verspätungen nur teilweise in den Daten

**Warum dieser Tag** Freitag: Wochenend-Ausflug planen

**MVP / PoC (muss)**

- Haltestelle suchen (transport.opendata.ch `/locations`)
- Gehzeit in Minuten einstellen
- Nächste Abfahrten (`/stationboard`)
- Countdown «Los in 4 Min» = Abfahrt − Gehzeit − jetzt, Farbe grün/gelb/rot
- Favoriten lokal, Refresh alle 30 s

**Fertig, wenn** Für meine Haltestelle sehe ich sofort, wann ich los muss.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Nach Linie und Richtung filtern
- Verspätungen anzeigen
- Mehrere Favoriten als Kacheln
- Ton 1 Min vor «Los» (bei offener App)
- Startbildschirm-Link pro Haltestelle (URL-Parameter)

<a id="tür-5"></a>
### Tür 5 · Sa 5.12. · 😹 Lach nicht! (MG-31)

> Wer beim Katzen-Chaos zuerst lächelt, verliert.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** cam, ml · **Ähnlich** 60% «Try Not to Laugh»-Apps · **Risiko** Modell-Download, Kamera, Licht

**Warum dieser Tag** Samstag: Kamera und Modell brauchen Puffer; Samichlaus-Vorabend

**MVP / PoC (muss)**

- Kamera-Freigabe, MediaPipe Face Landmarker (Blendshape `mouthSmile`)
- 3 s Kalibrierung auf neutrales Gesicht
- Zufällige Katzen-Gags aus Emoji/CSS-Animationen mit WebAudio-Geräuschen
- Lächeln über Schwelle → «Verloren» mit Zeit
- Highscore lokal

**Fertig, wenn** Das Spiel erkennt ein Lächeln zuverlässig und stoppt.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Zwei Gesichter gleichzeitig (Duell)
- Schwierigkeitsstufen
- Foto vom Lach-Moment (nur lokal)
- Eigene Gag-Pakete

<a id="tür-6"></a>
### Tür 6 · So 6.12. · 🧩 Verwechsel-Porträt (AR-57)

> Dein Kamerabild als Schiebepuzzle mit vertauschten Augen und Mund.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** cam · **Ähnlich** 40% Snapchat-Gesichtsfilter · **Risiko** Kamera-Freigabe

**Warum dieser Tag** Sonntag: Kamera-Build mit Puffer

**MVP / PoC (muss)**

- Webcam-Standbild aufnehmen
- In 3×3 Kacheln teilen und mischen
- Tippen tauscht zwei Kacheln
- Gelöst → kleine Animation, Zeit und Züge

**Fertig, wenn** Ich kann mein Gesicht zurücksortieren.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Live-Modus: Kacheln bleiben Kamerabild
- Mit Face-Landmarks nur Augen und Mund vertauschen
- 4×4-Modus
- Verwechseltes Porträt als Kunstbild speichern

<a id="tür-7"></a>
### Tür 7 · Mo 7.12. · ⏲️ Müde-Koch (LH-21)

> Mehrere Koch-Timer, jeder mit eigener Farbe, eigenem Ton und Sprachansage.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** web · **Ähnlich** 60% iOS-Uhr (mehrere Timer seit iOS 17)

**Warum dieser Tag** Montag: einfacher Build, Wochenstart

**MVP / PoC (muss)**

- Timer anlegen: Name, Minuten, Farbe (6), Ton (4)
- Kacheln im Vollbild-Raster, Start/Pause/Reset
- Ablauf: Ton + Sprachansage («Nudeln fertig»)
- Wake Lock, Presets lokal gespeichert

**Fertig, wenn** Drei Timer laufen parallel, jeder klingt anders.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Timer-Sets als Rezept-Vorlagen
- Stufen-Timer (erst anbraten, dann köcheln)
- Countdown im Tab-Titel
- Sprachbefehl «Nudeln 9 Minuten»

<a id="tür-8"></a>### Tür 8 · Di 8.12. · 🍷 Glühwein-Challenge (MG-85)

> Über den Weihnachtsmarkt flanieren und trinken, ohne zu verschütten und ohne zu frieren; nebenbei essen und den Wunschzettel abarbeiten. Glühwein macht betrunken, Kinderpunsch gibt einen Zuckerschock.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 25% Kellner-/Tablett-Balance-Spiele · **Risiko** Umfang (Figuren, Stände, Musik), Balancing

**Warum dieser Tag** Rückt für morgen (Di 8.12.) vor — Glühwein-Challenge; Alpaka-Treck wandert auf Tür 11

**MVP / PoC (muss)**

- Figur wählen: Frau oder Mann, je 3 Haare, Jacke/Mantel, Hose
- Getränk: Glühwein (ab 18, optional mit Amaretto) oder Kinderpunsch (optional mit Rahm)
- 2D-Markt mit Holzhäuschen, Feuerschalen, Minikarte; bis 150 flanierende Leute (Paare, Familien, Kinderwagen, viele mit Glühwein)
- Joystick links, Trink-Knopf rechts; Schwapp-Physik, Rempler nur wenn man drängelt
- Temperaturfenster: über 65 °C verbrannt, 50–65 °C wärmt
- Körperwärme sinkt immer schneller; Laufen, Feuer, warmes Essen und Trinken helfen; bei 0 nach Hause
- Budget Fr. 100.–; Stände: nachschenken, essen (jede Sorte 1×, wärmt, bremst den Schwips), Geschenke vom Wunschzettel
- Jederzeit freiwillig heimgehen; mit erfülltem Wunschzettel zählt die restliche Wärme als Bonus
- Weihnachtsmusik als Spieluhr (gemeinfreie Melodien), betrunken schief, Zucker schneller

**Fertig, wenn** Eine Runde dauert 3–5 Minuten, und nach jeder Tasse fühlt sich die Steuerung anders an.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Multiplayer: zwei Spieler auf einem Gerät oder Rangliste per Link
- Neigungssteuerung
- Ins Handy pusten kühlt das Getränk
- Depot-Tasse zurückbringen
- Rangliste per Link

### Tür 8 · Di 8.12. · 🦙 Alpaka-Treck (MG-45)

> Hüte die Alpaka-Herde mit dem Finger über den Bergpass.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 40% Flock!

**Warum dieser Tag** Gesetzt

**MVP / PoC (muss)**

- Herde mit 10 Alpakas (Boids), weicht dem Finger aus
- Level mit Abgründen als Polygone
- Schlüssel einsammeln öffnet das Tor
- Ziel: mindestens 6 Alpakas durchbringen
- 3 Levels

**Fertig, wenn** Level 1–3 sind spielbar, die Herde verhält sich glaubwürdig.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Hütehund-Modus
- Wind und Schnee
- Levels 4–10
- Sterne-Wertung nach Zeit und Anzahl

<a id="tür-9"></a>
### Tür 9 · Mi 9.12. · 🐟 Challwa (AR-38)

> Ein Koi-Schwarm folgt deinem Finger, das Licht folgt der Tageszeit.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** web · **Ähnlich** 60% Koi Pond (iOS-App)

**Warum dieser Tag** Bei allen drei Modellen in der Top 16

**MVP / PoC (muss)**

- Teich-Canvas mit 8 Koi aus Kreisen und Bézierkurven
- Schwarmverhalten, Fische folgen dem Finger
- Ripples beim Tippen
- Lichtfarbe nach Uhrzeit

**Fertig, wenn** Ruhige, flüssige Animation am Handy.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Futter streuen
- Seerosen und Blätter
- Regen-Modus nach Live-Wetter
- Wasser-Atmo als Sound

<a id="tür-10"></a>### Tür 10 · Do 10.12. · ⛲ Brunnen-Finder (LH-46)

> Der nächste Trinkbrunnen in deiner Nähe.

**Kategorie** 🩷 Lifehelp · **Aufwand** 1h · **Tech** api, gps · **Ähnlich** 50% Refill (Trinkwasser-Karte) · **Risiko** Overpass manchmal langsam

**Warum dieser Tag** Tausch mit Lama-Bettzeit (Tür 16)

**MVP / PoC (muss)**

- Standort
- Overpass-Abfrage `amenity=drinking_water` im Umkreis 1 km
- Die 5 nächsten mit Distanz und Richtungspfeil
- Leaflet-Karte, Link zur Navigation

**Fertig, wenn** In Zürich erscheinen die nächsten Brunnen in unter 5 s.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Filter (Trinkwasser ja/nein, im Winter in Betrieb)
- Offline-Cache für die eigene Stadt
- Favoriten
- Brunnen-Infos und Fotos aus OSM/Wikimedia

### Tür 10 · Do 10.12. · 🛏️ Lama-Bettzeit (LH-28)

> Bettgeh-Routine mit Bildkarten und Timer; das Lama feiert am Ende.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** web · **Ähnlich** 50% Brili Routines

**Warum dieser Tag** Donnerstag: Eltern-Abend

**MVP / PoC (muss)**

- Karten: Emoji, Text, Minuten; Eltern-Editor
- Kind-Modus: eine grosse Karte, Timer-Ring, «Fertig»-Knopf
- Abschluss: Lama-Animation + Stern
- Sterne-Sammlung

**Fertig, wenn** Eine Routine mit 4 Karten läuft durch und das Kind bedient sie allein.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Mehrere Kinder
- Morgen-Routine
- Belohnung nach 7 Sternen
- Karten vorlesen (Sprachausgabe)

<a id="tür-11"></a>### Tür 11 · Fr 11.12. · 🦙 Alpaka-Treck (MG-45)

> Hüte die Alpaka-Herde mit dem Finger über den Bergpass.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 40% Flock!

**Warum dieser Tag** Alpaka-Treck anstelle von Fake Artist

**MVP / PoC (muss)**

- Herde mit 10 Alpakas (Boids), weicht dem Finger aus
- Level mit Abgründen als Polygone
- Schlüssel einsammeln öffnet das Tor
- Ziel: mindestens 6 Alpakas durchbringen
- 3 Levels

**Fertig, wenn** Level 1–3 sind spielbar, die Herde verhält sich glaubwürdig.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Hütehund-Modus
- Wind und Schnee
- Levels 4–10
- Sterne-Wertung nach Zeit und Anzahl

### Tür 11 · Fr 11.12. · 🎨 Fake Artist (MG-28)

> Alle zeichnen dasselbe Wort, einer kennt es nicht. Wer ist der Fake?

**Kategorie** 🎮 Minigame · **Aufwand** 1h · **Tech** web · **Ähnlich** 90% A Fake Artist Goes to New York · **Risiko** Wortliste

**Warum dieser Tag** Freitag: Spieleabend

**MVP / PoC (muss)**

- 4–8 Spieler mit Namen und Farbe
- Kategorie + Wort; Rollen einzeln verdeckt zeigen (Handy weiterreichen)
- Gemeinsames Canvas, jeder ein Strich pro Runde, 2 Runden
- Abstimmung; der Fake darf das Wort raten

**Fertig, wenn** Eine Partie zu fünft auf einem Handy funktioniert.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Wortlisten auf DE, FR und IT
- Punktestand über mehrere Runden
- Zeichnung speichern
- Timer pro Strich

<a id="tür-12"></a>
### Tür 12 · Sa 12.12. · 🕰️ Odd Clocks (AR-13)

> Ungewöhnliche Uhren, darunter eine Wortuhr auf Schweizerdeutsch.

**Kategorie** 🎨 Art · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 40% QlockTwo (Wortuhr) · **Risiko** 5 Uhren = 5 Mini-Projekte → auf 3 kürzen

**Warum dieser Tag** Samstag: 1.5h, mehrere Uhren

**MVP / PoC (muss)**

- 3 Uhren: Mundart-Wortuhr («es isch viertel ab drü»), Farbuhr (Zeit → Farbe), Sanduhr-Strichuhr
- Wischen wechselt die Uhr
- Vollbild + Wake Lock

**Fertig, wenn** Drei Uhren laufen korrekt, die Wortuhr spricht Mundart.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Weitere Uhren (Binär, Mondphase)
- Dialekt-Varianten (Bärndütsch, Züritüütsch, Baseldytsch)
- Bildschirmschoner-Modus
- Einzelne Uhr als Link teilen

<a id="tür-13"></a>
### Tür 13 · So 13.12. · 🧹 Putz-Pegel (LH-22)

> Schmutz-Pegel pro Raum zeigt, was als Nächstes geputzt werden muss.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1.5h · **Tech** api · **Ähnlich** 80% Tody

**Warum dieser Tag** Sonntag: Weihnachtsputz; 1.5h; Tausch mit Familien-Höhenmeter (Tür 19)

**MVP / PoC (muss)**

- Räume mit Intervall in Tagen
- Pegel = Tage seit Putzen / Intervall, als Fluss-Visual
- Tippen = geputzt
- Eingang verschmutzt an Regentagen schneller (Open-Meteo)
- Liste nach Dringlichkeit

**Fertig, wenn** Ich sehe sofort, welcher Raum dran ist.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Aufgaben pro Raum
- Familienmitglieder zuordnen
- Weihnachtsputz-Modus: alles bis 24.12.
- Statistik

<a id="tür-14"></a>
### Tür 14 · Mo 14.12. · ⚔️ Geschwister-Duell (MG-53)

> Zwei Spieler, ein Handy: fünf blitzschnelle Mini-Duelle.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 50% Reaktions-Duelle in «2 Player Games» · **Risiko** Mehrere Minirunden = mehr Code

**Warum dieser Tag** 1.5h, Multitouch testen

**MVP / PoC (muss)**

- Split-Screen, Handy liegt flach zwischen zwei Spielern
- 5 Runden: Reaktion, Schnelltippen 5 s, Farbe-Wort-Falle, Emoji zählen, Ausweichen
- 3 Leben pro Spieler
- Gewinner-Bildschirm

**Fertig, wenn** Fünf Runden laufen durch, Multitouch stört sich nicht gegenseitig.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Turnier-Modus
- Mehr Mini-Runden
- Handicap für Jüngere
- Statistik

<a id="tür-15"></a>
### Tür 15 · Di 15.12. · ❄️ Frost-Worte (AR-54)

> Getippte Wörter frieren als Eiskristalle an die Scheibe.

**Kategorie** 🎨 Art · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 15% Text-Partikel-Demos · **Risiko** Kristall-Look

**Warum dieser Tag** Mitte Dezember, Frost-Thema

**MVP / PoC (muss)**

- Dunkle Glasscheibe (Canvas)
- Getippte Wörter werden zu Kristallkeimen
- Kristallwachstum mit Verzweigung über 5 s
- Wischen taut das Eis, Screenshot

**Fertig, wenn** Text erscheint sichtbar als Eiskristall-Schrift.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Kamera als Fenster-Hintergrund
- Als Link teilen (Text in URL, Wachstum spielt neu ab)
- Anhauchen ins Mikrofon lässt die Scheibe beschlagen
- Nacht- und Morgenfarben

<a id="tür-16"></a>### Tür 16 · Mi 16.12. · 🦙️ Lama-Bettzeit (LH-28)

> Bettgeh-Routine mit Bildkarten und Timer; das Lama feiert am Ende.

**Kategorie** 🩷 Lifehelp · **Aufwand** 1h · **Tech** web · **Ähnlich** 50% Brili Routines

**Warum dieser Tag** Tausch mit Brunnen-Finder (Tür 10)

**MVP / PoC (muss)**

- Karten: Emoji, Text, Minuten; Eltern-Editor
- Kind-Modus: eine grosse Karte, Timer-Ring, «Fertig»-Knopf
- Abschluss: Lama-Animation + Stern
- Sterne-Sammlung

**Fertig, wenn** Eine Routine mit 4 Karten läuft durch und das Kind bedient sie allein.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Mehrere Kinder
- Morgen-Routine
- Belohnung nach 7 Sternen
- Karten vorlesen (Sprachausgabe)

### Tür 16 · Mi 16.12. · ⛲ Brunnen-Finder (LH-46)

> Der nächste Trinkbrunnen in deiner Nähe.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** api, gps · **Ähnlich** 50% Refill (Trinkwasser-Karte) · **Risiko** Overpass manchmal langsam

**Warum dieser Tag** Einfacher Build unter der Woche

**MVP / PoC (muss)**

- Standort
- Overpass-Abfrage `amenity=drinking_water` im Umkreis 1 km
- Die 5 nächsten mit Distanz und Richtungspfeil
- Leaflet-Karte, Link zur Navigation

**Fertig, wenn** In Zürich erscheinen die nächsten Brunnen in unter 5 s.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Filter (Trinkwasser ja/nein, im Winter in Betrieb)
- Offline-Cache für die eigene Stadt
- Favoriten
- Brunnen-Infos und Fotos aus OSM/Wikimedia

<a id="tür-17"></a>
### Tür 17 · Do 17.12. · 🛷 Sleigh Run (MG-02)

> Ein-Tasten-Schlittenrennen auf einer täglich neuen Strecke.

**Kategorie** 🎮 Minigame · **Aufwand** 1h · **Tech** web · **Ähnlich** 60% Chrome Dino

**Warum dieser Tag** Weihnachtsspiel kurz vor den Ferien

**MVP / PoC (muss)**

- Canvas-Runner, Tap = springen
- Hindernisse aus Tages-Seed: alle fahren am selben Tag dieselbe Strecke
- Tempo steigt, Score = Distanz
- Highscore lokal, Teilen-Text «Mein Score heute: 1234»

**Fertig, wenn** Spielbar am Handy, gleiche Strecke für alle am selben Tag.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Geschenke einsammeln
- Tag- und Nachtfahrt
- Rangliste per Link-Code
- Sound und Musik

<a id="tür-18"></a>
### Tür 18 · Fr 18.12. · 🔥 Ninan (AR-24)

> Knisterndes Lagerfeuer, das mit dem Einschlaf-Timer erlischt.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** web · **Ähnlich** 60% Netflix «Fireplace for Your Home»

**Warum dieser Tag** Freitagabend, gemütlich

**MVP / PoC (muss)**

- Feuer als Shader oder Partikel
- Knistern per WebAudio (Rauschen + zufällige Knacks)
- Timer 10/20/30/60 Min, Glut erlischt langsam, Helligkeit dimmt
- Wake Lock

**Fertig, wenn** Läuft 30 Min ruhig ohne Ruckeln und erlischt sanft.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Holz nachlegen per Tipp
- Marshmallow-Minispiel
- Kamin statt Lagerfeuer
- Regen-Geräusch dazu

<a id="tür-19"></a>
### Tür 19 · Sa 19.12. · 🏔️ Familien-Höhenmeter (LH-35)

> Die Familie sammelt Treppen und Spaziergänge bis zum Eiger-Gipfel.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** web · **Ähnlich** 30% Strava-Challenges · **Risiko** Kein Sync: ein Gerät für alle

**Warum dieser Tag** Samstag: Familienspaziergang; Tausch mit Putz-Pegel (Tür 13)

**MVP / PoC (muss)**

- Familienmitglieder anlegen
- Eintrag: Stockwerke (× 3 m) oder Spaziergang mit Höhenmetern
- Gemeinsame Summe als Bergbild (Eiger 3967 m) mit Figur
- Rangliste in der Familie, lokal gespeichert

**Fertig, wenn** Die Familie sieht ihren gemeinsamen Fortschritt am Berg.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Weitere Gipfel (Säntis, Matterhorn)
- Wochenziel
- Stand per Code zwischen Handys übertragen
- GPS-Höhe beim Spaziergang

<a id="tür-20"></a>### Tür 20 · So 20.12. · 🎨 Fake Artist (MG-28)

> Alle zeichnen dasselbe Wort, einer kennt es nicht. Wer ist der Fake?

**Kategorie** 🎮 Minigame · **Aufwand** 1h · **Tech** web · **Ähnlich** 90% A Fake Artist Goes to New York · **Risiko** Wortliste

**Warum dieser Tag** Fake Artist übernimmt den Glühwein-Slot (4. Advent)

**MVP / PoC (muss)**

- 4–8 Spieler mit Namen und Farbe
- Kategorie + Wort; Rollen einzeln verdeckt zeigen (Handy weiterreichen)
- Gemeinsames Canvas, jeder ein Strich pro Runde, 2 Runden
- Abstimmung; der Fake darf das Wort raten

**Fertig, wenn** Eine Partie zu fünft auf einem Handy funktioniert.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Wortlisten auf DE, FR und IT
- Punktestand über mehrere Runden
- Zeichnung speichern
- Timer pro Strich

### Tür 20 · So 20.12. · 🍷 Glühwein-Challenge (MG-85)

> Über den Weihnachtsmarkt flanieren und trinken, ohne zu verschütten und ohne zu frieren; nebenbei essen und den Wunschzettel abarbeiten. Glühwein macht betrunken, Kinderpunsch gibt einen Zuckerschock.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 25% Kellner-/Tablett-Balance-Spiele · **Risiko** Umfang (Figuren, Stände, Musik), Balancing

**Warum dieser Tag** 4. Advent: Weihnachtsmarkt-Sonntag; 1.5h

**MVP / PoC (muss)**

- Figur wählen: Frau oder Mann, je 3 Haare, Jacke/Mantel, Hose
- Getränk: Glühwein (ab 18, optional mit Amaretto) oder Kinderpunsch (optional mit Rahm)
- 2D-Markt mit Holzhäuschen, Feuerschalen, Minikarte; bis 150 flanierende Leute (Paare, Familien, Kinderwagen, viele mit Glühwein)
- Joystick links, Trink-Knopf rechts; Schwapp-Physik, Rempler nur wenn man drängelt
- Temperaturfenster: über 65 °C verbrannt, 50–65 °C wärmt
- Körperwärme sinkt immer schneller; Laufen, Feuer, warmes Essen und Trinken helfen; bei 0 nach Hause
- Budget Fr. 100.–; Stände: nachschenken, essen (jede Sorte 1×, wärmt, bremst den Schwips), Geschenke vom Wunschzettel
- Jederzeit freiwillig heimgehen; mit erfülltem Wunschzettel zählt die restliche Wärme als Bonus
- Weihnachtsmusik als Spieluhr (gemeinfreie Melodien), betrunken schief, Zucker schneller

**Fertig, wenn** Eine Runde dauert 3–5 Minuten, und nach jeder Tasse fühlt sich die Steuerung anders an.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Multiplayer: zwei Spieler auf einem Gerät oder Rangliste per Link
- Neigungssteuerung
- Ins Handy pusten kühlt das Getränk
- Depot-Tasse zurückbringen
- Rangliste per Link

<a id="tür-21"></a>
### Tür 21 · Mo 21.12. · 🎆 Fireworks Composer (AR-16)

> Komponiere eine Feuerwerk-Show auf der Zeitleiste und teile sie.

**Kategorie** 🎨 Art · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 35% Fireworks Mania

**Warum dieser Tag** Wintersonnenwende, Vorfreude auf Silvester; 1.5h

**MVP / PoC (muss)**

- 30-s-Timeline
- Tippen auf den Himmel setzt eine Rakete zum aktuellen Zeitpunkt (Typ: Kugel, Palme, Ring; Farbe)
- Abspielen mit Partikeln und Knall (WebAudio)
- Show als Link teilen (Daten in der URL)

**Fertig, wenn** Ich baue eine 30-s-Show und schicke sie per Link.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Eigene Musik dazu
- Skyline (z.B. Seebecken)
- Video-Export
- Zufalls-Show

<a id="tür-22"></a>
### Tür 22 · Di 22.12. · 🎵 Aufräum-Song (LH-52)

> Die Musik läuft, alle räumen auf, bis sie stoppt.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** web · **Ähnlich** 25% Joon (Kinder-Aufgaben-Spiel) · **Risiko** Keine Musik von Streamingdiensten

**Warum dieser Tag** Schulferien beginnen: Kinderzimmer vor Weihnachten

**MVP / PoC (muss)**

- Dauer 3–10 Min wählen
- Generierte fröhliche Musik (WebAudio-Sequencer)
- Musik stoppt zufällig: alle frieren ein, Runde zählt
- Punkte pro Kind, grosse Knöpfe

**Fertig, wenn** Kinder können damit selbständig eine Aufräumrunde spielen.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Aufgabenkarten («alle Lego»)
- Eigene Musik
- Belohnungs-Sticker
- Vorher/Nachher-Foto

<a id="tür-23"></a>
### Tür 23 · Mi 23.12. · 🎄 Stack the Tree (MG-09)

> Staple wackelige Christbaumkugeln so hoch wie möglich.

**Kategorie** 🎮 Minigame · **Aufwand** 1h · **Tech** phys · **Ähnlich** 65% Stack (Ketchapp) · **Risiko** Physik-Tuning

**Warum dieser Tag** Tag vor Heiligabend

**MVP / PoC (muss)**

- matter.js-Physik
- Kugel pendelt oben, Tippen lässt sie fallen
- Stapeln auf Plattform; Turm fällt → Ende
- Höhe = Score, Highscore lokal

**Fertig, wenn** Zwei Minuten Spass, Physik ist stabil.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Verschiedene Formen und Gewichte
- Wind
- Stern auf der Spitze als Bonus
- Ergebnis teilen

<a id="tür-24"></a>
### Tür 24 · Do 24.12. · 🎶 Music Box (AR-02)

> Setz Punkte auf die Walze, die Spieluhr spielt deine Melodie.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** web · **Ähnlich** 50% Chrome Music Lab «Song Maker»

**Warum dieser Tag** Heiligabend: die Spieluhr zum Schluss

**MVP / PoC (muss)**

- Walze als Raster (16 Schritte × 12 Töne)
- Punkte setzen und löschen
- Abspielen: Walze dreht, Spieluhr-Klang (WebAudio)
- Tempo-Regler, Melodie als Link teilen
- Vorlage «Stille Nacht» (gemeinfrei)

**Fertig, wenn** Melodie bauen, abspielen und als Link verschicken.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Längere Walzen
- Kurbel: Abspielen durch Drehen mit dem Finger
- Spieluhr-Gehäuse mit Animation
- Export als Audiodatei

<a id="ersatzliste"></a>
## Ersatzliste

Reihenfolge und Duplikat-Regel wie in [`KALENDER.md`](KALENDER.md#ersatzliste).

### 🧭 Lifehelp

#### Ersatz 1: Dehn-Pause (LH-34) · Ersatz für jede App dieser Kategorie

> Eigene kurze Dehn-Routine mit Timer und Ansage.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** web · **Ähnlich** 70% Bend (Stretching-App)

**MVP / PoC (muss)**

- Übungen mit Name, Dauer, Emoji
- Zur Routine zusammenstellen
- Timer mit Sprachansage
- Pausen zwischen Übungen einstellbar

**Fertig, wenn** Eine 5-Minuten-Routine läuft mit Ansage durch.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Vorlagen (Büro, Rücken, Nacken)
- Erinnerung bei offener App
- Fortschritt pro Woche

#### Ersatz 2: Angelnotizen (LH-27) · Ersatz für jede App dieser Kategorie

> Angelplätze mit Köder, Fang und Regeln merken.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1.5h · **Tech** gps · **Ähnlich** 50% Fishbrain

**MVP / PoC (muss)**

- Platz per GPS speichern, mit Name
- Köder, Fang, Foto
- Leaflet-Karte und Liste

**Fertig, wenn** Ich finde einen gespeicherten Platz samt Notizen wieder.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Wetter beim Fang automatisch speichern
- Link zu den kantonalen Regeln
- Export als Datei

#### Ersatz 3: Token Bank (LH-04) · Ersatz für jede App dieser Kategorie

> Kinder verdienen und lösen Bildschirmzeit-Tokens ein.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** web · **Ähnlich** 45% Joon · **Risiko** PIN ist nur Spielschutz

**MVP / PoC (muss)**

- Kinder-Profile mit Token-Stand
- Eltern-PIN für + und −, mit Grund
- Einlösen startet Bildschirmzeit-Timer

**Fertig, wenn** Ein Kind sieht seinen Stand, die Eltern buchen Tokens.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Wochenbudget
- Wunschliste
- Statistik

#### Ersatz 4: Gift Ledger (LH-02) · Ersatz für jede App dieser Kategorie

> Geschenke pro Person mit Budget und Status.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** web · **Ähnlich** 75% Giftster

**MVP / PoC (muss)**

- Personen mit Budget
- Ideen mit Preis, Status Idee → gekauft → verpackt
- Budget-Balken und Gesamtsumme
- JSON-Export

**Fertig, wenn** Alle Weihnachtsgeschenke sind auf einen Blick erfasst.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Links und Fotos
- Mit Partner teilen (Export/Import)
- Verpackungs-Checkliste

#### Ersatz 5: Tandem-Timer (LH-55) · Ersatz für jede App dieser Kategorie

> Sprachtandem mit Wechsel-Timer und Themenkarten.

**Kategorie** 🧭 Lifehelp · **Aufwand** 0.5h · **Tech** web · **Ähnlich** 40% Schachuhr-Apps · **Risiko** Themenkarten müssen geschrieben werden

**MVP / PoC (muss)**

- Zwei Sprachen, Intervall
- Grosse Anzeige, wer dran ist; Wechselsignal
- 20 Themenkarten DE/ES

**Fertig, wenn** Ein Tandem läuft 20 Minuten mit Wechseln.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Wortschatz-Notizen
- Mehr Sprachen
- Statistik

#### Ersatz 6: Inti Gassi (LH-16) · Ersatz für jede App dieser Kategorie

> Tageslicht-Countdown und Gassi-Log mit Streak.

**Kategorie** 🧭 Lifehelp · **Aufwand** 1h · **Tech** api · **Ähnlich** 25% Dogorama

**MVP / PoC (muss)**

- Standort → Sonnenuntergang lokal berechnet
- Countdown «noch 47 Min hell»
- Gassi-Log per Tipp, Streak

**Fertig, wenn** Ich sehe, wie lange es noch hell ist, und logge die Runde.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Wetter
- Mehrere Hunde
- Lieblingsrouten

### 🎮 Minigame

#### Ersatz 1: Rhythm Tap (MG-24) · Ersatz für jede App dieser Kategorie

> Tippe im Takt eines generierten Beats.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 40% Rhythm Heaven · **Risiko** Audio-Latenz am Handy

**MVP / PoC (muss)**

- WebAudio-Scheduler mit Lookahead, 90–120 BPM
- Noten fallen auf 4 Spuren
- Zeitfenster ±80 ms: Perfect, Good, Miss
- Latenz-Kalibrierung vor dem Start
- Generierter 60-s-Song

**Fertig, wenn** Das Timing fühlt sich nach der Kalibrierung am Handy fair an.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Mehrere Songs und Tempi
- Gemeinfreie Weihnachtsmelodie
- Combo-Multiplikator
- Song-Editor

#### Ersatz 2: Tilt Charades (MG-07) · Ersatz für jede App dieser Kategorie

> Handy an die Stirn, die anderen erklären.

**Kategorie** 🎮 Minigame · **Aufwand** 1h · **Tech** motion · **Ähnlich** 95% Heads Up! · **Risiko** iOS: Motion-Freigabe per Tap; Wortlisten schreiben

**MVP / PoC (muss)**

- Wortpakete
- DeviceOrientation (Freigabe auf iOS)
- Nach vorn kippen = richtig, nach hinten = weiter
- 60-s-Runde, Ergebnisliste

**Fertig, wenn** Eine Runde Charades funktioniert auf iPhone und Android.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Eigene Pakete
- Team-Punkte
- Dialekt-Paket

#### Ersatz 3: Psst! (MG-79) · Ersatz für jede App dieser Kategorie

> Wer bleibt am längsten still? Das Mikro hört zu.

**Kategorie** 🎮 Minigame · **Aufwand** 0.5h · **Tech** mic · **Ähnlich** 30% «Stille Post»/Quiet Game

**MVP / PoC (muss)**

- Mikrofon-Kalibrierung
- Timer läuft, solange es still ist
- Pegel-Anzeige, Rekord

**Fertig, wenn** Eine Gruppe spielt eine Stille-Runde.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Teams
- Ablenkungs-Geräusche
- Kinder-Modus

#### Ersatz 4: Chili-Markt (MG-42) · Ersatz für jede App dieser Kategorie

> Chilis ernten und Bestellungen aufs Boot liefern.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 55% Hay Day (Ernte + Boot-Bestellungen) · **Risiko** Balancing

**MVP / PoC (muss)**

- 4 Felder mit Wachstums-Timer
- Ernten, Bestellungen erfüllen
- Boot fährt nach Timer ab
- Geld → Upgrades

**Fertig, wenn** Ein Spielzyklus Ernten → Liefern → Upgrade funktioniert.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Sorten
- Saisons
- Offline-Fortschritt

#### Ersatz 5: Ghost Lap (MG-12) · Ersatz für jede App dieser Kategorie

> Fahr gegen deinen eigenen Geist.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 40% Trackmania (Ghost) · **Risiko** Steuerung am Handy fummelig

**MVP / PoC (muss)**

- Top-down-Strecke
- Auto mit Touch-Joystick oder Tilt
- Rundenzeit
- Geist der besten Runde

**Fertig, wenn** Ich fahre gegen meine beste Runde.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Strecken-Editor
- Geist per Link teilen

#### Ersatz 6: Brot auf Wolken (MG-65) · Ersatz für jede App dieser Kategorie

> Wolken verschieben, damit das Brot trocken ankommt.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 15% Wolken-Puzzles · **Risiko** Level-Design

**MVP / PoC (muss)**

- Raster mit Wind-Pfeilen
- Wolken verschieben, Regenwolken meiden
- 5 Levels

**Fertig, wenn** 5 Levels sind lösbar.

**Optionale Ziel-Funktionen (nach dem MVP)**

- 15 Levels
- Sterne
- Level-Editor

#### Ersatz 7: X-Mas Unicorn (MG-86) · Ersatz für jede App dieser Kategorie

> P2P-Monopoly für max. 4 Spieler auf einem runden Kalender-Brett (24 Felder, 2 pro Monat): 6 Länder (2-3-3-2-3-2), 2 Bahnhöfe, 2 AI-Werke, Parkpltz, Eiskasten, Steueramt, 1 Chance-Feld. Würfel 0–5 (Doppel-0 = Chance, Doppel-5 = Eiskasten). 🦄 Unicorn-Aktien + Stock-Optionen. 20-Min-Timer. Prototyp: `reserve/MG-86-xmas-unicorn/`.

**Kategorie** 🎮 Minigame · **Aufwand** 1.5h · **Tech** web, WebRTC (P2P, manuelles Signaling) · **Ähnlich** 70% Monopoly · **Risiko** WebRTC-Signaling per Code kopieren

**MVP / PoC (muss)**

- Rundes Brett, 24 Felder, 2 Würfel 0–5
- Kaufen/Miete, Monopol ×2, Bahnhöfe/Werke mit Sondermiete
- P2P max. 4 Spieler (WebRTC) oder lokal 2–4 an einem Gerät
- Aktien + Stock-Option, 20-Min-Timer, Rangliste nach Vermögen

**Fertig, wenn** 2–4 Spieler ein komplettes Spiel bis zum Ende spielen können.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Handel zwischen Spielern
- Häuser/Hotels
- QR-Code-Signaling statt Copy-paste

### 🎨 Art

#### Ersatz 1: Yaku Song (AR-22) · nur als Ersatz für Voice Aurora

> Deine Stimme macht Wellen auf dem Wasser.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** mic · **Ähnlich** 30% Chrome Music Lab «Spectrogram» · **Risiko** Tonhöhe ungenau

**MVP / PoC (muss)**

- Mikrofon → Tonhöhe (Autokorrelation) = Farbe
- Lautstärke = Wellenstärke
- Wasser-Ripple-Shader

**Fertig, wenn** Singen erzeugt sichtbare, farbige Wellen.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Duett-Modus
- Aufnahme

#### Ersatz 2: Fenster-Katze (AR-35) · nur als Ersatz für Odd Clocks

> Eine Katze im Fenster folgt dir mit den Augen.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** web · **Ähnlich** 50% oneko (Katze folgt dem Mauszeiger) · **Risiko** Katze gestalten

**MVP / PoC (muss)**

- Fensterrahmen, SVG-Katze
- Augen folgen dem Finger
- Tag/Nacht draussen nach Uhrzeit

**Fertig, wenn** Die Katze reagiert flüssig auf den Finger.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Live-Wetter draussen
- Schnurren beim Streicheln
- Schlafmodus

#### Ersatz 3: Line Score / Herz-Linien (AR-03) · nur als Ersatz für Music Box

> Gezeichnete Linien werden Musik.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** web · **Ähnlich** 70% Chrome Music Lab «Kandinsky»

**MVP / PoC (muss)**

- Linien zeichnen, Y = Tonhöhe
- Abspielkopf läuft
- Vokal-Synth singt die Linien

**Fertig, wenn** Eine Zeichnung klingt als Melodie.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Instrumente
- Teilen per Link
- Herzrhythmus tippen

#### Ersatz 4: Blubber (AR-50) · nur als Ersatz für Challwa

> Fische in den Himmel stempeln, ihre Blasen platzen in Farbe.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** web · **Ähnlich** 20% Seifenblasen-Toys

**MVP / PoC (muss)**

- Fisch-Stempel
- Wischen belebt die Fische
- Blasen steigen, Tippen lässt sie platzen

**Fertig, wenn** Ein verspieltes Bild entsteht in 30 s.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Unterwasser-Musik
- Teilen
- Mehr Fischarten

#### Ersatz 5: Allpa Script (AR-26) · nur als Ersatz für Frost-Worte

> Was du tippst, wird zur Bergkette.

**Kategorie** 🎨 Art · **Aufwand** 1h · **Tech** web · **Ähnlich** 15% Text-Landschaft-Demos

**MVP / PoC (muss)**

- Buchstabe → Gipfelhöhe
- Warme Palette
- Zeilen stapeln sich zum Panorama, PNG-Export

**Fertig, wenn** Ein Satz wird als Bergkette sichtbar.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Tageszeit-Licht
- Wander-Figur
- Teilen per Link

#### Ersatz 6: Gedanken-Netz (AR-53) · Ersatz für jede App dieser Kategorie

> Ideen schweben als Netz; eine Lampe wirft ihre Schatten.

**Kategorie** 🎨 Art · **Aufwand** 1.5h · **Tech** web · **Ähnlich** 35% Obsidian Graph View

**MVP / PoC (muss)**

- Ideen eintippen → Knoten (d3-force)
- Verbindungen ziehen
- Lampe per Finger wirft Schatten
- Lokal speichern

**Fertig, wenn** Zehn Ideen bilden ein bewegtes Netz.

**Optionale Ziel-Funktionen (nach dem MVP)**

- Export
- Farben und Kategorien
- Präsentations-Modus

