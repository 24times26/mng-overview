# 🍽️ Wochen-Menü (LH-59, Tür 16)

**Prototyp** · Kategorie: Lifehelp

> Automatischer Wochenplaner mit echten Zutaten: **126 Gerichte** (100 bisherige + 8 Frühstücks-Ergänzungen + 12 aus Taiwan + 6 aus Japan), stabile IDs, Mahlzeit-Typen, Zutaten mit Menge/Einheit pro Gericht, Varianten (🌱 vegetarisch / 🌾 +Ballaststoffe / 💪 +Protein) mit eigenen Nährwerten und Zutaten-Änderungen. Generiert Mo–So × (Frühstück/Mittag/Abendessen) mit Filtern (Essstil, ausgeschlossene Zutaten, gesperrte Slots) und erstellt die **Einkaufsliste**. Nährwerte sind ausdrücklich **Schätzwerte pro Portion**.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/LH-59-wochen-menu/

## Übergabe (Überarbeitung)

**Geändert:** Katalog auf stabile IDs (`d01`–`d108`) mit Mahlzeiten (`b/l/d`) und Zutatenliste umgestellt; 8 Frühstücksgerichte ergänzt (9 frühstückstauglich gesamt); gemeinsame Zutaten-IDs mit konsistenten Einheiten (gleiche Einheit wird summiert, «Stück» bleibt von «g» getrennt); Portionszahl skaliert Zutatenmengen in Details und Einkaufsliste; Varianten haben definierte Zutaten-Änderungen (z. B. Fleisch→Tofu) und werden nur angeboten, wenn Nährwerte + Zutaten hinterlegt sind; **Migration** von `wochenMenuV1` (alte Katalog-Positionen) nach `wochenMenuV2` (IDs) unter Erhalt von Zielen und manuellem Plan; Planung als **Vorschlag** (Übernehmen/Verwerfen — der alte Plan bleibt bis zur Übernahme bestehen; Zielwert-Änderung allein löscht nichts); Slots einzeln sperrbar (🔒) und gezielt tauschbar (🔀) mit denselben Filtern; bei zu kleiner Auswahl: Wiederholungen als Fallback, sonst leerer Slot mit Grund; Einkaufsliste aus finalen Gerichten/Varianten/Portionen, kopierbar; eigene Gerichte lokal speicherbar; Rezeptbibliothek behält Suche + Küchenfilter; aufklappbare Zutaten-/Nährwert-Details.

**Dateien:** `index.html` (einzige Datei), diese README.

**Tests (Node, DOM-Stub, 10/10 bestanden):**
- 108 Gerichte, eindeutige IDs, 9 Frühstücks-Gerichte, alle Zutaten mit Einheit
- Migration `wochenMenuV1` → v2: Positionen korrekt auf IDs gemappt, Tagesziele (1800 kcal) erhalten
- Generierung: 21/21 Slots; veg + «Lachs» ausgeschlossen → alle Einträge vegetarisch, kein Lachs in effektiven Zutaten, Mahlzeit-Typ pro Slot korrekt, keine Doppelungen
- Gesperrter Slot bleibt bei Neugenerierung erhalten; erneute Generierung liefert anderen Plan
- Zu kleiner Katalog (alle Zutaten ausgeschlossen): 21 leere Slots, je mit Grund
- Einkaufsliste: 44–49 Positionen, Portionen=2 skaliert Mengen korrekt

## Offene Punkte

- Nährwerte/Zutaten sind hand hinterlegte Schätzwerte, nicht laborgeprüft
- Eigenes Gericht: einfache Erfassung via Prompt (Name, Mahlzeiten, kcal, Zutaten-Zeilen)
- Browser-Test auf 360 px und echte Geräte nicht automatisiert durchgeführt

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, localStorage, kein Login/Server
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0)

## V3 – Haushaltsplaner

