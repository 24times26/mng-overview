# 🎨 Art: Kandidaten für 8 Türen

Alle Kandidaten dieser Kategorie aus [`CANDIDATES.md`](CANDIDATES.md) und [`MERGED-APP-IDEAS.md`](MERGED-APP-IDEAS.md). Alle haben den Filter bestanden: max. 2h Vibe-Coding, kein Single-Prompt-Inline-Ergebnis.

**58 Kandidaten, davon werden 8 gewählt.** Aufwand: 🟢 S 38 · 🟡 M 14 · 🔴 L 6.

**Aufwand** = geschätzte aktive Prompting-Zeit bis zum lauffähigen MVP: 🟢 S ≤ 1h · 🟡 M ≈ 1.5h · 🔴 L ≈ 2h (am Limit, wenig Puffer). Für Testen und Deploy kommt grob die gleiche Zeit noch einmal dazu.

**Gibt es schon** stammt aus meinem Wissen, nicht aus einer Websuche. «Ja» heisst, es gibt praktisch dieselbe App; «Ähnlich» heisst, das Prinzip existiert, aber nicht unser Twist; «–» heisst, mir ist kein direktes Vorbild bekannt.

## Duplikate

Ideen mit fast gleichem Kern. Pro Gruppe höchstens eine in den Kalender nehmen.

| Gruppe | IDs | Vorschlag |
|---|---|---|
| Mikro → Bild | AR-01 Voice Aurora, AR-22 Yaku Song, AR-23 Puste-Mond, AR-43 Wut-Auge, AR-11 Cymatics | AR-01 oder AR-11 |
| Webcam-Effekt | AR-04 ASCII Mirror, AR-05 Kaleido Cam, AR-57 Verwechsel-Porträt | eine davon |
| Zeichnen → Musik | AR-02 Music Box, AR-03 Line Score / Herz-Linien | AR-03 |
| Generative Pflanzen | AR-07 L-Forest, AR-27 Mallki, AR-41 Stammbaum-Garten | AR-07 (schnell) oder AR-41 (persönlich) |
| Tippen → Kunst | AR-08 Physics Type, AR-26 Allpa Script, AR-44 Vergessen-Wand, AR-54 Frost-Worte | eine davon |
| Flüssige Farbe | AR-10 Ink Drop / Milch-Marmor, AR-29 Aquarellstadt | AR-10 |
| Teilbarer Gruss | AR-19 Particle Greeting, AR-55 Frage als Geschenk | eine davon |
| Generativer Klang | AR-21 Winter Drone, AR-56 Traum-Lied, AR-25 Sieben Türen | AR-21 |
| Feuer | AR-24 Ninan, AR-48 Kerzen-Tag, AR-49 Feuer zum Abschied | eine davon |
| Uhrzeit-Kunst | AR-06 Window City, AR-13 Odd Clocks, AR-39 Fall-Stunde, AR-52 Farb-Stunde, AR-58 Pachamama, AR-35 Fenster-Katze | max. eine |
| Schwarm folgt Finger | AR-32 Pfadjäger, AR-38 Challwa, AR-50 Blubber, AR-51 Glühwürmchen-Nacht | AR-51 (stärkster Twist) |
| Bewegung zeichnet | AR-36 Seismo-Stift, AR-37 Schritt-Bild, AR-40 Krumme Strasse | eine davon |
| Scrollen in die Tiefe | AR-18 Infinite Zoom, AR-34 Tiefsee | keine (beide existieren) |
| Wasser-Shader | AR-28 Qucha, AR-47 Regen-Glas | eine davon |

Über die Kategorien hinweg: AR-17 Breathing Mandala ≈ LH-07; AR-42 Glücks-Zellen ≈ MG-15.

## Gibt es schon (fast identisch)

Diese Ideen haben ein bekanntes, praktisch gleiches Vorbild. Sie gehen nur mit eigenem Twist in den Kalender.

