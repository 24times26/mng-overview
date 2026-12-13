# Fenster-Katze (Reserve AR-35)

**Art** aus der Ersatzliste von 24times26.

https://24times26.github.io/mng-overview/reserve/AR-35-fenster-katze/

## V2 – Lebendiges Fenster

- [x] Anatomisch detailliertere getigerte SVG-Katze mit Fellzeichnung, grünen Augen, Schnurrhaaren und Schatten.
- [x] Blick folgt Finger und Maus mit korrekter SVG-Koordinatenumrechnung, unabhängig von Seitenverhältnis und Bildschirmgrösse.
- [x] Zufällige, weich überblendete Verhaltenszustände: Beobachten, Gehen, Liegen, Schlafen, Strecken und Fellpflege. Blinzeln, Atmung, Ohren, Schwanz und Pfoten bewegen sich separat.
- [x] Virtueller Laserpointer: aktivieren, Punkt selbst über den Fenstersims führen oder automatisch wandern lassen; Katze verfolgt den Punkt und macht kurze Fangpausen.
- [x] Tag-/Nachtwechsel nach lokaler Uhrzeit, Fenster mit Berglandschaft und vorbeifliegendem Vogel.
- [x] Ruhemodus (auch bei reduzierter Bewegung als Voreinstellung), ausblendbare Bedienung, mobile Touch-Steuerung und Tastatur (L für Laser, Esc aus).

Das Design ist bewusst eine stilisierte, detaillierte Illustration, keine fotorealistische Simulation. Der Laser ist rein virtuell; keine Kamera, keine Sensoren, keine externen Dienste.

## Tests

Chromium-Mobilprofil: Augenbewegung, Laser ein/aus, Verfolgung, Pause, Tag-/Nachtwechsel und ausblendbare Bedienung getestet. Manuell auf iPhone Safari/Android Chrome: Laser mit Finger zum Rand ziehen, auf die Rückkehr der automatischen Jagd warten; Gerät drehen, Augenreaktion und Darstellung prüfen.

Eine einzelne index.html, kein Build, keine Bibliotheken, kein eigener Server. Ursprünglicher Prototyp: Vibe Code (mistral-large-4-0); V2: ChatGPT, eine Entwicklungssession.
