# X-Mas Unicorn (Reserve MG-86)

Weihnachtsspiel für 2–4 Personen, lokal an einem Gerät oder online per WebRTC.

- Das Brett hat 24 Felder mit 16 Märkten, vier Weihnachts-Werbezügen, Los, Chance, Eiskasten und Grinch.
- Das Rad hat zehn gleich grosse Sektoren. 1–8 sind Bewegung, dazu kommen eine Chance und ein Eiskasten.
- Eigene Weihnachtszüge bringen pro Zug im Portfolio je 2 M Werbeeinnahmen, wenn jemand auf einer dieser Strecken landet.
- Ein vollständiger Kontinent verdoppelt die Grundmiete und schaltet den Ausbau frei. Je eigenem Zug ist ein Ausbau möglich. Marktstand → 1 Store → 2 Stores → Shopping-Mall.
- Nach dem Feld-Effekt lassen sich ein Markt oder Zug je Seite sowie ein optionaler Geldbetrag anbieten. Die Vorschau zeigt Bargeld, vervollständigte oder aufgelöste Kontinente und Auswirkungen auf die Zugmiete. Besitz und Geld wechseln erst nach Zustimmung.
- Der Stapel umfasst 20 Chance-Karten und wird pro Partie und nach dem letzten Zug aus dem Stapel neu gemischt.
- Nach 14:30 gewinnt das höchste Vermögen aus Bargeld, Besitz und Ausbauten. Wer als einziges Team übrig bleibt, gewinnt sofort.

[Spielen](https://24times26.github.io/mng-overview/reserve/MG-86-xmas-unicorn/)

Die App braucht keinen Build-Schritt. Für lokale Tests das Verzeichnis per HTTP ausliefern. `engine.js` lässt sich unabhängig vom Browser laden und stellt den Spielzustand und die Aktionen über `globalThis.__XMU` bereit. Online tauschen Host und Gäste Verbindungscodes aus. Der Host verwaltet die Partie.
