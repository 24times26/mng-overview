# Zusammengeführte App-Ideen (gefiltert)

Drei Ideenlisten zur selben Wortliste, Zeile für Zeile zusammengeführt:

- **Claude**: [`WORDLIST-APPS.md`](WORDLIST-APPS.md)
- **ChatGPT-Upload**: [`ADVENT-CALENDAR-APP-IDEAS.md`](ADVENT-CALENDAR-APP-IDEAS.md)
- **Wortliste-Datei**: die App-Ideen in [`MULTILINGUAL-WORDLIST.md`](MULTILINGUAL-WORDLIST.md) (Commit d17670e). Ab etwa Zeile 40 sind dort die Wörter verrutscht, deshalb passen viele Kategorien nicht mehr.

Die Input-Wörter unten stammen aus der ursprünglichen, korrekt nummerierten Wortliste. Fast gleiche Ideen einer Zeile sind zu einer verschmolzen; die Quelle nennt dann alle Beteiligten.

**Filter**

1. **Vorgegebene Kategorie**: 1 Lifehelp, 2 Minigame, 3 Art.
2. **Max. 2h Vibe-Coding** für ein MVP: kein Backend und keine Sync zwischen Personen, keine aufwendigen eigenen Assets, keine schwere Mechanik, und konkret genug, um loszulegen.
3. **Kein Single-Prompt-Inline-Ergebnis**: was ChatGPT oder Claude in einer einzigen Antwort als Text, Rechnung, Plan, Liste oder Bild liefern, fliegt raus. Es bleibt, was Live-Daten, Sensoren, Zustand über Tage, Echtzeit-Interaktion oder einen teilbaren Link braucht.

**Ergebnis**: 142 Ideen bleiben, 39 davon aus mehreren Listen verschmolzen. Beteiligt sind Claude 95, ChatGPT-Upload 77 und Wortliste-Datei 20. 110 Ideen sind raus.

Pro Kategorie: 🧭 Lifehelp 46 · 🎮 Minigame 56 · 🎨 Art 40. Ohne Idee bleiben die Zeilen 31, 49, 75, 81.

Tech: `web` Browser · `api` öffentliche API · `gps` Standort · `cam` Kamera · `mic` Mikrofon · `motion` Sensoren · `ml` Modell im Browser · `phys` Physik-Engine · `print` druckbar

