# Happy Move · Bewegungs-Pause · LH-34

[Happy Move öffnen](https://24times26.github.io/mng-overview/reserve/LH-34-dehn-pause/)

## Übungsmatrix

351 Bewegungen im Schnellstart (vorher 148), mit 1010 Zuordnungen zu fünf Trainingsarten und acht Regionen. Jede Zelle enthält 24–36 Übungen. Beispielsweise sind bei Physio für das Knie 27 Übungen verfügbar. Die Zuordnungen sind redaktionell, auch unterstützende Muskelgruppen und Ganzkörperintervalle sind enthalten. Bei HIIT und Nacken bleibt der Kopf ruhig. Quellen und Hinweise unter der Matrix.

In der Bibliothek auf eine Zahl tippen, Anleitungen aufklappen und über „Für Training übernehmen“ beide Filter setzen. „Neu mischen“ erzeugt eine neue Auswahl. Die Vorschau und das folgende Training verwenden denselben Zufallsstartwert. Jede Bewegung hat eine gemeinsame ID für alle Felder. Die Sperre für benutzte IDs gilt für die gesamte generierte Einheit. Eigene Durchgänge und manuelle Wiederholungen in den separaten sieben Programmen bleiben erhalten.

## Schnellstart

- Auf dem Farbrad Dehnen, Yoga, Entspannung, Physio und HIIT antippen oder durch Ziehen mischen. Die Gewichte werden auf ganze Übungsplätze gerundet. Die Mitte gewichtet alle fünf Arten gleich. Auf der gesamten Fläche mit Pfeiltasten verschieben, mit Umschalt feiner steuern und mit Home zentrieren.
- Der Punkt auf der Vorder- oder Rückansicht wählt die nächstgelegene Körperregion. Beide Seiten sind gleichwertig. „Ganzkörper“ entfernt den Fokus. Die Auswahl ist keine Diagnose oder Behandlung.
- Office (3), Intensiv (7) und Power (12) dauern jeweils genau so viele Minuten. Jede Minute enthält 40–55 Sekunden Bewegung und die restliche Zeit Erholung. Eine Vorschau zeigt alle Übungen.
- 10 XP je vollständig getakteter oder manuell bestätigter Übung. Der Streak zählt lokale Kalendertage mit mindestens einer vollständigen Einheit. Ein Level pro aktivem Tag bis 10, minus ein Level je 7 Tage seit der letzten vollständigen Einheit bis zum Minimum 1. XP und Abzeichen bleiben erhalten. Auto-Level setzt die Intensität auf 30–75 %, manuelles Einstellen schaltet es aus. Alle Daten bleiben lokal.
- Die animierte SVG-Figur (V2) ist natürlicher gezeichnet: verjüngte Arme und Beine, Gesicht im Profil oder von vorn, Haare, Schuhe und Kleidung mit Schattierung. Die Kamera zoomt auf die Region der Übung (Nacken, Schultern, Brustkorb, Arme & Hände, Rücken, Hüfte, Knie, Füsse) und folgt der Bewegung. Eine rote Hervorhebung zeigt die beanspruchte Stelle und pulsiert mit der Bewegung. Eine kleine Gesamtansicht oben links zeigt, wo der Ausschnitt am Körper liegt. In der Bibliothek spielt die Demo beim Aufklappen einer Übung, im Training richtet sie sich nach der gewählten Region. Neue Bewegungen: Nackenkreise, Kopf und Augen, Armkreise, Schulterdrücken, Sumo und Kosakenstretch, Kobra, Sphinx, Glückliches Baby, Beine an der Wand, Bärengang, Inchworm, Strecksprung und mehr.
- Die Figur zeigt vereinfachte Grundbewegungen. Varianten, Seitenwechsel und innere Muskelaktivität sind teilweise nur im Text angegeben. Eigene Übungen ohne bekannte Zuordnung erscheinen ohne Demo. Bei reduzierter Bewegung im Betriebssystem wird ein Standbild gezeigt.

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

## V3: Seitenwechsel, mehr Aktivzeit, Planks und Becken

- Einseitige Übungen mit mindestens 16 Sekunden zeigen «Seite 1 von 2», wechseln zur Hälfte der Zeit die Seite, blenden «Seite wechseln» ein und sagen es an. In der Bibliothek wechselt die Demo laufend mit «Beide Seiten».
- Aktivzeit steigt auf 40–55 Sekunden pro Minute, die Pause schrumpft auf 5–20 Sekunden. Voreinstellungen: 7-Minuten-Training 45 s plus 15 s, Kurze Intervallpause 40 s plus 10 s.
- Neu: Unterarmstütz, Plank mit Schulter-Tipps, Plank mit Beinheben, Rückwärts-Plank, einbeinige Brücke, Brücke mit Marsch, Eselkick, Superman, Crunch (zusätzlich zu Seitstütz, Plank-Jacks, Liegestützen, Bergsteigern, Becken heben).
- Liegende Figuren haben ein Kissen unter dem Kopf.
