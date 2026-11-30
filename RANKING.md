# Ranking: Hot-or-not mit 50 Personas

**Achtung: Das ist eine Simulation, keine Nutzerbefragung.** Die 50 Personas und die Grundwerte jeder Idee sind Annahmen von Claude. Das Ranking zeigt, was aus diesen Annahmen folgt, und hilft beim Sortieren. Bevor ihr euch festlegt, lohnt sich ein kurzer Test mit echten Leuten (Familie, Team).

## Methode

- **Personas**: 50 synthetische Personen aus der Schweiz, 9 bis 65 Jahre, aus 21 Kantonen, 27 mit iPhone und 23 mit Android. Details in [`PERSONAS.md`](PERSONAS.md).
- **Vergleiche**: Pro Persona und Kategorie 1200 zufällige Paare («Welche ist hotter?»)' also 60'000 Vergleiche pro Kategorie und Durchlauf. Das Ganze lief 5× mit verschiedenen Zufalls-Seeds' insgesamt 900'000 Vergleiche.
- **Bewertung pro Vergleich**: Jede Persona bewertet beide Ideen in fünf Dimensionen: Spass, Nützlich, Kommt wieder, Würde nutzen und Erster Eindruck. Grundlage sind die Grundwerte der Idee (1–5), wie gut die Idee zu den Interessen und zur Lebenssituation passt, Hürden (iPhone-Sensorfreigabe, keine Vibration, Kamera/Mikro bei Älteren, Desktop-only), ein Abzug beim ersten Eindruck, wenn es die App schon gibt, und Zufallsrauschen.
- **Hotter-Entscheid**: gewichtete Summe der fünf Dimensionen, je nach Kategorie anders gewichtet (siehe unten). Der Gewinner bekommt Elo-Punkte (Start 1500, K = 16).
- **Rang** = mittleres Elo über 5 Durchläufe. «Spannweite» zeigt den besten und schlechtesten Rang über die Durchläufe: je enger, desto stabiler. Die Dimensions-Spalten zeigen, wie oft die Idee in dieser Dimension gewonnen hat.

| Gewichtung | Spass | Nützlich | Kommt wieder | Würde nutzen | Erster Eindruck |
|---|---|---|---|---|---|
| 🧭 Lifehelp | 15% | 30% | 20% | 25% | 10% |
| 🎮 Minigame | 35% | 5% | 25% | 15% | 20% |
| 🎨 Art | 25% | 5% | 15% | 15% | 40% |

Markierungen: **🔁** Duplikat-Gruppe kommt mehrfach in der Top 16 vor (nur eine nehmen) · **©** es gibt praktisch dieselbe App schon.

## 🧭 Lifehelp: Top 16

| Rang | ID | App | Elo | Siegquote | Spannweite | Spass | Nützlich | Kommt wieder | Würde nutzen | Erster Eindruck | Aufwand | Hinweis |
|---:|---|---|---:|---:|---|---:|---:|---:|---:|---:|---|---|
| 1 | LH-26 | **Trocken-Fenster** | 1849 | 86% | 1–1 | 53% | 85% | 83% | 76% | 87% | 1h | – |
| 2 | LH-35 | **Familien-Höhenmeter** | 1753 | 78% | 2–3 | 90% | 58% | 67% | 76% | 87% | 1h | – |
| 3 | LH-01 | **Leave Now** | 1739 | 79% | 2–4 | 47% | 77% | 87% | 67% | 65% | 1h | – |
| 4 | LH-58 | **Licht-Konto** | 1689 | 74% | 4–6 | 77% | 58% | 66% | 68% | 87% | 1h | – |
| 5 | LH-14 | **Runa Run** | 1664 | 72% | 4–11 | 81% | 57% | 66% | 62% | 82% | 1h | 🔁 Kinder-Routine |
| 6 | LH-02 | **Gift Ledger** | 1664 | 68% | 3–10 | 51% | 73% | 64% | 67% | 24% | 1h | © |
| 7 | LH-52 | **Aufräum-Song** | 1656 | 67% | 5–13 | 85% | 51% | 58% | 66% | 66% | 1h | 🔁 Kinder-Timer |
| 8 | LH-21 | **Müde-Koch** | 1645 | 67% | 5–14 | 44% | 67% | 68% | 57% | 62% | 1h | – |
| 9 | LH-22 | **Putz-Pegel** | 1643 | 66% | 6–16 | 68% | 58% | 71% | 61% | 43% | 1.5h | © |
| 10 | LH-05 | **Meeting Meter** | 1633 | 63% | 7–13 | 86% | 34% | 40% | 61% | 94% | 0.5h | – |
| 11 | LH-34 | **Dehn-Pause** | 1620 | 63% | 8–15 | 51% | 69% | 63% | 65% | 23% | 1h | © |
| 12 | LH-46 | **Brunnen-Finder** | 1618 | 66% | 7–17 | 76% | 58% | 37% | 63% | 87% | 1h | – |
| 13 | LH-50 | **Leise-Morgen** | 1611 | 62% | 7–20 | 64% | 50% | 65% | 53% | 63% | 0.5h | © |
| 14 | LH-28 | **Lama-Bettzeit** | 1601 | 64% | 12–17 | 65% | 56% | 66% | 56% | 62% | 1h | 🔁 Kinder-Routine |
| 15 | LH-40 | **Zahn-Quadrant** | 1600 | 60% | 5–21 | 64% | 56% | 66% | 55% | 42% | 0.5h | 🔁 Kinder-Timer · © |
| 16 | LH-04 | **Token Bank** | 1592 | 63% | 12–19 | 64% | 56% | 67% | 55% | 63% | 1h | – |

