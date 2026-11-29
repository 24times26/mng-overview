# 🎮 Minigame: Kandidaten für 8 Türen

Alle Minigame-Kandidaten aus zwei Pools, zusammengelegt und von klaren Duplikaten bereinigt:

- [`CANDIDATES.md`](CANDIDATES.md): Brainstorm, gefiltert (Texte auf Englisch)
- [`MERGED-APP-IDEAS.md`](MERGED-APP-IDEAS.md): Ideen aus der Wortliste von Claude und ChatGPT, gefiltert

Alle haben bereits den Filter bestanden: max. 2h Vibe-Coding, kein Single-Prompt-Inline-Ergebnis. **84 Kandidaten, davon werden 8 gewählt.**

Tech: `web` Browser · `api` öffentliche API · `gps` Standort · `cam` Kamera · `mic` Mikrofon · `motion` Sensoren · `ml` Modell im Browser · `phys` Physik · `3d` three.js · `print` druckbar · `llm` optionaler LLM-Call

| ID | App | Idee / MVP | Tech | Herkunft |
|---|---|---|---|---|
| MG-01 | **Gift Drop** | Physics puzzle: get presents down the chimney. MVP: matter.js, 10 hand-made levels | phys | CANDIDATES P02 |
| MG-02 | **Sleigh Run** | One-button endless runner with a seeded daily course. MVP: Canvas runner, local highscore | web | CANDIDATES P03 |
| MG-03 | **Elf Factory** | Idle/incremental toy factory. MVP: Click → upgrades → automation, save state | web | CANDIDATES P04 |
| MG-04 | **Snowball Duel** | Two players, one device: throw when the signal appears, not before. MVP: Split screen, false-start detection | web | CANDIDATES P05 |
| MG-05 | **Odd Emoji** | Spot the one different emoji in a growing grid. MVP: Timer, levels, streak | web | CANDIDATES P06 |
| MG-06 | **Carol Simon / Sonnenkatze** | Simon-Gedächtnisspiel: Töne (Weihnachtslieder oder Miau/Schnurren) nachspielen, bevor die Sonne untergeht. | web | CANDIDATES P07 + Wortliste #5 (ChatGPT-Upload) |
| MG-07 | **Tilt Charades** | Phone on forehead, tilt to score or skip. MVP: DeviceOrientation, word packs, round timer | motion | CANDIDATES P08 |
| MG-08 | **Typing Blizzard** | Type words to melt falling snowflakes. MVP: Word list, speed ramp, WPM | web | CANDIDATES P09 |
| MG-09 | **Stack the Tree** | Stack wobbly ornaments as high as you can. MVP: Physics stacking, height marker | phys | CANDIDATES P10 |
| MG-10 | **Lights Out Tree** | Lights Out puzzle on a tree-shaped graph. MVP: Graph levels, move counter | web | CANDIDATES P11 |
| MG-11 | **Name Maze** | A maze generated from your name; share it and race friends. MVP: Seeded generator, timer, share link | web | CANDIDATES P12 |
| MG-12 | **Ghost Lap** | Top-down racer where you race your own previous lap. MVP: Recorded input replay | web | CANDIDATES P13 |
| MG-13 | **Echo Dark** | Audio-only game: find the bell by stereo sound (headphones). MVP: Panner nodes, black screen, timer | web | CANDIDATES P14 |
| MG-14 | **Mix Match** | Mix paint blobs to hit a target colour. MVP: Subtractive mixing model, score by ΔE | web | CANDIDATES P15 |
| MG-15 | **Life War** | Two players place cells; Conway's Game of Life decides the territory. MVP: Hot-seat placement, 100 generations, count | web | CANDIDATES P16 |
| MG-16 | **Wrap It** | Pack polyominoes onto a gift-box net. MVP: Drag/rotate pieces, 10 levels | web | CANDIDATES P17 |
| MG-17 | **Slingshot Orbit** | Launch a probe through gravity wells to the target. MVP: Simple n-body, aim & power | web | CANDIDATES P18 |
| MG-18 | **Lockpick** | Pick a tumbler lock by sound and vibration. MVP: Hidden sweet spots, haptic feedback | motion | CANDIDATES P19 |
| MG-19 | **Tiny Chess** | 5×5 minichess against a small minimax AI. MVP: Rules, AI depth 3 | web | CANDIDATES P20 |
| MG-20 | **Pass the Bomb** | Party word game with a hidden timer; pass the phone. MVP: Category prompts, random fuse, boom | web | CANDIDATES P21 |
| MG-21 | **Canton Shapes** | Guess the Swiss canton from its outline. MVP: 26 GeoJSON shapes, rounds, score | web | CANDIDATES P23 |
| MG-22 | **Shadow Guess** | Guess the object from its rotating shadow. MVP: three.js silhouettes, multiple choice | 3d | CANDIDATES P24 |
| MG-23 | **Couch Snake** | Up to four snakes on one keyboard or gamepads. MVP: Gamepad API, shared arena | web | CANDIDATES P25 |
| MG-24 | **Rhythm Tap** | Tap along to a generated beat, scored on timing. MVP: WebAudio scheduler, accuracy meter | web | CANDIDATES P26 |
| MG-25 | **Snowman Balance** | Build a snowman that has to stand for five seconds. MVP: Physics balls, wind gusts | phys | CANDIDATES P29 |
| MG-26 | **Hex Claim** | Go-like territory capture on a small hex board, hot-seat. MVP: Hex grid, capture rules, scoring | web | CANDIDATES P30 |
| MG-27 | **Doodle Relay** | Telephone game on one phone: draw, describe, draw.... MVP: Turn flow, canvas, reveal chain | web | CANDIDATES P31 |
| MG-28 | **Fake Artist** | Social deduction drawing game on one device. MVP: Secret word, one-stroke turns, vote | web | CANDIDATES P32 |
| MG-29 | **Sokoban Advent** | 24 tiny Sokoban levels, one unlocks per day. MVP: Grid engine, undo, date lock | web | CANDIDATES P33 |
| MG-30 | **Perro Hop** | Kleiner Hund springt Ast für Ast zu seinem wasi (Haus). Du steuerst die Sprungweite, Äste geben unter seinem Gewicht nach. | web | Wortliste #2 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| MG-31 | **Lach nicht!** | Die Kamera erkennt dein Lächeln, während absurde Katzen-Animationen laufen. Wer zuerst lacht, verliert. | cam, ml | Wortliste #5 (Claude) |
| MG-32 | **Rit'i Shout** | Flappy-Prinzip mit Stimme: je lauter du rufst, desto höher fliegt der Vogel durch den Schneesturm. | mic | Wortliste #8 (Claude) |
| MG-33 | **Schneefenster** | Flocken durch freigewischte Stellen einer beschlagenen Scheibe fangen. Zu lautes Klopfen lässt sie schmelzen. | web, mic | Wortliste #8 (ChatGPT-Upload) |
| MG-34 | **Qori Dark** | Labyrinth im Dunkeln: nur der Taschenlampen-Kegel ist sichtbar, Gold sammeln, bevor die Batterie leer ist. | web | Wortliste #11 (Claude) |
| MG-35 | **Goldschrift am Fluss** | Bei kurzen Lichtblitzen Zeichen an der Wand lesen und das Boot zum passenden Goldsymbol lenken. | web | Wortliste #11 (ChatGPT-Upload) |
| MG-36 | **T'ika Trace** | Die bestellte Blütenform in den Teig nachzeichnen und rechtzeitig aus dem heissen Ofen holen. Score nach Genauigkeit. | web | Wortliste #14 (Claude + ChatGPT-Upload) |
| MG-37 | **Mayu Draw** | Linien zeichnen, damit Wasser und rollende Brötchen vom Berg ins Ziel kommen. Zu enge Kurven landen im Fluss. | phys | Wortliste #17 (Claude + ChatGPT-Upload) |
| MG-38 | **Dünnes Eis** | Eine schwere Figur muss über den See, Schollen brechen nach dem Betreten. Den Weg vorausplanen. | web | Wortliste #20 (Claude) |
| MG-39 | **See aus Stoff** | Schwimmende Stoffstücke mit begrenztem Faden zu einem Weg nähen. Grosse Lücken lassen die Naht reissen. | web | Wortliste #20 (ChatGPT-Upload) |
| MG-40 | **Schatzinsel** | Minesweeper auf einer Insel: graben, Hinweise «warm/kalt». | web | Wortliste #23 (Claude) |
| MG-41 | **Inselpost unter Sand** | Mit wenigen Zügen einen Tunnel graben, damit das Spielzeugauto sein Paket durchbringt. | web | Wortliste #23 (ChatGPT-Upload + Wortliste-Datei) |
| MG-42 | **Chili-Markt** | Chilis ernten, Bestellungen sortieren, Kisten aufs abfahrende Boot laden. Schärfe und Preis ausbalancieren. | web | Wortliste #26 (Claude + ChatGPT-Upload) |
| MG-43 | **Feder** | Die Figur per Wechselwischen zur Feder bringen, dann die Feder mit deinem Atem in der Luft halten. | mic | Wortliste #29 (Claude + ChatGPT-Upload) |
| MG-44 | **Kreuz-Segel** | Segelboot durch Tore steuern, der Wind dreht. Hörmodus: Glocke, Hundegebell und Windrauschen zeigen den Weg. | web | Wortliste #32 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| MG-45 | **Alpaka-Treck** | Eine Alpaka-Herde per Touch über den Bergpass hüten und den Schlüssel finden. | web | Wortliste #35 (Claude) |
| MG-46 | **Fuchs-Post** | Mit dem Brief über Dächer und Turmtreppen rennen, die Abzweigung mit dem passenden Siegel nehmen, bevor der Fuchs dich einholt. | web | Wortliste #38 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| MG-47 | **Tangram-Menschen** | Aus flachen Teilen Menschen-Silhouetten nachbauen, gegen die Zeit. | web | Wortliste #41 (Claude) |
| MG-48 | **Stuhlpuzzle** | Stühle verschieben, bis alle sitzen und die Wege für den Taubenschwarm frei bleiben. | web | Wortliste #41 (ChatGPT-Upload) |
| MG-49 | **Raupen-Reise** | Die Raupe kriecht nur geradeaus: Wege über Blätter planen. | web | Wortliste #44 (Claude) |
| MG-50 | **Krabbelkoffer** | Durch den Tunnel kriechen und das Gepäck durch die Schleuse schieben, bevor sie zugeht. | web | Wortliste #44 (ChatGPT-Upload) |
| MG-51 | **Sink-Floss** | Das Floss mit Freunden beladen, ohne dass es kippt oder sinkt. | phys | Wortliste #47 (Claude) |
| MG-52 | **Die sinkende Treppe** | Zwei Figuren zum Ausgang bringen, benutzte Stufen sinken ab. | web | Wortliste #47 (ChatGPT-Upload) |
| MG-53 | **Geschwister-Duell** | Zwei Spieler, ein Gerät, Lebenspunkte und blitzschnelle Mini-Runden im Wechsel. | web | Wortliste #50 (Claude) |
| MG-54 | **Zwei Flügel nach Hause** | Abwechselnd zwei Geschwister durch Windböen steuern und zusammen nach Hause gleiten. | web | Wortliste #50 (ChatGPT-Upload) |
| MG-55 | **Grimassen-Spiegel** | Die Kamera erkennt Mimik, du musst die verlangte Emotion zeigen, bevor die Zeit abläuft. | cam, ml | Wortliste #53 (Claude) |
| MG-56 | **Mut im Kopf** | Lampen drehen, bis sich Schatten-Monster als harmlose Gegenstände entpuppen. | web | Wortliste #53 (ChatGPT-Upload) |
| MG-57 | **Phantom-Memory** | Gesicht kurz zeigen, dann aus Köpfen, Nasen und Mündern zusammensetzen. | web | Wortliste #56 (Claude) |
| MG-58 | **Vergessene Nase** | Farbige Duftwolken merken und damit den Weg durch den Kopf eines Riesen finden. | web | Wortliste #56 (ChatGPT-Upload) |
| MG-59 | **Rimay Rapid** | Stadt-Land-Fluss per Stimme (Web Speech). | mic | Wortliste #59 (Claude) |
| MG-60 | **Augenblick im Friseursalon** | Eine Frisur einprägen und Schnitt und Farbe wählen, bevor der Spiegel klar wird. | web | Wortliste #59 (ChatGPT-Upload) |
| MG-61 | **Ameisen-Strasse** | Pheromon-Linien zeichnen, damit die Ameisen Futter zum Bau tragen. | web | Wortliste #62 (Claude) |
| MG-62 | **Mondbiss** | Den Mondmund entlang der Umlaufbahn führen und passende Silben fangen, Fehler ändern die Schwerkraft. | web | Wortliste #62 (ChatGPT-Upload) |
| MG-63 | **Sternen-Putz** | Den Himmel aufräumen: verstreute Sterne gegen die Zeit in die richtigen Sternbilder sortieren. | web | Wortliste #62 (Wortliste-Datei) |
| MG-64 | **Wolken-Formen** | In zufälligen Noise-Wolken die gesuchte Form finden, bevor sie weiterzieht. | web | Wortliste #65 (Claude) |
| MG-65 | **Brot auf Wolken** | Lieferstrecke planen und Wolken im Wind verschieben, damit das Brot trocken ankommt. | web | Wortliste #65 (ChatGPT-Upload) |
| MG-66 | **Wind-Push** | Ventilatoren verschieben, damit der Wind das Blatt ins Ziel pustet. | web | Wortliste #68 (Claude) |
| MG-67 | **Tee gegen den Wind** | Das Segel des Teeboots über eine Leine trimmen, bei zu viel Zug schwappt die Tasse über. | web | Wortliste #68 (ChatGPT-Upload) |
| MG-68 | **Tür-Halter** | Die Tür im richtigen Moment für Passanten öffnen und schliessen. | web | Wortliste #71 (Claude) |
| MG-69 | **Höfliche Höhle** | Bestellungen liefern, jede offene Erdtür blockiert einen Nachbargang. | web | Wortliste #71 (ChatGPT-Upload) |
| MG-70 | **Falscher Apfel** | Am Apfelstand mit der exakten Summe zahlen, gefälschte Münzen und Früchte erkennen. | web | Wortliste #74 (Claude + ChatGPT-Upload) |
| MG-71 | **Wichtel-Würfel** | Wichtel-Partyspiel mit Würfelregeln und versteckter Rundenzeit. | web | Wortliste #77 (Claude) |
| MG-72 | **Geschenk-Schütteln** | Ähnliche Päckchen schütteln und das Geschenk am Geräusch erkennen. | motion | Wortliste #77 (ChatGPT-Upload) |
| MG-73 | **Licht-Spiegel** | Spiegel drehen, um Licht auf Kristalle oder Werkbänke am laufenden Förderband zu lenken. | web | Wortliste #80 (Claude + ChatGPT-Upload) |
| MG-74 | **Dankeschön im Dunkeln** | Sitzplätze am Abendtisch merken und jeder Figur das passende Kärtchen reichen. | web | Wortliste #80 (ChatGPT-Upload) |
| MG-75 | **Puka** | Welches Farbfeld ist anders? Die Unterschiede werden immer feiner. | web | Wortliste #83 (Claude) |
| MG-76 | **Bunter Monatscode** | Kalenderfragen lösen, die Antworten färben Felder, bis eine Figur erscheint. | web | Wortliste #83 (ChatGPT-Upload) |
| MG-77 | **Vibra-Rätsel** | Vibrationsmuster fühlen und die Form erraten. | motion | Wortliste #86 (Claude) |
| MG-78 | **Schwere Träume** | Plattformer: jeder Ton des Lieds verändert kurz das Gewicht der Figur. | web | Wortliste #86 (ChatGPT-Upload) |
| MG-79 | **Psst!** | Party-Runde: Antwortkarten still über den Tisch schieben, das Mikro hört zu, wer Lärm macht, verliert. | mic | Wortliste #89 (Claude + ChatGPT-Upload) |
| MG-80 | **Erzähl-Runde** | Handy weitergeben: jeder erzählt einen Satz zu einem gewürfelten Bild, mit Timer. | web | Wortliste #92 (Claude) |
| MG-81 | **Lebenslied** | Erkannte Tonfolgen schalten die nächste Erzählkarte frei. | web | Wortliste #92 (ChatGPT-Upload) |
| MG-82 | **Luz-Logik** | Schaltkreis-Rätsel: Gatter verbinden, bis alle Lampen leuchten. | web | Wortliste #95 (Claude) |
| MG-83 | **Ayni** | Koop für zwei auf einem Gerät: es geht nur gemeinsam weiter. | web | Wortliste #98 (Claude) |
| MG-84 | **Regenfest-Memory** | Merken, wer wem geholfen hat, und die Figuren unter den Schirmen wiederfinden. | web | Wortliste #98 (ChatGPT-Upload) |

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
