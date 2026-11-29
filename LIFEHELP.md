# 🧭 Lifehelp: Kandidaten für 8 Türen

Alle Lifehelp-Kandidaten aus zwei Pools, zusammengelegt und von klaren Duplikaten bereinigt:

- [`CANDIDATES.md`](CANDIDATES.md): Brainstorm, gefiltert (Texte auf Englisch)
- [`MERGED-APP-IDEAS.md`](MERGED-APP-IDEAS.md): Ideen aus der Wortliste von Claude und ChatGPT, gefiltert

Alle haben bereits den Filter bestanden: max. 2h Vibe-Coding, kein Single-Prompt-Inline-Ergebnis. **58 Kandidaten, davon werden 8 gewählt.**

Tech: `web` Browser · `api` öffentliche API · `gps` Standort · `cam` Kamera · `mic` Mikrofon · `motion` Sensoren · `ml` Modell im Browser · `phys` Physik · `3d` three.js · `print` druckbar · `llm` optionaler LLM-Call

| ID | App | Idee / MVP | Tech | Herkunft |
|---|---|---|---|---|
| LH-01 | **Leave Now** | Countdown to when you must leave the house to catch your tram/train. MVP: Pick a stop, set walking minutes; uses Swiss transport.opendata.ch stationboard | api | CANDIDATES L01 |
| LH-02 | **Gift Ledger** | Christmas gifts per person: ideas, budget, bought/wrapped status. MVP: Per-person cards, budget bar, localStorage | web | CANDIDATES L03 |
| LH-03 | **Kid Clock** | "Five more minutes" made visible: shrinking pie timer with a friendly end sound. MVP: Fullscreen canvas timer, presets | web | CANDIDATES L05 |
| LH-04 | **Token Bank** | Kids earn and spend screen-time tokens, with a parent PIN. MVP: Balance, earn/spend buttons, history | web | CANDIDATES L06 |
| LH-05 | **Meeting Meter** | A live ticker of what this meeting costs. MVP: Attendees × hourly rate, big ticking number | web | CANDIDATES L08 |
| LH-06 | **Leftover Countdown** | Log containers going into the fridge; they turn red before they spoil. MVP: Add item + date, colour-coded list | web | CANDIDATES L12 |
| LH-07 | **Box Breath / Mut-Atem** | Animierter Atem-Pacer mit Vibration (Box, 4-7-8) für ruhige oder mutige Momente. | web, motion | CANDIDATES L18 + Wortliste #55 (Wortliste-Datei) |
| LH-08 | **Posture Ping** | Webcam notices you slouching and nudges you. MVP: MediaPipe Pose, calibrate, threshold alert | cam, ml | CANDIDATES L19 |
| LH-09 | **Noise Light** | Traffic light that reacts to room volume (classroom, dinner table). MVP: Mic level → green/yellow/red, sensitivity slider | mic | CANDIDATES L20 |
| LH-10 | **Plant Pal** | Per-plant watering rhythm, "needs water today" list. MVP: Plant cards, intervals, notifications | web | CANDIDATES L28 |
| LH-11 | **Habit Chain** | One-tap habits with a visible chain and a year heatmap. MVP: Habit list, heatmap | web | CANDIDATES L29 |
| LH-12 | **Energy Curve** | Hourly energy check-in that finds your best focus hours. MVP: 1–5 taps, daily/weekly curve | web | CANDIDATES L32 |
| LH-13 | **Pantry Scan** | Scan barcodes into a pantry list with best-before dates. MVP: Camera barcode → Open Food Facts lookup | cam, api | CANDIDATES L34 |
| LH-14 | **Runa Run** | Morgen-Routine als Wettlauf: jedes Familienmitglied hakt seine Checkliste ab, die Figuren rennen zur Haustür. | web | Wortliste #1 (Claude) |
| LH-15 | **Runde ums Haus** | Zeichnet die übliche Laufrunde per GPS auf und vergleicht beim nächsten Start Distanz und Dauer. Jede Runde lässt einen virtuellen Garten wachsen. | gps | Wortliste #1 (ChatGPT-Upload + Wortliste-Datei) |
| LH-16 | **Inti Gassi** | Tageslicht-Countdown bis Sonnenuntergang plus Gassi-Log mit Streak. | api | Wortliste #4 (Claude) |
| LH-17 | **Welpen-Takt** | Welpentraining in Spielblöcke takten, mit Signal für Wasserpausen. | web | Wortliste #4 (ChatGPT-Upload) |
| LH-18 | **Slow Bite** | Ess-Tempo-Begleiter: ein dezenter Puls gibt selbst gewählte Pausen zwischen den Bissen vor, pro ruhige Mahlzeit gibt es einen Stern. | web | Wortliste #7 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-19 | **Traum-Stein** | Traumnotiz morgens per Sprache, im Dark Mode. Später über eigene Stichwörter wiederfinden, Wortwolke über Wochen. | mic | Wortliste #10 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-20 | **Frost-Garten** | Gartenplan zeichnen, Pflanzen markieren. Die nächste Frostnacht (Open-Meteo) zeigt, was abgedeckt oder reingeholt werden muss. | api | Wortliste #13 (Claude + ChatGPT-Upload) |
| LH-21 | **Müde-Koch** | Mehrere Koch-Timer parallel, jeder mit eigener Farbe und eigenem Ton, riesig lesbar, mit Sprachansage. | web | Wortliste #16 (Claude + ChatGPT-Upload) |
| LH-22 | **Putz-Pegel** | Jeder Raum hat einen Schmutz-Pegel, der täglich steigt. Eingang und Schuhe steigen an Regentagen schneller (Wetter-API). Antippen heisst geputzt. Ein Fluss-Visual wird klarer, je mehr du putzt. | api | Wortliste #19 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-23 | **Rinri** | Lärm-Dosimeter: das Mikro misst die Lautstärke über den Tag und warnt bei zu viel Belastung. | mic | Wortliste #22 (Claude) |
| LH-24 | **Reihenzähler** | Reihen beim Flechten oder Stricken zählen und den letzten Schritt speichern. | web | Wortliste #22 (ChatGPT-Upload) |
| LH-25 | **Giess-Runde** | Foto und Intervall pro Pflanze, QR-Sticker für die Ferien-Vertretung. Der Scan loggt das Giessen. | web, print | Wortliste #25 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-26 | **Trocken-Fenster** | Minutengenaue Regenprognose für deinen Weg: wann kommt das nächste trockene Fenster? | api | Wortliste #28 (Claude) |
| LH-27 | **Angelnotizen** | Angelplätze per GPS mit Köder, Fang und Link zu den örtlichen Regeln. | gps | Wortliste #28 (ChatGPT-Upload) |
| LH-28 | **Lama-Bettzeit** | Bettgeh-Routine für Kinder: Bilderkarten mit Lama-Maskottchen und Timer pro Schritt. | web | Wortliste #34 (Claude) |
| LH-29 | **Kletterbuch** | Route, Grad und letzten Versuch festhalten, damit du beim nächsten Hallenbesuch weitermachst. | web | Wortliste #34 (ChatGPT-Upload) |
| LH-30 | **Lese-Wand** | Das Buch als Kletterwand: jede gelesene Seite ist ein Griff höher, jedes Kapitel ein Level. | web | Wortliste #34 (Wortliste-Datei) |
| LH-31 | **Fahrtenbuch** | Start/Stopp misst die GPS-Distanz, die Monatsliste geht als CSV in die Spesen. | gps | Wortliste #37 (Claude + Wortliste-Datei) |
| LH-32 | **Steh auf** | Sitz/Steh-Tracker fürs Stehpult mit Erinnerung und Tagesbilanz. Mit kurzem Haltungs-Hinweis. | web | Wortliste #40 (Claude + Wortliste-Datei) |
| LH-33 | **Nachtfoto-Notizbuch** | Nachtfoto hochladen, Ort, Zeit und Kameraeinstellungen kommen aus den EXIF-Daten, zum späteren Nachstellen. | web | Wortliste #40 (ChatGPT-Upload) |
| LH-34 | **Dehn-Pause** | Eigene Bodenübungs-Routine mit animierter Figur, einstellbaren Pausen und Timer. | web | Wortliste #43 (Claude + ChatGPT-Upload) |
| LH-35 | **Familien-Höhenmeter** | Spaziergänge mit Dauer, Treppen und Rastplätzen sammeln und gemeinsam den Eiger besteigen. Gespeicherte Runden nach verfügbarer Zeit filtern. Optional als Treppen-Duell mit Mama. | web | Wortliste #46 (Claude + ChatGPT-Upload + Wortliste-Datei) |
| LH-36 | **Wehen-Timer** | Kontraktionen per Start/Stopp messen: Dauer, Abstand, Verlauf. Ersetzt keine Hebamme. | web | Wortliste #52 (Claude) |
| LH-37 | **Trauer-Raum** | Geschütztes Trauer-Journal mit sanften Tagesfragen und Erinnerungsstücken, nur lokal gespeichert. | web | Wortliste #52 (Wortliste-Datei) |
| LH-38 | **Sorgen-Box** | Sorgen notieren, später prüfen, ob sie eingetroffen sind. | web | Wortliste #55 (Claude) |
| LH-39 | **Ohr für später** | Nach einem schwierigen Gespräch Sprachnotizen machen, offene Punkte werden Erinnerungen. | mic | Wortliste #55 (ChatGPT-Upload) |
| LH-40 | **Zahn-Quadrant** | 2-Minuten-Putzbegleiter mit Quadranten-Animation und Kinder-Streak. | web | Wortliste #58 (Claude) |
| LH-41 | **Zahnarzt-Fragen** | Loggen, wann Beschwerden auftreten, und Fragen für den nächsten Termin sammeln. | web | Wortliste #58 (ChatGPT-Upload) |
| LH-42 | **Inti Wecker** | Das Handy simuliert 20 Minuten vor dem Wecker einen Sonnenaufgang. | web | Wortliste #61 (Claude) |
| LH-43 | **Wo ist…?** | Schnell notieren, wo du etwas hingelegt hast, später suchen. | web | Wortliste #64 (Claude) |
| LH-44 | **Pause unterm Himmel** | Ruhige Pausenorte mit Sitzplatz und Essen speichern und nach der Zeit bis zum nächsten Termin filtern. | gps | Wortliste #64 (ChatGPT-Upload) |
| LH-45 | **Krank-Log** | Fieber und Medikamenten-Zeitpunkte loggen, das Intervall vom Beipackzettel, zeigt den nächsten frühesten Zeitpunkt. | web | Wortliste #67 (Claude) |
| LH-46 | **Brunnen-Finder** | Nächster Trinkbrunnen in der Nähe (OpenStreetMap), ideal für Zürich. | api, gps | Wortliste #70 (Claude) |
| LH-47 | **Leih-Liste** | Wem hast du was ausgeliehen? Mit Erinnerung nach X Wochen. | web | Wortliste #73 (Claude) |
| LH-48 | **Obst fürs Znüni** | Obstvorrat und Reifegrad erfassen und sehen, was zuerst gegessen werden muss. | web | Wortliste #73 (ChatGPT-Upload) |
| LH-49 | **Zeitkonto** | Kleine Gefälligkeiten festhalten: wer hat wie viel Zeit angeboten oder eingelöst. | web | Wortliste #76 (ChatGPT-Upload) |
| LH-50 | **Leise-Morgen** | Aufsteh-Licht für Kinder: gelb heisst im Bett bleiben, grün heisst aufstehen. | web | Wortliste #79 (Claude) |
| LH-51 | **Wort der Woche** | Wörter aus Gesprächen sammeln, auf DE, ES und QU, eigene Aussprache aufnehmen, Mini-Quiz-Streak. | mic | Wortliste #82 (Claude + ChatGPT-Upload) |
| LH-52 | **Aufräum-Song** | Musik läuft, die Kinder räumen auf, bis sie stoppt. Punkte pro Runde. | web | Wortliste #85 (Claude) |
| LH-53 | **Rede-Uhr** | Meeting-Redezeit: Namen antippen und die Verteilung sehen. | web | Wortliste #88 (Claude) |
| LH-54 | **Fragezettel** | Offene Fragen sammeln, gelb priorisieren und nach dem Gespräch abhaken. | web | Wortliste #88 (ChatGPT-Upload) |
| LH-55 | **Tandem-Timer** | Sprachtandem: Wechselsignal zwischen den Sprachen und Themenkarten. | web | Wortliste #91 (Claude) |
| LH-56 | **Fair-Teilen** | Tablet- oder Spielzeug-Zeit gerecht zwischen Geschwistern: Wechsel-Timer mit Namen. | web | Wortliste #94 (Claude) |
| LH-57 | **Urlaubs-Check** | Abfahrts-Checkliste mit Foto-Beweis, damit unterwegs kein Zweifel bleibt. | cam | Wortliste #97 (Claude) |
| LH-58 | **Licht-Konto** | Per Tipp festhalten, wann du draussen warst. Zeigt den Tageslichtgewinn seit der Wintersonnenwende und plant kurze Lichtpausen. | api | Wortliste #100 (Claude + ChatGPT-Upload) |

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