**Ohne Duplikate** (pro Gruppe nur die beste): LH-26 Trocken-Fenster, LH-35 Familien-Höhenmeter, LH-01 Leave Now, LH-58 Licht-Konto, LH-14 Runa Run, LH-02 Gift Ledger, LH-52 Aufräum-Song, LH-21 Müde-Koch, LH-22 Putz-Pegel, LH-05 Meeting Meter, LH-34 Dehn-Pause, LH-46 Brunnen-Finder, LH-50 Leise-Morgen, LH-04 Token Bank, LH-38 Sorgen-Box, LH-11 Habit Chain.

**Erste 8 ohne Duplikate und ohne ©**: LH-26 Trocken-Fenster, LH-35 Familien-Höhenmeter, LH-01 Leave Now, LH-58 Licht-Konto, LH-14 Runa Run, LH-52 Aufräum-Song, LH-21 Müde-Koch, LH-05 Meeting Meter.

**Top 3 nach Altersgruppe** (Siegquote innerhalb der Gruppe):

- 9-15 Jahre: Runa Run (96%), Aufräum-Song (92%), Token Bank (92%)
- 16-29 Jahre: Trocken-Fenster (92%), Leave Now (82%), Licht-Konto (76%)
- 30-49 Jahre: Familien-Höhenmeter (85%), Trocken-Fenster (84%), Leave Now (74%)
- 50-65 Jahre: Trocken-Fenster (85%), Leave Now (84%), Licht-Konto (78%)

<details><summary>Ganzes Ranking</summary>

