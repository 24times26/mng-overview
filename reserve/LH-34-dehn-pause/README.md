# Happy Move · Bewegungs-Pause · LH-34

[Happy Move öffnen](https://24times26.github.io/mng-overview/reserve/LH-34-dehn-pause/)

## Schnellstart

- Auf dem Farbrad Dehnen, Yoga, Entspannung, Physio und HIIT antippen oder durch Ziehen mischen. Die Gewichte werden auf ganze Übungsplätze gerundet. Per Pfeiltaste um 6°, mit Umschalt um 1° verstellen.
- Der Punkt auf der Vorder- oder Rückansicht gewichtet die Auswahl nach Nähe zur Körperregion. Beide Seiten sind gleichwertig. „Ganzkörper“ entfernt den Fokus. Die Auswahl ist keine Diagnose oder Behandlung.
- Office (3), Intensiv (7) und Power (12) dauern jeweils genau so viele Minuten. Jede Minute enthält 30–50 Sekunden Bewegung und die restliche Zeit Erholung. Eine Vorschau zeigt alle Übungen.
- 10 XP je vollständig getakteter oder manuell bestätigter Übung. Der Streak zählt lokale Kalendertage mit mindestens einer vollständigen Einheit. Ein Level pro aktivem Tag bis 10, minus ein Level je 7 Tage seit der letzten vollständigen Einheit bis zum Minimum 1. XP und Abzeichen bleiben erhalten. Auto-Level setzt die Intensität auf 30–75 %, manuelles Einstellen schaltet es aus. Alle Daten bleiben lokal.
- Die animierte SVG-Figur zeigt vereinfachte Grundbewegungen. Varianten, Seitenwechsel und innere Muskelaktivität sind teilweise nur im Text angegeben. Eigene Übungen ohne bekannte Zuordnung erscheinen ohne Demo. Bei reduzierter Bewegung im Betriebssystem wird ein Standbild gezeigt.

## Bibliothek

Drei bisherige Editoren mit unabhängigen Routinen

- Dehnen: Büro-Pause und Ganzkörper-Routine.
- Physio: Sanfte Mobilität sowie Rücken & Schulter. Allgemeine Übungen mit kurzen Anleitungen. Individuelle Therapieübungen lassen sich selbst erfassen.
- HIIT: 7-Minuten-Training (7 × 40 Sekunden + 20 Sekunden Erholung, inklusive letzter Erholung) und eine kurze Intervallpause.
- Pro Modus eigene Übungen, Dauer, Symbole, Anleitungen, Erholungszeit, Durchgänge und letzte Erholung.
- Timer mit Sprachansage (abschaltbar), Pause/Fortsetzen, Überspringen, Beenden und Wiederholen. Die Restzeit basiert auf der Uhrzeit, damit ein gedrosselter Hintergrund-Tab den Ablauf nicht verlängert.
- Lokaler Speicher für alle drei Routinen, Migration bisheriger Dehn-Pause-Daten (V1). Kein Konto oder Backend.


Responsive, kein Build-Schritt. Sprachansage und Wake Lock hängen vom Browser ab.

## Bewegungsprogramme aus der Excel-Vorlage

Der Katalog `programs.js` enthält alle 84 Übungen des bereitgestellten Workbooks, aufgeteilt in sieben Programme und jeweils Büro/Zuhause. Stufen 1–3 sind pro Übung mit ihrer ursprünglichen Dosierung auswählbar (42 Programmvarianten). Yoga & Dehnen erscheint unter Dehnen, HIIT 7-Min unter HIIT, die übrigen fünf Programme unter Physio. Die Vorlagen bleiben editierbar.

- Übungsblöcke, Zielstrukturen, Dosierungen, Hinweise, Material, Session-Richtwerte und Abwechslung werden angezeigt.
- Wiederholungen, Atemzüge, mehrere Sätze oder Seiten werden manuell beendet; eindeutig einzelne Haltezeiten laufen per Timer. Die 10–15-Minuten-Angaben aus der Vorlage sind Richtwerte, keine erzwungene Trainingszeit. Bei HIIT sind alle drei Stufen exakt sieben Minuten inklusive Erholung (40/20, 45/15, 50/10).
- Die beschriftete Bird-Dog-/Dead-Bug-Alternative startet als A-Tag; beide Einträge sind im Editor verfügbar. Weitere individuelle Abwechslung erfolgt durch Aktivieren/Deaktivieren.
- Allgemeine Vorlagen, keine individuelle Reha-Verordnung. Stufen werden manuell gewählt. Zwei Hinweise zur unsicheren Unterlage bzw. Fussfixierung wurden sicherer formuliert; eine pauschale Wirkungsbehauptung zur Knieübung wurde durch einen Ausführungshinweis ersetzt.

Statische App ohne Build-Schritt. `app.js` steuert UI und Timer, `training.js` die Auswahl und den Fortschritt, `map.js` das Körpermodell und `coach.js` die Figuren. Der Katalog in `programs.js` bleibt unverändert. Tests mit `node training.test.cjs` aus diesem Ordner ausführen.