| # | Kat. | Input-Wörter | App | Idee / MVP | Tech | Quelle |
|---:|---|---|---|---|---|---|
| 1 | 🧭 1 Lifehelp | laufen · groß · Haus · casa · runa · to run | **Runa Run** | Morgen-Routine als Wettlauf: jedes Familienmitglied hakt seine Checkliste ab, die Figuren rennen zur Haustür. | web | Claude |
| 1 | 🧭 1 Lifehelp | laufen · groß · Haus · casa · runa · to run | **Runde ums Haus** | Zeichnet die übliche Laufrunde per GPS auf und vergleicht beim nächsten Start Distanz und Dauer. Jede Runde lässt einen virtuellen Garten wachsen. | gps | ChatGPT-Upload + Wortliste-Datei |
| 2 | 🎮 2 Minigame | springen · klein · Baum · perro · wasi · to jump | **Perro Hop** | Kleiner Hund springt Ast für Ast zu seinem wasi (Haus). Du steuerst die Sprungweite, Äste geben unter seinem Gewicht nach. | web | Claude + ChatGPT-Upload + Wortliste-Datei |
| 3 | 🎨 3 Art | singen · alt · Auto · gato · yaku · to swim | **Yaku Song** | Deine Stimme macht Wellen: die Tonhöhe färbt, die Lautstärke treibt Ripples über eine Wasserfläche. | mic | Claude |
| 4 | 🧭 1 Lifehelp | tanzen · jung · Hund · agua · inti · to fly | **Inti Gassi** | Tageslicht-Countdown bis Sonnenuntergang plus Gassi-Log mit Streak. | api | Claude |
| 4 | 🧭 1 Lifehelp | tanzen · jung · Hund · agua · inti · to fly | **Welpen-Takt** | Welpentraining in Spielblöcke takten, mit Signal für Wasserpausen. | web | ChatGPT-Upload |
| 5 | 🎮 2 Minigame | lachen · neu · Katze · sol · killa · to sing | **Lach nicht!** | Die Kamera erkennt dein Lächeln, während absurde Katzen-Animationen laufen. Wer zuerst lacht, verliert. | cam, ml | Claude |
| 5 | 🎮 2 Minigame | lachen · neu · Katze · sol · killa · to sing | **Sonnenkatze und Mondkatze** | Simon mit synthetischem Miauen und Schnurren. Die Folge nachspielen, bevor die Sonne untergeht. | web | ChatGPT-Upload |
| 6 | 🎨 3 Art | weinen · schnell · Tisch · luna · wayra · to dance | **Puste-Mond** | Pusten, Klopfen und Wischen am Tisch (Mikro) erzeugen Wind, der Mond tanzt mit Windspuren. | mic | Claude + ChatGPT-Upload |
| 7 | 🧭 1 Lifehelp | essen · langsam · Stuhl · estrella · para · to laugh | **Slow Bite** | Ess-Tempo-Begleiter: ein dezenter Puls gibt selbst gewählte Pausen zwischen den Bissen vor, pro ruhige Mahlzeit gibt es einen Stern. | web | Claude + ChatGPT-Upload + Wortliste-Datei |
| 8 | 🎮 2 Minigame | trinken · laut · Fenster · cielo · rit'i · to cry | **Rit'i Shout** | Flappy-Prinzip mit Stimme: je lauter du rufst, desto höher fliegt der Vogel durch den Schneesturm. | mic | Claude |
| 8 | 🎮 2 Minigame | trinken · laut · Fenster · cielo · rit'i · to cry | **Schneefenster** | Flocken durch freigewischte Stellen einer beschlagenen Scheibe fangen. Zu lautes Klopfen lässt sie schmelzen. | web, mic | ChatGPT-Upload |
| 9 | 🎨 3 Art | schlafen · leise · Tür · tierra · ninan · to sleep | **Ninan** | Leises Lagerfeuer mit Knistern, die Glut erlischt langsam mit dem Einschlaf-Timer. | web | Claude |
| 9 | 🎨 3 Art | schlafen · leise · Tür · tierra · ninan · to sleep | **Sieben Türen** | Türen öffnen und die leisen, synthetischen Geräusche dahinter zur Einschlaf-Klanglandschaft mischen. | web | ChatGPT-Upload |
| 10 | 🧭 1 Lifehelp | träumen · hell · Boden · mar · rumi · to dream | **Traum-Stein** | Traumnotiz morgens per Sprache, im Dark Mode. Später über eigene Stichwörter wiederfinden, Wortwolke über Wochen. | mic | Claude + ChatGPT-Upload + Wortliste-Datei |
| 11 | 🎮 2 Minigame | lesen · dunkel · Wand · río · qori · to eat | **Qori Dark** | Labyrinth im Dunkeln: nur der Taschenlampen-Kegel ist sichtbar, Gold sammeln, bevor die Batterie leer ist. | web | Claude |
| 11 | 🎮 2 Minigame | lesen · dunkel · Wand · río · qori · to eat | **Goldschrift am Fluss** | Bei kurzen Lichtblitzen Zeichen an der Wand lesen und das Boot zum passenden Goldsymbol lenken. | web | ChatGPT-Upload |
| 12 | 🎨 3 Art | schreiben · warm · Dach · montaña · allpa · to drink | **Allpa Script** | Was du tippst, wird zur Bergkette in warmen Erdfarben. Fertige Zeilen steigen wie Dampf auf. Einträge sammeln sich zu einem Panorama. | web | Claude + ChatGPT-Upload + Wortliste-Datei |
| 13 | 🧭 1 Lifehelp | malen · kalt · Garten · árbol · sach'a · to cook | **Frost-Garten** | Gartenplan zeichnen, Pflanzen markieren. Die nächste Frostnacht (Open-Meteo) zeigt, was abgedeckt oder reingeholt werden muss. | api | Claude + ChatGPT-Upload |
| 14 | 🎮 2 Minigame | zeichnen · heiß · Blume · flor · t'ika · to bake | **T'ika Trace** | Die bestellte Blütenform in den Teig nachzeichnen und rechtzeitig aus dem heissen Ofen holen. Score nach Genauigkeit. | web | Claude + ChatGPT-Upload |
| 15 | 🎨 3 Art | bauen · frisch · Blatt · hoja · mallki · to read | **Mallki** | Generative Blätter mit wachsenden Adern (Venation-Algorithmus), daraus wird langsam ein Setzling. Blattformen auch selbst zusammenbauen. | web | Claude + Wortliste-Datei |
| 16 | 🧭 1 Lifehelp | kochen · müde · Wald · bosque · urqu · to write | **Müde-Koch** | Mehrere Koch-Timer parallel, jeder mit eigener Farbe und eigenem Ton, riesig lesbar, mit Sprachansage. | web | Claude + ChatGPT-Upload |
| 17 | 🎮 2 Minigame | backen · wach · Berg · playa · mayu · to draw | **Mayu Draw** | Linien zeichnen, damit Wasser und rollende Brötchen vom Berg ins Ziel kommen. Zu enge Kurven landen im Fluss. | phys | Claude + ChatGPT-Upload |
| 18 | 🎨 3 Art | waschen · stark · Tal · ciudad · qucha · to paint | **Qucha** | Eine Stadt spiegelt sich im See, Berührungen werfen Wellen in die Spiegelung. | web | Claude |
| 18 | 🎨 3 Art | waschen · stark · Tal · ciudad · qucha · to paint | **Aquarellstadt** | Wasser über eine gemalte Stadt ziehen, die Pigmente laufen in die Täler und bilden neue Farbränder. | web | ChatGPT-Upload |
| 19 | 🧭 1 Lifehelp | putzen · schwach · Fluss · calle · chaki · to build | **Putz-Pegel** | Jeder Raum hat einen Schmutz-Pegel, der täglich steigt. Eingang und Schuhe steigen an Regentagen schneller (Wetter-API). Antippen heisst geputzt. Ein Fluss-Visual wird klarer, je mehr du putzt. | api | Claude + ChatGPT-Upload + Wortliste-Datei |
| 20 | 🎮 2 Minigame | nähen · schwer · See · camino · maki · to break | **Dünnes Eis** | Eine schwere Figur muss über den See, Schollen brechen nach dem Betreten. Den Weg vorausplanen. | web | Claude |
| 20 | 🎮 2 Minigame | nähen · schwer · See · camino · maki · to break | **See aus Stoff** | Schwimmende Stoffstücke mit begrenztem Faden zu einem Weg nähen. Grosse Lücken lassen die Naht reissen. | web | ChatGPT-Upload |
| 21 | 🎨 3 Art | stricken · leicht · Meer · puente · ñawi · to open | **Strick-Meer** | Animiertes Meer aus Maschen. Eigene Maschen darüber zeichnen und zu Mustern verformen. | web | Claude + ChatGPT-Upload |
| 22 | 🧭 1 Lifehelp | weben · hart · Strand · parque · rinri · to close | **Rinri** | Lärm-Dosimeter: das Mikro misst die Lautstärke über den Tag und warnt bei zu viel Belastung. | mic | Claude |
| 22 | 🧭 1 Lifehelp | weben · hart · Strand · parque · rinri · to close | **Reihenzähler** | Reihen beim Flechten oder Stricken zählen und den letzten Schritt speichern. | web | ChatGPT-Upload |
| 23 | 🎮 2 Minigame | graben · weich · Insel · coche · simi · to give | **Schatzinsel** | Minesweeper auf einer Insel: graben, Hinweise «warm/kalt». | web | Claude |
| 23 | 🎮 2 Minigame | graben · weich · Insel · coche · simi · to give | **Inselpost unter Sand** | Mit wenigen Zügen einen Tunnel graben, damit das Spielzeugauto sein Paket durchbringt. | web | ChatGPT-Upload + Wortliste-Datei |
| 24 | 🎨 3 Art | pflanzen · glatt · Stadt · tren · sonqo · to take | **Sonqo Train** | Ein Zug fährt im Takt deines getippten Herzschlags durch die Stadt. Du setzt Pflanzen an die Stationen, Export als Animation. | web | Claude + ChatGPT-Upload + Wortliste-Datei |
| 25 | 🧭 1 Lifehelp | gießen · rau · Dorf · avión · uma · to buy | **Giess-Runde** | Foto und Intervall pro Pflanze, QR-Sticker für die Ferien-Vertretung. Der Scan loggt das Giessen. | web, print | Claude + ChatGPT-Upload + Wortliste-Datei |
| 26 | 🎮 2 Minigame | ernten · scharf · Straße · barco · wawa · to sell | **Chili-Markt** | Chilis ernten, Bestellungen sortieren, Kisten aufs abfahrende Boot laden. Schärfe und Preis ausbalancieren. | web | Claude + ChatGPT-Upload |
| 27 | 🎨 3 Art | jagen · stumpf · Weg · libro · warmi · to help | **Pfadjäger** | Partikel-Schwärme jagen deinem Finger über eine Buchseite und hinterlassen Tintenwege. | web | Claude |
| 27 | 🎨 3 Art | jagen · stumpf · Weg · libro · warmi · to help | **Spurenbuch** | Mit einem stumpfen Stift verborgene, generierte Illustrationen freireiben. | web | ChatGPT-Upload |
| 28 | 🧭 1 Lifehelp | fischen · nass · Brücke · papel · qhari · to ask | **Trocken-Fenster** | Minutengenaue Regenprognose für deinen Weg: wann kommt das nächste trockene Fenster? | api | Claude |
| 28 | 🧭 1 Lifehelp | fischen · nass · Brücke · papel · qhari · to ask | **Angelnotizen** | Angelplätze per GPS mit Köder, Fang und Link zu den örtlichen Regeln. | gps | ChatGPT-Upload |
| 29 | 🎮 2 Minigame | schwimmen · trocken · Platz · pluma · mama · to answer | **Feder** | Die Figur per Wechselwischen zur Feder bringen, dann die Feder mit deinem Atem in der Luft halten. | mic | Claude + ChatGPT-Upload |
| 30 | 🎨 3 Art | tauchen · sauber · Park · mesa · tayta · to speak | **Tiefsee** | Scrollen heisst tauchen: Licht und biolumineszente Wesen ändern sich mit der Tiefe. | web | Claude |
| 32 | 🎮 2 Minigame | segeln · voll · Lehrer · puerta · allqu · to hear | **Kreuz-Segel** | Segelboot durch Tore steuern, der Wind dreht. Hörmodus: Glocke, Hundegebell und Windrauschen zeigen den Weg. | web | Claude + ChatGPT-Upload + Wortliste-Datei |
| 33 | 🎨 3 Art | rudern · leer · Schüler · ventana · misi · to see | **Fenster-Katze** | Eine Katze im Fenster folgt Finger oder Maus mit den Augen. Tag, Nacht und Wellen draussen nach echter Uhrzeit. | web | Claude + ChatGPT-Upload |
| 34 | 🧭 1 Lifehelp | klettern · dick · Buch · cama · llama · to watch | **Lama-Bettzeit** | Bettgeh-Routine für Kinder: Bilderkarten mit Lama-Maskottchen und Timer pro Schritt. | web | Claude |
| 34 | 🧭 1 Lifehelp | klettern · dick · Buch · cama · llama · to watch | **Kletterbuch** | Route, Grad und letzten Versuch festhalten, damit du beim nächsten Hallenbesuch weitermachst. | web | ChatGPT-Upload |
| 34 | 🧭 1 Lifehelp | klettern · dick · Buch · cama · llama · to watch | **Lese-Wand** | Das Buch als Kletterwand: jede gelesene Seite ist ein Griff höher, jedes Kapitel ein Level. | web | Wortliste-Datei |
| 35 | 🎮 2 Minigame | wandern · dünn · Heft · llave · alpaka · to touch | **Alpaka-Treck** | Eine Alpaka-Herde per Touch über den Bergpass hüten und den Schlüssel finden. | web | Claude |
| 36 | 🎨 3 Art | reisen · breit · Stift · reloj · waka · to feel | **Seismo-Stift** | Die Handy-Bewegung zeichnet die Reise als breiten Strich, der sich zu einer Uhr windet. Berührung spielt unterwegs aufgenommene Töne ab. | motion, mic | Claude + ChatGPT-Upload |
| 37 | 🧭 1 Lifehelp | fahren · schmal · Papier · dinero · ch'iwala · to think | **Fahrtenbuch** | Start/Stopp misst die GPS-Distanz, die Monatsliste geht als CSV in die Spesen. | gps | Claude + Wortliste-Datei |
| 38 | 🎮 2 Minigame | rennen · hoch · Brief · tiempo · atoq · to know | **Fuchs-Post** | Mit dem Brief über Dächer und Turmtreppen rennen, die Abzweigung mit dem passenden Siegel nehmen, bevor der Fuchs dich einholt. | web | Claude + ChatGPT-Upload + Wortliste-Datei |
| 39 | 🎨 3 Art | gehen · niedrig · Bild · día · puma · to learn | **Schritt-Bild** | Deine Schritte (DeviceMotion) malen über den Tag ein Bild, abends ist es fertig. | motion | Claude |
| 40 | 🧭 1 Lifehelp | stehen · tief · Foto · noche · anka · to teach | **Steh auf** | Sitz/Steh-Tracker fürs Stehpult mit Erinnerung und Tagesbilanz. Mit kurzem Haltungs-Hinweis. | web | Claude + Wortliste-Datei |
| 40 | 🧭 1 Lifehelp | stehen · tief · Foto · noche · anka · to teach | **Nachtfoto-Notizbuch** | Nachtfoto hochladen, Ort, Zeit und Kameraeinstellungen kommen aus den EXIF-Daten, zum späteren Nachstellen. | web | ChatGPT-Upload |
| 41 | 🎮 2 Minigame | sitzen · flach · Mensch · mañana · urpi · to play | **Tangram-Menschen** | Aus flachen Teilen Menschen-Silhouetten nachbauen, gegen die Zeit. | web | Claude |
| 41 | 🎮 2 Minigame | sitzen · flach · Mensch · mañana · urpi · to play | **Stuhlpuzzle** | Stühle verschieben, bis alle sitzen und die Wege für den Taubenschwarm frei bleiben. | web | ChatGPT-Upload |
| 42 | 🎨 3 Art | liegen · rund · Mann · tarde · challwa · to work | **Challwa** | Fischschwarm aus runden Farbflächen gleitet über eine schlafende Stadt und folgt deiner Berührung, das Licht nach Tageszeit. | web | Claude + ChatGPT-Upload |
| 43 | 🧭 1 Lifehelp | knien · eckig · Frau · año · mikhuy · to rest | **Dehn-Pause** | Eigene Bodenübungs-Routine mit animierter Figur, einstellbaren Pausen und Timer. | web | Claude + ChatGPT-Upload |
| 44 | 🎮 2 Minigame | kriechen · gerade · Kind · semana · ukyay · to travel | **Raupen-Reise** | Die Raupe kriecht nur geradeaus: Wege über Blätter planen. | web | Claude |
| 44 | 🎮 2 Minigame | kriechen · gerade · Kind · semana · ukyay · to travel | **Krabbelkoffer** | Durch den Tunnel kriechen und das Gepäck durch die Schleuse schieben, bevor sie zugeht. | web | ChatGPT-Upload |
| 45 | 🎨 3 Art | fallen · krumm · Freund · hora · puñuy · to drive | **Fall-Stunde** | Sanduhr-Kunst: krumm fallende Körner bilden jede Stunde ein neues Muster. | web | Claude |
| 45 | 🎨 3 Art | fallen · krumm · Freund · hora · puñuy · to drive | **Krumme Strasse** | Die gezeichnete Fahrt kippt bei jeder Handydrehung zu einer neuen Komposition. | motion | ChatGPT-Upload |
| 46 | 🧭 1 Lifehelp | steigen · Familie · minuto · musquy · to walk | **Familien-Höhenmeter** | Spaziergänge mit Dauer, Treppen und Rastplätzen sammeln und gemeinsam den Eiger besteigen. Gespeicherte Runden nach verfügbarer Zeit filtern. Optional als Treppen-Duell mit Mama. | web | Claude + ChatGPT-Upload + Wortliste-Datei |
| 47 | 🎮 2 Minigame | sinken · Mutter · amigo · sayay · to climb | **Sink-Floss** | Das Floss mit Freunden beladen, ohne dass es kippt oder sinkt. | phys | Claude |
| 47 | 🎮 2 Minigame | sinken · Mutter · amigo · sayay · to climb | **Die sinkende Treppe** | Zwei Figuren zum Ausgang bringen, benutzte Stufen sinken ab. | web | ChatGPT-Upload |
| 48 | 🎨 3 Art | wachsen · Vater · familia · tiyay · to fall | **Stammbaum-Garten** | Familienmitglieder als Silhouetten oder Fotos eintragen, ein generativer Baum wächst mit einem Ast pro Person, die Blätter bewegen sich. | web | Claude + ChatGPT-Upload |
| 50 | 🎮 2 Minigame | leben · Schwester · padre · phaway · to love | **Geschwister-Duell** | Zwei Spieler, ein Gerät, Lebenspunkte und blitzschnelle Mini-Runden im Wechsel. | web | Claude |
| 50 | 🎮 2 Minigame | leben · Schwester · padre · phaway · to love | **Zwei Flügel nach Hause** | Abwechselnd zwei Geschwister durch Windböen steuern und zusammen nach Hause gleiten. | web | ChatGPT-Upload |
| 51 | 🎨 3 Art | sterben · glücklich · Hand · hermano · p'itiy · to hate | **Glücks-Zellen** | Mit dem Finger zeichnen, dann leben und sterben die Zellen nach Conway. | web | Claude |
| 52 | 🧭 1 Lifehelp | gebären · traurig · Fuß · hermana · waylluy · to hope | **Wehen-Timer** | Kontraktionen per Start/Stopp messen: Dauer, Abstand, Verlauf. Ersetzt keine Hebamme. | web | Claude |
| 52 | 🧭 1 Lifehelp | gebären · traurig · Fuß · hermana · waylluy · to hope | **Trauer-Raum** | Geschütztes Trauer-Journal mit sanften Tagesfragen und Erinnerungsstücken, nur lokal gespeichert. | web | Wortliste-Datei |
| 53 | 🎮 2 Minigame | lieben · fröhlich · Kopf · niño · wañuy · to fear | **Grimassen-Spiegel** | Die Kamera erkennt Mimik, du musst die verlangte Emotion zeigen, bevor die Zeit abläuft. | cam, ml | Claude |
| 53 | 🎮 2 Minigame | lieben · fröhlich · Kopf · niño · wañuy · to fear | **Mut im Kopf** | Lampen drehen, bis sich Schatten-Monster als harmlose Gegenstände entpuppen. | web | ChatGPT-Upload |
| 54 | 🎨 3 Art | hassen · wütend · Auge · hombre · kawsay · to believe | **Wut-Auge** | Ein Auge folgt Berührungen und reagiert auf Lautstärke: laut macht es rot und eng, leise ruhig. Jeder Strich verändert die Farben. Dazu Ohr-Sounds zum Abbauen. | mic | Claude + ChatGPT-Upload + Wortliste-Datei |
| 55 | 🧭 1 Lifehelp | hoffen · ängstlich · Ohr · mujer · wiñay · to doubt | **Sorgen-Box** | Sorgen notieren, später prüfen, ob sie eingetroffen sind. | web | Claude |
| 55 | 🧭 1 Lifehelp | hoffen · ängstlich · Ohr · mujer · wiñay · to doubt | **Ohr für später** | Nach einem schwierigen Gespräch Sprachnotizen machen, offene Punkte werden Erinnerungen. | mic | ChatGPT-Upload |
| 55 | 🧭 1 Lifehelp | hoffen · ängstlich · Ohr · mujer · wiñay · to doubt | **Mut-Atem** | Animierter Atem-Pacer mit Vibration für mutige Momente (Arzt, Rede, Prüfung). | motion | Wortliste-Datei |
| 56 | 🎮 2 Minigame | fürchten · mutig · Nase · cabeza · away · to remember | **Phantom-Memory** | Gesicht kurz zeigen, dann aus Köpfen, Nasen und Mündern zusammensetzen. | web | Claude |
| 56 | 🎮 2 Minigame | fürchten · mutig · Nase · cabeza · away · to remember | **Vergessene Nase** | Farbige Duftwolken merken und damit den Weg durch den Kopf eines Riesen finden. | web | ChatGPT-Upload |
| 57 | 🎨 3 Art | glauben · klug · Mund · mano · llank'ay · to forget | **Vergessen-Wand** | Getippter Text verblasst, die Buchstaben bröckeln wie Erinnerungen. | web | Claude |
| 57 | 🎨 3 Art | glauben · klug · Mund · mano · llank'ay · to forget | **Hand spricht** | Bildgedicht, in dem Mund, Hände und Schrift auf Berührungen reagieren. | web | ChatGPT-Upload |
| 58 | 🧭 1 Lifehelp | zweifeln · dumm · Zahn · pie · yachay · to understand | **Zahn-Quadrant** | 2-Minuten-Putzbegleiter mit Quadranten-Animation und Kinder-Streak. | web | Claude |
| 58 | 🧭 1 Lifehelp | zweifeln · dumm · Zahn · pie · yachay · to understand | **Zahnarzt-Fragen** | Loggen, wann Beschwerden auftreten, und Fragen für den nächsten Termin sammeln. | web | ChatGPT-Upload |
| 59 | 🎮 2 Minigame | wissen · weise · Haar · ojo · rimay · to decide | **Rimay Rapid** | Stadt-Land-Fluss per Stimme (Web Speech). | mic | Claude |
| 59 | 🎮 2 Minigame | wissen · weise · Haar · ojo · rimay · to decide | **Augenblick im Friseursalon** | Eine Frisur einprägen und Schnitt und Farbe wählen, bevor der Spiegel klar wird. | web | ChatGPT-Upload |
| 60 | 🎨 3 Art | lernen · neugierig · Herz · oreja · qhaway · to choose | **Herz-Linien** | Dein getippter Herzrhythmus wird zur Linien-Landschaft, jede Linie singt beim Berühren einen Ton. | web | Claude + ChatGPT-Upload |
| 61 | 🧭 1 Lifehelp | lehren · faul · Sonne · nariz · takiy · to begin | **Inti Wecker** | Das Handy simuliert 20 Minuten vor dem Wecker einen Sonnenaufgang. | web | Claude |
| 62 | 🎮 2 Minigame | spielen · fleißig · Mond · boca · tusuy · to end | **Ameisen-Strasse** | Pheromon-Linien zeichnen, damit die Ameisen Futter zum Bau tragen. | web | Claude |
| 62 | 🎮 2 Minigame | spielen · fleißig · Mond · boca · tusuy · to end | **Mondbiss** | Den Mondmund entlang der Umlaufbahn führen und passende Silben fangen, Fehler ändern die Schwerkraft. | web | ChatGPT-Upload |
| 62 | 🎮 2 Minigame | spielen · fleißig · Mond · boca · tusuy · to end | **Sternen-Putz** | Den Himmel aufräumen: verstreute Sterne gegen die Zeit in die richtigen Sternbilder sortieren. | web | Wortliste-Datei |
| 63 | 🎨 3 Art | arbeiten · ordentlich · Stern · corazón · pukllay · to win | **Sternenregister** | Sterne ordnen sich zum Raster, Berührung bringt Chaos. Gelöschte Sterne lassen Lücken in der Konstellation. | web | Claude + ChatGPT-Upload |
| 64 | 🧭 1 Lifehelp | ruhen · chaotisch · Himmel · comida · qillqay · to lose | **Wo ist…?** | Schnell notieren, wo du etwas hingelegt hast, später suchen. | web | Claude |
| 64 | 🧭 1 Lifehelp | ruhen · chaotisch · Himmel · comida · qillqay · to lose | **Pause unterm Himmel** | Ruhige Pausenorte mit Sitzplatz und Essen speichern und nach der Zeit bis zum nächsten Termin filtern. | gps | ChatGPT-Upload |
| 65 | 🎮 2 Minigame | planen · ruhig · Wolke · pan · ñawinchay · to find | **Wolken-Formen** | In zufälligen Noise-Wolken die gesuchte Form finden, bevor sie weiterzieht. | web | Claude |
| 65 | 🎮 2 Minigame | planen · ruhig · Wolke · pan · ñawinchay · to find | **Brot auf Wolken** | Lieferstrecke planen und Wolken im Wind verschieben, damit das Brot trocken ankommt. | web | ChatGPT-Upload |
| 66 | 🎨 3 Art | entscheiden · wild · Regen · leche · munay · to bring | **Regen-Glas** | Regentropfen laufen über Glas vor deinem Foto. | web | Claude |
| 66 | 🎨 3 Art | entscheiden · wild · Regen · leche · munay · to bring | **Milch-Marmor** | Farbtropfen in ein Milchbad fallen lassen und die Schlieren mit Pinselzügen formen. | web | ChatGPT-Upload |
| 67 | 🧭 1 Lifehelp | wählen · sanft · Schnee · café · unquy · to carry | **Krank-Log** | Fieber und Medikamenten-Zeitpunkte loggen, das Intervall vom Beipackzettel, zeigt den nächsten frühesten Zeitpunkt. | web | Claude |
| 68 | 🎮 2 Minigame | beginnen · streng · Wind · té · hampiy · to push | **Wind-Push** | Ventilatoren verschieben, damit der Wind das Blatt ins Ziel pustet. | web | Claude |
| 68 | 🎮 2 Minigame | beginnen · streng · Wind · té · hampiy · to push | **Tee gegen den Wind** | Das Segel des Teeboots über eine Leine trimmen, bei zu viel Zug schwappt die Tasse über. | web | ChatGPT-Upload |
| 69 | 🎨 3 Art | enden · freundlich · Feuer · vino · qatipay · to pull | **Kerzen-Tag** | Eine Kerze brennt in Echtzeit über den Tag herunter. | web | Claude |
| 69 | 🎨 3 Art | enden · freundlich · Feuer · vino · qatipay · to pull | **Feuer zum Abschied** | Glut, Glasreflexe und Abschiedsworte zu einem langsam ausglimmenden Lichtfilm arrangieren. | web | ChatGPT-Upload |
| 70 | 🧭 1 Lifehelp | öffnen · unfreundlich · Wasser · cerveza · taripay | **Brunnen-Finder** | Nächster Trinkbrunnen in der Nähe (OpenStreetMap), ideal für Zürich. | api, gps | Claude |
| 71 | 🎮 2 Minigame | schließen · höflich · Erde · carne · churay · big | **Tür-Halter** | Die Tür im richtigen Moment für Passanten öffnen und schliessen. | web | Claude |
| 71 | 🎮 2 Minigame | schließen · höflich · Erde · carne · churay · big | **Höfliche Höhle** | Bestellungen liefern, jede offene Erdtür blockiert einen Nachbargang. | web | ChatGPT-Upload |
| 72 | 🎨 3 Art | geben · frech · Luft · pescado · jap'iy · small | **Blubber** | Fische in den Himmel stempeln und per Wisch beleben, sie spucken Luftblasen, die du greifst. | web | Claude + ChatGPT-Upload |
| 73 | 🧭 1 Lifehelp | nehmen · ehrlich · Stein · fruta · quy · old | **Leih-Liste** | Wem hast du was ausgeliehen? Mit Erinnerung nach X Wochen. | web | Claude |
| 73 | 🧭 1 Lifehelp | nehmen · ehrlich · Stein · fruta · quy · old | **Obst fürs Znüni** | Obstvorrat und Reifegrad erfassen und sehen, was zuerst gegessen werden muss. | web | ChatGPT-Upload |
| 74 | 🎮 2 Minigame | kaufen · falsch · Sand · manzana · apay · young | **Falscher Apfel** | Am Apfelstand mit der exakten Summe zahlen, gefälschte Münzen und Früchte erkennen. | web | Claude + ChatGPT-Upload |
| 76 | 🧭 1 Lifehelp | tauschen · wichtig · Zeit · rojo · allin · fast | **Zeitkonto** | Kleine Gefälligkeiten festhalten: wer hat wie viel Zeit angeboten oder eingelöst. | web | ChatGPT-Upload |
| 77 | 🎮 2 Minigame | schenken · egal · Tag · azul · millay · slow | **Wichtel-Würfel** | Wichtel-Partyspiel mit Würfelregeln und versteckter Rundenzeit. | web | Claude |
| 77 | 🎮 2 Minigame | schenken · egal · Tag · azul · millay · slow | **Geschenk-Schütteln** | Ähnliche Päckchen schütteln und das Geschenk am Geräusch erkennen. | motion | ChatGPT-Upload |
| 78 | 🎨 3 Art | helfen · interessant · Nacht · verde · sumaq · loud | **Glühwürmchen-Nacht** | Glühwürmchen synchronisieren ihr Blinken (Kuramoto), Berührung bringt sie aus dem Takt. | web | Claude |
| 79 | 🧭 1 Lifehelp | bitten · langweilig · Morgen · amarillo · hatun · quiet | **Leise-Morgen** | Aufsteh-Licht für Kinder: gelb heisst im Bett bleiben, grün heisst aufstehen. | web | Claude |
| 80 | 🎮 2 Minigame | danken · spannend · Abend · blanco · uchuy · bright | **Licht-Spiegel** | Spiegel drehen, um Licht auf Kristalle oder Werkbänke am laufenden Förderband zu lenken. | web | Claude + ChatGPT-Upload |
| 80 | 🎮 2 Minigame | danken · spannend · Abend · blanco · uchuy · bright | **Dankeschön im Dunkeln** | Sitzplätze am Abendtisch merken und jeder Figur das passende Kärtchen reichen. | web | ChatGPT-Upload |
| 82 | 🧭 1 Lifehelp | hören · ernst · Woche · palabra · llulla · warm | **Wort der Woche** | Wörter aus Gesprächen sammeln, auf DE, ES und QU, eigene Aussprache aufnehmen, Mini-Quiz-Streak. | mic | Claude + ChatGPT-Upload |
| 83 | 🎮 2 Minigame | sehen · bunt · Monat · pregunta · puka · cold | **Puka** | Welches Farbfeld ist anders? Die Unterschiede werden immer feiner. | web | Claude |
| 83 | 🎮 2 Minigame | sehen · bunt · Monat · pregunta · puka · cold | **Bunter Monatscode** | Kalenderfragen lösen, die Antworten färben Felder, bis eine Figur erscheint. | web | ChatGPT-Upload |
| 84 | 🎨 3 Art | schmecken · grau · Stunde · respuesta · anqas · hot | **Farb-Stunde** | Der Bildschirm trägt live die Farbe der Stunde. | web | Claude |
| 85 | 🧭 1 Lifehelp | riechen · rot · Minute · música · qumir · soft | **Aufräum-Song** | Musik läuft, die Kinder räumen auf, bis sie stoppt. Punkte pro Runde. | web | Claude |
| 86 | 🎮 2 Minigame | fühlen · blau · Traum · canción · qillu · hard | **Vibra-Rätsel** | Vibrationsmuster fühlen und die Form erraten. | motion | Claude |
| 86 | 🎮 2 Minigame | fühlen · blau · Traum · canción · qillu · hard | **Schwere Träume** | Plattformer: jeder Ton des Lieds verändert kurz das Gewicht der Figur. | web | ChatGPT-Upload |
| 87 | 🎨 3 Art | denken · grün · Idee · juego · yuraq · heavy | **Gedanken-Netz** | Ideen eintippen, sie verbinden sich zu einem schwebenden Netz. Eine bewegliche Lampe wirft sie als grünes Schattentheater. | web | Claude + ChatGPT-Upload |
| 88 | 🧭 1 Lifehelp | sprechen · gelb · Frage · trabajo · yana · clean | **Rede-Uhr** | Meeting-Redezeit: Namen antippen und die Verteilung sehen. | web | Claude |
| 88 | 🧭 1 Lifehelp | sprechen · gelb · Frage · trabajo · yana · clean | **Fragezettel** | Offene Fragen sammeln, gelb priorisieren und nach dem Gespräch abhaken. | web | ChatGPT-Upload |
| 89 | 🎮 2 Minigame | schweigen · weiß · Antwort · fiesta · k'anchay · dirty | **Psst!** | Party-Runde: Antwortkarten still über den Tisch schieben, das Mikro hört zu, wer Lärm macht, verliert. | mic | Claude + ChatGPT-Upload |
| 90 | 🎨 3 Art | fragen · Wort · regalo · chiri · full | **Frost-Worte** | Getippte Wörter frieren als Eiskristalle an der Scheibe fest. | web | Claude |
| 90 | 🎨 3 Art | fragen · Wort · regalo · chiri · full | **Frage als Geschenk** | Ein digitales Faltobjekt öffnet sich beim Antippen Schritt für Schritt zu einer Frage, teilbar per Link. | web | ChatGPT-Upload |
| 91 | 🧭 1 Lifehelp | antworten · Sprache · amor · qutu · empty | **Tandem-Timer** | Sprachtandem: Wechselsignal zwischen den Sprachen und Themenkarten. | web | Claude |
| 92 | 🎮 2 Minigame | erzählen · Musik · vida · yachaq · happy | **Erzähl-Runde** | Handy weitergeben: jeder erzählt einen Satz zu einem gewürfelten Bild, mit Timer. | web | Claude |
| 92 | 🎮 2 Minigame | erzählen · Musik · vida · yachaq · happy | **Lebenslied** | Erkannte Tonfolgen schalten die nächste Erzählkarte frei. | web | ChatGPT-Upload |
| 93 | 🎨 3 Art | beschreiben · Lied · sueño · kallpa · sad | **Traum-Lied** | Einen Traum beschreiben, daraus werden ein bewegtes Textbild und eine endlose Melodie, Regler von traurig bis kraftvoll. | web | Claude + ChatGPT-Upload |
| 94 | 🧭 1 Lifehelp | erklären · Spiel · idea · chanin · brave | **Fair-Teilen** | Tablet- oder Spielzeug-Zeit gerecht zwischen Geschwistern: Wechsel-Timer mit Namen. | web | Claude |
| 95 | 🎮 2 Minigame | verstehen · Arbeit · luz · wira · clever | **Luz-Logik** | Schaltkreis-Rätsel: Gatter verbinden, bis alle Lampen leuchten. | web | Claude |
| 96 | 🎨 3 Art | verwechseln · Pause · fuego · misa · lazy | **Verwechsel-Porträt** | Das Webcam-Gesicht als Schiebepuzzle, Augen und Mund vertauscht. | cam | Claude |
| 97 | 🧭 1 Lifehelp | vergessen · Urlaub · viento · t'anta · busy | **Urlaubs-Check** | Abfahrts-Checkliste mit Foto-Beweis, damit unterwegs kein Zweifel bleibt. | cam | Claude |
| 98 | 🎮 2 Minigame | erinnern · Fest · lluvia · ayni · kind | **Ayni** | Koop für zwei auf einem Gerät: es geht nur gemeinsam weiter. | web | Claude |
| 98 | 🎮 2 Minigame | erinnern · Fest · lluvia · ayni · kind | **Regenfest-Memory** | Merken, wer wem geholfen hat, und die Figuren unter den Schirmen wiederfinden. | web | ChatGPT-Upload |
| 99 | 🎨 3 Art | schaffen · Geschenk · nieve · pachamama · free | **Pachamama** | Eine atmende Erde mit Tag/Nacht und Schnee nach der Jahreszeit, live. | web | Claude |
| 99 | 🎨 3 Art | schaffen · Geschenk · nieve · pachamama · free | **Schneekugel zum Verschenken** | Eine Schneekugel-Landschaft bauen, schütteln und per Link mit Widmung verschicken. | motion | ChatGPT-Upload |
| 100 | 🧭 1 Lifehelp | Licht · mundo · kawsay | **Licht-Konto** | Per Tipp festhalten, wann du draussen warst. Zeigt den Tageslichtgewinn seit der Wintersonnenwende und plant kurze Lichtpausen. | api | Claude + ChatGPT-Upload |

