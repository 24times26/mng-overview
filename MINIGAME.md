# 🎮 Minigame: Kandidaten für 8 Türen

Alle Kandidaten dieser Kategorie aus [`CANDIDATES.md`](CANDIDATES.md) und [`MERGED-APP-IDEAS.md`](MERGED-APP-IDEAS.md). Alle haben den Filter bestanden: max. 2h Vibe-Coding, kein Single-Prompt-Inline-Ergebnis.

**84 Kandidaten, davon werden 8 gewählt.** Aufwand: 🟢 S 54 · 🟡 M 26 · 🔴 L 4.

**Aufwand** = geschätzte aktive Prompting-Zeit bis zum lauffähigen MVP: 🟢 S ≤ 1h · 🟡 M ≈ 1.5h · 🔴 L ≈ 2h (am Limit, wenig Puffer). Für Testen und Deploy kommt grob die gleiche Zeit noch einmal dazu.

**Gibt es schon** stammt aus meinem Wissen, nicht aus einer Websuche. «Ja» heisst, es gibt praktisch dieselbe App; «Ähnlich» heisst, das Prinzip existiert, aber nicht unser Twist; «–» heisst, mir ist kein direktes Vorbild bekannt.

## Duplikate

Ideen mit fast gleichem Kern. Pro Gruppe höchstens eine in den Kalender nehmen.

| Gruppe | IDs | Vorschlag |
|---|---|---|
| Finde das andere Feld | MG-05 Odd Emoji, MG-75 Puka, MG-14 Mix Match | MG-75 oder MG-05 |
| Physik-Balance | MG-09 Stack the Tree, MG-25 Snowman Balance, MG-51 Sink-Floss | MG-25 (Winter-Bezug) |
| 2 Spieler, ein Gerät | MG-04 Snowball Duel, MG-53 Geschwister-Duell, MG-83 Ayni | MG-04 (schnellstes MVP) |
| Handy-Weitergeben-Kette | MG-27 Doodle Relay, MG-80 Erzähl-Runde | MG-27 |
| Party mit Timer | MG-20 Pass the Bomb, MG-79 Psst!, MG-71 Wichtel-Würfel | MG-71 (Weihnachten) |
| Schiebe-Puzzle | MG-29 Sokoban Advent, MG-48 Stuhlpuzzle | MG-29 (Advent-Twist) |
| Licht-Puzzle | MG-10 Lights Out Tree, MG-73 Licht-Spiegel, MG-82 Luz-Logik | MG-10 (Baum-Twist) |
| Mikro steuert Flug | MG-32 Rit'i Shout, MG-43 Feder | MG-32 |
| Mimik per Kamera | MG-31 Lach nicht!, MG-55 Grimassen-Spiegel | MG-31 |
| Graben | MG-40 Schatzinsel, MG-41 Inselpost unter Sand | MG-40 (einfacher) |
| Haptik-Rätsel | MG-18 Lockpick, MG-77 Vibra-Rätsel | MG-18 (mit Ton-Fallback) |
| Memory-Varianten | MG-57 Phantom-Memory, MG-60 Augenblick im Friseursalon, MG-74 Dankeschön im Dunkeln, MG-84 Regenfest-Memory, MG-58 Vergessene Nase | eine davon |
| Felder brechen weg | MG-38 Dünnes Eis, MG-52 Die sinkende Treppe | MG-38 |
| Runner/Jumper | MG-02 Sleigh Run, MG-46 Fuchs-Post, MG-30 Perro Hop, MG-78 Schwere Träume | eine davon |
| Linien-Physik zum Ziel | MG-01 Gift Drop, MG-37 Mayu Draw | eine davon |
| Wind-Puzzle | MG-66 Wind-Push, MG-67 Tee gegen den Wind, MG-44 Kreuz-Segel | MG-66 |
| Schatten → Objekt | MG-22 Shadow Guess, MG-56 Mut im Kopf | MG-56 (2D, ohne 3D) |
| Töne nachspielen | MG-06 Carol Simon / Sonnenkatze, MG-24 Rhythm Tap, MG-81 Lebenslied | MG-06 |
| Labyrinth | MG-11 Name Maze, MG-34 Qori Dark | eine davon |
| Formen legen | MG-16 Wrap It, MG-47 Tangram-Menschen | eine davon |
| Tycoon/Idle | MG-03 Elf Factory, MG-42 Chili-Markt | MG-03 (Weihnachten) |

