# 🎨 Art: Kandidaten für 8 Türen

Alle Art-Kandidaten aus zwei Pools, zusammengelegt und von klaren Duplikaten bereinigt:

- [`CANDIDATES.md`](CANDIDATES.md): Brainstorm, gefiltert (Texte auf Englisch)
- [`MERGED-APP-IDEAS.md`](MERGED-APP-IDEAS.md): Ideen aus der Wortliste von Claude und ChatGPT, gefiltert

Alle haben bereits den Filter bestanden: max. 2h Vibe-Coding, kein Single-Prompt-Inline-Ergebnis. **58 Kandidaten, davon werden 8 gewählt.**

Tech: `web` Browser · `api` öffentliche API · `gps` Standort · `cam` Kamera · `mic` Mikrofon · `motion` Sensoren · `ml` Modell im Browser · `phys` Physik · `3d` three.js · `print` druckbar · `llm` optionaler LLM-Call

| ID | App | Idee / MVP | Tech | Herkunft |
|---|---|---|---|---|
| AR-01 | **Voice Aurora** | Your voice paints northern lights. MVP: Mic FFT → shader curtains | mic | CANDIDATES A02 |
| AR-02 | **Music Box** | Draw dots on a rotating cylinder and hear it play. MVP: Canvas cylinder, WebAudio | web | CANDIDATES A06 |
| AR-03 | **Line Score / Herz-Linien** | Gezeichnete oder getippte Linien werden Musik: Y ist die Tonhöhe, jede Linie singt beim Berühren. | web | CANDIDATES A07 + Wortliste #60 (Claude + ChatGPT-Upload) |
| AR-04 | **ASCII Mirror** | Webcam as live ASCII/emoji art. MVP: Brightness → glyph map | cam | CANDIDATES A10 |
| AR-05 | **Kaleido Cam** | Webcam kaleidoscope with snapshots. MVP: Shader mirror segments | cam | CANDIDATES A11 |
| AR-06 | **Window City** | Skyline whose windows light up with your local time and season. MVP: Procedural skyline, clock-driven | web | CANDIDATES A12 |
| AR-07 | **L-Forest** | Grow a forest from L-systems; share it by seed. MVP: Rules presets, sliders, share URL | web | CANDIDATES A13 |
| AR-08 | **Physics Type** | Type words; the letters fall and you knock them around. MVP: Text → bodies in matter.js | phys | CANDIDATES A15 |
| AR-09 | **Paper Layers** | Layered paper-cut parallax landscapes. MVP: Noise ridges, tilt parallax, SVG layers for cutting | web, print | CANDIDATES A16 |
| AR-10 | **Ink Drop / Milch-Marmor** | Farbe in Wasser oder Milch tropfen lassen, die Schlieren blühen auf und lassen sich mit Pinselzügen formen (WebGL). | web | CANDIDATES A17 + Wortliste #66 (ChatGPT-Upload) |
| AR-11 | **Cymatics** | Chladni plate patterns driven by frequency or your mic. MVP: Mode formula, particle settle | mic | CANDIDATES A18 |
| AR-12 | **Metaball Lamp** | A calm lava lamp with palette picker. MVP: Metaball shader | web | CANDIDATES A19 |
| AR-13 | **Odd Clocks** | A gallery of five unusual clocks, including a Swiss-German word clock. MVP: Five canvas clocks, fullscreen | web | CANDIDATES A21 |
| AR-14 | **Synced Lights** | Every phone in the room shows the same colour wave, no server. MVP: Clock-based sync, QR to join | web | CANDIDATES A22 |
| AR-15 | **Shadow Puppets** | Your hands become animated creatures. MVP: MediaPipe Hands → character rig | cam, ml | CANDIDATES A23 |
| AR-16 | **Fireworks Composer** | Place fireworks on a timeline, play the show (NYE teaser). MVP: Timeline editor, particle bursts, share URL | web | CANDIDATES A25 |
| AR-17 | **Breathing Mandala** | A slowly breathing generative mandala. MVP: Symmetric shapes, slow easing | web | CANDIDATES A26 |
| AR-18 | **Infinite Zoom** | A procedural zoom that never ends. MVP: Nested scenes, seamless scale loop | web | CANDIDATES A27 |
| AR-19 | **Particle Greeting** | A text greeting that dissolves into particles; send it as a link. MVP: Text sampling, particles, URL state | web | CANDIDATES A31 |
| AR-20 | **Snow Globe** | Handy schütteln, Schnee wirbelt über dein Foto oder eine gebaute Landschaft; per Link mit Widmung verschenken. | motion | CANDIDATES A32 + Wortliste #99 (ChatGPT-Upload) |
| AR-21 | **Winter Drone** | An endless generative winter soundscape, no samples. MVP: WebAudio synthesis, slow evolution | web | CANDIDATES A33 |
| AR-22 | **Yaku Song** | Deine Stimme macht Wellen: die Tonhöhe färbt, die Lautstärke treibt Ripples über eine Wasserfläche. | mic | Wortliste #3 (Claude) |
| AR-23 | **Puste-Mond** | Pusten, Klopfen und Wischen am Tisch (Mikro) erzeugen Wind, der Mond tanzt mit Windspuren. | mic | Wortliste #6 (Claude + ChatGPT-Upload) |
| AR-24 | **Ninan** | Leises Lagerfeuer mit Knistern, die Glut erlischt langsam mit dem Einschlaf-Timer. | web | Wortliste #9 (Claude) |
| AR-25 | **Sieben Türen** | Türen öffnen und die leisen, synthetischen Geräusche dahinter zur Einschlaf-Klanglandschaft mischen. | web | Wortliste #9 (ChatGPT-Upload) |
| AR-26 | **Allpa Script** | Was du tippst, wird zur Bergkette in warmen Erdfarben. Fertige Zeilen steigen wie Dampf auf. Einträge sammeln sich zu einem Panorama. | web | Wortliste #12 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| AR-27 | **Mallki** | Generative Blätter mit wachsenden Adern (Venation-Algorithmus), daraus wird langsam ein Setzling. Blattformen auch selbst zusammenbauen. | web | Wortliste #15 (Claude + Wortliste-Datei) |
| AR-28 | **Qucha** | Eine Stadt spiegelt sich im See, Berührungen werfen Wellen in die Spiegelung. | web | Wortliste #18 (Claude) |
| AR-29 | **Aquarellstadt** | Wasser über eine gemalte Stadt ziehen, die Pigmente laufen in die Täler und bilden neue Farbränder. | web | Wortliste #18 (ChatGPT-Upload) |
| AR-30 | **Strick-Meer** | Animiertes Meer aus Maschen. Eigene Maschen darüber zeichnen und zu Mustern verformen. | web | Wortliste #21 (Claude + ChatGPT-Upload) |
| AR-31 | **Sonqo Train** | Ein Zug fährt im Takt deines getippten Herzschlags durch die Stadt. Du setzt Pflanzen an die Stationen, Export als Animation. | web | Wortliste #24 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| AR-32 | **Pfadjäger** | Partikel-Schwärme jagen deinem Finger über eine Buchseite und hinterlassen Tintenwege. | web | Wortliste #27 (Claude) |
| AR-33 | **Spurenbuch** | Mit einem stumpfen Stift verborgene, generierte Illustrationen freireiben. | web | Wortliste #27 (ChatGPT-Upload) |
| AR-34 | **Tiefsee** | Scrollen heisst tauchen: Licht und biolumineszente Wesen ändern sich mit der Tiefe. | web | Wortliste #30 (Claude) |
| AR-35 | **Fenster-Katze** | Eine Katze im Fenster folgt Finger oder Maus mit den Augen. Tag, Nacht und Wellen draussen nach echter Uhrzeit. | web | Wortliste #33 (Claude + ChatGPT-Upload) |
| AR-36 | **Seismo-Stift** | Die Handy-Bewegung zeichnet die Reise als breiten Strich, der sich zu einer Uhr windet. Berührung spielt unterwegs aufgenommene Töne ab. | motion, mic | Wortliste #36 (Claude + ChatGPT-Upload) |
| AR-37 | **Schritt-Bild** | Deine Schritte (DeviceMotion) malen über den Tag ein Bild, abends ist es fertig. | motion | Wortliste #39 (Claude) |
| AR-38 | **Challwa** | Fischschwarm aus runden Farbflächen gleitet über eine schlafende Stadt und folgt deiner Berührung, das Licht nach Tageszeit. | web | Wortliste #42 (Claude + ChatGPT-Upload) |
| AR-39 | **Fall-Stunde** | Sanduhr-Kunst: krumm fallende Körner bilden jede Stunde ein neues Muster. | web | Wortliste #45 (Claude) |
| AR-40 | **Krumme Strasse** | Die gezeichnete Fahrt kippt bei jeder Handydrehung zu einer neuen Komposition. | motion | Wortliste #45 (ChatGPT-Upload) |
| AR-41 | **Stammbaum-Garten** | Familienmitglieder als Silhouetten oder Fotos eintragen, ein generativer Baum wächst mit einem Ast pro Person, die Blätter bewegen sich. | web | Wortliste #48 (Claude + ChatGPT-Upload) |
| AR-42 | **Glücks-Zellen** | Mit dem Finger zeichnen, dann leben und sterben die Zellen nach Conway. | web | Wortliste #51 (Claude) |
| AR-43 | **Wut-Auge** | Ein Auge folgt Berührungen und reagiert auf Lautstärke: laut macht es rot und eng, leise ruhig. Jeder Strich verändert die Farben. Dazu Ohr-Sounds zum Abbauen. | mic | Wortliste #54 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| AR-44 | **Vergessen-Wand** | Getippter Text verblasst, die Buchstaben bröckeln wie Erinnerungen. | web | Wortliste #57 (Claude) |
| AR-45 | **Hand spricht** | Bildgedicht, in dem Mund, Hände und Schrift auf Berührungen reagieren. | web | Wortliste #57 (ChatGPT-Upload) |
| AR-46 | **Sternenregister** | Sterne ordnen sich zum Raster, Berührung bringt Chaos. Gelöschte Sterne lassen Lücken in der Konstellation. | web | Wortliste #63 (Claude + ChatGPT-Upload) |
| AR-47 | **Regen-Glas** | Regentropfen laufen über Glas vor deinem Foto. | web | Wortliste #66 (Claude) |
| AR-48 | **Kerzen-Tag** | Eine Kerze brennt in Echtzeit über den Tag herunter. | web | Wortliste #69 (Claude) |
| AR-49 | **Feuer zum Abschied** | Glut, Glasreflexe und Abschiedsworte zu einem langsam ausglimmenden Lichtfilm arrangieren. | web | Wortliste #69 (ChatGPT-Upload) |
| AR-50 | **Blubber** | Fische in den Himmel stempeln und per Wisch beleben, sie spucken Luftblasen, die du greifst. | web | Wortliste #72 (Claude + ChatGPT-Upload) |
| AR-51 | **Glühwürmchen-Nacht** | Glühwürmchen synchronisieren ihr Blinken (Kuramoto), Berührung bringt sie aus dem Takt. | web | Wortliste #78 (Claude) |
| AR-52 | **Farb-Stunde** | Der Bildschirm trägt live die Farbe der Stunde. | web | Wortliste #84 (Claude) |
| AR-53 | **Gedanken-Netz** | Ideen eintippen, sie verbinden sich zu einem schwebenden Netz. Eine bewegliche Lampe wirft sie als grünes Schattentheater. | web | Wortliste #87 (Claude + ChatGPT-Upload) |
| AR-54 | **Frost-Worte** | Getippte Wörter frieren als Eiskristalle an der Scheibe fest. | web | Wortliste #90 (Claude) |
| AR-55 | **Frage als Geschenk** | Ein digitales Faltobjekt öffnet sich beim Antippen Schritt für Schritt zu einer Frage, teilbar per Link. | web | Wortliste #90 (ChatGPT-Upload) |
| AR-56 | **Traum-Lied** | Einen Traum beschreiben, daraus werden ein bewegtes Textbild und eine endlose Melodie, Regler von traurig bis kraftvoll. | web | Wortliste #93 (Claude + ChatGPT-Upload) |
| AR-57 | **Verwechsel-Porträt** | Das Webcam-Gesicht als Schiebepuzzle, Augen und Mund vertauscht. | cam | Wortliste #96 (Claude) |
| AR-58 | **Pachamama** | Eine atmende Erde mit Tag/Nacht und Schnee nach der Jahreszeit, live. | web | Wortliste #99 (Claude) |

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
