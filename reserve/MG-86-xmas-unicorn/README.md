# X-Mas Unicorn (Reserve MG-86)

Weihnachtsspiel für 2–4 Personen, lokal an einem Gerät oder online per WebRTC.

- Das kreisrunde Brett hat 24 Felder mit 15 Märkten, drei Weihnachts-Werbezügen, zwei Chance-Feldern, Los, North Pole Mines, Grinch und das Feld «Ab an den Nordpol». Los, North Pole Mines und «Ab an den Nordpol» liegen jeweils acht Schritte auseinander. Ab Los steigen die Kaufpreise der Länder im Uhrzeigersinn von 2 M (Neuseeland) bis 12 M (USA). Benachbarte Länder können gleich viel kosten.
- Das Rad hat zwölf gleich grosse Sektoren. Die Zahlen 1–9 (5 zweimal) und zwei Chance-Felder sind gemischt. Wer auf «Ab an den Nordpol» landet, wird in die Mine versetzt. Wer in die Mine geschickt wird, setzt einen ganzen Zug aus und zahlt danach 1 M. Normales Landen ist ein Besuch.
- Startguthaben sind 30 M. Beim Los gibt es 6 M. Die Grundmiete beträgt ein Drittel des Kaufpreises, aufgerundet.
- Eigene Weihnachtszüge bringen pro Zug im Portfolio je 2 M Werbeeinnahmen, wenn jemand auf einer dieser Strecken landet.
- Ein vollständiger Kontinent verdoppelt die Grundmiete und schaltet den Ausbau frei. Je eigenem Zug ist ein Ausbau möglich. Marktstand → 1 Store → 2 Stores → Shopping-Mall.
- Nach dem Feld-Effekt lassen sich ein Markt oder Zug je Seite sowie ein optionaler Geldbetrag anbieten. Die Vorschau zeigt Bargeld, vervollständigte oder aufgelöste Kontinente und Auswirkungen auf die Zugmiete. Besitz und Geld wechseln erst nach Zustimmung.
- Der Stapel umfasst 20 Chance-Karten und wird pro Partie und nach dem letzten Zug aus dem Stapel neu gemischt.
- Nach 14:30 gewinnt das höchste Vermögen aus Bargeld, Besitz und Ausbauten. Wer als einziges Team übrig bleibt, gewinnt sofort.

[Spielen](https://24times26.github.io/mng-overview/reserve/MG-86-xmas-unicorn/)

Die App braucht keinen Build-Schritt. Für lokale Tests das Verzeichnis per HTTP ausliefern. `engine.js` lässt sich unabhängig vom Browser laden und stellt den Spielzustand und die Aktionen über `globalThis.__XMU` bereit. Online tauschen Host und Gäste Verbindungscodes aus. Der Host verwaltet die Partie.

### Simulierte Zeit bis zum Sieg

6’000 Partien, je 1’000 pro Spielerzahl und Strategie. Die aggressive Strategie kauft, solange Geld vorhanden ist, bei durchschnittlich 12 simulierten Sekunden pro Zug. Die zweite Strategie hält nach Einkäufen 6 M zurück und benötigt im Schnitt 20 Sekunden pro Zug. Enthalten sind Karten und Ausbauten. Die Simulation verwendet angenommene Zugzeiten und automatisiert keine freien Handelsangebote.

| Personen | Median aggressiv | Ende per Zeitlimit, aggressiv | Median mit Rücklage | Ende per Zeitlimit, mit Rücklage |
| --- | ---: | ---: | ---: | ---: |
| 2 | 8:47 | 18,6 % | 14:30 | 90,0 % |
| 3 | 14:30 | 74,2 % | 14:30 | 99,8 % |
| 4 | 14:30 | 98,3 % | 14:30 | 100 % |

Das 90. Perzentil liegt in allen Varianten bei 14:30.