| Rang | ID | App | Elo | Siegquote | Spannweite |
|---:|---|---|---:|---:|---|
| 1 | LH-26 | Trocken-Fenster | 1849 | 86% | 1–1 |
| 2 | LH-35 | Familien-Höhenmeter | 1753 | 78% | 2–3 |
| 3 | LH-01 | Leave Now | 1739 | 79% | 2–4 |
| 4 | LH-58 | Licht-Konto | 1689 | 74% | 4–6 |
| 5 | LH-14 | Runa Run | 1664 | 72% | 4–11 |
| 6 | LH-02 | Gift Ledger | 1664 | 68% | 3–10 |
| 7 | LH-52 | Aufräum-Song | 1656 | 67% | 5–13 |
| 8 | LH-21 | Müde-Koch | 1645 | 67% | 5–14 |
| 9 | LH-22 | Putz-Pegel | 1643 | 66% | 6–16 |
| 10 | LH-05 | Meeting Meter | 1633 | 63% | 7–13 |
| 11 | LH-34 | Dehn-Pause | 1620 | 63% | 8–15 |
| 12 | LH-46 | Brunnen-Finder | 1618 | 66% | 7–17 |
| 13 | LH-50 | Leise-Morgen | 1611 | 62% | 7–20 |
| 14 | LH-28 | Lama-Bettzeit | 1601 | 64% | 12–17 |
| 15 | LH-40 | Zahn-Quadrant | 1600 | 60% | 5–21 |
| 16 | LH-04 | Token Bank | 1592 | 63% | 12–19 |
| 17 | LH-15 | Runde ums Haus | 1588 | 59% | 10–26 |
| 18 | LH-38 | Sorgen-Box | 1576 | 61% | 9–24 |
| 19 | LH-11 | Habit Chain | 1556 | 61% | 17–25 |
| 20 | LH-42 | Inti Wecker | 1555 | 57% | 11–25 |
| 21 | LH-51 | Wort der Woche | 1530 | 56% | 16–30 |
| 22 | LH-03 | Kid Clock | 1529 | 51% | 19–30 |
| 23 | LH-53 | Rede-Uhr | 1520 | 55% | 15–31 |
| 24 | LH-16 | Inti Gassi | 1520 | 55% | 20–36 |
| 25 | LH-56 | Fair-Teilen | 1518 | 56% | 20–35 |
| 26 | LH-20 | Frost-Garten | 1507 | 49% | 24–32 |
| 27 | LH-12 | Energy Curve | 1506 | 51% | 23–33 |
| 28 | LH-48 | Obst fürs Znüni | 1504 | 50% | 19–40 |
| 29 | LH-06 | Leftover Countdown | 1495 | 51% | 21–34 |
| 30 | LH-07 | Box Breath / Mut-Atem | 1495 | 51% | 23–37 |
| 31 | LH-30 | Lese-Wand | 1487 | 48% | 25–36 |
| 32 | LH-45 | Krank-Log | 1484 | 47% | 27–40 |
| 33 | LH-27 | Angelnotizen | 1474 | 46% | 20–42 |
| 34 | LH-10 | Plant Pal | 1473 | 51% | 26–39 |
| 35 | LH-57 | Urlaubs-Check | 1465 | 44% | 23–42 |
| 36 | LH-44 | Pause unterm Himmel | 1457 | 46% | 31–44 |
| 37 | LH-32 | Steh auf | 1457 | 44% | 24–45 |
| 38 | LH-29 | Kletterbuch | 1457 | 45% | 21–49 |
| 39 | LH-23 | Rinri | 1447 | 42% | 30–44 |
| 40 | LH-19 | Traum-Stein | 1431 | 41% | 35–45 |
| 41 | LH-09 | Noise Light | 1426 | 39% | 35–44 |
| 42 | LH-18 | Slow Bite | 1425 | 40% | 33–50 |
| 43 | LH-43 | Wo ist…? | 1425 | 44% | 35–47 |
| 44 | LH-25 | Giess-Runde | 1424 | 40% | 34–46 |
| 45 | LH-49 | Zeitkonto | 1387 | 34% | 41–47 |
| 46 | LH-55 | Tandem-Timer | 1382 | 35% | 43–50 |
| 47 | LH-31 | Fahrtenbuch | 1353 | 31% | 37–53 |
| 48 | LH-33 | Nachtfoto-Notizbuch | 1345 | 31% | 46–51 |
| 49 | LH-17 | Welpen-Takt | 1343 | 29% | 45–54 |
| 50 | LH-47 | Leih-Liste | 1340 | 32% | 40–52 |
| 51 | LH-24 | Reihenzähler | 1298 | 28% | 49–53 |
| 52 | LH-36 | Wehen-Timer | 1269 | 21% | 48–55 |
| 53 | LH-54 | Fragezettel | 1253 | 21% | 49–56 |
| 54 | LH-39 | Ohr für später | 1248 | 22% | 52–55 |
| 55 | LH-41 | Zahnarzt-Fragen | 1246 | 20% | 51–55 |
| 56 | LH-37 | Trauer-Raum | 1224 | 20% | 52–56 |

</details>

## 🎮 Minigame: Top 16

