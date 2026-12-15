# Bewegungs-Pause · LH-34

Erweiterung der Dehn-Pause mit drei Modi: **Dehnen, Physio und HIIT**.

- Dehnen: Büro-Pause und Ganzkörper-Routine.
- Physio: Sanfte Mobilität sowie Rücken & Schulter. Allgemeine Übungen mit kurzen Anleitungen. Individuelle Therapieübungen lassen sich selbst erfassen.
- HIIT: 7-Minuten-Training (7 × 40 Sekunden + 20 Sekunden Erholung, inklusive letzter Erholung) und eine kurze Intervallpause.
- Pro Modus eigene Übungen, Dauer, Symbole, Anleitungen, Erholungszeit, Durchgänge und letzte Erholung.
- Timer mit Sprachansage (abschaltbar), Pause/Fortsetzen, Überspringen, Beenden und Wiederholen. Die Restzeit basiert auf der Uhrzeit, damit ein gedrosselter Hintergrund-Tab den Ablauf nicht verlängert.
- Lokaler Speicher für alle drei Routinen, Migration bisheriger Dehn-Pause-Daten (V1). Kein Konto oder Backend.

[Bewegungs-Pause öffnen](https://24times26.github.io/mng-overview/reserve/LH-34-dehn-pause/)

Responsive, kein Build-Schritt. Sprachansage und Wake Lock hängen vom Browser ab.

## Bewegungsprogramme aus der Excel-Vorlage

Der Katalog `programs.js` enthält alle 84 Übungen des bereitgestellten Workbooks, aufgeteilt in sieben Programme und jeweils Büro/Zuhause. Stufen 1–3 sind pro Übung mit ihrer ursprünglichen Dosierung auswählbar (42 Programmvarianten). Yoga & Dehnen erscheint unter Dehnen, HIIT 7-Min unter HIIT, die übrigen fünf Programme unter Physio. Die Vorlagen bleiben editierbar.

- Übungsblöcke, Zielstrukturen, Dosierungen, Hinweise, Material, Session-Richtwerte und Abwechslung werden angezeigt.
- Wiederholungen, Atemzüge, mehrere Sätze oder Seiten werden manuell beendet; eindeutig einzelne Haltezeiten laufen per Timer. Die 10–15-Minuten-Angaben aus der Vorlage sind Richtwerte, keine erzwungene Trainingszeit. Bei HIIT sind alle drei Stufen exakt sieben Minuten inklusive Erholung (40/20, 45/15, 50/10).
- Die beschriftete Bird-Dog-/Dead-Bug-Alternative startet als A-Tag; beide Einträge sind im Editor verfügbar. Weitere individuelle Abwechslung erfolgt durch Aktivieren/Deaktivieren.
- Allgemeine Vorlagen, keine individuelle Reha-Verordnung. Stufen werden manuell gewählt. Zwei Hinweise zur unsicheren Unterlage bzw. Fussfixierung wurden sicherer formuliert; eine pauschale Wirkungsbehauptung zur Knieübung wurde durch einen Ausführungshinweis ersetzt.

Statische App aus `index.html` und dem Übungskatalog `programs.js`, weiterhin ohne Build-Schritt oder Backend.