Über die Kategorien hinweg: MG-15 Life War ≈ AR-42; MG-79 Psst! ≈ LH-09.

## Gibt es schon (fast identisch)

Diese Ideen haben ein bekanntes, praktisch gleiches Vorbild. Sie gehen nur mit eigenem Twist in den Kalender.

- MG-03 **Elf Factory**: Cookie Clicker
- MG-05 **Odd Emoji**: viele Odd-one-out-Spiele
- MG-06 **Carol Simon / Sonnenkatze**: Simon
- MG-07 **Tilt Charades**: Heads Up!
- MG-08 **Typing Blizzard**: ZType
- MG-10 **Lights Out Tree**: Lights Out
- MG-19 **Tiny Chess**: Gardner-Minichess
- MG-20 **Pass the Bomb**: Tick Tack Bumm
- MG-27 **Doodle Relay**: Gartic Phone, Telestrations
- MG-28 **Fake Artist**: A Fake Artist Goes to New York
- MG-29 **Sokoban Advent**: Sokoban
- MG-38 **Dünnes Eis**: Thin Ice (Club Penguin)
- MG-47 **Tangram-Menschen**: Tangram
- MG-59 **Rimay Rapid**: Stadt-Land-Fluss-Apps
- MG-71 **Wichtel-Würfel**: Wichtel-Würfelspiel
- MG-73 **Licht-Spiegel**: Laser Maze
- MG-75 **Puka**: Kuku Kube
- MG-80 **Erzähl-Runde**: Rory's Story Cubes

## Schwierig mit unseren Ressourcen

Browser-only, kein Backend, 2h Prompting:

- **iPhone-Einschränkungen** (5): iPhone-Safari hat keine Vibration und verlangt für Bewegungssensoren eine Freigabe per Tap. Betrifft MG-07, MG-18, MG-30, MG-72, MG-77.
- **Kamera / ML-Modell** (3): Kamera-Freigabe, Modell-Download (MediaPipe) und Licht machen das Testen langsamer. Betrifft MG-22, MG-31, MG-55.
- **Sprache / Audio** (3): Spracherkennung nur in Chrome/Safari, Latenz und Klangqualität brauchen Feintuning. Betrifft MG-13, MG-24, MG-59.
- **Inhalte / Levels / Gestaltung** (13): Levels, Wortlisten und Grafiken zu erstellen frisst oft mehr Zeit als der Code. Betrifft MG-01, MG-07, MG-20, MG-21, MG-28, MG-29, MG-49, MG-52, MG-62, MG-65, MG-69, MG-74, MG-81.
- **Physik, Simulation, Regeln** (9): Physik, Simulationen, Spielregeln und Balance brauchen mehrere Runden statt eines einzigen Prompts. Betrifft MG-03, MG-09, MG-14, MG-19, MG-25, MG-26, MG-42, MG-51, MG-78.
- **Am 2h-Limit** (4): MG-01 Gift Drop, MG-22 Shadow Guess, MG-37 Mayu Draw, MG-56 Mut im Kopf. Nur mit Wochenend-Puffer einplanen.

## Kandidaten

Tech: `web` Browser · `api` öffentliche API · `gps` Standort · `cam` Kamera · `mic` Mikrofon · `motion` Sensoren · `ml` Modell im Browser · `phys` Physik · `3d` three.js · `print` druckbar

