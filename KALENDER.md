# Adventskalender 2026: 24 Türen

Kategorien im Wechsel 🧭 Lifehelp → 🎮 Minigame → 🎨 Art. Die Apps stammen aus dem Vorschlag in [`KONSENS.md`](KONSENS.md). Aufwändigere oder riskantere Builds (Kamera, Audio-Latenz, 1.5h) liegen möglichst auf Wochenenden. Die Website liest dieselben Daten aus [`apps.json`](apps.json).

| Tür | Datum | Kategorie | App | Kurzbeschreibung | Mini-MVP | Aufwand | Risiko | Warum dieser Tag |
|---:|---|---|---|---|---|---|---|---|
| 1 | Di 1.12. | 🧭 Lifehelp | 🌦️ **Trocken-Fenster** (LH-26) | Zeigt minutengenau, wann es für deinen Weg trocken bleibt. | Standort, Open-Meteo-15-Min-Niederschlag, Balken für 2 h, Hinweis «trocken ab 17:15 für 40 Min». | 1h | 15-Min-Prognose nicht überall gut | Starker Start, im Dezember sofort nützlich |
| 2 | Mi 2.12. | 🎮 Minigame | ✏️ **Doodle Relay** (MG-27) | Satz, Zeichnung, Satz: Das Handy wandert im Kreis, am Ende kommt die Kette raus. | Satz → Zeichnung → Beschreibung …, Handy weitergeben, nur letzter Schritt sichtbar, Auflösung als Kette. | 1h | – | Einziges Minigame, das alle drei Modelle in der Top 16 haben |
| 3 | Do 3.12. | 🎨 Art | 🌌 **Voice Aurora** (AR-01) | Deine Stimme malt Nordlichter. | Mikro-FFT → Shader-Vorhänge, Tonhöhe = Farbe, Lautstärke = Höhe, Vollbild, Screenshot. | 1h | Shader-Tuning | Gesetzt; schneller Wow-Effekt in Woche 1 |
| 4 | Fr 4.12. | 🧭 Lifehelp | 🚋 **Leave Now** (LH-01) | Grosser Countdown, wann du los musst, um Tram oder Zug zu erwischen. | Haltestelle suchen (transport.opendata.ch), Gehzeit setzen. Grosser Countdown «Los in 4 Min» für die nächsten 3 Abfahrten, Refresh alle 30 s, Favoriten lokal. | 1h | Verspätungen nur teilweise in den Daten | Freitag: Wochenend-Ausflug planen |
| 5 | **Sa 5.12.** | 🎮 Minigame | 🏁 **Bob Run** | Bob-Rennen im Eiskanal: anschieben, einsteigen, ohne Bandenkontakt ins Ziel. | Vogelperspektive auf den Eiskanal, Anlauf per Links/Rechts-Tippen, Einsteigen in der Zone, Steuern; mehrere Spieler, 2 Läufe kumuliert, Rangliste, 3 Bahnen. | – | – | Samstag; ersetzt Lach nicht! (MG-31) |
| 6 | **So 6.12.** | 🎨 Art | 🌱 **Bitrot Garden** | Live-Visual-Instrument: sechs generative Welten am Mischpult. | Vier Kanäle plus Master, Welten (liquid light, mitosis, fibonacci, bitrot, snakes, pyramid, paint) übereinander gelegt, EQ, Beat-Dynamik und FX pro Kanal. | – | WebGL2, Desktop-Chrome empfohlen | Sonntag; ersetzt Verwechsel-Porträt (AR-57) |
| 7 | Mo 7.12. | 🧭 Lifehelp | ⏲️ **Müde-Koch** (LH-21) | Mehrere Koch-Timer mit eigener Farbe, eigenem Ton und Sprachansage. | Beliebig viele Timer mit Farbe, Ton und Name, Vollbild-Kacheln, Sprachansage bei Ablauf, Wake Lock. | 1h | – | Montag: einfacher Build, Wochenstart |
| 8 | Di 8.12. | 🎮 Minigame | 🍷 **Glühwein-Challenge** (MG-85) | Laufen und trinken auf dem Weihnachtsmarkt: nicht verschütten, nicht verbrennen, nicht frieren. | Figur wählen (Frau/Mann, je 3 Haare, Jacke/Mantel, Hose), Glühwein (ab 18, optional mit Amaretto) oder Kinderpunsch (mit Rahm). Mit Joystick über einen 2D-Markt voller flanierender Leute laufen und trinken; Schwappen und Drängeln verschütten, über 65 °C verbrannt. Körperwärme sinkt immer schneller (Laufen, Feuer, Essen helfen), bei 0 nach Hause. Stände: nachschenken, essen, Geschenke vom Wunschzettel. Weihnachtsmusik. Glühwein = betrunken, Punsch = Zuckerschock. | 1.5h | Umfang (Figuren, Stände, Musik), Balancing | Rückt für morgen (Di 8.12.) vor — Glühwein-Challenge; Alpaka-Treck wandert auf Tür 11 |
| 9 | Mi 9.12. | 🎨 Art | 🧩 **Foto aus Fotos** | Dein Foto, zusammengesetzt aus deinen Galerie-Fotos, zerfällt in immer kleinere Stücke. | Hauptbild plus 30–400 Galerie-Fotos, Mosaik in 5 Stufen (6 bis 96 Kacheln pro Zeile) mit Zerfall-Animation, Farb-Mogelei, Zoom, Speichern; ohne Galerie aus sich selbst. | 1.5h | Speicher bei vielen Fotos | Ersetzt Challwa (AR-38); aus dem Verwechsel-Porträt weiterentwickelt |
| 10 | Do 10.12. | 🩷 Lifehelp | ⛲ **Brunnen-Finder** (LH-46) | Der nächste Trinkbrunnen in deiner Nähe. | Standort, Overpass-Abfrage nach Trinkbrunnen im Umkreis, nächste 5 mit Distanz und Richtung, Karte. | 1h | Overpass manchmal langsam | Tausch mit Lama-Bettzeit (Tür 16) |
| 11 | Fr 11.12. | 🎮 Minigame | 🦙 **Alpaka-Treck** (MG-45) | Hüte die Alpaka-Herde über den Bergpass. | Herde als Schwarm (Boids), Finger als Hirte, Abgründe, Schlüssel finden, mindestens X Alpakas ins Ziel. | 1.5h | – | Alpaka-Treck anstelle von Fake Artist |
| 12 | **Sa 12.12.** | 🎨 Art | 🕰️ **Odd Clocks** (AR-13) | Ungewöhnliche Uhren, darunter eine Wortuhr auf Schweizerdeutsch. | 5 Uhren (Schweizerdeutsche Wortuhr, Sanduhr, Farbuhr, Strichuhr, Kreisuhr), Wischen wechselt. | 1.5h | 5 Uhren = 5 Mini-Projekte → auf 3 kürzen | Samstag: 1.5h, mehrere Uhren |
| 13 | **So 13.12.** | 🧭 Lifehelp | 🧹 **Putz-Pegel** (LH-22) | Schmutz-Pegel pro Raum: zeigt, was als Nächstes geputzt werden muss. | Räume mit Intervall, Pegel steigt täglich, Eingang bei Regen schneller (Open-Meteo), Tap = geputzt, Fluss-Bild wird klarer. | 1.5h | – | Sonntag: Weihnachtsputz; 1.5h; Tausch mit Familien-Höhenmeter (Tür 19) |
| 14 | Mo 14.12. | 🎮 Minigame | 🛰️ **Slingshot Orbit** (MG-17) | Schleudere die Sonde an Planeten vorbei ins Ziel. | 30 Missionen in 5 Sonnensystemen, letzter Schuss sichtbar, Tagesmission, Level-Editor. | – | – | Kommt aus der Reserve auf Tür 14; Sleigh Run fällt aus dem Kalender |
| 15 | Di 15.12. | 🎨 Art | 🌧️ **Regen-Glas** (AR-47) | Regen an der Scheibe: Tropfen beobachten, Beschlag wegwischen, Busfahrt und Tropfenrennen. | Tropfen mit Haftung und Fahrtwind, Innenbeschlag, vier Aussichten, Ton. | – | – | Kommt aus der Reserve; Frost-Worte fällt aus dem Kalender |
| 16 | Mi 16.12. | 🩷 Lifehelp | 🍽️ **Wochen-Menü** (LH-59) | Automatischer Wochenplan mit 108 Gerichten, Tageszielen und fertiger Einkaufsliste. | Wochentabelle, Tage zum Aufklappen, Zielwerte (kcal, Protein, Ballaststoffe), Varianten, Einkaufsliste. | – | – | Kommt aus der Reserve; Lama-Bettzeit fällt aus dem Kalender |
| 17 | Do 17.12. | 🎮 Minigame | ⚔️ **Geschwister-Duell** (MG-53) | Zwei Kinder, ein Handy: sechs schnelle Duelle, wer zuerst drei Punkte hat, gewinnt. | Split-Screen, 6 Mini-Spiele (Blitz, Tauziehen, Farb-Falle, Zählen, Suchen, Stoppuhr), bis 3 Punkte, optional Vorsprung. | 1.5h | Mehrere Minirunden = mehr Code | Tausch: rückt von Tür 14 auf Tür 17 |
| 18 | Fr 18.12. | 🎨 Art | 🎶 **Music Box** (AR-02) | Setz Punkte auf die Walze, die Spieluhr spielt deine Melodie. | Rotierender Zylinder, Punkte setzen, Spieluhr-Ton (WebAudio), Teilen per URL. | 1h | – | Tausch mit Ninan (Tür 24) |
| 19 | **Sa 19.12.** | 🧭 Lifehelp | 🤸 **Happy Move** (LH-34) | Bewegungs-Pause mit 351 Übungen, Figur mit Zoom auf die Körperregion und Seitenwechsel. | Fünf Trainingsarten × acht Körperregionen, Kamera-Zoom mit Hervorhebung, Seitenwechsel-Ansage, Planks und Beckenübungen. | 1h | Kein Sync | Charakter: Gesundheit; Aus der Reserve; ersetzt Familien-Höhenmeter |
| 20 | **So 20.12.** | 🎮 Minigame | 🎨 **Fake Artist** (MG-28) | Alle zeichnen dasselbe Wort, einer weiss es nicht. Wer ist der Fake? | Rollen verdeckt zeigen (Wort / «?»), jeder zieht einen Strich in eigener Farbe, 2 Runden, Abstimmung. | 1h | Wortliste | Charakter: Gemeinsam lachen; Fake Artist übernimmt den Glühwein-Slot (4. Advent) |
| 21 | Mo 21.12. | 🎨 Art | 🎆 **Fireworks Composer** (AR-16) | Komponiere eine Feuerwerk-Show auf der Zeitleiste und teile sie. | 30-s-Timeline, Raketen per Tap (Farbe, Typ), Abspielen mit Partikeln und Knall, Link teilen. | 1.5h | – | Charakter: Kreativität; Wintersonnenwende, Vorfreude auf Silvester; 1.5h |
| 22 | Di 22.12. | 🧭 Lifehelp | 🎁 **Santa's Workshop** (aus LH-02 Gift Ledger) | Geschenke-Werkstatt: Budget, Status bis unter den Baum, geheime Ideen und Fortschritt auf einen Blick. | Personen mit Budget, Geschenke mit Preis, Status Idee → gekauft → angekommen → eingepackt → unter dem Baum, Tarnmodus für geheime Ideen, grafische Werkstatt mit Fliessband und Fortschritt, Export/Import, Übernahme aus Gift Ledger. | – | – | Charakter: Weihnachtsvorbereitung; ersetzt Aufräum-Song |
| 23 | Mi 23.12. | 🎮 Minigame | 🦄 **X-Mas Unicorn** (MG-86) | Weihnachtliches Brettspiel für 2–4 Personen: Märkte kaufen, Weihnachtszüge betreiben, an einem Handy oder online. | Rundes Brett mit 24 Feldern, Glücksrad, Märkte und Weihnachtszüge, Ausbau, Handel, Chance-Karten, lokal oder online per WebRTC. | – | – | Charakter: Familienabend; aus der Reserve, ersetzt Stack the Tree |
| 24 | Do 24.12. | 🎨 Art | 🔥 **Ninan** (AR-24) | Knisterndes Lagerfeuer, das mit dem Einschlaf-Timer erlischt. | Feuer-Shader, Knister-Rauschen, Timer 10–60 Min lässt die Glut langsam erlöschen. | 1h | – | Charakter: Ruhe und Weihnachten; Tausch mit Music Box (Tür 18); Heiligabend: das Lagerfeuer zum Schluss |