| Rang | ID | App | Elo | Siegquote | Spannweite | Spass | Nützlich | Kommt wieder | Würde nutzen | Erster Eindruck | Aufwand | Hinweis |
|---:|---|---|---:|---:|---|---:|---:|---:|---:|---:|---|---|
| 1 | MG-20 | **Pass the Bomb** | 1845 | 83% | 1–4 | 86% | 51% | 74% | 72% | 59% | 0.5h | 🔁 Party mit Timer · © |
| 2 | MG-27 | **Doodle Relay** | 1844 | 84% | 2–2 | 88% | 52% | 76% | 74% | 61% | 1h | 🔁 Handy-Weitergeben-Kette · © |
| 3 | MG-31 | **Lach nicht!** | 1818 | 84% | 1–6 | 86% | 51% | 54% | 61% | 92% | 1.5h | – |
| 4 | MG-71 | **Wichtel-Würfel** | 1817 | 82% | 1–8 | 89% | 52% | 60% | 77% | 61% | 0.5h | 🔁 Party mit Timer · © |
| 5 | MG-07 | **Tilt Charades** | 1808 | 79% | 1–8 | 85% | 49% | 69% | 66% | 59% | 1h | © |
| 6 | MG-28 | **Fake Artist** | 1793 | 77% | 4–8 | 82% | 49% | 69% | 67% | 55% | 1h | © |
| 7 | MG-02 | **Sleigh Run** | 1781 | 77% | 4–9 | 73% | 50% | 77% | 66% | 52% | 1h | – |
| 8 | MG-03 | **Elf Factory** | 1753 | 77% | 5–10 | 71% | 49% | 89% | 63% | 29% | 1h | © |
| 9 | MG-09 | **Stack the Tree** | 1751 | 77% | 7–11 | 73% | 51% | 76% | 66% | 53% | 1h | 🔁 Physik-Balance |
| 10 | MG-25 | **Snowman Balance** | 1727 | 75% | 7–13 | 72% | 51% | 54% | 62% | 79% | 1h | 🔁 Physik-Balance |
| 11 | MG-04 | **Snowball Duel** | 1695 | 70% | 11–18 | 69% | 50% | 53% | 61% | 79% | 0.5h | – |
| 12 | MG-08 | **Typing Blizzard** | 1677 | 67% | 10–18 | 68% | 71% | 71% | 68% | 28% | 1h | © |
| 13 | MG-29 | **Sokoban Advent** | 1673 | 69% | 10–21 | 51% | 51% | 92% | 56% | 32% | 1h | © |
| 14 | MG-80 | **Erzähl-Runde** | 1659 | 69% | 12–24 | 72% | 76% | 75% | 73% | 31% | 0.5h | 🔁 Handy-Weitergeben-Kette · © |
| 15 | MG-24 | **Rhythm Tap** | 1658 | 69% | 14–20 | 69% | 49% | 71% | 61% | 49% | 1.5h | – |
| 16 | MG-82 | **Luz-Logik** | 1655 | 65% | 12–27 | 47% | 76% | 76% | 65% | 52% | 1.5h | – |

**Ohne Duplikate** (pro Gruppe nur die beste): MG-20 Pass the Bomb, MG-27 Doodle Relay, MG-31 Lach nicht!, MG-07 Tilt Charades, MG-28 Fake Artist, MG-02 Sleigh Run, MG-03 Elf Factory, MG-09 Stack the Tree, MG-04 Snowball Duel, MG-08 Typing Blizzard, MG-29 Sokoban Advent, MG-24 Rhythm Tap, MG-82 Luz-Logik, MG-17 Slingshot Orbit, MG-59 Rimay Rapid, MG-33 Schneefenster.

**Erste 8 ohne Duplikate und ohne ©**: MG-31 Lach nicht!, MG-02 Sleigh Run, MG-09 Stack the Tree, MG-04 Snowball Duel, MG-24 Rhythm Tap, MG-82 Luz-Logik, MG-17 Slingshot Orbit, MG-33 Schneefenster.

**Top 3 nach Altersgruppe** (Siegquote innerhalb der Gruppe):

- 9-15 Jahre: Lach nicht! (90%), Fake Artist (86%), Doodle Relay (83%)
- 16-29 Jahre: Doodle Relay (88%), Fake Artist (88%), Pass the Bomb (86%)
- 30-49 Jahre: Lach nicht! (86%), Wichtel-Würfel (86%), Pass the Bomb (85%)
- 50-65 Jahre: Wichtel-Würfel (85%), Doodle Relay (81%), Sokoban Advent (80%)

<details><summary>Ganzes Ranking</summary>

