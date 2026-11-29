# 🧭 Lifehelp: Kandidaten für 8 Türen

Alle Kandidaten dieser Kategorie aus [`CANDIDATES.md`](CANDIDATES.md) und [`MERGED-APP-IDEAS.md`](MERGED-APP-IDEAS.md). Alle haben den Filter bestanden: max. 2h Vibe-Coding, kein Single-Prompt-Inline-Ergebnis.

**58 Kandidaten, davon werden 8 gewählt.** Aufwand: 🟢 S 48 · 🟡 M 8 · 🔴 L 2.

**Aufwand** = geschätzte aktive Prompting-Zeit bis zum lauffähigen MVP: 🟢 S ≤ 1h · 🟡 M ≈ 1.5h · 🔴 L ≈ 2h (am Limit, wenig Puffer). Für Testen und Deploy kommt grob die gleiche Zeit noch einmal dazu.

**Gibt es schon** stammt aus meinem Wissen, nicht aus einer Websuche. «Ja» heisst, es gibt praktisch dieselbe App; «Ähnlich» heisst, das Prinzip existiert, aber nicht unser Twist; «–» heisst, mir ist kein direktes Vorbild bekannt.

## Duplikate

Ideen mit fast gleichem Kern. Pro Gruppe höchstens eine in den Kalender nehmen.

| Gruppe | IDs | Vorschlag |
|---|---|---|
| Lebensmittel-Frische | LH-06 Leftover Countdown, LH-48 Obst fürs Znüni, LH-13 Pantry Scan | LH-06 (einfachste), LH-13 nur mit Scan-Twist |
| Lautstärke messen | LH-09 Noise Light, LH-23 Rinri | LH-09 (sofort sichtbar) |
| Pflanzenpflege | LH-10 Plant Pal, LH-25 Giess-Runde, LH-20 Frost-Garten | LH-25 (QR-Twist) oder LH-20 (Live-Frost) |
| Kinder-Timer | LH-03 Kid Clock, LH-56 Fair-Teilen, LH-52 Aufräum-Song, LH-40 Zahn-Quadrant | eine davon |
| Kinder-Routine | LH-28 Lama-Bettzeit, LH-14 Runa Run | LH-14 (Wettlauf-Twist) |
| Licht-Wecker | LH-42 Inti Wecker, LH-50 Leise-Morgen | LH-50 (einfacher, Kinder) |
| Tagebuch / Notizen | LH-19 Traum-Stein, LH-39 Ohr für später, LH-37 Trauer-Raum, LH-38 Sorgen-Box | LH-38 (klarster Twist) |
| Orts-Logbuch | LH-27 Angelnotizen, LH-44 Pause unterm Himmel, LH-33 Nachtfoto-Notizbuch, LH-29 Kletterbuch | eine davon |
| GPS-Tracking | LH-15 Runde ums Haus, LH-31 Fahrtenbuch, LH-35 Familien-Höhenmeter | LH-15 |
| Wo ist mein Zeug | LH-43 Wo ist…?, LH-47 Leih-Liste | eine davon |
| Pausen | LH-32 Steh auf, LH-34 Dehn-Pause | eine davon |
| Meetings | LH-05 Meeting Meter, LH-53 Rede-Uhr | LH-05 (Wow) oder LH-53 |
| Tageslicht | LH-16 Inti Gassi, LH-58 Licht-Konto | LH-58 |
| Fragen/Symptome loggen | LH-41 Zahnarzt-Fragen, LH-54 Fragezettel, LH-45 Krank-Log | LH-45 (am nützlichsten) |

Über die Kategorien hinweg: LH-07 Box Breath / Mut-Atem ≈ AR-17; LH-09 Noise Light ≈ MG-79.

## Gibt es schon (fast identisch)

Diese Ideen haben ein bekanntes, praktisch gleiches Vorbild. Sie gehen nur mit eigenem Twist in den Kalender.