Wochenenden sind fett: 5./6., 12./13., 19./20. Dezember. Tür 5 und 6 wurden durch die eigenen Apps Bob Run und Bitrot Garden ersetzt; Lach nicht! und Verwechsel-Porträt bleiben als Repos bestehen. Tür 9 ist Foto aus Fotos, entstanden aus dem Verwechsel-Porträt (Repo `06-verwechsel-portraet`); Challwa steht seither auf der Ersatzliste und bleibt als Repo bestehen. Tür 14 ist Slingshot Orbit, Geschwister-Duell steht auf Tür 17; Sleigh Run bleibt als Repo bestehen. Ausführliche MVP-Specs und Ziel-Funktionen für alle Apps inkl. Ersatz: [`APP-SPECS.md`](APP-SPECS.md).

## Ersatzliste

Fällt eine App aus (zu aufwändig, Bug, Idee gefällt nicht mehr), springt die erste passende Ersatz-App derselben Kategorie ein. Reihenfolge wie in [`KONSENS.md`](KONSENS.md): erst die Stufen Top 16, 24, 32 (3/3 vor 2/3), danach das kombinierte Ranking.

**Duplikat-Regel**: Gehört ein Ersatz zur selben Duplikat-Gruppe wie eine Kalender-App, darf er nur genau diese App ersetzen (Spalte «Nur als Ersatz für»).