| Rang | ID | App | Elo | Siegquote | Spannweite |
|---:|---|---|---:|---:|---|
| 1 | MG-20 | Pass the Bomb | 1845 | 83% | 1–4 |
| 2 | MG-27 | Doodle Relay | 1844 | 84% | 2–2 |
| 3 | MG-31 | Lach nicht! | 1818 | 84% | 1–6 |
| 4 | MG-71 | Wichtel-Würfel | 1817 | 82% | 1–8 |
| 5 | MG-07 | Tilt Charades | 1808 | 79% | 1–8 |
| 6 | MG-28 | Fake Artist | 1793 | 77% | 4–8 |
| 7 | MG-02 | Sleigh Run | 1781 | 77% | 4–9 |
| 8 | MG-03 | Elf Factory | 1753 | 77% | 5–10 |
| 9 | MG-09 | Stack the Tree | 1751 | 77% | 7–11 |
| 10 | MG-25 | Snowman Balance | 1727 | 75% | 7–13 |
| 11 | MG-04 | Snowball Duel | 1695 | 70% | 11–18 |
| 12 | MG-08 | Typing Blizzard | 1677 | 67% | 10–18 |
| 13 | MG-29 | Sokoban Advent | 1673 | 69% | 10–21 |
| 14 | MG-80 | Erzähl-Runde | 1659 | 69% | 12–24 |
| 15 | MG-24 | Rhythm Tap | 1658 | 69% | 14–20 |
| 16 | MG-82 | Luz-Logik | 1655 | 65% | 12–27 |
| 17 | MG-42 | Chili-Markt | 1650 | 64% | 9–23 |
| 18 | MG-79 | Psst! | 1634 | 67% | 18–24 |
| 19 | MG-17 | Slingshot Orbit | 1630 | 63% | 14–25 |
| 20 | MG-59 | Rimay Rapid | 1629 | 65% | 14–25 |
| 21 | MG-30 | Perro Hop | 1624 | 62% | 15–29 |
| 22 | MG-33 | Schneefenster | 1623 | 59% | 13–28 |
| 23 | MG-45 | Alpaka-Treck | 1612 | 62% | 18–28 |
| 24 | MG-53 | Geschwister-Duell | 1612 | 65% | 17–34 |
| 25 | MG-68 | Tür-Halter | 1607 | 63% | 16–30 |
| 26 | MG-32 | Rit'i Shout | 1607 | 63% | 14–32 |
| 27 | MG-49 | Raupen-Reise | 1584 | 58% | 20–41 |
| 28 | MG-46 | Fuchs-Post | 1577 | 61% | 22–38 |
| 29 | MG-83 | Ayni | 1573 | 60% | 23–37 |
| 30 | MG-16 | Wrap It | 1572 | 56% | 21–42 |
| 31 | MG-55 | Grimassen-Spiegel | 1570 | 58% | 24–43 |
| 32 | MG-11 | Name Maze | 1559 | 58% | 27–45 |
| 33 | MG-70 | Falscher Apfel | 1552 | 54% | 30–45 |
| 34 | MG-21 | Canton Shapes | 1549 | 55% | 32–39 |
| 35 | MG-14 | Mix Match | 1546 | 51% | 26–46 |
| 36 | MG-23 | Couch Snake | 1545 | 55% | 31–38 |
| 37 | MG-12 | Ghost Lap | 1544 | 57% | 24–42 |
| 38 | MG-44 | Kreuz-Segel | 1543 | 55% | 33–41 |
| 39 | MG-38 | Dünnes Eis | 1531 | 52% | 29–47 |
| 40 | MG-51 | Sink-Floss | 1520 | 54% | 27–49 |
| 41 | MG-65 | Brot auf Wolken | 1509 | 50% | 36–50 |
| 42 | MG-10 | Lights Out Tree | 1502 | 50% | 35–56 |
| 43 | MG-13 | Echo Dark | 1502 | 48% | 39–49 |
| 44 | MG-52 | Die sinkende Treppe | 1495 | 45% | 37–55 |
| 45 | MG-34 | Qori Dark | 1492 | 47% | 37–55 |
| 46 | MG-06 | Carol Simon / Sonnenkatze | 1491 | 46% | 38–53 |
| 47 | MG-73 | Licht-Spiegel | 1491 | 48% | 33–53 |
| 48 | MG-66 | Wind-Push | 1489 | 49% | 40–50 |
| 49 | MG-78 | Schwere Träume | 1484 | 48% | 40–59 |
| 50 | MG-61 | Ameisen-Strasse | 1464 | 44% | 44–60 |
| 51 | MG-15 | Life War | 1463 | 46% | 42–61 |
| 52 | MG-41 | Inselpost unter Sand | 1461 | 45% | 43–58 |
| 53 | MG-54 | Zwei Flügel nach Hause | 1461 | 44% | 48–54 |
| 54 | MG-40 | Schatzinsel | 1458 | 45% | 45–57 |
| 55 | MG-72 | Geschenk-Schütteln | 1430 | 40% | 51–60 |
| 56 | MG-63 | Sternen-Putz | 1426 | 40% | 51–59 |
| 57 | MG-48 | Stuhlpuzzle | 1423 | 39% | 46–61 |
| 58 | MG-47 | Tangram-Menschen | 1422 | 39% | 54–60 |
| 59 | MG-69 | Höfliche Höhle | 1422 | 39% | 47–61 |
| 60 | MG-75 | Puka | 1403 | 39% | 50–63 |
| 61 | MG-36 | T'ika Trace | 1394 | 35% | 54–68 |
| 62 | MG-43 | Feder | 1381 | 33% | 57–66 |
| 63 | MG-05 | Odd Emoji | 1379 | 40% | 57–65 |
| 64 | MG-81 | Lebenslied | 1357 | 35% | 63–67 |
| 65 | MG-62 | Mondbiss | 1345 | 31% | 60–68 |
| 66 | MG-67 | Tee gegen den Wind | 1341 | 31% | 62–69 |
| 67 | MG-35 | Goldschrift am Fluss | 1325 | 30% | 61–70 |
| 68 | MG-57 | Phantom-Memory | 1317 | 32% | 66–70 |
| 69 | MG-64 | Wolken-Formen | 1288 | 29% | 65–72 |
| 70 | MG-76 | Bunter Monatscode | 1271 | 25% | 65–74 |
| 71 | MG-26 | Hex Claim | 1258 | 24% | 68–75 |
| 72 | MG-18 | Lockpick | 1258 | 24% | 69–73 |
| 73 | MG-60 | Augenblick im Friseursalon | 1251 | 22% | 69–75 |
| 74 | MG-19 | Tiny Chess | 1241 | 23% | 71–75 |
| 75 | MG-50 | Krabbelkoffer | 1223 | 22% | 73–75 |
| 76 | MG-39 | See aus Stoff | 1159 | 17% | 76–76 |
| 77 | MG-58 | Vergessene Nase | 1010 | 8% | 77–79 |
| 78 | MG-84 | Regenfest-Memory | 1008 | 8% | 77–79 |
| 79 | MG-77 | Vibra-Rätsel | 983 | 9% | 78–80 |
| 80 | MG-74 | Dankeschön im Dunkeln | 975 | 7% | 79–80 |