- LH-02 **Gift Ledger**: Giftster, Elfster
- LH-03 **Kid Clock**: Time Timer
- LH-07 **Box Breath / Mut-Atem**: Apple Atmen, viele Atem-Apps
- LH-09 **Noise Light**: Bouncy Balls, Too Noisy
- LH-10 **Plant Pal**: Planta, Greg
- LH-11 **Habit Chain**: Loop Habit Tracker, Streaks
- LH-15 **Runde ums Haus**: Strava, Runkeeper
- LH-19 **Traum-Stein**: Traumtagebuch-Apps
- LH-22 **Putz-Pegel**: Tody (gleiches Pegel-Prinzip)
- LH-23 **Rinri**: Apple-Watch-Lärm
- LH-24 **Reihenzähler**: Strick-Zähler-Apps
- LH-31 **Fahrtenbuch**: viele Fahrtenbuch-Apps
- LH-32 **Steh auf**: Apple-Watch-Steherinnerung
- LH-34 **Dehn-Pause**: Stretching-Apps
- LH-36 **Wehen-Timer**: viele Wehen-Timer
- LH-40 **Zahn-Quadrant**: Brush DJ, Oral-B-App
- LH-42 **Inti Wecker**: Philips Wake-up Light
- LH-50 **Leise-Morgen**: OK-to-wake-Lichter (z.B. Hatch)
- LH-54 **Fragezettel**: jede To-do-App

## Schwierig mit unseren Ressourcen

Browser-only, kein Backend, 2h Prompting:

- **Hintergrund / Bildschirm aus** (4): Browser-Apps laufen nicht weiter, wenn der Bildschirm aus ist: kein Hintergrund-GPS, kein Schrittzählen, Wecker brauchen ein offenes Handy am Strom. Betrifft LH-15, LH-31, LH-42, LH-50.
- **Erinnerungen / Push** (6): Ohne Server gibt es keine verlässlichen Push-Erinnerungen; sie kommen nur, solange die App offen ist. Betrifft LH-10, LH-12, LH-20, LH-32, LH-39, LH-47.
- **iPhone-Einschränkungen** (2): iPhone-Safari hat keine Vibration und verlangt für Bewegungssensoren eine Freigabe per Tap. Betrifft LH-07, LH-13.
- **Kamera / ML-Modell** (1): Kamera-Freigabe, Modell-Download (MediaPipe) und Licht machen das Testen langsamer. Betrifft LH-08.
- **Sprache / Audio** (2): Spracherkennung nur in Chrome/Safari, Latenz und Klangqualität brauchen Feintuning. Betrifft LH-19, LH-51.
- **Kein Sync / Teilen** (3): Ohne Backend sieht jedes Gerät nur seine eigenen Daten. Betrifft LH-25, LH-35, LH-49.
- **Inhalte / Levels / Gestaltung** (1): Levels, Wortlisten und Grafiken zu erstellen frisst oft mehr Zeit als der Code. Betrifft LH-55.
- **Am 2h-Limit** (2): LH-08 Posture Ping, LH-13 Pantry Scan. Nur mit Wochenend-Puffer einplanen.

## Kandidaten

Tech: `web` Browser · `api` öffentliche API · `gps` Standort · `cam` Kamera · `mic` Mikrofon · `motion` Sensoren · `ml` Modell im Browser · `phys` Physik · `3d` three.js · `print` druckbar