### 🧭 Lifehelp

| # | ID | App | Stufe | Ränge Claude / ChatGPT / GLM | Aufwand | Ähnlichkeit | Nur als Ersatz für |
|---:|---|---|---|---|---|---|---|
| 1 | LH-34 | **Dehn-Pause** | Top 16 · 2/3 | 12 / 37 / 9 | 1h | 70% Bend (Stretching-App) | beliebige App dieser Kategorie |
| 2 | LH-27 | **Angelnotizen** | Top 16 · 2/3 | 34 / 13 / 11 | 1.5h | 50% Fishbrain | beliebige App dieser Kategorie |
| 3 | LH-04 | **Token Bank** | Top 16 · 2/3 | 13 / 42 / 5 | 1h | 45% Joon | beliebige App dieser Kategorie |
| 4 | LH-02 | **Gift Ledger** | Top 16 · 2/3 | 6 / 15 / 45 | 1h | 75% Giftster | beliebige App dieser Kategorie |
| 5 | LH-55 | **Tandem-Timer** | Top 16 · 2/3 | 45 / 16 / 15 | 0.5h | 40% Schachuhr-Apps | beliebige App dieser Kategorie |
| 6 | LH-16 | **Inti Gassi** | Top 24 · 3/3 | 23 / 20 / 16 | 1h | 25% Dogorama | beliebige App dieser Kategorie |