</details>

## 🎨 Art: Top 16

| Rang | ID | App | Elo | Siegquote | Spannweite | Spass | Nützlich | Kommt wieder | Würde nutzen | Erster Eindruck | Aufwand | Hinweis |
|---:|---|---|---:|---:|---|---:|---:|---:|---:|---:|---|---|
| 1 | AR-02 | **Music Box** | 1936 | 89% | 1–2 | 85% | 71% | 90% | 80% | 74% | 1h | 🔁 Zeichnen → Musik |
| 2 | AR-20 | **Snow Globe** | 1884 | 88% | 1–4 | 77% | 81% | 61% | 72% | 89% | 1h | – |
| 3 | AR-24 | **Ninan** | 1792 | 81% | 2–5 | 60% | 83% | 87% | 75% | 72% | 1h | 🔁 Feuer |
| 4 | AR-01 | **Voice Aurora** | 1758 | 78% | 3–10 | 73% | 40% | 64% | 46% | 83% | 1h | 🔁 Mikro → Bild |
| 5 | AR-16 | **Fireworks Composer** | 1744 | 77% | 5–9 | 76% | 63% | 67% | 69% | 68% | 1.5h | – |
| 6 | AR-48 | **Kerzen-Tag** | 1736 | 72% | 3–11 | 57% | 64% | 69% | 64% | 69% | 0.5h | 🔁 Feuer |
| 7 | AR-13 | **Odd Clocks** | 1724 | 73% | 4–12 | 59% | 66% | 70% | 66% | 71% | 1.5h | 🔁 Uhrzeit-Kunst |
| 8 | AR-09 | **Paper Layers** | 1713 | 72% | 6–10 | 51% | 58% | 44% | 56% | 84% | 1h | – |
| 9 | AR-37 | **Schritt-Bild** | 1691 | 70% | 7–10 | 61% | 67% | 65% | 60% | 71% | 1.5h | – |
| 10 | AR-38 | **Challwa** | 1672 | 69% | 7–13 | 55% | 64% | 66% | 61% | 69% | 1h | 🔁 Schwarm folgt Finger |
| 11 | AR-51 | **Glühwürmchen-Nacht** | 1664 | 68% | 6–15 | 56% | 42% | 67% | 54% | 71% | 1h | 🔁 Schwarm folgt Finger · © |
| 12 | AR-06 | **Window City** | 1655 | 63% | 6–20 | 31% | 64% | 70% | 55% | 69% | 1h | 🔁 Uhrzeit-Kunst |
| 13 | AR-35 | **Fenster-Katze** | 1653 | 66% | 10–14 | 69% | 39% | 60% | 52% | 64% | 1h | 🔁 Uhrzeit-Kunst |
| 14 | AR-54 | **Frost-Worte** | 1615 | 62% | 13–18 | 55% | 42% | 46% | 53% | 67% | 1.5h | – |
| 15 | AR-03 | **Line Score / Herz-Linien** | 1615 | 61% | 13–20 | 75% | 42% | 65% | 60% | 45% | 1h | 🔁 Zeichnen → Musik · © |
| 16 | AR-22 | **Yaku Song** | 1612 | 62% | 11–20 | 72% | 42% | 43% | 47% | 62% | 1h | 🔁 Mikro → Bild |

