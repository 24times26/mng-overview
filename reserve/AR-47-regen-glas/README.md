# Regen-Glas (AR-47)

https://24times26.github.io/mng-overview/reserve/AR-47-regen-glas/

Ein Fenster im Regen als interaktive Art-App.

- Wählbare Aussichten: nächtliche Stadt, Nebelwald und Alpensee; eigenes Foto lokal öffnen.
- Bewegte Tropfen mit optischer Brechungsnäherung des tatsächlichen Hintergrunds, Laufspuren, Zusammenfliessen, Regenintensität.
- Beschlag per Finger oder Maus wegwischen und langsam zurückkehren lassen.
- Optional synthetisches Regenrauschen und sanftes Gewitter mit Donner, Ruhemodus und ausgeblendete Bedienung.
- Einstellungen lokal gespeichert; eigene Fotos bleiben ausschliesslich im Arbeitsspeicher.

Eine einzelne index.html, Canvas 2D und WebAudio, keine Bibliotheken, keine externen Dienste, keine Wetter-API. Regen und Gewitter sind Simulationen. 

## Tests
Chromium-Mobilprofil: Fotoimport, Auswahl der Aussichten, Wischgeste, Pause, Regler, Beschlag, Gewitter-Schalter, WebAudio, Persistenz, Bedienung ausblenden; Querformat und reduzierte Bewegung. Reale iPhone-/Android-Audio- und Touch-Abnahme steht aus.

## V2 – Busfahrt und Tropfenrennen

- Organisch geformte Tropfen mit optischer Brechungsnäherung, Lichtreflexionen, Haftung und Beschleunigung. Fallende Tropfen hinterlassen feine Laufspuren und ziehen Kanäle in den Beschlag.
- Kondensation aus feinen Glasperlen und weich auslaufendem Nebel. Durch Wischen wird der scharfe Hintergrund sichtbar; das Anlaufen kehrt langsam zurück.
- Busfahrt durch eine prozedurale nächtliche Stadt: zwei unterschiedlich schnelle Ebenen, Schaufenster, Strassenlampen, Autos und nasse Reflexionen. Die Scheibe bleibt ortsfest.
- Drei Renntropfen: einen auswählen, Start drücken, Zieleinlauf mit Platzierung. Tropfengrösse, Haftpausen und das Aufnehmen echter benachbarter Simulations-Tropfen beeinflussen die Geschwindigkeit. Keine reale Wetter- oder Verkehrsverbindung.
- Wettersteuerung im Busmodus ausklappbar, Pause jederzeit oben. Ein Wechsel der Ansicht beendet das Rennen.

Chromium-Mobilprofil: Rennen bis zum Zieleinlauf, Platzierung, Pause, Wiederholung, Szenenwechsel, Persistenz, Wischgeste, Querformat, vorhandene Foto-/Soundfunktionen. Physische Touch- und Leistungstests stehen noch aus.

## V3 – Wasserphysik und Innen-/Aussenscheibe

- Alle benachbarten Tropfen werden per räumlichem Raster geprüft; auch schnelle Tropfen werden entlang ihrer Bewegung auf Kontakt geprüft. Fusion erhält das angenäherte Volumen (Radius hoch drei), verändert Haftung und Geschwindigkeit und wird als kurze Flüssigkeitsbrücke animiert.
- Ruhende Perlen und längliche fliessende Tropfen mit organischer Kontur, Hintergrundbrechung, Glanzlichtern und weichen Kanten. Die äussere Laufspur ist ungefähr 80 % des Tropfendurchmessers breit und läuft langsam aus.
- Anders als in V2 sind Regen und Beschlag jetzt getrennte optische Ebenen: Tropfen und Laufspuren bleiben aussen. Der Finger wischt ausschliesslich den Innenbeschlag; ein Tap allein löscht nichts. Aussen laufendes Wasser verändert den Innenbeschlag nicht. Der Beschlag läuft mit der Zeit wieder an.
- Die Rennperlen verwenden dieselbe volumetrische Fusion bei Kontakt mit Umgebungstropfen.

Tests: `node test.mjs` (Volumen, Mehrfachfusion, Kontakt und schnelle Tropfen). Mobiler Chromium-Test: Tap, Wischen, unveränderte Aussentropfen und breitere Laufspuren ohne Änderung des Innenbeschlags, Zieleinlauf und Fotoimport. Reale Handy-Performance und optische Feinabnahme stehen aus.

## V4 – Tür 15

- Tropfen bleiben immer wieder stehen und gleiten dann weiter.
- Busfahrt mit Anfahren, Bremsen und Haltestelle: Je schneller, desto waagrechter laufen die Tropfen nach hinten.
- Schatten und hellere Lichtbrechung an den Tropfen, Lichtkreise in der Busfahrt.

- Gewitter: sichtbarer, verzweigter Blitz mit Nachflackern, hellerer Himmel, Donner folgt zeitversetzt.