## Rausgefiltert

| # | App | Quelle | Grund |
|---:|---|---|---|
| 3 | Katzenradio | ChatGPT-Upload | 2h: braucht Katzen- und Gesangs-Samples plus Mixer |
| 3 | Auto-Karaoke | Wortliste-Datei | 2h: braucht Songs (Rechte) und Aufnahme |
| 4 | Tanz-Gassi | Wortliste-Datei | Chat: ein Prompt liefert das inline (Workout-Plan) |
| 5 | Katzen-Lach-Matcher | Wortliste-Datei | Chat: ein Prompt liefert das inline (Meme-Bild) |
| 6 | Tisch-Traum-Simulator | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Spiel statt Art |
| 8 | Trink-Wecker | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Erinnerung statt Spiel |
| 9 | Schlaf-Tür-Coach | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Coach statt Art |
| 11 | Vorlese-Licht | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Lampe statt Spiel |
| 13 | Mal-Kurs im kalten Garten | Wortliste-Datei | Chat: ein Prompt liefert das inline (Anleitung) |
| 14 | Blumen-Zeichenstudio | Wortliste-Datei | Chat: ein Prompt liefert das inline (Zeichenkurs) |
| 15 | Blattwerk | ChatGPT-Upload | 2h: Blätter scannen plus Faltbuch-Animation |
| 16 | Waldküche für müde Tage | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Rezeptfilter) |
| 16 | Wald-Energie-Kochbuch | Wortliste-Datei | Chat: ein Prompt liefert das inline (Rezepte) |
| 17 | Berg-Back-Challenge | Wortliste-Datei | zu vage für ein MVP |
| 18 | Wasch-Held | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht); Idee steckt in #19 Putz-Pegel |
| 20 | Näh-Tutorial | Wortliste-Datei | Chat: ein Prompt liefert das inline (Anleitung) |
| 21 | Strick-Meeting | Wortliste-Datei | Chat: ein Prompt liefert das inline (Anleitung) |
| 22 | Strand-Web-Game | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Spiel statt Lifehelp |
| 26 | Strassen-Ernte-Spiel | Wortliste-Datei | Klon von Fruit Ninja (Originalitäts-Regel) |
| 27 | Bücher-Jagd | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht); zu vage für ein MVP |
| 28 | Brücken-Fischen | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Spiel statt Lifehelp |
| 29 | Platz-Schwimmkurs | Wortliste-Datei | 2h: Video-Analyse von Schwimmbewegungen |
| 30 | Park unter Glas | ChatGPT-Upload | 2h: 3D-Tischszene, Stimmenaufnahme und Unterwasserwelt |
| 30 | Park-Taucher | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Spiel statt Art |
| 31 | Ayllu Fahrdienst | Claude | Chat: ein Prompt liefert das inline (Rotationsplan); Teilen bräuchte ein Backend |
| 31 | Schulreise-Check | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Packliste); gemeinsames Abhaken bräuchte ein Backend |
| 31 | Schul-Flug-Sim | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Spiel statt Lifehelp |
| 33 | Ruder-Duell | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Spiel statt Art |
| 35 | Schlüssel fürs Alpaka | ChatGPT-Upload | 2h: Papierfalt-Mechanik ist zu aufwendig |
| 35 | Wander-Notiz | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Notizen statt Spiel |
| 36 | Reise-Breitbild | Wortliste-Datei | zu vage für ein MVP |
| 37 | Fahrt auf Papier | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Kosten aufteilen ist eine Rechnung) |
| 39 | Auf Pumahöhe | ChatGPT-Upload | 2h: Foto-Panorama-Stitching |
| 39 | Foto-Tiefe | Wortliste-Datei | Chat: ein Prompt liefert das inline (Foto-Ratgeber) |
| 41 | Runde Sitz-Kugel | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Ergonomie statt Spiel |
| 42 | Eck-Frau | Wortliste-Datei | Chat: ein Prompt liefert das inline (Bildfilter) |
| 43 | Kriech-Kind-Spiel | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Spiel statt Lifehelp |
| 44 | Krumm-Freund-Alarm | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht); Freund-Challenge bräuchte Backend |
| 45 | Fall-Familie | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Spiel statt Art |
| 47 | Sink-Vater-Log | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Stimmungs-Log statt Spiel |
| 48 | Wachs-Bruder | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht); Chat: ein Prompt liefert das inline (Diagramm) |
| 49 | Pollen-Ampel | Claude | Chat: ein Prompt liefert das inline (Pollenflug heute ist eine Suchantwort) |
| 49 | Blühkalender zum Teilen | ChatGPT-Upload | 2h: gemeinsamer Plan braucht Sync; lokal nur ein Plan, also Chat |
| 49 | Blüten-Schwester | Wortliste-Datei | zu vage für ein MVP |
| 50 | Lebens-Handbuch | Wortliste-Datei | Chat: ein Prompt liefert das inline (Massage-Guide) |
| 51 | Hände der Erinnerung | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Gedenkkarte ist ein Bild) |
| 51 | Glücks-Fuss | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Routine statt Art |
| 52 | Familienhilfe nach der Geburt | ChatGPT-Upload | 2h: Helfer müssen sich eintragen, braucht Backend; lokal nur ein Plan, also Chat |
| 53 | Liebes-Auge | Wortliste-Datei | Chat: ein Prompt liefert das inline (Übungen) |
| 56 | Klug-Mund | Wortliste-Datei | Chat: ein Prompt liefert das inline (Zitate nacherzählen) |
| 57 | Zahn-Zweifel | Wortliste-Datei | Chat: ein Prompt liefert das inline (Mythen prüfen) |
| 58 | Weisses-Haar-Wissen | Wortliste-Datei | Chat: ein Prompt liefert das inline (Pflegewissen) |
| 59 | Herz-Lernstunde | Wortliste-Datei | Chat: ein Prompt liefert das inline (Quiz) |
| 60 | Sonnen-Faul-Alarm | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Erinnerung statt Art |
| 61 | Sonnenstunde | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Lerneinheit planen) |
| 61 | Mond-Spielstunde | Wortliste-Datei | Duplikat von #34 Lama-Bettzeit |
| 63 | Traum-Wolken | Wortliste-Datei | zu vage für ein MVP |
| 64 | Regen-Entscheider | Wortliste-Datei | Chat: ein Prompt liefert das inline (Outfit nach Wetter) |
| 65 | Schnee-Sanft | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht); Chat: ein Prompt liefert das inline (Dehnübungen) |
| 66 | Wind-Streng | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Atemübung statt Art |
| 67 | Schneepausen-Finder | ChatGPT-Upload | Chat: ein Prompt liefert das inline (gespeicherte Spaziergänge vergleichen) |
| 67 | Feuer-Freund | Wortliste-Datei | Chat: ein Prompt liefert das inline (Kochideen) |
| 68 | Wasser-Tür | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht); im Browser nicht machbar |
| 69 | Erde-Schliessfach | Wortliste-Datei | Chat: ein Prompt liefert das inline (Kurzeinführung) |
| 70 | Flaschen auf den Tisch | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Mengenrechnung) |
| 70 | Luft-Gabe | Wortliste-Datei | Chat: ein Prompt liefert das inline (Spoiler-Hinweis) |
| 71 | Stein-Ehrlichkeit | Wortliste-Datei | 2h: Mineralien-Erkennung braucht Daten/Modell |
| 72 | Sand-Verkauf | Wortliste-Datei | Chat: ein Prompt liefert das inline (Sparplan) |
| 73 | Zeit-Tausch | Wortliste-Datei | Duplikat von #76 Zeitkonto |
| 74 | Tag-Schenker | Wortliste-Datei | Chat: ein Prompt liefert das inline (Geschenkideen) |
| 75 | Guilloche | Claude | Chat: ein Prompt liefert das inline (statisches SVG) |
| 75 | Geldschein für Unbezahlbares | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Bild) |
| 75 | Nacht-Helfer | Wortliste-Datei | Chat: ein Prompt liefert das inline (Kontaktliste) |
| 76 | Wichtig-Jetzt | Claude | Chat: ein Prompt liefert das inline (Eisenhower-Einteilung) |
| 76 | Morgen-Bitte | Wortliste-Datei | Chat: ein Prompt liefert das inline (E-Mail-Vorlagen) |
| 77 | Abend-Dank | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Tagebuch statt Spiel |
| 78 | Nachts leuchten die Hände | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Ergebnis ist ein Bild) |
| 78 | Jahr-Gruss | Wortliste-Datei | Chat: ein Prompt liefert das inline (Grusskarte) |
| 79 | Morgens um Hilfe bitten | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Bitte formulieren) |
| 79 | Woche-Hörer | Wortliste-Datei | Chat: ein Prompt liefert das inline (Podcast-Empfehlung) |
| 80 | Monat-Seher | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht); Chat: ein Prompt liefert das inline (Collage) |
| 81 | Jahres-Spirale | Claude | Chat: ein Prompt liefert das inline (Jahresgrafik ist ein Bild) |
| 81 | Gruss aus zwölf Monaten | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Collage) |
| 81 | Stunde-Schmeckt | Wortliste-Datei | Chat: ein Prompt liefert das inline (Tea-Time-Ideen) |
| 82 | Minute-Riecht | Wortliste-Datei | Chat: ein Prompt liefert das inline (Gewürze erklärt) |
| 83 | Traum-Fühlt | Wortliste-Datei | Kategorie passt nicht (Wörter verrutscht): Moodboard statt Spiel |
| 84 | Graue Stunde, weiche Farbe | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Bild aus Geschmackswörtern) |
| 84 | Ideen-Denker | Wortliste-Datei | Duplikat von #87 Gedanken-Netz |
| 85 | Küchentimer mit Klangfarben | ChatGPT-Upload | Duplikat: in #16 Müde-Koch aufgegangen |
| 85 | Frage-Sprecher | Wortliste-Datei | 2h: Community-Frage braucht Backend |
| 86 | Antwort-Schweigen | Wortliste-Datei | zu vage für ein MVP |
| 87 | Wort-Fragebot | Wortliste-Datei | Chat: ein Prompt liefert das inline (Sprachfragen) |
| 88 | Sprach-Antworter | Wortliste-Datei | Chat: ein Prompt liefert das inline (Übersetzen) |
| 89 | Musik-Erzähler | Wortliste-Datei | zu vage für ein MVP |
| 90 | Lied-Beschreiber | Wortliste-Datei | Chat: ein Prompt liefert das inline (Text) |
| 91 | Antworten über Sprachgrenzen | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Übersetzen) |
| 91 | Spiel-Erklärer | Wortliste-Datei | Chat: ein Prompt liefert das inline (Erklärung) |
| 92 | Arbeit-Versteher | Wortliste-Datei | zu vage für ein MVP |
| 93 | Pause-Verwechsler | Wortliste-Datei | zu vage für ein MVP |
| 94 | Spielregeln auf einer Karte | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Regeln formulieren) |
| 94 | Urlaub-Vergesser | Wortliste-Datei | Chat: ein Prompt liefert das inline (Packliste) |
| 95 | Lichtschicht | ChatGPT-Upload | Duplikat: in #80 Licht-Spiegel aufgegangen |
| 95 | Fest-Erinnerer | Wortliste-Datei | Chat: ein Prompt liefert das inline (Kalendereintrag) |
| 96 | Feuerpause | ChatGPT-Upload | 2h: braucht eine gezeichnete Szene mit eigenen Assets |
| 96 | Geschenk-Schaffer | Wortliste-Datei | Chat: ein Prompt liefert das inline (DIY-Ideen) |
| 97 | Urlaub ohne Last-Minute-Suche | ChatGPT-Upload | Chat: ein Prompt liefert das inline (Packliste) |
| 97 | Licht-App | Wortliste-Datei | Duplikat von #61 Inti Wecker |
| 98 | undefined | Wortliste-Datei | leer |
| 99 | undefined | Wortliste-Datei | leer |
| 100 | undefined | Wortliste-Datei | leer |