**Ohne Duplikate** (pro Gruppe nur die beste): AR-02 Music Box, AR-20 Snow Globe, AR-24 Ninan, AR-01 Voice Aurora, AR-16 Fireworks Composer, AR-13 Odd Clocks, AR-09 Paper Layers, AR-37 Schritt-Bild, AR-38 Challwa, AR-54 Frost-Worte, AR-57 Verwechsel-Porträt, AR-41 Stammbaum-Garten, AR-19 Particle Greeting, AR-53 Gedanken-Netz, AR-21 Winter Drone, AR-30 Strick-Meer.

**Erste 8 ohne Duplikate und ohne ©**: AR-02 Music Box, AR-20 Snow Globe, AR-24 Ninan, AR-01 Voice Aurora, AR-16 Fireworks Composer, AR-13 Odd Clocks, AR-09 Paper Layers, AR-37 Schritt-Bild.

**Top 3 nach Altersgruppe** (Siegquote innerhalb der Gruppe):

- 9-15 Jahre: Snow Globe (90%), Music Box (89%), Fireworks Composer (86%)
- 16-29 Jahre: Fireworks Composer (92%), Music Box (90%), Snow Globe (83%)
- 30-49 Jahre: Snow Globe (88%), Music Box (88%), Ninan (82%)
- 50-65 Jahre: Music Box (91%), Snow Globe (91%), Ninan (86%)

<details><summary>Ganzes Ranking</summary>

