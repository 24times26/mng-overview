# Kombiniertes Ranking: Claude + Upload + GLM

Drei unabhängige Hot-or-not-Simulationen mit je 50 synthetischen Personas, gleicher Ablauf (1200 Paare pro Persona und Kategorie, 5 Seeds, gleiche Gewichte), aber eigene Personas und eigene Grundwerte:

- **Claude**: [`RANKING.md`](RANKING.md), Code in `sim/`
- **Upload**: per Chat geliefertes Ergebnis, [`sim/external/upload-ranking.csv`](sim/external/upload-ranking.csv)
- **GLM**: [`sim/glm/`](sim/glm/)

**Kombination**: Pro Quelle und Kategorie wird nach Siegquote sortiert. Der kombinierte Wert ist der Mittelwert der drei Perzentil-Ränge (alle Quellen gleich gewichtet). Ich nehme die Siegquote statt Elo, weil sie bei zufälligen Paaren nicht von der Reihenfolge abhängt; bei GLM ist das wichtig (siehe unten).

## Wie einig sind sich die Modelle?

Rangkorrelation (Spearman, 1 = gleiche Reihenfolge, 0 = kein Zusammenhang):

| Kategorie | Claude–Upload | Claude–GLM | Upload–GLM |
|---|---:|---:|---:|
| 🧭 Lifehelp | 0.24 | 0.15 | 0.18 |
| 🎮 Minigame | 0.07 | 0.18 | 0.12 |
| 🎨 Art | 0.11 | 0.20 | 0.26 |

**Die Modelle sind sich kaum einig.** Die Ergebnisse hängen fast vollständig an den Grundwerten, die jedes Modell den Ideen gibt, nicht an den Personas oder der Simulation. Der Mittelwert dämpft die Ausreisser einzelner Modelle, ersetzt aber keinen Test mit echten Menschen.

## Auffälligkeiten bei GLM

- **Alter**: Im Code wird pro Altersgruppe nur einmal gewürfelt (`[rng.randint(9,15)]*7` usw.). Alle 50 Personas sind deshalb 11, 18, 42 oder 51 Jahre alt.
- **Elo**: Jede Persona macht ihre 1200 Vergleiche am Stück. Mit K = 16 bestimmen die zuletzt simulierten Personas das Elo. Elo und Siegquote passen bei Lifehelp kaum zusammen (Rangkorrelation 0.41, bei Claude und Upload 0.99). Darum zählt hier die Siegquote.
- **Dimensionen**: Die Siegquoten pro Dimension sind bei GLM anders definiert (Anteil der Siege, bei denen diese Dimension am meisten beitrug) und deshalb nicht vergleichbar.

## 🧭 Lifehelp: Top 16 kombiniert

| Rang | ID | App | Score | Claude | Upload | GLM | Veränderung |
|---:|---|---|---:|---:|---:|---:|---|
| 1 | LH-21 | **Müde-Koch** | 0.92 | 7 | 3 | 7 | ▲ 7 (vorher 8) |
| 2 | LH-35 | **Familien-Höhenmeter** | 0.84 | 3 | 24 | 2 | = gleich |
| 3 | LH-01 | **Leave Now** | 0.82 | 2 | 5 | 26 | = gleich |
| 4 | LH-26 | **Trocken-Fenster** | 0.78 | 1 | 1 | 37 | ▼ 3 (vorher 1) |
| 5 | LH-22 | **Putz-Pegel** | 0.78 | 10 | 8 | 22 | ▲ 4 (vorher 9) |
| 6 | LH-52 | **Aufräum-Song** | 0.75 | 8 | 33 | 4 | ▲ 1 (vorher 7) |
| 7 | LH-15 | **Runde ums Haus** | 0.71 | 19 | 4 | 28 | 🆕 neu |
| 8 | LH-28 | **Lama-Bettzeit** | 0.70 | 11 | 36 | 6 | ▲ 6 (vorher 14) |
| 9 | LH-46 | **Brunnen-Finder** | 0.69 | 9 | 6 | 39 | ▲ 3 (vorher 12) |
| 10 | LH-11 | **Habit Chain** | 0.68 | 17 | 9 | 30 | 🆕 neu |
| 11 | LH-34 | **Dehn-Pause** | 0.67 | 12 | 37 | 9 | = gleich |
| 12 | LH-27 | **Angelnotizen** | 0.67 | 34 | 13 | 11 | 🆕 neu |
| 13 | LH-16 | **Inti Gassi** | 0.66 | 23 | 20 | 16 | 🆕 neu |
| 14 | LH-04 | **Token Bank** | 0.65 | 13 | 42 | 5 | ▲ 2 (vorher 16) |
| 15 | LH-58 | **Licht-Konto** | 0.65 | 4 | 21 | 36 | ▼ 11 (vorher 4) |
| 16 | LH-14 | **Runa Run** | 0.64 | 5 | 34 | 24 | ▼ 11 (vorher 5) |