- AR-03 **Line Score / Herz-Linien**: Chrome Music Lab «Kandinsky»
- AR-04 **ASCII Mirror**: viele ASCII-Cam-Demos
- AR-05 **Kaleido Cam**: Kaleidoskop-Kamera-Apps
- AR-07 **L-Forest**: L-System-Generatoren
- AR-10 **Ink Drop / Milch-Marmor**: WebGL Fluid Simulation
- AR-11 **Cymatics**: Chladni-Simulatoren
- AR-12 **Metaball Lamp**: Lava-Lamp-Shader
- AR-18 **Infinite Zoom**: Zoomquilt
- AR-25 **Sieben Türen**: Noisli, A Soft Murmur
- AR-34 **Tiefsee**: The Deep Sea (neal.fun)
- AR-42 **Glücks-Zellen**: Game-of-Life-Sandkästen
- AR-47 **Regen-Glas**: Codrops Rain Effect
- AR-51 **Glühwürmchen-Nacht**: Nicky Case «Fireflies»

## Schwierig mit unseren Ressourcen

Browser-only, kein Backend, 2h Prompting:

- **Hintergrund / Bildschirm aus** (2): Browser-Apps laufen nicht weiter, wenn der Bildschirm aus ist: kein Hintergrund-GPS, kein Schrittzählen, Wecker brauchen ein offenes Handy am Strom. Betrifft AR-36, AR-37.
- **iPhone-Einschränkungen** (2): iPhone-Safari hat keine Vibration und verlangt für Bewegungssensoren eine Freigabe per Tap. Betrifft AR-09, AR-40.
- **Kamera / ML-Modell** (3): Kamera-Freigabe, Modell-Download (MediaPipe) und Licht machen das Testen langsamer. Betrifft AR-04, AR-15, AR-57.
- **Sprache / Audio** (2): Spracherkennung nur in Chrome/Safari, Latenz und Klangqualität brauchen Feintuning. Betrifft AR-22, AR-25.
- **Kein Sync / Teilen** (2): Ohne Backend sieht jedes Gerät nur seine eigenen Daten. Betrifft AR-14, AR-20.
- **Inhalte / Levels / Gestaltung** (3): Levels, Wortlisten und Grafiken zu erstellen frisst oft mehr Zeit als der Code. Betrifft AR-15, AR-35, AR-45.
- **Physik, Simulation, Regeln** (6): Physik, Simulationen, Spielregeln und Balance brauchen mehrere Runden statt eines einzigen Prompts. Betrifft AR-10, AR-18, AR-27, AR-29, AR-47, AR-54.
- **Am 2h-Limit** (6): AR-10 Ink Drop / Milch-Marmor, AR-14 Synced Lights, AR-15 Shadow Puppets, AR-18 Infinite Zoom, AR-27 Mallki, AR-29 Aquarellstadt. Nur mit Wochenend-Puffer einplanen.

## Kandidaten

Tech: `web` Browser · `api` öffentliche API · `gps` Standort · `cam` Kamera · `mic` Mikrofon · `motion` Sensoren · `ml` Modell im Browser · `phys` Physik · `3d` three.js · `print` druckbar