| Rang | ID | App | Elo | Siegquote | Spannweite |
|---:|---|---|---:|---:|---|
| 1 | AR-02 | Music Box | 1936 | 89% | 1–2 |
| 2 | AR-20 | Snow Globe | 1884 | 88% | 1–4 |
| 3 | AR-24 | Ninan | 1792 | 81% | 2–5 |
| 4 | AR-01 | Voice Aurora | 1758 | 78% | 3–10 |
| 5 | AR-16 | Fireworks Composer | 1744 | 77% | 5–9 |
| 6 | AR-48 | Kerzen-Tag | 1736 | 72% | 3–11 |
| 7 | AR-13 | Odd Clocks | 1724 | 73% | 4–12 |
| 8 | AR-09 | Paper Layers | 1713 | 72% | 6–10 |
| 9 | AR-37 | Schritt-Bild | 1691 | 70% | 7–10 |
| 10 | AR-38 | Challwa | 1672 | 69% | 7–13 |
| 11 | AR-51 | Glühwürmchen-Nacht | 1664 | 68% | 6–15 |
| 12 | AR-06 | Window City | 1655 | 63% | 6–20 |
| 13 | AR-35 | Fenster-Katze | 1653 | 66% | 10–14 |
| 14 | AR-54 | Frost-Worte | 1615 | 62% | 13–18 |
| 15 | AR-03 | Line Score / Herz-Linien | 1615 | 61% | 13–20 |
| 16 | AR-22 | Yaku Song | 1612 | 62% | 11–20 |
| 17 | AR-11 | Cymatics | 1598 | 61% | 13–21 |
| 18 | AR-57 | Verwechsel-Porträt | 1578 | 59% | 15–22 |
| 19 | AR-43 | Wut-Auge | 1574 | 57% | 15–23 |
| 20 | AR-08 | Physics Type | 1567 | 55% | 15–30 |
| 21 | AR-41 | Stammbaum-Garten | 1564 | 61% | 17–23 |
| 22 | AR-19 | Particle Greeting | 1544 | 54% | 22–27 |
| 23 | AR-53 | Gedanken-Netz | 1541 | 55% | 19–28 |
| 24 | AR-21 | Winter Drone | 1539 | 53% | 17–27 |
| 25 | AR-23 | Puste-Mond | 1537 | 52% | 21–30 |
| 26 | AR-30 | Strick-Meer | 1535 | 51% | 21–28 |
| 27 | AR-07 | L-Forest | 1531 | 53% | 17–35 |
| 28 | AR-55 | Frage als Geschenk | 1498 | 51% | 22–34 |
| 29 | AR-34 | Tiefsee | 1493 | 48% | 27–33 |
| 30 | AR-04 | ASCII Mirror | 1483 | 48% | 25–36 |
| 31 | AR-28 | Qucha | 1467 | 48% | 29–35 |
| 32 | AR-05 | Kaleido Cam | 1463 | 45% | 28–38 |
| 33 | AR-25 | Sieben Türen | 1459 | 43% | 32–36 |
| 34 | AR-17 | Breathing Mandala | 1459 | 44% | 28–38 |
| 35 | AR-58 | Pachamama | 1459 | 46% | 26–38 |
| 36 | AR-31 | Sonqo Train | 1454 | 45% | 30–37 |
| 37 | AR-50 | Blubber | 1428 | 41% | 31–40 |
| 38 | AR-56 | Traum-Lied | 1421 | 41% | 31–41 |
| 39 | AR-26 | Allpa Script | 1385 | 36% | 37–41 |
| 40 | AR-33 | Spurenbuch | 1370 | 32% | 38–41 |
| 41 | AR-42 | Glücks-Zellen | 1355 | 32% | 39–42 |
| 42 | AR-32 | Pfadjäger | 1319 | 30% | 40–43 |
| 43 | AR-52 | Farb-Stunde | 1278 | 27% | 42–46 |
| 44 | AR-46 | Sternenregister | 1259 | 25% | 41–47 |
| 45 | AR-12 | Metaball Lamp | 1257 | 25% | 43–47 |
| 46 | AR-40 | Krumme Strasse | 1242 | 25% | 44–49 |
| 47 | AR-47 | Regen-Glas | 1237 | 25% | 44–49 |
| 48 | AR-39 | Fall-Stunde | 1208 | 22% | 45–49 |
| 49 | AR-49 | Feuer zum Abschied | 1189 | 18% | 46–50 |
| 50 | AR-44 | Vergessen-Wand | 1162 | 18% | 48–51 |
| 51 | AR-36 | Seismo-Stift | 1105 | 12% | 49–51 |
| 52 | AR-45 | Hand spricht | 978 | 8% | 52–52 |

</details>

## Wie stabil ist das?

Über die 5 Durchläufe bleiben die vorderen Plätze eng (Spannweite in den Tabellen). Mit halb so viel bzw. 50% mehr Zufallsrauschen bleiben 12–14 der 16 Ideen pro Kategorie in der Top 16. Am stärksten hängt das Ergebnis an den Grundwerten der Ideen in `sim/ideas.json`: wer die ändert, ändert das Ranking.

## Reproduzieren

```sh
python3 sim/simulate.py 2412 1 2 3 4   # 5 Durchläufe
python3 sim/report.py                  # schreibt RANKING.md und PERSONAS.md
```

Grundwerte und Tags der Ideen stehen in [`sim/ideas.json`](sim/ideas.json), das Bewertungsmodell in [`sim/simulate.py`](sim/simulate.py).
