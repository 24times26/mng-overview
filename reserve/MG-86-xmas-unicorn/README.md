# 🎄 X-Mas Unicorn (Reserve MG-86)

**Prototyp** · Kategorie: Minigame

> Monopoly-Variante für max. 4 Spieler auf einem **runden Kalender-Brett: 24 Felder, 2 pro Monat**. X-Mas-Thema, 6 Länder, AI-Werke, 🦄 Unicorn-Startups mit Aktien und Stock-Optionen. P2P über WebRTC oder lokal an einem Gerät. Spieldauer ca. 15–20 Min.

Erreichbar unter: https://24times26.github.io/mng-overview/reserve/MG-86-xmas-unicorn/

## MVP / PoC

- [x] Rundes Brett mit 24 Feldern (2 pro Monat), Start = 🎄 Los
- [x] 2 Würfel mit Werten **0–5**; **Doppel-0 = Chance-Karte sofort**, **Doppel-5 = ab in den Kasten**, Pasch 1–4 = nochmal würfeln
- [x] 6 Länder in der Grössenfolge **2-3-3-2-3-2** (15 Grundstücke: CH, DE, AT, FR, IT, UK); Monopol = doppelte Miete
- [x] 3 Ereignisfelder, 1 Geschenkfeld (+50), 1 Steuerfeld (−50)
- [x] 2 Werke als **AI-Companies** (Miete = 4×/10× Würfelzug)
- [x] Eine Ereigniskartei für beide 🎴-Felder (Chance = Gemeinschaftsfeld), inkl. 🦄 Unicorn-Investments
- [x] **Investment & Stock-Optionen**: Aktie kaufen (100), Stock-Option via AI-Werk (2 Aktien für 100), Aktien zahlen 25 beim Los-passieren und zählen 50 zum Endvermögen
- [x] P2P für max. 4 Spieler via WebRTC (manuelles Signaling: Offer/Antwort-Code kopieren), host-autoritative State-Sync; plus Lokal-Modus (2–4 Spieler, ein Gerät)
- [x] 20-Minuten-Timer; danach gewinnt, wer das höchste Vermögen hat; Pleite scheidet aus
- [x] Kasten (⛓️): Kaution 50 oder Pasch zum Befreien, max. 3 Versuche

**Fertig, wenn** 2–4 Spieler ein komplettes Spiel bis zum Ende spielen können.

## Optionale Ziel-Funktionen

- [ ] Handel zwischen Spielern
- [ ] Häuser/Hotels statt reinem Monopol-Multiplikator
- [ ] Automatisches Signaling über einen Copy-paste-freien QR-Code
- [ ] Soundeffekte (WebAudio)

## Rahmen

- Eine einzelne `index.html`, kein Build-Schritt, läuft im Handy-Browser
- Online: WebRTC DataChannels + öffentlicher STUN-Server, kein eigener Server; lokal: reines Hotseat
- UI auf Deutsch (Schweizer Schreibweise), mobile-first
- Prototyp von Vibe Code (mistral-large-4-0)
