
## Prototyp V2 (überarbeitet)

- **Gravitation ~8× stärker** (G 26000 → 220000), spürbare Slingshot-Kurven
- Sonde als **🛰️-Emoji** mit Trail; Kamera folgt der Sonde (Bildbewegung), Live-Speed in km/s (Beschleunigung)
- **Zurückziehen per Wisch 0.5–2 cm** (0–76 px) = Kraft 0–100 %; **Schussrichtung als grüner Pfeil + Prozent-Anzeige**; **punktierte Parabel-Vorschau** (simuliert echte Physik inkl. bewegter Himmelskörper)
- **Minimap** oben rechts (Level-Übersicht, Planeten, Loch, Ziel, Sonde, Kamera-Ausschnitt)
- **5 initiale Level** (headless per Node-Simulation getestet, alle lösbar): Wand-Planet, Doppel-Dock (weiches Einpädeln < 320 px/s), schwarzes Loch, bewegende Kometen/Aliens + 🎅🛷-Schlitten als Ziel, bewegender Mond + Loch + Komet
- Ziele: Zone 🚩, Planet-Dock 🎯 oder Santa-Schlitten 🎅🛷; schwarze Löcher/Kometen/Aliens = tödlich

## Design-Spezifikation (V2)

**Ziel:** Slingshot-Puzzle über 5 Level in einer 1400×1000-Welt; Sonde per Gummiband ins Ziel bringen (Zone 🚩 / Planet-Dock 🎯 weich < 320 px/s / Santa-Schlitten 🎅🛷). Schwarze Löcher, Kometen, Aliens = tödlich.

**Steuerung**
- Sonde am Schleuder-Punkt antippen und **zurückziehen (Wisch 0,5–2 cm = 0–76 px)**; loslassen = Abschuss in Gegenrichtung des Zugs
- Kraft = Zuglänge / 76 px → 0–100 %, **defensiv gedeckelt**: v = 110 + Kraft × 500 px/s (max ~610 px/s), Abbruch < 14 px
- **Während des Ziehens:** grüner Richtungspfeil (Länge ∝ Kraft) + Prozent am Finger + HUD-Pill «Kraft % · km/s» + **punktierte Parabel-Vorschau** (echte Physik-Simulation, 9 s, grün bei Treffer)

**HUD & Navigation**
- Oben: Level-Name, Schüsse 🛰️, Live-Speed km/s, Kraft %, ↺ Level, ☰ Menü
- **Minimap oben rechts:** whole-Level-Übersicht, zoombar ×1/×2/×4 (🔍+/🔍−, zentriert auf die Sonde), zeigt Planeten, Loch, Ziel, Sonde, Kamera-Rechteck **und aktuelle Kraft %**
- **Off-Screen-Indikatoren:** Pfeil am Bildrand Richtung Ziel (grün, «Ziel X m») und zur nächsten Gefahr (rot, «☄️/🛸 X m») — nächstes Objekt immer sichtbar
- Kamera folgt der Sonde weich (Lerp 0,08)

**Physik** (im `PHYSICS-BLOCK` extrahierbar, headless testbar): G = 220000, Kraft = m·G / max(d², (r+8)²), 4 Substeps/Frame, Dock-Max 320 px/s, Abpraller ×0,45. Alle 5 Level per Winkelsuche (2°-Raster, Kraft 15–100 %) als lösbar verifiziert (`node`-Test gegen die echte Simulation).

**Level-Design-Prinzipien:** Wand-Planet blockt die direkte Linie (Kurve nötig), Loch teils auf der Schusslinie (Slingshot-Manöver), bewegende Objekte (Orbit-Mond, lineare Kometen/Aliens), 3–4 Schüsse pro Level, Fortschritt in localStorage.

**Farben:** Hintergrund #070d1f→#0d1530, Akzent Gold #fbbf24, Ziel grün #4ade80, Gefahr rot #f87171, Loch violett #c084fc.

## V3 – Kampagne und Editor

- 30 Varianten in fünf Sonnensystemen, grössere Ziele im Trainingsorbit, Sternwertung nach Versuchen und lokale Bestwerte.
- Gemeinsamer fester Physik-Zeitschritt für Flug und Vorschau (60 Hz, vier Substeps), vollständige Flugbahn, eingefrorene Welt beim Zielen, abgebrochene Pointer-Geste verwirft den Schuss.
- Übersicht über die ganze Welt als Standard; alternative Folgeansicht. Wischen auf dem Spielfeld zielt relativ zur Startposition des Fingers. Flug endet spätestens nach zwölf Sekunden.
- Tagesmission aus der Kampagne mit UTC-Datums-Seed und separatem Tagesrekord. Editor für Ziel, zwei Planeten, Gravitation und Versuche; eigene Level lassen sich testen und via URL teilen.
- Altes Freischaltlevel wird auf das entsprechende Sonnensystem migriert.

**Test**: `node test.mjs` prüft alle 30 Missionen mit einer Winkel-/Kraftraster-Suche und vergleicht die gefundene Lösung mit der festen Schrittfolge. Die Missionen sind lösbare Varianten, keine 30 unabhängig von Hand entworfenen Level. Die tatsächliche Schwierigkeit und neue Mechaniken wie Wurmlöcher bleiben ein weiterer Spieltest bzw. Ausbau.

## V4 – Anspruchsvollere Missionen

- Grössere Planeten, kleinere Trefferzonen, vier bzw. drei Versuche und langsameres Andocken.
- Flugvorschau nur für die ersten 0,65 Sekunden, ohne Treffer-Prognose; letzter Versuch als gestrichelte Flugspur mit Winkel und Kraft zum Nachjustieren.
- Sechs Umlaufbahn-Missionen: Sonde muss eine volle kontinuierliche Umrundung im markierten Ring schaffen. Beim Verlassen des Rings verfällt der Fortschritt. Eigene feinere Kraftskala für genaue Touch-Eingabe.
- Bestehende URL-Level, Fortschritts- und Bestwertspeicher bleiben kompatibel.

Test: `node test.mjs` prüft alle 30 Level und den vollständigen Orbit mit derselben Physik wie im Spiel. Chromium-Mobiltest prüft Start, Schuss, Ergebnis und letzten Versuch. Die Herausforderung im realen Spiel bleibt subjektiv und muss auf echten Touch-Geräten geprüft werden.

## V5 – Tür 14 (13.12.)

- Grössere, detaillierte Planeten; im Hochformat steht die Welt um 90° gedreht.
- Keine Flugvorschau mehr, dafür bleibt der letzte Schuss deutlich sichtbar.
- Trainingsorbit leichter (grössere Zone, stärkere Gravitation), Töne, Effekte, neue Levelauswahl.