| ID | App | Mini-MVP-Spec | Aufwand | Risiko | Gibt es schon | Duplikat von | Tech | Herkunft |
|---|---|---|---|---|---|---|---|---|
| LH-01 | **Leave Now** | Haltestelle suchen (transport.opendata.ch), Gehzeit setzen. Grosser Countdown «Los in 4 Min» für die nächsten 3 Abfahrten, Refresh alle 30 s, Favoriten lokal. | 🟢 S 1h | Verspätungen nur teilweise in den Daten | Ähnlich: SBB-App, Transit | – | api | CANDIDATES L01 |
| LH-02 | **Gift Ledger** | Personen mit Budget; pro Person Ideen mit Preis und Status (Idee → gekauft → verpackt). Budget-Balken, Gesamtsumme, JSON-Export. | 🟢 S 1h | – | Ja: Giftster, Elfster | – | web | CANDIDATES L03 |
| LH-03 | **Kid Clock** | Minuten wählen (Presets), Vollbild-Kreis schrumpft, Farbwechsel in der letzten Minute, sanfter Ton am Ende, Wake Lock. | 🟢 S 0.5h | – | Ja: Time Timer | LH-56, LH-52, LH-40 | web | CANDIDATES L05 |
| LH-04 | **Token Bank** | Kinder-Profile mit Token-Stand, Eltern-PIN für +/−, Verlauf mit Grund. Einlösen startet einen Bildschirmzeit-Timer. | 🟢 S 1h | PIN ist nur Spielschutz | Ähnlich: Familien-Belohnungs-Apps | – | web | CANDIDATES L06 |
| LH-05 | **Meeting Meter** | Anzahl Personen und Stundensatz eingeben, Start → grosse tickende CHF-Zahl, Pause, Endbetrag teilen. | 🟢 S 0.5h | – | Ähnlich: Meeting-Kosten-Rechner | LH-53 | web | CANDIDATES L08 |
| LH-06 | **Leftover Countdown** | Behälter erfassen (Name, Datum, Haltbarkeit). Liste farbig nach Alter, älteste oben, «gegessen» und «weg» als Knöpfe. | 🟢 S 0.5h | – | Ähnlich: NoWaste | LH-48, LH-13 | web | CANDIDATES L12 |
| LH-07 | **Box Breath / Mut-Atem** | Muster wählen (Box, 4-7-8), animierte Form wächst und schrumpft mit Text-Hinweis, Rundenzähler, optional Vibration. | 🟢 S 0.5h | iPhone: keine Vibration | Ja: Apple Atmen, viele Atem-Apps | AR-17 | web, motion | CANDIDATES L18 + Wortliste #55 (Wortliste-Datei) |
| LH-08 | **Posture Ping** | MediaPipe Pose: Kopf-Schulter-Abstand kalibrieren, bei Abweichung über 10 s sanfter Ton. Alles lokal. | 🔴 L 2h | Kamera läuft dauernd, Tab muss vorne sein, Modell-Download | Ähnlich: Webcam-Haltungs-Apps | – | cam, ml | CANDIDATES L19 |
| LH-09 | **Noise Light** | Mikro-Pegel → Vollbild-Ampel mit Glättung, Empfindlichkeit kalibrieren. | 🟢 S 0.5h | Keine echten dB | Ja: Bouncy Balls, Too Noisy | LH-23, MG-79 | mic | CANDIDATES L20 |
| LH-10 | **Plant Pal** | Pflanzen mit Foto und Intervall, Liste «heute giessen», Tap setzt Datum zurück. | 🟢 S 0.5h | Erinnerung nur bei offener App | Ja: Planta, Greg | LH-25, LH-20 | web | CANDIDATES L28 |
| LH-11 | **Habit Chain** | Bis 5 Gewohnheiten, ein Tap pro Tag, Kette und Jahres-Heatmap pro Gewohnheit. | 🟢 S 1h | – | Ja: Loop Habit Tracker, Streaks | – | web | CANDIDATES L29 |
| LH-12 | **Energy Curve** | Check-in 1–5 per Tap, Tageskurve und Durchschnitt pro Stunde, beste Fokus-Stunden markiert. | 🟢 S 1h | Kein stündlicher Push ohne Server | Ähnlich: Daylio | – | web | CANDIDATES L32 |
| LH-13 | **Pantry Scan** | Barcode per Kamera (ZXing), Produktname von Open Food Facts, Ablaufdatum dazu, Vorrat nach Ablauf sortiert. | 🔴 L 2h | iOS-Safari ohne BarcodeDetector (Library nötig), OFF-Daten lückenhaft | Ähnlich: NoWaste, Open-Food-Facts-App | LH-06, LH-48 | cam, api | CANDIDATES L34 |
| LH-14 | **Runa Run** | Pro Person 3–6 Schritte; jedes Häkchen bewegt die Figur Richtung Tür, Zielzeit als Balken. | 🟢 S 1h | – | Ähnlich: Kinder-Routine-Apps | LH-28 | web | Wortliste #1 (Claude) |
| LH-15 | **Runde ums Haus** | Start/Stopp, GPS-Spur, Distanz und Dauer, Rundenvergleich; jede Runde lässt eine Pflanze wachsen. | 🟡 M 1.5h | Bildschirm muss an bleiben (kein Hintergrund-GPS) | Ja: Strava, Runkeeper | LH-31, LH-35 | gps | Wortliste #1 (ChatGPT-Upload + Wortliste-Datei) |
| LH-16 | **Inti Gassi** | Standort → Sonnenuntergang (lokal berechnet), Countdown «noch 47 Min hell», Gassi-Log per Tap mit Streak. | 🟢 S 1h | – | Ähnlich: Dogorama, Wetter-Apps | LH-58 | api | Wortliste #4 (Claude) |
| LH-17 | **Welpen-Takt** | Blöcke definieren (Spiel 5′, Übung 3′, Wasser), Intervall-Timer mit Ton, Wochenstatistik. | 🟢 S 0.5h | – | Ähnlich: Dogo | – | web | Wortliste #4 (ChatGPT-Upload) |
| LH-18 | **Slow Bite** | Mahlzeit starten, sanfter Puls im gewählten Takt, Dauer-Anzeige, Stern ab Zielzeit, Verlauf. | 🟢 S 0.5h | – | Ähnlich: HAPIfork | – | web | Wortliste #7 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-19 | **Traum-Stein** | Ein Knopf: Diktat (Web Speech) oder Tippen, Datum automatisch, Stichwort-Suche, Wortwolke. | 🟢 S 1h | Spracherkennung nur Chrome/Safari | Ja: Traumtagebuch-Apps | LH-39, LH-37, LH-38 | mic | Wortliste #10 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-20 | **Frost-Garten** | Pflanzen mit Frostgrenze auf einfachem Raster, Open-Meteo-7-Tage-Minimum, gefährdete Pflanzen rot. | 🟡 M 1.5h | Warnung nur bei offener App | Ähnlich: Wetter-Apps mit Frostwarnung | LH-10, LH-25 | api | Wortliste #13 (Claude + ChatGPT-Upload) |
| LH-21 | **Müde-Koch** | Beliebig viele Timer mit Farbe, Ton und Name, Vollbild-Kacheln, Sprachansage bei Ablauf, Wake Lock. | 🟢 S 1h | – | Ähnlich: Multi-Timer-Apps | – | web | Wortliste #16 (Claude + ChatGPT-Upload) |
| LH-22 | **Putz-Pegel** | Räume mit Intervall, Pegel steigt täglich, Eingang bei Regen schneller (Open-Meteo), Tap = geputzt, Fluss-Bild wird klarer. | 🟡 M 1.5h | – | Ja: Tody (gleiches Pegel-Prinzip) | – | api | Wortliste #19 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-23 | **Rinri** | Mikro-Pegel, Minuten über Schwelle summieren, Tagesbalken, Warnung an der Grenze. | 🟢 S 1h | Nur bei offener App, keine echten dB | Ja: Apple-Watch-Lärm | LH-09 | mic | Wortliste #22 (Claude) |
| LH-24 | **Reihenzähler** | Projekte mit Zählern, grosse +/− Tasten, Notiz pro Reihe, Wake Lock. | 🟢 S 0.5h | – | Ja: Strick-Zähler-Apps | – | web | Wortliste #22 (ChatGPT-Upload) |
| LH-25 | **Giess-Runde** | Foto, Menge, Intervall → druckbares QR-Blatt; Scan öffnet die Pflanzenseite (Daten in der URL), «gegossen» loggt auf dem Gerät der Vertretung. | 🟡 M 1.5h | Log bleibt auf dem scannenden Gerät, kein Sync | Ähnlich: Planta | LH-10, LH-20 | web, print | Wortliste #25 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-26 | **Trocken-Fenster** | Standort, Open-Meteo-15-Min-Niederschlag, Balken für 2 h, Hinweis «trocken ab 17:15 für 40 Min». | 🟢 S 1h | 15-Min-Prognose nicht überall gut | Ähnlich: MeteoSchweiz-Radar | – | api | Wortliste #28 (Claude) |
| LH-27 | **Angelnotizen** | Platz per GPS speichern mit Köder, Fang, Foto und Regel-Link; Karte (Leaflet/OSM) und Liste. | 🟡 M 1.5h | – | Ähnlich: Fishbrain | LH-44, LH-33, LH-29 | gps | Wortliste #28 (ChatGPT-Upload) |
| LH-28 | **Lama-Bettzeit** | Routine-Karten mit Emoji-Bildern, Timer pro Karte, Lama feiert am Ende, Eltern bearbeiten die Karten. | 🟢 S 1h | – | Ähnlich: Kinder-Routine-Apps | LH-14 | web | Wortliste #34 (Claude) |
| LH-29 | **Kletterbuch** | Routen (Halle, Farbe, Grad), Versuche loggen, Fortschritt pro Route, Filter «offen». | 🟢 S 1h | – | Ähnlich: Vertical-Life | LH-27, LH-44, LH-33 | web | Wortliste #34 (ChatGPT-Upload) |
| LH-30 | **Lese-Wand** | Buch mit Seitenzahl, gelesene Seiten eintragen, Figur steigt die Kletterwand hoch, Kapitel = Level. | 🟢 S 1h | – | Ähnlich: Goodreads-Challenge | – | web | Wortliste #34 (Wortliste-Datei) |
| LH-31 | **Fahrtenbuch** | Start/Stopp, GPS-Distanz, Zweck wählen, Monatsliste, CSV-Export. | 🟡 M 1.5h | Bildschirm muss an bleiben, GPS-Drift | Ja: viele Fahrtenbuch-Apps | LH-15, LH-35 | gps | Wortliste #37 (Claude + Wortliste-Datei) |
| LH-32 | **Steh auf** | Umschalter Sitzen/Stehen, Zeiten summiert, Erinnerung nach X Min, Tagesbilanz. | 🟢 S 0.5h | Erinnerung nur bei offenem Tab | Ja: Apple-Watch-Steherinnerung | LH-34 | web | Wortliste #40 (Claude + Wortliste-Datei) |
| LH-33 | **Nachtfoto-Notizbuch** | Foto hochladen, EXIF lesen (Zeit, Ort, Blende, ISO, Belichtung), Karte, Notiz, Liste zum Nachstellen. | 🟢 S 1h | Viele Handys entfernen GPS-EXIF beim Upload | Ähnlich: PhotoPills | LH-27, LH-44, LH-29 | web | Wortliste #40 (ChatGPT-Upload) |
| LH-34 | **Dehn-Pause** | Übungen (Name, Dauer, Emoji) zur Routine zusammenstellen, Timer mit Ansage, Pausen einstellbar. | 🟢 S 1h | – | Ja: Stretching-Apps | LH-32 | web | Wortliste #43 (Claude + ChatGPT-Upload) |
| LH-35 | **Familien-Höhenmeter** | Familienmitglieder, Stockwerke und Spaziergänge per Tap, gemeinsamer Fortschritt Richtung Eiger-Gipfel als Bergbild. | 🟢 S 1h | Kein Sync: ein Gerät für alle | Ähnlich: Treppen-Challenges | LH-15, LH-31 | web | Wortliste #46 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-36 | **Wehen-Timer** | Grosser Start/Stopp-Knopf, Liste mit Dauer und Abstand, Durchschnitt der letzten Stunde, Wake Lock. | 🟢 S 0.5h | Medizinischer Disclaimer nötig | Ja: viele Wehen-Timer | – | web | Wortliste #52 (Claude) |
| LH-37 | **Trauer-Raum** | Tagesfrage, freier Eintrag, Erinnerungsstücke (Foto, Zitat), Kalender der Einträge; nur lokal, optional PIN. | 🟢 S 1h | Sensible Daten nur lokal, kein Backup | Ähnlich: Journal-Apps | LH-19, LH-39, LH-38 | web | Wortliste #52 (Wortliste-Datei) |
| LH-38 | **Sorgen-Box** | Sorge mit Datum notieren, nach X Tagen «eingetroffen? ja/teilweise/nein», Statistik. | 🟢 S 1h | – | Ähnlich: Worry Tree | LH-19, LH-39, LH-37 | web | Wortliste #55 (Claude) |
| LH-39 | **Ohr für später** | Audio aufnehmen (MediaRecorder), Titel, offene Punkte als Checkliste, Wiedervorlage-Datum. | 🟢 S 1h | Audio im Browser-Speicher begrenzt, Erinnerung nur bei offener App | Ähnlich: Sprachmemos | LH-19, LH-37, LH-38 | mic | Wortliste #55 (ChatGPT-Upload) |
| LH-40 | **Zahn-Quadrant** | 2-Min-Timer in vier Quadranten à 30 s mit Mund-Grafik, Ton beim Wechsel, Streak pro Kind. | 🟢 S 0.5h | – | Ja: Brush DJ, Oral-B-App | LH-03, LH-56, LH-52 | web | Wortliste #58 (Claude) |
| LH-41 | **Zahnarzt-Fragen** | Beschwerden loggen (Zahn auf Schema antippen, Auslöser, Stärke), Fragenliste, Text-Export für den Termin. | 🟢 S 1h | – | Ähnlich: Symptom-Tagebücher | LH-54, LH-45 | web | Wortliste #58 (ChatGPT-Upload) |
| LH-42 | **Inti Wecker** | Weckzeit setzen, 20 Min vorher Farbverlauf von dunkelrot zu hellgelb im Vollbild, Ton zur Weckzeit, Wake Lock. | 🟢 S 1h | Handy muss die ganze Nacht offen und am Strom sein | Ja: Philips Wake-up Light | LH-50 | web | Wortliste #61 (Claude) |
| LH-43 | **Wo ist…?** | Ein Feld: Gegenstand + Ort (optional Foto), Suche, zuletzt geändert. | 🟢 S 0.5h | – | Ähnlich: Notiz-Apps | LH-47 | web | Wortliste #64 (Claude) |
| LH-44 | **Pause unterm Himmel** | Orte speichern (GPS, Sitzplatz, Essen, ruhig?), Filter: Gehzeit bis zum Ort ≤ verfügbare Zeit. | 🟡 M 1.5h | – | Ähnlich: Google Maps «Gespeichert» | LH-27, LH-33, LH-29 | gps | Wortliste #64 (ChatGPT-Upload) |
| LH-45 | **Krank-Log** | Kind wählen, Fieber/Medikament/Zeit loggen, Intervall vom Beipackzettel → «frühestens wieder 18:30», Verlaufs-Chart. | 🟢 S 1h | Nur Log, keine Dosierungsangaben | Ähnlich: Medikamenten-Tracker | LH-41, LH-54 | web | Wortliste #67 (Claude) |
| LH-46 | **Brunnen-Finder** | Standort, Overpass-Abfrage nach Trinkbrunnen im Umkreis, nächste 5 mit Distanz und Richtung, Karte. | 🟢 S 1h | Overpass manchmal langsam | Ähnlich: OSM-Karten-Apps | – | api, gps | Wortliste #70 (Claude) |
| LH-47 | **Leih-Liste** | Was, an wen, wann; «zurück»-Knopf; Überfälliges oben in Rot. | 🟢 S 0.5h | Erinnerung nur bei offener App | Ähnlich: Leih-Tracker-Apps | LH-43 | web | Wortliste #73 (Claude) |
| LH-48 | **Obst fürs Znüni** | Obst mit Reifegrad und Datum, Reife steigt automatisch, Liste «zuerst essen». | 🟢 S 0.5h | – | Ähnlich: NoWaste | LH-06, LH-13 | web | Wortliste #73 (ChatGPT-Upload) |
| LH-49 | **Zeitkonto** | Personen, Einträge «ich half X 1h» bzw. «X half mir 30′», Saldo pro Person. | 🟢 S 0.5h | Nur eigene Sicht, kein geteiltes Konto | Ähnlich: Zeitvorsorge KISS | – | web | Wortliste #76 (ChatGPT-Upload) |
| LH-50 | **Leise-Morgen** | Aufstehzeit setzen, Vollbild gelb bis dahin, dann grün mit Sonne, gedimmt, Wake Lock. | 🟢 S 0.5h | Handy die ganze Nacht offen | Ja: OK-to-wake-Lichter (z.B. Hatch) | LH-42 | web | Wortliste #79 (Claude) |
| LH-51 | **Wort der Woche** | Ein Wort pro Woche auf DE/ES/QU mit Emoji, eigene Aussprache aufnehmen, Sprachausgabe für DE/ES, Mini-Quiz, Streak. | 🟡 M 1.5h | Sprachausgabe kann kein Quechua → eigene Aufnahme | Ähnlich: Duolingo, Anki | – | mic | Wortliste #82 (Claude + ChatGPT-Upload) |
| LH-52 | **Aufräum-Song** | Länge wählen, generierte Musik stoppt zufällig, Punkte pro Runde. | 🟢 S 1h | Keine Musik von Streamingdiensten | – | LH-03, LH-56, LH-40 | web | Wortliste #85 (Claude) |
| LH-53 | **Rede-Uhr** | Namen anlegen, Tap = spricht gerade, Zeiten laufen, Kuchendiagramm am Ende. | 🟢 S 0.5h | – | Ähnlich: Meeting-Timer | LH-05 | web | Wortliste #88 (Claude) |
| LH-54 | **Fragezettel** | Fragen erfassen, gelb = wichtig, nach dem Gespräch abhaken, Liste pro Person. | 🟢 S 0.5h | Wenig originell | Ja: jede To-do-App | LH-41, LH-45 | web | Wortliste #88 (ChatGPT-Upload) |
| LH-55 | **Tandem-Timer** | Zwei Sprachen, Intervall, grosse Anzeige wer dran ist, Wechselsignal, Themenkarte pro Runde. | 🟢 S 0.5h | Themenkarten müssen geschrieben werden | Ähnlich: Schachuhr | – | web | Wortliste #91 (Claude) |
| LH-56 | **Fair-Teilen** | Kinder-Namen und Dauer, Timer zeigt wer dran ist, Wechselsignal, Tagesbilanz. | 🟢 S 0.5h | – | Ähnlich: Turn-Timer-Apps | LH-03, LH-52, LH-40 | web | Wortliste #94 (Claude) |
| LH-57 | **Urlaubs-Check** | Checkliste (Herd, Fenster, Wasser …), jeder Punkt braucht ein Foto mit Zeitstempel, Übersicht «alles belegt». | 🟢 S 1h | Fotos im Browser-Speicher | Ähnlich: Checklisten-Apps | – | cam | Wortliste #97 (Claude) |
| LH-58 | **Licht-Konto** | Tap «war draussen» mit Dauer, Tageslicht heute vs. 21. Dezember (lokal berechnet), Wochenbalken. | 🟢 S 1h | – | Ähnlich: Daylight-Apps | LH-16 | api | Wortliste #100 (Claude + ChatGPT-Upload) |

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