- Persistente Rezept-, Zutaten-, Metadaten- und Haushaltsmodelle. Migration der V1/V2-Pläne, eigene Zutaten in V3 gespeichert; unbekannte alte Zutaten werden zur Korrektur markiert.
- Gemeinsame Validierung für Generieren, Tauschen und Varianten. Vegetarische Umwandlung ersetzt alle bekannten Fleisch-/Fischzutaten sowie generische Bouillon; die Proteinvariante verwendet Tofu. Unbekannte Ausschlüsse blockieren die Generierung, unpassende gesperrte Gerichte werden im Vorschlag neu geplant. Daten sind unvollständig und keine geprüfte Allergenliste.
- Vorschläge lassen sich prüfen, übernehmen oder verwerfen. Planung bevorzugt Zeitlimits je Gericht, Vorlieben, Vorräte, Resteverwertung und geschätztes Budget. Budget ist ein weiches Kriterium. Nährwert-Orientierung ist informativ; veränderte Rezepte ohne belastbare Werte werden als unvollständig angezeigt.
- Vier Ansichten: Plan, Einkauf (Vorräte abziehen und Positionen abhaken), Rezepte (eigene Rezepte inkl. Formular, Zeit, Kosten und Zubereitung) und Haushalt (lokal, keine Gerätesynchronisierung). Import/Export als JSON.
- 108 bestehende Gerichte; fehlende offensichtliche Zutatenmengen wurden ergänzt. Der vorhandene Katalog und die Nährwerte sind weiterhin Schätzungen, die Zubereitungen sind nur für ausgewählte Gerichte hinterlegt und erweiterbar.

**Test**: `node test.mjs` prüft Katalog, vegetarische Varianten, Filter, Sperren, Vorschlag und eigene Rezepte. Browser-Smoke-Checks für Generierung, Speicherung und Einkaufsliste durchgeführt.

## V4 – Review-Überarbeitung (15.12.)

- **Generator mit Tageszielen:** Pro Tag werden Kombinationen aus Frühstück, Mittag und Abend gesucht, die möglichst nah an kcal, Protein und Ballaststoffen liegen. Im Test Ø ca. 1450 kcal und 76 g Protein pro Tag. Die 2000 kcal erreichen die Gerichte allein nicht, Snacks und Getränke sind nicht erfasst.
- **Varianten mit Werten:** «+ Tofu» und «+ Ballaststoffe» haben geschätzte Nährwerte und werden nur angeboten, wo sie etwas bringen (Protein unter 22 g bzw. Ballaststoffe unter 7 g). Die vegetarische Umwandlung hat weiterhin keine Werte.
- **Kochzeiten je Gericht** statt Pauschale nach Mahlzeit; Berbere im Doro Wat ergänzt.
- **Einkaufsliste:** Prisen zählen als ¼ TL, Zehen und Brotscheiben sind vereinheitlicht, Stückzahlen stehen als «3× Ei(er)».
- **Bedienung:** Wochentabelle (Tippen öffnet den Tag), Tage zum Aufklappen mit Fortschrittsbalken, breiteres Ausschluss-Feld, deutscher Import-Knopf.
- Tests: Tagesziel, verschiedene Kochzeiten und Zusätze nur wo sinnvoll.

## V5 – Neues Design mit Länder-Themes (16.12.)

- **Material-Look:** Hero-Kopf, runde Karten mit Schatten, Pill-Buttons, Filter-Chips mit Häkchen, untere Navigation, Hell, Dunkel oder automatisch (🌓-Knopf oben rechts).
- **Sieben Themes** mit eigener Farbe, Hintergrundmuster und Maskottchen: Standard, 🇹🇼 Taiwan (Laternen), 🇯🇵 Japan (Wellenmuster, Sakura), 🇮🇹 Italien (Tischtuch), 🇲🇽 Mexiko (Papel picado), 🇮🇳 Indien, 🇨🇭 Schweiz. Die Wahl wird lokal gespeichert.
- **Länder-Woche:** Bei jedem Land-Theme schlägt ein Knopf einen Plan vor, der diese Küche bevorzugt (Taiwan und Japan mischen sich gegenseitig, Italien und Co. füllen mit anderen Küchen auf). Die Küchen stehen danach unter «Haushalt → Vorlieben».
- **Taiwan und Japan:** 12 taiwanische und 6 weitere japanische Gerichte (Lu Rou Fan, Gua Bao, Dan Bing, Xian Dou Jiang, Katsu-Curry, Onigiri, Oyakodon, Gyoza …), Wochentage und Mahlzeiten in der Tabelle mit Kanji (月火水木金土日, 朝昼夜; im Taiwan-Theme 早餐, 午餐, 晚餐), 食-Stempel am Wochenplan.
- Gerichte mit Wiederholung werden stärker gemieden; Vorlieben haben eine Rangfolge (erste Küche zählt mehr).
