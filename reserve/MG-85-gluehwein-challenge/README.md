# 🍷 Glühwein-Challenge (Reserve MG-85)

**Prototyp**, neue Idee vom 3.12. · Kategorie: Minigame

> Glühwein kaufen, durchs Gedränge zum Stehtisch balancieren und ihn trinken, solange er richtig warm ist. Jeder Glühwein macht dich beschwipster.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-85-gluehwein-challenge/

## Spielablauf

1. **Kaufen** 🎪: Glühwein Nr. X für Fr. 7.–, 2 dl, 85 °C.
2. **Laufen** 🚶: Die Gasse scrollt automatisch. Finger ziehen (oder ← →) = ausweichen. Leute queren aus den Ständen, kommen entgegen, Gruppen stehen im Weg, Kinder rennen hin und her.
   - Zusammenstoss = 12–20 % verschüttet («Hoppla!», «Pass uf!»).
   - Ruckartige Bewegungen lassen den Glühwein schwappen (Pendel-Physik). Eine volle Tasse schwappt schneller über.
   - Unterwegs kühlt er ab (≈ 0.45 °C/s).
3. **Trinken** 🌡️: Am Stehtisch fällt die Temperatur schneller. Gedrückt halten = trinken.
   - Über 65 °C: 🔥 verbrannt, ein Leben weg, loslassen.
   - 50–65 °C: 👌 volle Punkte (1 Punkt pro ml).
   - 40–50 °C: 😕 lauwarm, nur 0.3 Punkte pro ml.
   - Bei 40 °C ist Schluss. Ist dann noch mehr als 30 % drin: 🥶 kalt geworden, ein Leben weg.
4. **Nächstes Level**: +0.3 ‰ pro ausgetrunkenem Glühwein. Wer alles verschüttet, wird auch nicht betrunkener.

**Leben**: 3. Verloren durch Verbrennen, Kaltwerden-lassen oder alles verschütten. Bonus «Ruhige Hand» +50, wenn weniger als 10 % verschüttet.

## Je betrunkener, desto …

- weicher und schwammiger die Steuerung (Feder mit Überschwingen)
- stärker driftet die Figur seitlich weg (Schwanken)
- öfter «Hicks!»: Ruck zur Seite, Schwapper, kurze Trinkpause
- schiefer und gezoomter das Bild, ab ≈ 0.4 ‰ Doppelbilder
- zittriger die Thermometer-Anzeige
- Unabhängig davon pro Level: mehr Leute, schnellere Leute, längerer Weg, schnelleres Abkühlen

## MVP / PoC

- [x] Kaufen → Laufen → Trinken → Zusammenfassung → nächstes Level
- [x] Ausweichen mit Kollisionen und Schwapp-Physik
- [x] Temperaturfenster: verbrennen vs. kalt werden lassen
- [x] Promille steigen, Steuerung und Bild werden schwammiger
- [x] Punkte, 3 Leben, Rekord lokal

**Fertig, wenn** ein Durchgang über 3–4 Glühweine Spass macht und Level 4 spürbar schwieriger ist als Level 1.

## Optionale Ziel-Funktionen

- [ ] Kinderpunsch-Modus (statt Promille: Zuckerschock oder Karussell-Schwindel), damit es familientauglich ist
- [ ] Neigungssteuerung (DeviceOrientation, iOS-Freigabe per Tap)
- [ ] Ins Handy pusten kühlt den Glühwein (Mikrofon)
- [ ] Depot-Tasse zurückbringen als Bonus-Level
- [ ] Tages-Seed für den Weg, damit alle dieselbe Gasse laufen

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Daten nur lokal (localStorage), kein Login, kein eigener Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Claude (Opus 5.5); ein Testlauf mit Bot über 3 Level ohne JS-Fehler