**Neu in der Top 16**: Runde ums Haus, Habit Chain, Angelnotizen, Inti Gassi.
**Rausgefallen**: Gift Ledger (jetzt #19), Meeting Meter (jetzt #45), Leise-Morgen (jetzt #40), Zahn-Quadrant (jetzt #26).
**In allen drei Top 16**: Müde-Koch.
**In zwei von drei Top 16**: Familien-Höhenmeter, Leave Now, Trocken-Fenster, Putz-Pegel, Aufräum-Song, Lama-Bettzeit, Brunnen-Finder, Dehn-Pause, Angelnotizen, Token Bank.

Am umstrittensten: Welpen-Takt (Ränge 50, 18, 1), Wehen-Timer (Ränge 53, 56, 13), Slow Bite (Ränge 43, 54, 12).

<details><summary>Ganzes kombiniertes Ranking</summary>

| Rang | ID | App | Score | Claude | Upload | GLM |
|---:|---|---|---:|---:|---:|---:|
| 1 | LH-21 | Müde-Koch | 0.92 | 7 | 3 | 7 |
| 2 | LH-35 | Familien-Höhenmeter | 0.84 | 3 | 24 | 2 |
| 3 | LH-01 | Leave Now | 0.82 | 2 | 5 | 26 |
| 4 | LH-26 | Trocken-Fenster | 0.78 | 1 | 1 | 37 |
| 5 | LH-22 | Putz-Pegel | 0.78 | 10 | 8 | 22 |
| 6 | LH-52 | Aufräum-Song | 0.75 | 8 | 33 | 4 |
| 7 | LH-15 | Runde ums Haus | 0.71 | 19 | 4 | 28 |
| 8 | LH-28 | Lama-Bettzeit | 0.70 | 11 | 36 | 6 |
| 9 | LH-46 | Brunnen-Finder | 0.69 | 9 | 6 | 39 |
| 10 | LH-11 | Habit Chain | 0.68 | 17 | 9 | 30 |
| 11 | LH-34 | Dehn-Pause | 0.67 | 12 | 37 | 9 |
| 12 | LH-27 | Angelnotizen | 0.67 | 34 | 13 | 11 |
| 13 | LH-16 | Inti Gassi | 0.66 | 23 | 20 | 16 |
| 14 | LH-04 | Token Bank | 0.65 | 13 | 42 | 5 |
| 15 | LH-58 | Licht-Konto | 0.65 | 4 | 21 | 36 |
| 16 | LH-14 | Runa Run | 0.64 | 5 | 34 | 24 |
| 17 | LH-30 | Lese-Wand | 0.64 | 32 | 17 | 14 |
| 18 | LH-44 | Pause unterm Himmel | 0.62 | 35 | 7 | 23 |
| 19 | LH-02 | Gift Ledger | 0.62 | 6 | 15 | 45 |
| 20 | LH-38 | Sorgen-Box | 0.61 | 16 | 31 | 21 |
| 21 | LH-56 | Fair-Teilen | 0.60 | 22 | 39 | 8 |
| 22 | LH-57 | Urlaubs-Check | 0.60 | 37 | 12 | 20 |
| 23 | LH-17 | Welpen-Takt | 0.60 | 50 | 18 | 1 |
| 24 | LH-29 | Kletterbuch | 0.59 | 36 | 10 | 25 |
| 25 | LH-06 | Leftover Countdown | 0.58 | 28 | 11 | 33 |
| 26 | LH-40 | Zahn-Quadrant | 0.57 | 18 | 46 | 10 |
| 27 | LH-45 | Krank-Log | 0.56 | 33 | 40 | 3 |
| 28 | LH-55 | Tandem-Timer | 0.56 | 45 | 16 | 15 |
| 29 | LH-20 | Frost-Garten | 0.53 | 31 | 14 | 35 |
| 30 | LH-43 | Wo ist…? | 0.52 | 38 | 2 | 42 |
| 31 | LH-33 | Nachtfoto-Notizbuch | 0.50 | 49 | 19 | 17 |
| 32 | LH-31 | Fahrtenbuch | 0.48 | 48 | 22 | 19 |
| 33 | LH-25 | Giess-Runde | 0.46 | 42 | 32 | 18 |
| 34 | LH-51 | Wort der Woche | 0.45 | 21 | 28 | 44 |
| 35 | LH-48 | Obst fürs Znüni | 0.43 | 30 | 35 | 32 |
| 36 | LH-10 | Plant Pal | 0.42 | 27 | 41 | 31 |
| 37 | LH-03 | Kid Clock | 0.41 | 25 | 27 | 49 |
| 38 | LH-53 | Rede-Uhr | 0.40 | 24 | 38 | 40 |
| 39 | LH-12 | Energy Curve | 0.38 | 29 | 30 | 46 |
| 40 | LH-50 | Leise-Morgen | 0.37 | 15 | 49 | 43 |
| 41 | LH-18 | Slow Bite | 0.36 | 43 | 54 | 12 |
| 42 | LH-47 | Leih-Liste | 0.33 | 47 | 25 | 41 |
| 43 | LH-49 | Zeitkonto | 0.33 | 46 | 29 | 38 |
| 44 | LH-41 | Zahnarzt-Fragen | 0.33 | 56 | 23 | 34 |
| 45 | LH-05 | Meeting Meter | 0.33 | 14 | 53 | 47 |
| 46 | LH-19 | Traum-Stein | 0.29 | 41 | 52 | 27 |
| 47 | LH-36 | Wehen-Timer | 0.28 | 53 | 56 | 13 |
| 48 | LH-42 | Inti Wecker | 0.26 | 20 | 51 | 54 |
| 49 | LH-37 | Trauer-Raum | 0.24 | 55 | 45 | 29 |
| 50 | LH-07 | Box Breath / Mut-Atem | 0.23 | 26 | 48 | 56 |
| 51 | LH-54 | Fragezettel | 0.22 | 54 | 26 | 51 |
| 52 | LH-09 | Noise Light | 0.17 | 44 | 43 | 53 |
| 53 | LH-32 | Steh auf | 0.16 | 39 | 50 | 52 |
| 54 | LH-39 | Ohr für später | 0.15 | 52 | 44 | 48 |
| 55 | LH-24 | Reihenzähler | 0.12 | 51 | 47 | 50 |
| 56 | LH-23 | Rinri | 0.11 | 40 | 55 | 55 |

</details>

## 🎮 Minigame: Top 16 kombiniert

| Rang | ID | App | Score | Claude | Upload | GLM | Veränderung |
|---:|---|---|---:|---:|---:|---:|---|
| 1 | MG-27 | **Doodle Relay** | 0.95 | 2 | 3 | 11 | ▲ 1 (vorher 2) |
| 2 | MG-53 | **Geschwister-Duell** | 0.92 | 19 | 1 | 2 | 🆕 neu |
| 3 | MG-28 | **Fake Artist** | 0.85 | 7 | 2 | 29 | ▲ 3 (vorher 6) |
| 4 | MG-42 | **Chili-Markt** | 0.80 | 20 | 7 | 23 | 🆕 neu |
| 5 | MG-55 | **Grimassen-Spiegel** | 0.76 | 29 | 6 | 25 | 🆕 neu |
| 6 | MG-24 | **Rhythm Tap** | 0.76 | 12 | 10 | 39 | ▲ 9 (vorher 15) |
| 7 | MG-12 | **Ghost Lap** | 0.76 | 32 | 12 | 17 | 🆕 neu |
| 8 | MG-02 | **Sleigh Run** | 0.73 | 6 | 57 | 4 | ▼ 1 (vorher 7) |
| 9 | MG-09 | **Stack the Tree** | 0.73 | 8 | 53 | 6 | = gleich |
| 10 | MG-65 | **Brot auf Wolken** | 0.71 | 42 | 19 | 10 | 🆕 neu |
| 11 | MG-31 | **Lach nicht!** | 0.71 | 1 | 8 | 62 | ▼ 8 (vorher 3) |
| 12 | MG-45 | **Alpaka-Treck** | 0.69 | 25 | 29 | 22 | 🆕 neu |
| 13 | MG-46 | **Fuchs-Post** | 0.68 | 26 | 51 | 3 | 🆕 neu |
| 14 | MG-17 | **Slingshot Orbit** | 0.67 | 23 | 4 | 54 | 🆕 neu |
| 15 | MG-11 | **Name Maze** | 0.66 | 30 | 47 | 7 | 🆕 neu |
| 16 | MG-49 | **Raupen-Reise** | 0.66 | 31 | 25 | 28 | 🆕 neu |

**Neu in der Top 16**: Geschwister-Duell, Chili-Markt, Grimassen-Spiegel, Ghost Lap, Brot auf Wolken, Alpaka-Treck, Fuchs-Post, Slingshot Orbit, Name Maze, Raupen-Reise.
**Rausgefallen**: Pass the Bomb (jetzt #36), Wichtel-Würfel (jetzt #25), Tilt Charades (jetzt #17), Elf Factory (jetzt #50), Snowman Balance (jetzt #44), Snowball Duel (jetzt #41), Typing Blizzard (jetzt #66), Sokoban Advent (jetzt #31), Erzähl-Runde (jetzt #54), Luz-Logik (jetzt #19).
**In allen drei Top 16**: Doodle Relay.
**In zwei von drei Top 16**: Geschwister-Duell, Fake Artist, Rhythm Tap, Sleigh Run, Stack the Tree, Lach nicht!.

Am umstrittensten: Wichtel-Würfel (Ränge 4, 71, 20), Couch Snake (Ränge 36, 74, 8), Elf Factory (Ränge 9, 45, 75).

<details><summary>Ganzes kombiniertes Ranking</summary>

| Rang | ID | App | Score | Claude | Upload | GLM |
|---:|---|---|---:|---:|---:|---:|
| 1 | MG-27 | Doodle Relay | 0.95 | 2 | 3 | 11 |
| 2 | MG-53 | Geschwister-Duell | 0.92 | 19 | 1 | 2 |
| 3 | MG-28 | Fake Artist | 0.85 | 7 | 2 | 29 |
| 4 | MG-42 | Chili-Markt | 0.80 | 20 | 7 | 23 |
| 5 | MG-55 | Grimassen-Spiegel | 0.76 | 29 | 6 | 25 |
| 6 | MG-24 | Rhythm Tap | 0.76 | 12 | 10 | 39 |
| 7 | MG-12 | Ghost Lap | 0.76 | 32 | 12 | 17 |
| 8 | MG-02 | Sleigh Run | 0.73 | 6 | 57 | 4 |
| 9 | MG-09 | Stack the Tree | 0.73 | 8 | 53 | 6 |
| 10 | MG-65 | Brot auf Wolken | 0.71 | 42 | 19 | 10 |
| 11 | MG-31 | Lach nicht! | 0.71 | 1 | 8 | 62 |
| 12 | MG-45 | Alpaka-Treck | 0.69 | 25 | 29 | 22 |
| 13 | MG-46 | Fuchs-Post | 0.68 | 26 | 51 | 3 |
| 14 | MG-17 | Slingshot Orbit | 0.67 | 23 | 4 | 54 |
| 15 | MG-11 | Name Maze | 0.66 | 30 | 47 | 7 |
| 16 | MG-49 | Raupen-Reise | 0.66 | 31 | 25 | 28 |
| 17 | MG-07 | Tilt Charades | 0.65 | 5 | 66 | 14 |
| 18 | MG-61 | Ameisen-Strasse | 0.65 | 54 | 5 | 27 |
| 19 | MG-82 | Luz-Logik | 0.64 | 17 | 13 | 58 |
| 20 | MG-30 | Perro Hop | 0.64 | 24 | 63 | 1 |
| 21 | MG-78 | Schwere Träume | 0.63 | 46 | 9 | 35 |
| 22 | MG-21 | Canton Shapes | 0.63 | 34 | 33 | 24 |
| 23 | MG-51 | Sink-Floss | 0.62 | 37 | 37 | 18 |
| 24 | MG-70 | Falscher Apfel | 0.62 | 38 | 17 | 37 |
| 25 | MG-71 | Wichtel-Würfel | 0.61 | 4 | 71 | 20 |
| 26 | MG-34 | Qori Dark | 0.60 | 47 | 46 | 5 |
| 27 | MG-41 | Inselpost unter Sand | 0.59 | 52 | 18 | 30 |
| 28 | MG-54 | Zwei Flügel nach Hause | 0.59 | 53 | 28 | 19 |
| 29 | MG-52 | Die sinkende Treppe | 0.56 | 50 | 14 | 44 |
| 30 | MG-62 | Mondbiss | 0.56 | 66 | 26 | 16 |
| 31 | MG-29 | Sokoban Advent | 0.55 | 13 | 31 | 65 |
| 32 | MG-83 | Ayni | 0.55 | 27 | 16 | 66 |
| 33 | MG-79 | Psst! | 0.55 | 15 | 80 | 15 |
| 34 | MG-40 | Schatzinsel | 0.54 | 51 | 24 | 36 |
| 35 | MG-66 | Wind-Push | 0.53 | 43 | 22 | 50 |
| 36 | MG-20 | Pass the Bomb | 0.52 | 3 | 58 | 56 |
| 37 | MG-16 | Wrap It | 0.52 | 33 | 43 | 41 |
| 38 | MG-23 | Couch Snake | 0.51 | 36 | 74 | 8 |
| 39 | MG-06 | Carol Simon / Sonnenkatze | 0.51 | 48 | 62 | 9 |
| 40 | MG-44 | Kreuz-Segel | 0.50 | 35 | 27 | 60 |
| 41 | MG-04 | Snowball Duel | 0.49 | 11 | 49 | 63 |
| 42 | MG-32 | Rit'i Shout | 0.49 | 22 | 75 | 26 |
| 43 | MG-26 | Hex Claim | 0.49 | 72 | 11 | 40 |
| 44 | MG-25 | Snowman Balance | 0.49 | 10 | 68 | 46 |
| 45 | MG-33 | Schneefenster | 0.49 | 28 | 32 | 64 |
| 46 | MG-81 | Lebenslied | 0.49 | 62 | 41 | 21 |
| 47 | MG-67 | Tee gegen den Wind | 0.49 | 67 | 15 | 42 |
| 48 | MG-69 | Höfliche Höhle | 0.49 | 59 | 34 | 32 |
| 49 | MG-68 | Tür-Halter | 0.48 | 21 | 48 | 57 |
| 50 | MG-03 | Elf Factory | 0.47 | 9 | 45 | 75 |
| 51 | MG-73 | Licht-Spiegel | 0.46 | 44 | 56 | 31 |
| 52 | MG-57 | Phantom-Memory | 0.44 | 65 | 38 | 33 |
| 53 | MG-48 | Stuhlpuzzle | 0.43 | 58 | 36 | 43 |
| 54 | MG-80 | Erzähl-Runde | 0.43 | 14 | 52 | 71 |
| 55 | MG-84 | Regenfest-Memory | 0.43 | 78 | 21 | 38 |
| 56 | MG-14 | Mix Match | 0.43 | 40 | 40 | 59 |
| 57 | MG-15 | Life War | 0.42 | 49 | 44 | 47 |
| 58 | MG-63 | Sternen-Putz | 0.40 | 56 | 77 | 12 |
| 59 | MG-59 | Rimay Rapid | 0.40 | 18 | 61 | 67 |
| 60 | MG-35 | Goldschrift am Fluss | 0.38 | 68 | 30 | 51 |
| 61 | MG-64 | Wolken-Formen | 0.37 | 69 | 35 | 48 |
| 62 | MG-36 | T'ika Trace | 0.36 | 63 | 78 | 13 |
| 63 | MG-74 | Dankeschön im Dunkeln | 0.35 | 80 | 23 | 53 |
| 64 | MG-13 | Echo Dark | 0.33 | 45 | 55 | 61 |
| 65 | MG-76 | Bunter Monatscode | 0.33 | 70 | 39 | 52 |
| 66 | MG-08 | Typing Blizzard | 0.33 | 16 | 69 | 77 |
| 67 | MG-38 | Dünnes Eis | 0.29 | 39 | 59 | 73 |
| 68 | MG-10 | Lights Out Tree | 0.29 | 41 | 60 | 70 |
| 69 | MG-19 | Tiny Chess | 0.28 | 73 | 20 | 80 |
| 70 | MG-39 | See aus Stoff | 0.28 | 76 | 42 | 55 |
| 71 | MG-60 | Augenblick im Friseursalon | 0.28 | 75 | 65 | 34 |
| 72 | MG-58 | Vergessene Nase | 0.26 | 79 | 50 | 49 |
| 73 | MG-47 | Tangram-Menschen | 0.23 | 60 | 54 | 72 |
| 74 | MG-50 | Krabbelkoffer | 0.23 | 74 | 67 | 45 |
| 75 | MG-43 | Feder | 0.16 | 64 | 70 | 69 |
| 76 | MG-72 | Geschenk-Schütteln | 0.15 | 55 | 76 | 74 |
| 77 | MG-05 | Odd Emoji | 0.14 | 57 | 73 | 76 |
| 78 | MG-75 | Puka | 0.12 | 61 | 72 | 78 |
| 79 | MG-18 | Lockpick | 0.11 | 71 | 64 | 79 |
| 80 | MG-77 | Vibra-Rätsel | 0.07 | 77 | 79 | 68 |

</details>

## 🎨 Art: Top 16 kombiniert

| Rang | ID | App | Score | Claude | Upload | GLM | Veränderung |
|---:|---|---|---:|---:|---:|---:|---|
| 1 | AR-02 | **Music Box** | 0.90 | 1 | 11 | 6 | = gleich |
| 2 | AR-38 | **Challwa** | 0.90 | 10 | 8 | 1 | ▲ 8 (vorher 10) |
| 3 | AR-16 | **Fireworks Composer** | 0.82 | 5 | 1 | 25 | ▲ 2 (vorher 5) |
| 4 | AR-57 | **Verwechsel-Porträt** | 0.79 | 19 | 12 | 4 | 🆕 neu |
| 5 | AR-22 | **Yaku Song** | 0.76 | 15 | 23 | 2 | ▲ 11 (vorher 16) |
| 6 | AR-01 | **Voice Aurora** | 0.75 | 4 | 19 | 19 | ▼ 2 (vorher 4) |
| 7 | AR-54 | **Frost-Worte** | 0.74 | 14 | 18 | 11 | ▲ 7 (vorher 14) |
| 8 | AR-53 | **Gedanken-Netz** | 0.73 | 21 | 2 | 21 | 🆕 neu |
| 9 | AR-41 | **Stammbaum-Garten** | 0.72 | 17 | 5 | 24 | 🆕 neu |
| 10 | AR-13 | **Odd Clocks** | 0.70 | 6 | 33 | 10 | ▼ 3 (vorher 7) |
| 11 | AR-31 | **Sonqo Train** | 0.67 | 33 | 3 | 18 | 🆕 neu |
| 12 | AR-20 | **Snow Globe** | 0.65 | 2 | 32 | 23 | ▼ 10 (vorher 2) |
| 13 | AR-24 | **Ninan** | 0.65 | 3 | 45 | 9 | ▼ 10 (vorher 3) |
| 14 | AR-35 | **Fenster-Katze** | 0.64 | 12 | 41 | 5 | ▼ 1 (vorher 13) |
| 15 | AR-03 | **Line Score / Herz-Linien** | 0.64 | 16 | 29 | 13 | = gleich |
| 16 | AR-50 | **Blubber** | 0.62 | 38 | 16 | 7 | 🆕 neu |

**Neu in der Top 16**: Verwechsel-Porträt, Gedanken-Netz, Stammbaum-Garten, Sonqo Train, Blubber.
**Rausgefallen**: Kerzen-Tag (jetzt #37), Paper Layers (jetzt #26), Schritt-Bild (jetzt #21), Glühwürmchen-Nacht (jetzt #28), Window City (jetzt #38).
**In allen drei Top 16**: Music Box, Challwa.
**In zwei von drei Top 16**: Fireworks Composer, Verwechsel-Porträt, Yaku Song, Frost-Worte, Odd Clocks, Ninan, Fenster-Katze, Line Score / Herz-Linien, Blubber.

Am umstrittensten: Qucha (Ränge 31, 50, 3), Ninan (Ränge 3, 45, 9), Sternenregister (Ränge 44, 4, 28).

<details><summary>Ganzes kombiniertes Ranking</summary>

| Rang | ID | App | Score | Claude | Upload | GLM |
|---:|---|---|---:|---:|---:|---:|
| 1 | AR-02 | Music Box | 0.90 | 1 | 11 | 6 |
| 2 | AR-38 | Challwa | 0.90 | 10 | 8 | 1 |
| 3 | AR-16 | Fireworks Composer | 0.82 | 5 | 1 | 25 |
| 4 | AR-57 | Verwechsel-Porträt | 0.79 | 19 | 12 | 4 |
| 5 | AR-22 | Yaku Song | 0.76 | 15 | 23 | 2 |
| 6 | AR-01 | Voice Aurora | 0.75 | 4 | 19 | 19 |
| 7 | AR-54 | Frost-Worte | 0.74 | 14 | 18 | 11 |
| 8 | AR-53 | Gedanken-Netz | 0.73 | 21 | 2 | 21 |
| 9 | AR-41 | Stammbaum-Garten | 0.72 | 17 | 5 | 24 |
| 10 | AR-13 | Odd Clocks | 0.70 | 6 | 33 | 10 |
| 11 | AR-31 | Sonqo Train | 0.67 | 33 | 3 | 18 |
| 12 | AR-20 | Snow Globe | 0.65 | 2 | 32 | 23 |
| 13 | AR-24 | Ninan | 0.65 | 3 | 45 | 9 |
| 14 | AR-35 | Fenster-Katze | 0.64 | 12 | 41 | 5 |
| 15 | AR-03 | Line Score / Herz-Linien | 0.64 | 16 | 29 | 13 |
| 16 | AR-50 | Blubber | 0.62 | 38 | 16 | 7 |
| 17 | AR-08 | Physics Type | 0.61 | 22 | 24 | 16 |
| 18 | AR-56 | Traum-Lied | 0.61 | 37 | 17 | 8 |
| 19 | AR-26 | Allpa Script | 0.61 | 39 | 9 | 15 |
| 20 | AR-58 | Pachamama | 0.58 | 32 | 6 | 29 |
| 21 | AR-37 | Schritt-Bild | 0.57 | 9 | 20 | 40 |
| 22 | AR-19 | Particle Greeting | 0.57 | 23 | 14 | 32 |
| 23 | AR-23 | Puste-Mond | 0.54 | 26 | 25 | 22 |
| 24 | AR-55 | Frage als Geschenk | 0.54 | 27 | 10 | 36 |
| 25 | AR-30 | Strick-Meer | 0.54 | 28 | 15 | 31 |
| 26 | AR-09 | Paper Layers | 0.53 | 7 | 34 | 34 |
| 27 | AR-46 | Sternenregister | 0.52 | 44 | 4 | 28 |
| 28 | AR-51 | Glühwürmchen-Nacht | 0.50 | 11 | 21 | 47 |
| 29 | AR-28 | Qucha | 0.47 | 31 | 50 | 3 |
| 30 | AR-32 | Pfadjäger | 0.45 | 42 | 7 | 38 |
| 31 | AR-43 | Wut-Auge | 0.44 | 20 | 26 | 43 |
| 32 | AR-33 | Spurenbuch | 0.42 | 40 | 38 | 14 |
| 33 | AR-47 | Regen-Glas | 0.41 | 46 | 30 | 17 |
| 34 | AR-49 | Feuer zum Abschied | 0.41 | 50 | 13 | 30 |
| 35 | AR-11 | Cymatics | 0.41 | 18 | 27 | 49 |
| 36 | AR-45 | Hand spricht | 0.41 | 52 | 22 | 20 |
| 37 | AR-48 | Kerzen-Tag | 0.37 | 8 | 47 | 44 |
| 38 | AR-06 | Window City | 0.36 | 13 | 49 | 39 |
| 39 | AR-34 | Tiefsee | 0.35 | 30 | 31 | 42 |
| 40 | AR-17 | Breathing Mandala | 0.34 | 35 | 42 | 27 |
| 41 | AR-44 | Vergessen-Wand | 0.32 | 49 | 46 | 12 |
| 42 | AR-21 | Winter Drone | 0.30 | 25 | 44 | 41 |
| 43 | AR-40 | Krumme Strasse | 0.29 | 47 | 28 | 37 |
| 44 | AR-04 | ASCII Mirror | 0.27 | 29 | 39 | 46 |
| 45 | AR-05 | Kaleido Cam | 0.26 | 34 | 37 | 45 |
| 46 | AR-42 | Glücks-Zellen | 0.25 | 41 | 43 | 33 |
| 47 | AR-07 | L-Forest | 0.24 | 24 | 48 | 48 |
| 48 | AR-52 | Farb-Stunde | 0.24 | 43 | 51 | 26 |
| 49 | AR-39 | Fall-Stunde | 0.22 | 48 | 40 | 35 |
| 50 | AR-25 | Sieben Türen | 0.22 | 36 | 36 | 51 |
| 51 | AR-36 | Seismo-Stift | 0.13 | 51 | 35 | 50 |
| 52 | AR-12 | Metaball Lamp | 0.05 | 45 | 52 | 52 |

</details>

## Reproduzieren

```sh
python3 sim/combine.py           # Übersicht in der Konsole
python3 sim/combined_report.py   # schreibt RANKING-KOMBINIERT.md und SHORTLIST.md
```