| ID | App | Mini-MVP-Spec | Aufwand | Risiko | Gibt es schon | Duplikat von | Tech | Herkunft |
|---|---|---|---|---|---|---|---|---|
| AR-01 | **Voice Aurora** | Mikro-FFT → Shader-Vorhänge, Tonhöhe = Farbe, Lautstärke = Höhe, Vollbild, Screenshot. | 🟢 S 1h | Shader-Tuning | Ähnlich: Musik-Visualizer | AR-22, AR-23, AR-43, AR-11 | mic | CANDIDATES A02 |
| AR-02 | **Music Box** | Rotierender Zylinder, Punkte setzen, Spieluhr-Ton (WebAudio), Teilen per URL. | 🟢 S 1h | – | Ähnlich: Chrome Music Lab | AR-03 | web | CANDIDATES A06 |
| AR-03 | **Line Score / Herz-Linien** | Linien zeichnen oder Herzrhythmus tippen, Y = Tonhöhe, Abspielkopf läuft, Berührung singt (Vokal-Synth). | 🟢 S 1h | – | Ja: Chrome Music Lab «Kandinsky» | AR-02 | web | CANDIDATES A07 + Wortliste #60 (Claude + ChatGPT-Upload) |
| AR-04 | **ASCII Mirror** | Webcam → Helligkeit pro Zelle → Zeichen/Emoji, Zeichensatz wählbar, Snapshot. | 🟢 S 0.5h | Kamera-Freigabe | Ja: viele ASCII-Cam-Demos | AR-05, AR-57 | cam | CANDIDATES A10 |
| AR-05 | **Kaleido Cam** | Webcam-Bild im Shader, 6–12 Segmente, Drehen per Finger, Snapshot. | 🟢 S 1h | – | Ja: Kaleidoskop-Kamera-Apps | AR-04, AR-57 | cam | CANDIDATES A11 |
| AR-06 | **Window City** | Prozedurale Skyline, Fenster an/aus nach echter Uhrzeit, Schnee im Winter, Vollbild. | 🟢 S 1h | – | – | AR-13, AR-39, AR-52, AR-58, AR-35 | web | CANDIDATES A12 |
| AR-07 | **L-Forest** | 3–4 L-System-Presets, Regler für Winkel und Tiefe, Wald aus Seeds, Teilen per URL. | 🟢 S 1h | – | Ja: L-System-Generatoren | AR-27, AR-41 | web | CANDIDATES A13 |
| AR-08 | **Physics Type** | Getippte Buchstaben fallen als Physik-Körper, Finger schubst, Schwerkraft per Tilt. | 🟢 S 1h | Glyphen als Rechtecke vereinfachen | Ähnlich: Kinetic-Type-Demos | AR-26, AR-44, AR-54 | phys | CANDIDATES A15 |
| AR-09 | **Paper Layers** | 5 Noise-Kammlinien als Papierebenen mit Schatten, Tilt-Parallax, SVG-Export pro Ebene. | 🟢 S 1h | iOS: Motion-Freigabe | Ähnlich: Papercut-Parallax-Demos | – | web, print | CANDIDATES A16 |
| AR-10 | **Ink Drop / Milch-Marmor** | WebGL-Fluid (bestehende MIT-Lib), Tippen = Tropfen, Ziehen = Pinsel, Paletten Wasser/Milch. | 🔴 L 2h | Eigene Fluid-Sim zu riskant → Lib nutzen | Ja: WebGL Fluid Simulation | AR-29 | web | CANDIDATES A17 + Wortliste #66 (ChatGPT-Upload) |
| AR-11 | **Cymatics** | Chladni-Formel, Frequenz-Regler oder Mikro-Tonhöhe, Sandpartikel wandern zu den Knotenlinien. | 🟢 S 1h | – | Ja: Chladni-Simulatoren | AR-01, AR-22, AR-23, AR-43 | mic | CANDIDATES A18 |
| AR-12 | **Metaball Lamp** | Metaball-Shader, langsamer Auftrieb, Paletten, Vollbild. | 🟢 S 0.5h | – | Ja: Lava-Lamp-Shader | – | web | CANDIDATES A19 |
| AR-13 | **Odd Clocks** | 5 Uhren (Schweizerdeutsche Wortuhr, Sanduhr, Farbuhr, Strichuhr, Kreisuhr), Wischen wechselt. | 🟡 M 1.5h | 5 Uhren = 5 Mini-Projekte → auf 3 kürzen | Ähnlich: QlockTwo | AR-06, AR-39, AR-52, AR-58, AR-35 | web | CANDIDATES A21 |
| AR-14 | **Synced Lights** | Uhr-Offset über HTTP-Date schätzen, Farbwelle = f(Zeit, Platznummer), QR zum Mitmachen. | 🔴 L 2h | Ohne Server nur ±100–300 ms synchron | Ähnlich: PixMob | – | web | CANDIDATES A22 |
| AR-15 | **Shadow Puppets** | MediaPipe Hands, Handform → Figur (Hund, Vogel) als Silhouette mit Augen, Mund folgt dem Daumen. | 🔴 L 2h | Modell, Licht, Figuren gestalten | Ähnlich: Google «Shadow Art» | – | cam, ml | CANDIDATES A23 |
| AR-16 | **Fireworks Composer** | 30-s-Timeline, Raketen per Tap (Farbe, Typ), Abspielen mit Partikeln und Knall, Link teilen. | 🟡 M 1.5h | – | – | – | web | CANDIDATES A25 |
| AR-17 | **Breathing Mandala** | 8–12-fache Symmetrie, Atemtakt 4/6 s, Farben drehen langsam, Vollbild. | 🟢 S 0.5h | – | Ähnlich: Mandala-Generatoren | LH-07 | web | CANDIDATES A26 |
| AR-18 | **Infinite Zoom** | 3–4 prozedurale Szenen, die ineinander zoomen, nahtlose Schleife, Scrollen beschleunigt. | 🔴 L 2h | Nahtloses Zoomen ist fummelig | Ja: Zoomquilt | AR-34 | web | CANDIDATES A27 |
| AR-19 | **Particle Greeting** | Text → Pixel-Sampling → Partikel formen den Text und zerfallen bei Berührung, Link teilt den Text. | 🟢 S 1h | – | Ähnlich: Partikel-Text-Demos | AR-55 | web | CANDIDATES A31 |
| AR-20 | **Snow Globe** | Foto oder gebaute Szene, Schütteln wirbelt Schnee, Widmung, Link (Szene in der URL). | 🟢 S 1h | Foto ohne Server nicht per Link teilbar | Ähnlich: Schneekugel-Apps | – | motion | CANDIDATES A32 + Wortliste #99 (ChatGPT-Upload) |
| AR-21 | **Winter Drone** | 3 Oszillatoren, Filter und Hall, langsame Zufallsmodulation, ab und zu Glöckchen, Start-Knopf. | 🟢 S 1h | – | Ähnlich: Brian Eno «Bloom» | AR-56, AR-25 | web | CANDIDATES A33 |
| AR-22 | **Yaku Song** | Mikro → Tonhöhe (Autokorrelation) = Farbe, Lautstärke = Wellenstärke, Wasser-Shader. | 🟢 S 1h | Tonhöhe ungenau | – | AR-01, AR-23, AR-43, AR-11 | mic | Wortliste #3 (Claude) |
| AR-23 | **Puste-Mond** | Pusten (Rauschen) → Wind-Partikel um den Mond, Klopfen (Pegelspitze) lässt ihn hüpfen. | 🟢 S 1h | – | – | AR-01, AR-22, AR-43, AR-11 | mic | Wortliste #6 (Claude + ChatGPT-Upload) |
| AR-24 | **Ninan** | Feuer-Shader, Knister-Rauschen, Timer 10–60 Min lässt die Glut langsam erlöschen. | 🟢 S 1h | – | Ähnlich: Kaminfeuer-Apps | AR-48, AR-49 | web | Wortliste #9 (Claude) |
| AR-25 | **Sieben Türen** | 7 Türen mit synthetischen Klängen (Regen, Wind, Bach, Grillen …), Lautstärke pro Tür, Mix speichern. | 🟡 M 1.5h | Gute Klänge ohne Samples aufwendig | Ja: Noisli, A Soft Murmur | AR-21, AR-56 | web | Wortliste #9 (ChatGPT-Upload) |
| AR-26 | **Allpa Script** | Buchstabe → Gipfelhöhe, Zeile = Bergkette, warme Palette, Einträge stapeln sich zum Panorama. | 🟢 S 1h | – | – | AR-08, AR-44, AR-54 | web | Wortliste #12 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| AR-27 | **Mallki** | Venation-Algorithmus für Blattadern, Blattform wählen oder zeichnen, Wachstum animiert, PNG-Export. | 🔴 L 2h | Algorithmus nicht trivial | Ähnlich: Venation-Demos | AR-07, AR-41 | web | Wortliste #15 (Claude + Wortliste-Datei) |
| AR-28 | **Qucha** | Skyline gespiegelt im Wasser, Ripple-Shader bei Berührung, Lichter nach Tageszeit. | 🟢 S 1h | – | Ähnlich: Wasser-Shader | AR-47 | web | Wortliste #18 (Claude) |
| AR-29 | **Aquarellstadt** | Stadt-Silhouette, Wasserpinsel lässt Pigment nach unten fliessen (einfache Diffusion), Farbränder. | 🔴 L 2h | Aquarell-Look schwer | – | AR-10 | web | Wortliste #18 (ChatGPT-Upload) |
| AR-30 | **Strick-Meer** | Gitter aus V-Maschen, Wellen verschieben die Maschen, Finger färbt eigene Maschen. | 🟡 M 1.5h | – | – | – | web | Wortliste #21 (Claude + ChatGPT-Upload) |
| AR-31 | **Sonqo Train** | Tap-Tempo = Zugtempo und Lichtpuls, Pflanzen per Tap an Stationen, Video-Export (MediaRecorder). | 🟡 M 1.5h | Video-Export je nach Browser | – | – | web | Wortliste #24 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| AR-32 | **Pfadjäger** | Schwarm folgt dem Finger, hinterlässt Tintenspur auf Papier-Textur, Spur verblasst. | 🟢 S 1h | – | Ähnlich: Boids-Demos | AR-38, AR-50, AR-51 | web | Wortliste #27 (Claude) |
| AR-33 | **Spurenbuch** | Generiertes Muster unter einer Papierschicht freirubbeln, nächste Seite. | 🟢 S 1h | – | Ähnlich: Rubbel-Effekte | – | web | Wortliste #27 (ChatGPT-Upload) |
| AR-34 | **Tiefsee** | Lange Scrollseite, Tiefe in Metern, Farbe dunkelt, leuchtende Wesen pro Zone. | 🟢 S 1h | Gibt es fast identisch | Ja: The Deep Sea (neal.fun) | AR-18 | web | Wortliste #30 (Claude) |
| AR-35 | **Fenster-Katze** | Fensterrahmen, Katze (SVG) folgt dem Finger mit den Augen, Tag/Nacht draussen nach Uhrzeit. | 🟢 S 1h | Katze gestalten | – | AR-06, AR-13, AR-39, AR-52, AR-58 | web | Wortliste #33 (Claude + ChatGPT-Upload) |
| AR-36 | **Seismo-Stift** | Beschleunigungssensor → Seismograph-Linie, die sich zur Uhr windet; Tap nimmt 5 s Ton auf. | 🟡 M 1.5h | Läuft nur bei offenem Bildschirm | – | AR-37, AR-40 | motion, mic | Wortliste #36 (Claude + ChatGPT-Upload) |
| AR-37 | **Schritt-Bild** | Schritte über Sensor-Spitzen erkennen, jeder Schritt setzt einen Strich, Tagesbild speichern. | 🟡 M 1.5h | Kein Zählen im Hintergrund | – | AR-36, AR-40 | motion | Wortliste #39 (Claude) |
| AR-38 | **Challwa** | Koi aus runden Formen, Schwarm folgt dem Finger, Ripples, Licht nach Uhrzeit. | 🟢 S 1h | – | Ähnlich: Koi-Teich-Apps | AR-32, AR-50, AR-51 | web | Wortliste #42 (Claude + ChatGPT-Upload) |
| AR-39 | **Fall-Stunde** | Körner fallen leicht gekrümmt, Muster pro Stunde (Seed = Stunde), Reset zur vollen Stunde. | 🟢 S 1h | – | – | AR-06, AR-13, AR-52, AR-58, AR-35 | web | Wortliste #45 (Claude) |
| AR-40 | **Krumme Strasse** | Strasse zeichnen, Handydrehung kippt die Komposition mit Farbsprüngen, Screenshot. | 🟢 S 1h | iOS: Motion-Freigabe | – | AR-36, AR-37 | motion | Wortliste #45 (ChatGPT-Upload) |
| AR-41 | **Stammbaum-Garten** | Personen und Beziehungen eingeben, rekursiver Baum, Blätter wiegen, Namen an den Ästen, PNG. | 🟡 M 1.5h | Layout bei grossen Familien | Ähnlich: Stammbaum-Tools | AR-07, AR-27 | web | Wortliste #48 (Claude + ChatGPT-Upload) |
| AR-42 | **Glücks-Zellen** | Auf Raster zeichnen, Play startet Conway, Farbe nach Zellalter, Tempo-Regler. | 🟢 S 0.5h | – | Ja: Game-of-Life-Sandkästen | MG-15 | web | Wortliste #51 (Claude) |
| AR-43 | **Wut-Auge** | Grosses Auge, Pupille folgt dem Finger, Lautstärke → Rötung und Pupillengrösse, Ohr-Töne bei Lärm. | 🟢 S 1h | – | – | AR-01, AR-22, AR-23, AR-11 | mic | Wortliste #54 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| AR-44 | **Vergessen-Wand** | Getippter Text, Buchstaben verblassen und bröckeln nach X s als Partikel. | 🟢 S 0.5h | – | – | AR-08, AR-26, AR-54 | web | Wortliste #57 (Claude) |
| AR-45 | **Hand spricht** | Wörter, Hand- und Mundformen auf einer Fläche, Berührung animiert sie, Teilen per URL. | 🟡 M 1.5h | Konzept vage, Formen gestalten | – | – | web | Wortliste #57 (ChatGPT-Upload) |
| AR-46 | **Sternenregister** | Sterne-Partikel, Regler Ordnung ↔ Chaos, Tap löscht einen Stern, Linien zu Nachbarn. | 🟢 S 1h | – | – | – | web | Wortliste #63 (Claude + ChatGPT-Upload) |
| AR-47 | **Regen-Glas** | Foto hochladen, Tropfen-Shader mit Lichtbrechung und Laufspuren. | 🟡 M 1.5h | Gute Brechung aufwendig | Ja: Codrops Rain Effect | AR-28 | web | Wortliste #66 (Claude) |
| AR-48 | **Kerzen-Tag** | Kerze brennt von morgens bis Mitternacht, Höhe = verbleibende Zeit, Flackern, Wachstropfen. | 🟢 S 0.5h | – | – | AR-24, AR-49 | web | Wortliste #69 (Claude) |
| AR-49 | **Feuer zum Abschied** | Glut-Partikel, Worte eingeben, die langsam zu Funken verglühen, Glasreflexe als Bokeh. | 🟢 S 1h | – | – | AR-24, AR-48 | web | Wortliste #69 (ChatGPT-Upload) |
| AR-50 | **Blubber** | Fische in den Himmel stempeln, Wischen belebt sie, Blasen steigen, Tap lässt sie in Farbe platzen. | 🟢 S 1h | – | – | AR-32, AR-38, AR-51 | web | Wortliste #72 (Claude + ChatGPT-Upload) |
| AR-51 | **Glühwürmchen-Nacht** | 100 Glühwürmchen gekoppelt (Kuramoto), synchronisieren in etwa 1 Min, Berührung stört lokal. | 🟢 S 1h | – | Ja: Nicky Case «Fireflies» | AR-32, AR-38, AR-50 | web | Wortliste #78 (Claude) |
| AR-52 | **Farb-Stunde** | Vollbild-Farbe nach Sonnenstand (blaue/goldene Stunde), mit Name der Farbe. | 🟢 S 0.5h | – | Ähnlich: «What colour is it?» | AR-06, AR-13, AR-39, AR-58, AR-35 | web | Wortliste #84 (Claude) |
| AR-53 | **Gedanken-Netz** | Ideen eintippen → Knoten im Kräfte-Graph, Verbindungen ziehen, Lampe per Finger wirft Schatten. | 🟡 M 1.5h | – | Ähnlich: Mindmap-Tools | – | web | Wortliste #87 (Claude + ChatGPT-Upload) |
| AR-54 | **Frost-Worte** | Getippte Wörter wachsen als Eiskristalle an der Scheibe, Wischen taut sie. | 🟡 M 1.5h | Kristall-Look | – | AR-08, AR-26, AR-44 | web | Wortliste #90 (Claude) |
| AR-55 | **Frage als Geschenk** | Frage eingeben → Faltobjekt (CSS 3D) öffnet sich in 4 Schritten, Link enthält die Frage. | 🟢 S 1h | – | – | AR-19 | web | Wortliste #90 (ChatGPT-Upload) |
| AR-56 | **Traum-Lied** | Traumtext → Stimmung (Wortlisten-Heuristik), generierte Melodie und bewegter Text, Regler traurig ↔ kraftvoll. | 🟡 M 1.5h | – | – | AR-21, AR-25 | web | Wortliste #93 (Claude + ChatGPT-Upload) |
| AR-57 | **Verwechsel-Porträt** | Webcam in 3×3 Kacheln, Augen/Mund vertauscht, als Schiebepuzzle zurücksortieren. | 🟢 S 1h | Kamera-Freigabe | Ähnlich: Puzzle-Filter | AR-04, AR-05 | cam | Wortliste #96 (Claude) |
| AR-58 | **Pachamama** | Globus-Projektion, Tag/Nacht-Grenze live, Schneekappen nach Monat, langsames Atmen. | 🟡 M 1.5h | Landmasken einbinden | Ähnlich: Tag/Nacht-Weltkarten | AR-06, AR-13, AR-39, AR-52, AR-35 | web | Wortliste #99 (Claude) |

## Auswahl (8)

| Tür | ID | App | Warum |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