| ID | App | Mini-MVP-Spec | Aufwand | Risiko | Gibt es schon | Duplikat von | Tech | Herkunft |
|---|---|---|---|---|---|---|---|---|
| MG-01 | **Gift Drop** | matter.js: Geschenk fällt, Bretter platzieren/entfernen, Ziel Kamin, 10 Levels als JSON. | 🔴 L 2h | Level-Design frisst Zeit | Ähnlich: Cut the Rope | MG-37 | phys | CANDIDATES P02 |
| MG-02 | **Sleigh Run** | Ein-Tasten-Runner, Hindernisse aus Tages-Seed, Tempo steigt, Highscore lokal. | 🟢 S 1h | – | Ähnlich: Chrome Dino | MG-46, MG-30, MG-78 | web | CANDIDATES P03 |
| MG-03 | **Elf Factory** | Klick = Spielzeug, Upgrades (Elfen, Maschinen), Auto-Produktion, Speichern mit Offline-Fortschritt. | 🟢 S 1h | Balancing | Ja: Cookie Clicker | MG-42 | web | CANDIDATES P04 |
| MG-04 | **Snowball Duel** | Split-Screen, Signal nach 2–6 s, wer zuerst tippt gewinnt, Frühstart = Punkt für Gegner, Best of 5. | 🟢 S 0.5h | Multitouch testen | Ähnlich: Reaktions-Duelle | MG-53, MG-83 | web | CANDIDATES P05 |
| MG-05 | **Odd Emoji** | Raster wächst pro Level (2×2 bis 8×8), ein Emoji leicht anders, Zeitlimit, Streak. | 🟢 S 0.5h | – | Ja: viele Odd-one-out-Spiele | MG-75, MG-14 | web | CANDIDATES P06 |
| MG-06 | **Carol Simon / Sonnenkatze** | Vier Felder mit WebAudio-Tönen oder Miau-Synth, Folge wird länger, Sonne sinkt als Zeitbalken. | 🟢 S 0.5h | – | Ja: Simon | MG-24, MG-81 | web | CANDIDATES P07 + Wortliste #5 (ChatGPT-Upload) |
| MG-07 | **Tilt Charades** | Wortpakete (DE), Handy an die Stirn, nach vorn kippen = richtig, nach hinten = weiter, 60-s-Runde, Ergebnisliste. | 🟢 S 1h | iOS: Motion-Freigabe per Tap; Wortlisten schreiben | Ja: Heads Up! | – | motion | CANDIDATES P08 |
| MG-08 | **Typing Blizzard** | Wörter fallen als Flocken, Tippen schmilzt sie, Tempo steigt, WPM am Ende. | 🟢 S 1h | Handy-Tastatur verdeckt das Feld | Ja: ZType | – | web | CANDIDATES P09 |
| MG-09 | **Stack the Tree** | Ornament pendelt, Tap lässt fallen, Physik-Stapel, Höhe = Score, Turm fällt = Ende. | 🟢 S 1h | Physik-Tuning | Ähnlich: Tower Bloxx | MG-25, MG-51 | phys | CANDIDATES P10 |
| MG-10 | **Lights Out Tree** | Baum-Graph mit 10–15 Kugeln, Tap schaltet Kugel und Nachbarn, 10 lösbare Levels (rückwärts generiert), Zugzähler. | 🟢 S 1h | – | Ja: Lights Out | MG-73, MG-82 | web | CANDIDATES P11 |
| MG-11 | **Name Maze** | Name → Seed → Labyrinth, Wischen/Pfeile, Zeit, Link teilt den Seed zum Wettlauf. | 🟢 S 1h | – | Ähnlich: Labyrinth-Generatoren | MG-34 | web | CANDIDATES P12 |
| MG-12 | **Ghost Lap** | Top-down-Strecke, Auto per Tasten/Tilt, Runde aufzeichnen, nächste Runde gegen den Geist. | 🟡 M 1.5h | Steuerung am Handy fummelig | Ähnlich: Ghost-Modus in Rennspielen | – | web | CANDIDATES P13 |
| MG-13 | **Echo Dark** | Schwarzer Bildschirm, Glocke im 2D-Raum (PannerNode), Wischen bewegt dich, Zeit bis zum Fund. | 🟢 S 1h | Kopfhörer nötig | Ähnlich: A Blind Legend | – | web | CANDIDATES P14 |
| MG-14 | **Mix Match** | Zielfarbe, vier Farbtöpfe, Tropfen mischen (vereinfacht subtraktiv), Score nach Farbabstand, 10 Runden. | 🟡 M 1.5h | Realistisches Mischen ist knifflig | Ähnlich: Farbmisch-Spiele | MG-05, MG-75 | web | CANDIDATES P15 |
| MG-15 | **Life War** | Zwei Spieler setzen abwechselnd je 10 Zellen, dann 100 Generationen mit Zweifarben-Regeln, Zählung. | 🟢 S 1h | – | Ähnlich: Conway-Variante «Immigration» | AR-42 | web | CANDIDATES P16 |
| MG-16 | **Wrap It** | Schachtel-Netz als Raster, 3–5 Polyominos ziehen und drehen bis voll, 10 Levels. | 🟡 M 1.5h | Drag & Drop mit Drehen am Handy | Ähnlich: Katamino | MG-47 | web | CANDIDATES P17 |
| MG-17 | **Slingshot Orbit** | Sonde ziehen und loslassen, 2–3 Gravitationsquellen, Ziel treffen, 8 Levels. | 🟢 S 1h | – | Ähnlich: Angry Birds Space | – | web | CANDIDATES P18 |
| MG-18 | **Lockpick** | Drehen per Wischen, versteckte Zone, nahe am Sweet Spot stärkere Vibration und Klicken, 5 Stifte. | 🟢 S 1h | iPhone: keine Vibration → Ton als Ersatz | Ähnlich: Lockpick-Minispiele | MG-77 | motion | CANDIDATES P19 |
| MG-19 | **Tiny Chess** | 5×5-Minischach (Gardner), Zugregeln, KI Minimax Tiefe 3, Undo. | 🟡 M 1.5h | Regel-Bugs (Umwandlung, Patt) | Ja: Gardner-Minichess | – | web | CANDIDATES P20 |
| MG-20 | **Pass the Bomb** | Kategorie oder Silbe anzeigen, verdeckter Timer 10–40 s, Ticken wird schneller, Knall: wer hält, verliert. | 🟢 S 0.5h | Silbenliste schreiben | Ja: Tick Tack Bumm | MG-79, MG-71 | web | CANDIDATES P21 |
| MG-21 | **Canton Shapes** | 26 Kantonsumrisse (GeoJSON), Umriss zeigen, 4 Optionen, 10 Runden, Score. | 🟢 S 1h | Datenquelle und Lizenz klären | Ähnlich: Seterra, Worldle | – | web | CANDIDATES P23 |
| MG-22 | **Shadow Guess** | three.js: 10 Objekte aus Grundformen, rotierender Schatten, 4 Antworten. | 🔴 L 2h | Erkennbare Objekte ohne 3D-Modelle schwierig | Ähnlich: Shadowmatic | MG-56 | 3d | CANDIDATES P24 |
| MG-23 | **Couch Snake** | Bis 4 Schlangen, Tastenpaare oder Gamepads, Runden, Kollision = raus. | 🟢 S 1h | Nur Desktop | Ähnlich: Achtung, die Kurve! | – | web | CANDIDATES P25 |
| MG-24 | **Rhythm Tap** | Generierter Beat, Tap-Zeitfenster, Bewertung Perfect/Good/Miss, 60-s-Song. | 🟡 M 1.5h | Audio-Latenz am Handy | Ähnlich: Rhythmus-Spiele | MG-06, MG-81 | web | CANDIDATES P26 |
| MG-25 | **Snowman Balance** | Drei Kugeln nacheinander fallen lassen, Windböen, muss 5 s stehen, Level steigt. | 🟢 S 1h | Physik-Tuning | Ähnlich: Stapel-Physikspiele | MG-09, MG-51 | phys | CANDIDATES P29 |
| MG-26 | **Hex Claim** | Hexbrett 7×7, Steine setzen, umzingelte werden gefangen, Hot-Seat, Punktzählung. | 🟡 M 1.5h | Regeln sauber festlegen | Ähnlich: Go, Hex | – | web | CANDIDATES P30 |
| MG-27 | **Doodle Relay** | Satz → Zeichnung → Beschreibung …, Handy weitergeben, nur letzter Schritt sichtbar, Auflösung als Kette. | 🟢 S 1h | – | Ja: Gartic Phone, Telestrations | MG-80 | web | CANDIDATES P31 |
| MG-28 | **Fake Artist** | Rollen verdeckt zeigen (Wort / «?»), jeder zieht einen Strich in eigener Farbe, 2 Runden, Abstimmung. | 🟢 S 1h | Wortliste | Ja: A Fake Artist Goes to New York | – | web | CANDIDATES P32 |
| MG-29 | **Sokoban Advent** | Grid-Engine, Undo, 24 kleine Levels (freie klassische Sets), Level n ab dem n. Dezember. | 🟢 S 1h | Freie Level-Sets nutzen | Ja: Sokoban | MG-48 | web | CANDIDATES P33 |
| MG-30 | **Perro Hop** | Vertikaler Jumper, Hund springt automatisch, seitlich per Tilt/Tap, Äste brechen, Höhe = Score. | 🟢 S 1h | iOS: Motion-Freigabe | Ähnlich: Doodle Jump | MG-02, MG-46, MG-78 | web | Wortliste #2 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| MG-31 | **Lach nicht!** | MediaPipe Face: Lächel-Wert; Katzen-Animationen (CSS/Emoji); Schwelle überschritten = verloren, Zeit = Score. | 🟡 M 1.5h | Modell-Download, Kamera, Licht | Ähnlich: Try-not-to-laugh | MG-55 | cam, ml | Wortliste #5 (Claude) |
| MG-32 | **Rit'i Shout** | Mikro-Lautstärke = Auftrieb, Hindernisse wie bei Flappy Bird, Schnee-Partikel, Score. | 🟢 S 1h | Laute Umgebung stört | Ähnlich: Chicken Scream | MG-43 | mic | Wortliste #8 (Claude) |
| MG-33 | **Schneefenster** | Beschlagenes Glas (Canvas), Wischen macht frei, Flocken nur durch freie Stellen fangbar, Beschlag kommt zurück. | 🟢 S 1h | – | – | – | web, mic | Wortliste #8 (ChatGPT-Upload) |
| MG-34 | **Qori Dark** | Generiertes Labyrinth, nur Lichtkegel sichtbar, Batterie sinkt, Gold verlängert das Licht. | 🟢 S 1h | – | Ähnlich: Taschenlampen-Labyrinthe | MG-11 | web | Wortliste #11 (Claude) |
| MG-35 | **Goldschrift am Fluss** | Kurzer Blitz zeigt ein Symbol, Boot per Wischen zur passenden Goldmarke, Tempo steigt. | 🟢 S 1h | – | – | – | web | Wortliste #11 (ChatGPT-Upload) |
| MG-36 | **T'ika Trace** | Blumenform als Pfad nachziehen, Abweichung → Score, Ofen-Timer als Druck, 10 Formen. | 🟢 S 1h | – | Ähnlich: Nachzeichen-Spiele | – | web | Wortliste #14 (Claude + ChatGPT-Upload) |
| MG-37 | **Mayu Draw** | Gezeichnete Linien werden feste Körper, Brötchen-Kugeln rollen vom Berg ins Ziel, 8 Levels. | 🔴 L 2h | Wasser-Partikel zu teuer → Kugeln statt Flüssigkeit | Ähnlich: Brain It On, Where's My Water? | MG-01 | phys | Wortliste #17 (Claude + ChatGPT-Upload) |
| MG-38 | **Dünnes Eis** | Raster: jedes Feld nur einmal betretbar, alle Felder ablaufen und Ziel erreichen, 12 Levels. | 🟢 S 1h | – | Ja: Thin Ice (Club Penguin) | MG-52 | web | Wortliste #20 (Claude) |
| MG-39 | **See aus Stoff** | Stoffstücke treiben, Tippen verbindet zwei, Fadenlänge begrenzt, Weg zum Ufer. | 🟡 M 1.5h | Spielgefühl unklar, braucht Iteration | – | – | web | Wortliste #20 (ChatGPT-Upload) |
| MG-40 | **Schatzinsel** | Insel-Raster, Graben zeigt Distanz-Hinweis (warm/kalt), begrenzte Schaufeln. | 🟢 S 0.5h | – | Ähnlich: Minesweeper | MG-41 | web | Wortliste #23 (Claude) |
| MG-41 | **Inselpost unter Sand** | Sand-Raster, Wischen gräbt Tunnel, Auto fährt den Pfad, begrenzte Züge, 8 Levels. | 🟡 M 1.5h | – | Ähnlich: Dig Dug | MG-40 | web | Wortliste #23 (ChatGPT-Upload + Wortliste-Datei) |
| MG-42 | **Chili-Markt** | Felder ernten, Bestellungen (Schärfe, Menge) erfüllen, Boot fährt nach Timer, Geld → Upgrades. | 🟡 M 1.5h | Balancing | Ähnlich: Tycoon-Spiele | MG-03 | web | Wortliste #26 (Claude + ChatGPT-Upload) |
| MG-43 | **Feder** | Phase 1: Wechselwischen bringt Figur zur Feder. Phase 2: Pusten (Mikro) hält sie in der Luft, Zeit = Score. | 🟢 S 1h | – | Ähnlich: Atem-Spiele | MG-32 | mic | Wortliste #29 (Claude + ChatGPT-Upload) |
| MG-44 | **Kreuz-Segel** | Wind dreht, Segelwinkel per Regler, einfache Segelphysik, Tore passieren; Hörmodus optional. | 🟡 M 1.5h | Segelphysik verständlich machen | Ähnlich: Segel-Simulationen | MG-66, MG-67 | web | Wortliste #32 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| MG-45 | **Alpaka-Treck** | Herde als Schwarm (Boids), Finger als Hirte, Abgründe, Schlüssel finden, mindestens X Alpakas ins Ziel. | 🟡 M 1.5h | – | Ähnlich: Flock! | – | web | Wortliste #35 (Claude) |
| MG-46 | **Fuchs-Post** | Runner auf Dächern, Briefe sammeln, Weiche mit passendem Siegel wählen, Fuchs holt bei Fehlern auf. | 🟢 S 1h | – | Ähnlich: Endless Runner | MG-02, MG-30, MG-78 | web | Wortliste #38 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| MG-47 | **Tangram-Menschen** | 7 Tangram-Teile ziehen und drehen, Silhouette füllen (mit Toleranz), 10 Figuren, Zeit. | 🟡 M 1.5h | Treffer-Geometrie | Ja: Tangram | MG-16 | web | Wortliste #41 (Claude) |
| MG-48 | **Stuhlpuzzle** | Raster, Stühle schieben (Sokoban-Regeln), alle Figuren sitzen, Taubenweg frei, 10 Levels. | 🟢 S 1h | – | Ähnlich: Sokoban | MG-29 | web | Wortliste #41 (ChatGPT-Upload) |
| MG-49 | **Raupen-Reise** | Raupe läuft geradeaus bis zum Hindernis, Blätter machen sie länger, Ausgang erreichen, 10 Levels. | 🟡 M 1.5h | Level-Design | Ähnlich: Snakebird | – | web | Wortliste #44 (Claude) |
| MG-50 | **Krabbelkoffer** | Seitenansicht Tunnel, Koffer schieben, Schleuse öffnet und schliesst im Takt, Timing. | 🟢 S 1h | – | – | – | web | Wortliste #44 (ChatGPT-Upload) |
| MG-51 | **Sink-Floss** | Floss auf Wasser (Physik), Freunde mit Gewicht nacheinander platzieren, Grenze für den Kippwinkel. | 🟢 S 1h | Physik-Tuning | Ähnlich: Balance-Physikspiele | MG-09, MG-25 | phys | Wortliste #47 (Claude) |
| MG-52 | **Die sinkende Treppe** | Zwei Figuren abwechselnd ziehen, betretene Stufen sinken, beide zum Ausgang, 10 Levels. | 🟡 M 1.5h | Level-Design | Ähnlich: Fireboy & Watergirl | MG-38 | web | Wortliste #47 (ChatGPT-Upload) |
| MG-53 | **Geschwister-Duell** | Split-Screen, 5 Mini-Runden (Reaktion, schnell tippen, Farbe …), Lebenspunkte. | 🟡 M 1.5h | Mehrere Minirunden = mehr Code | Ähnlich: 2-Player-Games-Apps | MG-04, MG-83 | web | Wortliste #50 (Claude) |
| MG-54 | **Zwei Flügel nach Hause** | Zwei Vögel, Tap wechselt die Kontrolle, Böen, Seil zwischen ihnen darf nicht reissen. | 🟡 M 1.5h | – | Ähnlich: Brothers – A Tale of Two Sons | – | web | Wortliste #50 (ChatGPT-Upload) |
| MG-55 | **Grimassen-Spiegel** | MediaPipe Blendshapes: verlangte Mimik 2 s halten (lächeln, Mund auf, Brauen hoch), 10 Runden. | 🟡 M 1.5h | Modell, Kamera, Licht | Ähnlich: Face-Filter-Spiele | MG-31 | cam, ml | Wortliste #53 (Claude) |
| MG-56 | **Mut im Kopf** | Dunkles Zimmer, Lampe drehen, Schatten-Monster löst sich als harmloses Objekt auf, 6 Räume. | 🔴 L 2h | Silhouetten müssen gestaltet werden | Ähnlich: Shadowmatic | MG-22 | web | Wortliste #53 (ChatGPT-Upload) |
| MG-57 | **Phantom-Memory** | Emoji-Gesicht aus Teilen 3 s zeigen, dann aus Augen, Nasen, Mündern, Haaren nachbauen. | 🟢 S 1h | – | Ähnlich: Phantombild-Spiele | MG-60, MG-74, MG-84, MG-58 | web | Wortliste #56 (Claude) |
| MG-58 | **Vergessene Nase** | Schachteln zeigen kurz farbige Wolken, Abzweigungen verlangen die Farbe, Folge wird länger. | 🟢 S 1h | – | – | MG-57, MG-60, MG-74, MG-84 | web | Wortliste #56 (ChatGPT-Upload) |
| MG-59 | **Rimay Rapid** | Kategorie + Buchstabe, Web Speech hört die Antwort, prüft den Anfangsbuchstaben, 5-s-Timer. | 🟢 S 1h | Speech nur Chrome/Safari, keine Wortprüfung | Ja: Stadt-Land-Fluss-Apps | – | mic | Wortliste #59 (Claude) |
| MG-60 | **Augenblick im Friseursalon** | Frisur (SVG aus Teilen) 3 s zeigen, dann Schnitt und Farbe wählen, Spiegel beschlägt, Score. | 🟢 S 1h | – | – | MG-57, MG-74, MG-84, MG-58 | web | Wortliste #59 (ChatGPT-Upload) |
| MG-61 | **Ameisen-Strasse** | Ameisen folgen gezeichneten Spuren, Futter zum Bau, Spuren verblassen, Zeitlimit. | 🟡 M 1.5h | – | Ähnlich: SimAnt | – | web | Wortliste #62 (Claude) |
| MG-62 | **Mondbiss** | Mond kreist, Tap = Biss, Silben fliegen vorbei, nur die des Zielworts fangen, Fehler ändern die Schwerkraft. | 🟡 M 1.5h | Silbenlisten | – | – | web | Wortliste #62 (ChatGPT-Upload) |
| MG-63 | **Sternen-Putz** | Verstreute Sterne in 5 Sternbild-Umrisse ziehen, Zeit. | 🟢 S 1h | – | – | – | web | Wortliste #62 (Wortliste-Datei) |
| MG-64 | **Wolken-Formen** | Noise-Wolken ziehen vorbei, eine enthält die Ziel-Silhouette, tippen bevor sie weg ist. | 🟡 M 1.5h | Erkennbarkeit tunen | – | – | web | Wortliste #65 (Claude) |
| MG-65 | **Brot auf Wolken** | Route Bäckerei → Haus, Wolken mit Wind-Pfeilen verschieben, Regenwolken meiden, 8 Levels. | 🟡 M 1.5h | Level-Design | – | – | web | Wortliste #65 (ChatGPT-Upload) |
| MG-66 | **Wind-Push** | Raster, Ventilatoren platzieren und drehen, Blatt fliegt bis zum Hindernis, 10 Levels. | 🟢 S 1h | – | Ähnlich: Physik-Puzzles | MG-67, MG-44 | web | Wortliste #68 (Claude) |
| MG-67 | **Tee gegen den Wind** | Segelleine per Ziehen trimmen, Wind wechselt, Tee-Pegel schwappt, Strecke schaffen. | 🟢 S 1h | – | – | MG-66, MG-44 | web | Wortliste #68 (ChatGPT-Upload) |
| MG-68 | **Tür-Halter** | Passanten kommen mit unterschiedlichem Tempo, Tür im richtigen Moment öffnen/schliessen, Combo-Punkte. | 🟢 S 1h | – | – | – | web | Wortliste #71 (Claude) |
| MG-69 | **Höfliche Höhle** | Gangnetz, offene Tür blockiert den Nachbargang, Bestellungen in Reihenfolge liefern, 8 Levels. | 🟡 M 1.5h | Level-Design | – | – | web | Wortliste #71 (ChatGPT-Upload) |
| MG-70 | **Falscher Apfel** | Münzen und Früchte, Fälschung hat ein generiertes Detail anders, exakte Summe zahlen, Zeit. | 🟡 M 1.5h | – | Ähnlich: Papers, Please | – | web | Wortliste #74 (Claude + ChatGPT-Upload) |
| MG-71 | **Wichtel-Würfel** | Würfel-Animation, Regel-Ergebnis (links, rechts, tauschen, auspacken), versteckter Gesamt-Timer. | 🟢 S 0.5h | – | Ja: Wichtel-Würfelspiel | MG-20, MG-79 | web | Wortliste #77 (Claude) |
| MG-72 | **Geschenk-Schütteln** | Päckchen schütteln → synthetischer Klang (Glocke, Rassel, Klimpern), passendes zur Vorgabe finden. | 🟢 S 1h | iOS: Motion-Freigabe | – | – | motion | Wortliste #77 (ChatGPT-Upload) |
| MG-73 | **Licht-Spiegel** | Raster, Strahl aus einer Quelle, Spiegel drehen, alle Kristalle treffen, 10 Levels. | 🟢 S 1h | – | Ja: Laser Maze | MG-10, MG-82 | web | Wortliste #80 (Claude + ChatGPT-Upload) |
| MG-74 | **Dankeschön im Dunkeln** | Tisch mit Figuren kurz hell, dann dunkel; Hinweise («sass links von Oma»), Karten zuordnen. | 🟢 S 1h | Hinweise generieren | Ähnlich: Memory | MG-57, MG-60, MG-84, MG-58 | web | Wortliste #80 (ChatGPT-Upload) |
| MG-75 | **Puka** | Farbfelder-Raster, eines leicht anders, Unterschied sinkt pro Level, Zeit, Streak. | 🟢 S 0.5h | – | Ja: Kuku Kube | MG-05, MG-14 | web | Wortliste #83 (Claude) |
| MG-76 | **Bunter Monatscode** | 10 Kalenderfragen aus dem Datum generiert, Antworten färben Pixel, Bild erscheint. | 🟢 S 1h | – | Ähnlich: Malen nach Zahlen | – | web | Wortliste #83 (ChatGPT-Upload) |
| MG-77 | **Vibra-Rätsel** | Vibrationsmuster abspielen, aus 4 Formen/Rhythmen wählen, 10 Runden. | 🟢 S 0.5h | iPhone: keine Vibration → nur Android | – | MG-18 | motion | Wortliste #86 (Claude) |
| MG-78 | **Schwere Träume** | Plattformer, Melodie läuft, bestimmte Töne machen die Figur kurz schwer oder leicht. | 🟡 M 1.5h | Plattformer-Physik | – | MG-02, MG-46, MG-30 | web | Wortliste #86 (ChatGPT-Upload) |
| MG-79 | **Psst!** | Mikro-Schwelle kalibrieren, Timer läuft solange alle still sind, Rekord. | 🟢 S 0.5h | – | – | MG-20, MG-71, LH-09 | mic | Wortliste #89 (Claude + ChatGPT-Upload) |
| MG-80 | **Erzähl-Runde** | Bild-Würfel (Emoji), 30 s pro Person, Handy weitergeben, Runde zählt. | 🟢 S 0.5h | – | Ja: Rory's Story Cubes | MG-27 | web | Wortliste #92 (Claude) |
| MG-81 | **Lebenslied** | Tonfolge hören, auf 4–8 Tasten nachspielen, richtig = nächste Erzählkarte. | 🟢 S 1h | Geschichte schreiben | Ähnlich: Simon | MG-06, MG-24 | web | Wortliste #92 (ChatGPT-Upload) |
| MG-82 | **Luz-Logik** | Schalter und UND/ODER/NICHT-Gatter verbinden, Lampen leuchten lassen, 10 Levels. | 🟡 M 1.5h | Verbindungen ziehen am Handy | Ähnlich: Logik-Schaltungsspiele | MG-10, MG-73 | web | Wortliste #95 (Claude) |
| MG-83 | **Ayni** | Zwei Spieler auf einem Gerät halten gleichzeitig, nur dann geht die Figur vorwärts, Hindernisse. | 🟢 S 1h | – | Ähnlich: Koop-Spiele | MG-04, MG-53 | web | Wortliste #98 (Claude) |
| MG-84 | **Regenfest-Memory** | Fest-Szene «wer hilft wem» 5 s zeigen, dann die Paare unter den Schirmen finden. | 🟢 S 1h | – | Ähnlich: Memory | MG-57, MG-60, MG-74, MG-58 | web | Wortliste #98 (ChatGPT-Upload) |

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
