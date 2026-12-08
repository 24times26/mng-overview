# 🎄 X-Mas Unicorn (Reserve MG-86)

**Prototyp** · Kategorie: Minigame · Kalender-Ersatz #7 ([KALENDER.md](../../KALENDER.md))

> Monopoly auf dem **runden 24-Felder-Weihnachtsmarkt** (2 Felder pro Monat, überlappungsfrei): **6 Kontinente mit je 2–3 Ländern** (Europa, Asien, Afrika, Amerika, Ozeanien, Antarktis/Nordpol), Besitz klar über Kontinent-Farbbalken + Figur im Feld + Besitzliste pro Spieler. Scheine **1/2/3/4/5/10 M, kein Retourgeld**. **Glücksrad** statt Würfel: Sektoren 0–5, 🎴 = Chance-Karte, ⛓️ = Kasten. Chance-Deck enthält **Länder tauschen/stibitzen**. Grinch-Feld statt Steueramt (−2 M). Kasten: Kaution 2 M oder Sektor 1–5, max. 3 Versuche. Limit **14:30** → höchstes Vermögen gewinnt; Pleite scheidet aus.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-86-xmas-unicorn/

## Übergabe (Überarbeitung)

**Geändert:** Engine auf Monopoly-Kern mit Kontinenten (3/3/3/3/2/2 Länder = 16 Felder) + Los/Kasten/4× Chance/Grinch/Parkpltz = 24 Felder umgestellt; Glücksrad (8 Sektoren, Spin-Animation, `prefers-reduced-motion` respektiert) ersetzt Würfel; Handkarten entfernt; Figuren (🦄🎅🤶🦌) als Tokens; klare Besitzanzeige (Farbbalken, Token, Kontinent-Fortschritt im Spielerpanel); Chance-Deck mit Tausch/Stibitz; P2P via WebRTC (manuelles Signaling, Host validiert Zug/Phase), Lokal 2/3/4 mit Geräteübergabe-Screen; Timer auf absoluter Endzeit (korrekt nach Hintergrund-Tab).

**Dateien:** `index.html` (einzige Datei), diese README.

**Tests:** JS-Parse OK; UI-Smoke (DOM-Stub, 4 Spieler, 900 Spins) ohne Ausnahme.

### Balancing-Simulation (300 Partien je Spielerzahl, feste Seeds, Strategie: immer kaufen wenn leistbar; Zugzeiten sind simulierte Annahmen, keine echten Messungen)

| Spieler | Zugzeit | Ø Dauer | p90 | < 15 Min | reguläre Siege | Zeitlimit | Siegquote Startpos |
|---:|---|---:|---:|---:|---:|---:|---|
| 2 | 10–20 s | 6,7 min | 11,8 min | 98 % | 100 % | 0 % | 51/49 % |
| 2 | 15–30 s | 10,2 min | 18,0 min | 82 % | 100 % | 0 % | 51/49 % |
| 3 | 10–20 s | 10,9 min | 17,0 min | 85 % | 100 % | 0 % | 31/32/37 % |
| 3 | 15–30 s | 16,0 min | 24,4 min | 53 % | 100 % | 0 % | 31/32/37 % |
| 4 | 10–20 s | 14,8 min | 22,0 min | 54 % | 100 % | 0 % | 24/27/25/24 % |
| 4 | 15–30 s | 21,2 min | 30,8 min | 19 % | 100 % | 0 % | 24/27/25/24 % |

Jede Partie endet mit festem Sieger (100 % regulär via Pleite des/der Letzten, 0 % Zeitlimit). Kein Startpositionsvorteil. Bei 4 Spielern und langsameren Zügen greift das 14:30-Limit als Absicherung.

## Offene Punkte

- WebRTC-Zweibrowser-Test manuell empfohlen; echte Zugzeiten nicht gemessen (simuliert)
- Kein Handel per freier Vereinbarung (nur Chance-Karte Tausch)

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Online: WebRTC + öffentlicher STUN, manuelles Signaling per Code; lokal: Hotseat
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0)
