# 🍽️ Wochen-Menü (Reserve LH-59)

**Prototyp** · Kategorie: Lifehelp

> Automatischer Wochenplaner mit echten Zutaten: **108 Gerichte** (100 bisherige + 8 Frühstücks-Ergänzungen), stabile IDs, Mahlzeit-Typen, Zutaten mit Menge/Einheit pro Gericht, Varianten (🌱 vegetarisch / 🌾 +Ballaststoffe / 💪 +Protein) mit eigenen Nährwerten und Zutaten-Änderungen. Generiert Mo–So × (Frühstück/Mittag/Abendessen) mit Filtern (Essstil, ausgeschlossene Zutaten, gesperrte Slots) und erstellt die **Einkaufsliste**. Nährwerte sind ausdrücklich **Schätzwerte pro Portion**.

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
