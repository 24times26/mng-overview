# Catch the Grinch

Bonusspiel für den Adventskalender 24times26. Vier bis acht Plätze teilen sich ein Handy. Bei aktiviertem Funk kann eine Person weniger mitspielen. Funk trifft seine Entscheidungen anhand seiner eigenen Rolle und der öffentlichen Ergebnisse. In der Bluffrunde spricht die Gruppe ihre Hinweise am Tisch, Funk steuert vorbereitete Hinweise bei.

- **Nachtwache** – In der ersten Nacht lernen sich zwei zufällig ausgewählte Menschen als Winterbund kennen. Das Handy ruft ihre Decknamen. Wählen beide in derselben Nacht denselben Ort, kann ihre gemeinsame Laterne dort einmal ein Paket retten. Beide bleiben auf ihrer ursprünglichen Seite. Das Dorf erhält gestaffelt die Glockenwache (ab 4 Plätzen), den Spurenleser (ab 5) und den Siegelhüter (ab 7).
- **Der Geschenkrat** – Der wechselnde Vorsitz stellt eine Route zur Wahl. Zwei Kuriere entscheiden über die Lieferung.
- **Wer ist der Grinch?** – Zwei mündliche Hinweisrunden führen zu einer geheimen Wahl. Ein enttarnter Grinch kann das Geheimwort erraten.

Die App läuft als statische Seite. Ein Tab hält die Partie auch nach versehentlichem Neuladen über `sessionStorage` fest. Die optionale Sprachausgabe verwendet die Browserstimme ausschliesslich für öffentliche Ansagen.

Zum lokalen Spielen im Repository `python -m http.server 8000` starten und `/reserve/catch-the-grinch/` aufrufen. Die Spielregeln stecken in `game.js`, Szenarien in `cases.js` und die Bedienoberfläche in `app.js`.