### 🎮 Minigame

| # | ID | App | Stufe | Ränge Claude / ChatGPT / GLM | Aufwand | Ähnlichkeit | Nur als Ersatz für |
|---:|---|---|---|---|---|---|---|
| 1 | MG-24 | **Rhythm Tap** | Top 16 · 2/3 | 12 / 10 / 39 | 1.5h | 40% Rhythm Heaven | beliebige App dieser Kategorie |
| 2 | MG-07 | **Tilt Charades** | Top 16 · 2/3 | 5 / 66 / 14 | 1h | 95% Heads Up! | beliebige App dieser Kategorie |
| 3 | MG-79 | **Psst!** | Top 16 · 2/3 | 15 / 80 / 15 | 0.5h | 30% «Stille Post»/Quiet Game | beliebige App dieser Kategorie |
| 4 | MG-42 | **Chili-Markt** | Top 24 · 3/3 | 20 / 7 / 23 | 1.5h | 55% Hay Day (Ernte + Boot-Bestellungen) | beliebige App dieser Kategorie |
| 5 | MG-12 | **Ghost Lap** | Top 24 · 2/3 | 32 / 12 / 17 | 1.5h | 40% Trackmania (Ghost) | beliebige App dieser Kategorie |
| 6 | MG-65 | **Brot auf Wolken** | Top 24 · 2/3 | 42 / 19 / 10 | 1.5h | 15% Wolken-Puzzles | beliebige App dieser Kategorie |
| 7 | MG-86 | **X-Mas Unicorn** | neu (nicht simuliert) | – / – / – | 1.5h | 70% Monopoly | beliebige App dieser Kategorie |

### 🎨 Art

| # | ID | App | Stufe | Ränge Claude / ChatGPT / GLM | Aufwand | Ähnlichkeit | Nur als Ersatz für |
|---:|---|---|---|---|---|---|---|
| 1 | AR-22 | **Yaku Song** | Top 16 · 2/3 | 15 / 23 / 2 | 1h | 30% Chrome Music Lab «Spectrogram» | Voice Aurora (AR-01) |
| 2 | AR-35 | **Fenster-Katze** | Top 16 · 2/3 | 12 / 41 / 5 | 1h | 50% oneko (Katze folgt dem Mauszeiger) | Odd Clocks (AR-13) |
| 3 | AR-03 | **Line Score / Herz-Linien** | Top 16 · 2/3 | 16 / 29 / 13 | 1h | 70% Chrome Music Lab «Kandinsky» | Music Box (AR-02) |
| 4 | AR-50 | **Blubber** | Top 16 · 2/3 | 38 / 16 / 7 | 1h | 20% Seifenblasen-Toys | Challwa (AR-38) |
| 5 | AR-26 | **Allpa Script** | Top 16 · 2/3 | 39 / 9 / 15 | 1h | 15% Text-Landschaft-Demos | Frost-Worte (AR-54) |
| 6 | AR-53 | **Gedanken-Netz** | Top 24 · 3/3 | 21 / 2 / 21 | 1.5h | 35% Obsidian Graph View | beliebige App dieser Kategorie |
| 7 | AR-38 | **Challwa** (gebaut, [`09-challwa`](https://github.com/24times26/09-challwa), braucht noch Feinschliff) | Top 16 · 3/3 | – | 1h | 55% Koi-Teich-Apps | beliebige App dieser Kategorie |

## Reproduzieren

```sh
python3 sim/kalender.py   # schreibt KALENDER.md und apps.json
```
