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
