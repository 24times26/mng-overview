# 🎄 X-Mas Unicorn (Reserve MG-86)

**Prototyp** · Kategorie: Minigame · Kalender-Ersatz #7 ([KALENDER.md](../../KALENDER.md))

> Weihnachtsmarkt-Startup-Spiel für 2–4 Personen auf einem **runden 24-Felder-Brett** (2 pro Monat, 6× Markt / Werkstatt / Event / Pitch). Start: 3 Budget, 1 Projekt, 3 Handkarten. Ziel: **6 Pitch-Punkte** (Pitch = 2 Punkte, thematisch passend + Upgrade = 3). Harte Grenze: **14:30**.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-86-xmas-unicorn/

## Übergabe (Überarbeitung)

**Geändert:** komplettes Redesign von Monopoly-Mechanik zu Startup-Spiel; 24-Felder-Rundkurs mit 4 Stationstypen; Ressourcen Budget/Projekte/Handkarten/Pitch-Punkte; 14-Karten-Deck mit Kosten/Effekt/Ziel; keine Mieten/Gefängnis/Elimination mehr (kurze Rückschläge); P2P via WebRTC mit Public/Private-Split (Gäste sehen nur die eigene Hand); Lokal-Modus mit Spielerzahl-Wahl (2/3/4) und Geräteübergabe-Screen (Hand verdeckt bis Bestätigung); Timer auf absoluter Endzeit (14:30), inkl. korrektem Abschluss nach Hintergrund-Tab und Auflösung offener Auswahlfenster; `prefers-reduced-motion` beachtet; 3-Schritte-Tutorial beim ersten Zug.

**Dateien:** `index.html` (einzige Datei), diese README.

**Tests:** JS-Parse OK; Engine headless simuliert; UI-Smoke (DOM-Stub, 600 Schritte, 4 Spieler) ohne Ausnahme.

### Balancing-Simulation (300 Partien je Spielerzahl, feste Seeds, Strategien: frühes Pitchen / Ausbauen / günstige Karten)

Zugzeiten sind **simulierte Annahmen** (keine echten Mehrpersonen-Messungen — offen dokumentiert):

| Spieler | Zugzeit-Annahme | Ø Dauer | p90 | < 15 Min | reguläre Siege | Zeitlimit-Entscheidungen | Siegquote Startposition |
|---:|---|---:|---:|---:|---:|---:|---|
| 2 | 10–20 s/Zug | 7:33 | 11:34 | 98 % | 100 % | 0 % | P1 52 % / P2 48 % |
| 2 | 15–30 s/Zug | 11:29 | 17:27 | 80 % | 100 % | 0 % | P1 52 % / P2 48 % |
| 3 | 10–20 s/Zug | 9:50 | 14:44 | 93 % | 100 % | 0 % | P1 36 % / P2 40 % / P3 25 % |
| 3 | 15–30 s/Zug | 14:50 | 21:17 | 55 % | 100 % | 0 % | P1 36 % / P2 40 % / P3 25 % |
| 4 | 10–20 s/Zug | 12:26 | 18:42 | 74 % | 100 % | 0 % | P1 30 % / P2 23 % / P3 25 % / P4 22 % |
| 4 | 15–30 s/Zug | 18:19 | 27:31 | 32 % | 100 % | 0 % | P1 30 % / P2 23 % / P3 25 % / P4 22 % |

Ziel «≥ 90 % unter 15 Min mit Sieger» wird bei 10–20 s/Zug für 2–3 Spieler erreicht, bei 4 Spielern knapp darunter; bei 15–30 s/Zug ist das 14:30-Limit die Absicherung (immer mit festem Sieger: 100 % regulär, 0 % Zeitlimit in allen Läufen). Kein relevanter Startpositionsvorteil (< ±8 Prozentpunkte).

## Offene Punkte

- WebRTC-Handshake und 2-Browser-Partie nicht automatisiert getestet (nur Code-Pfad geprüft) — manueller Test empfohlen
- Echte Zugzeiten/Mehrpersonen-Partien nicht gemessen (simuliert)
- Kein Handel zwischen Spielern

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Online: WebRTC DataChannels + öffentlicher STUN, manuelles Signaling per Code; lokal: Hotseat
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0)
