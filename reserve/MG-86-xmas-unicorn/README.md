# X-Mas Unicorn (Reserve MG-86)

Weihnachtsspiel für 2–4 Personen, lokal an einem Gerät oder online per WebRTC.

- Das Brett hat 24 Felder mit 15 Märkten, drei Weihnachts-Werbezügen, zwei Chance-Feldern, Los, North Pole Mines, Grinch und Freies Parken. Die drei Ecken sind Los, North Pole Mines und Freies Parken, jeweils acht Schritte auseinander. Die Märkte steigen von 2 M (Neuseeland) bis 12 M (USA).
- Das Rad hat zehn gleich grosse Sektoren. 1–8 zeigen die Anzahl Felder vorwärts. Dazu kommen Chance und North Pole Mines. Wer in die Mine geschickt wird, setzt einen ganzen Zug aus und zahlt danach 1 M. Normales Landen ist ein Besuch.
- Startguthaben sind 30 M. Beim Los gibt es 6 M. Die Grundmiete beträgt ein Drittel des Kaufpreises, aufgerundet.
- Eigene Weihnachtszüge bringen pro Zug im Portfolio je 2 M Werbeeinnahmen, wenn jemand auf einer dieser Strecken landet.
- Ein vollständiger Kontinent verdoppelt die Grundmiete und schaltet den Ausbau frei. Je eigenem Zug ist ein Ausbau möglich. Marktstand → 1 Store → 2 Stores → Shopping-Mall.
- Nach dem Feld-Effekt lassen sich ein Markt oder Zug je Seite sowie ein optionaler Geldbetrag anbieten. Die Vorschau zeigt Bargeld, vervollständigte oder aufgelöste Kontinente und Auswirkungen auf die Zugmiete. Besitz und Geld wechseln erst nach Zustimmung.
- Der Stapel umfasst 20 Chance-Karten und wird pro Partie und nach dem letzten Zug aus dem Stapel neu gemischt.
- Nach 14:30 gewinnt das höchste Vermögen aus Bargeld, Besitz und Ausbauten. Wer als einziges Team übrig bleibt, gewinnt sofort.

[Spielen](https://24times26.github.io/mng-overview/reserve/MG-86-xmas-unicorn/)

Die App braucht keinen Build-Schritt. Für lokale Tests das Verzeichnis per HTTP ausliefern. `engine.js` lässt sich unabhängig vom Browser laden und stellt den Spielzustand und die Aktionen über `globalThis.__XMU` bereit. Online tauschen Host und Gäste Verbindungscodes aus. Der Host verwaltet die Partie.

### Balancing

Je Version (vor der Balance-Überarbeitung und mit dem Dreieck) wurden 6’000 Partien mit festen Seeds simuliert, je 1’000 pro Kombination aus Spielerzahl (2–4) und Kaufstrategie. Die aggressive Strategie kauft, solange das Geld reicht, bei durchschnittlich 12 simulierten Sekunden pro Zug. Die zweite Strategie hält nach dem Kauf mindestens 6 M zurück, bei durchschnittlich 20 Sekunden pro Zug. Die Simulation berücksichtigt Karteneffekte und Ausbauten. Freie Handelsangebote und menschliche Zugzeiten sind in diesen Zahlen nicht modelliert.

| Personen | Erste Pleite vor Minute 5, aggressiv, vorher | Nachher |
| --- | ---: | ---: |
| 2 | 47,0 % | 18,0 % |
| 3 | 35,7 % | 3,1 % |
| 4 | 19,7 % | 0,1 % |
