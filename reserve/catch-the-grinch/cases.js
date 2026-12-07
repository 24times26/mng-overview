export const nightRoles = {
  bell: { title: 'Glockenwache', seats: 4, detail: 'Einmal darfst du deine Ortsstimme mit der Glocke verdoppeln.' },
  tracker: { title: 'Spurenleser', seats: 5, detail: 'Du erhältst zwei Namen. Einer davon gehört dem Grinch.' },
  keeper: { title: 'Siegelhüter', seats: 7, detail: 'Einmal darfst du beim Dorfentscheid ein erstes Siegel entfernen. Dafür gibst du in diesem Zug keine Verdachtsstimme ab.' },
};

export const bondProtection = 'Wählt ihr in derselben Nacht denselben Ort, springt eure Laterne dort beim ersten drohenden Diebstahl ein. Danach ist sie verbraucht.';

export const modes = {
  night: {
    title: 'Nachtwache', symbol: 'moon', flavor: 'Leuchtet dorthin, wo der Grinch zuschlägt.',
    time: 'ca. 12–18 Min.', type: 'Geheime Wege',
    rules: [
      'In der ersten Nacht schliessen alle die Augen. Das Handy ruft zwei Decknamen. Nur die beiden Mitglieder des Winterbunds öffnen die Augen und erkennen sich. Beide spielen weiter für ihre jeweilige Seite. ' + bondProtection,
      'Nachts markiert jede Person heimlich einen Ort. Der Grinch wählt sein Ziel. Die Stimmen des Dorfes bestimmen, wo die Laternen leuchten. Treffen die Laternen seinen Ort, ist das Paket gerettet.',
      'Am Morgen stimmt ihr heimlich über einen Verdacht ab. Wer allein die meisten Stimmen hat, bekommt ein Siegel. Beim zweiten Siegel wird die Person überprüft. Bei Gleichstand gibt es kein Siegel.',
      'Das Dorf gewinnt mit drei geretteten Paketen oder wenn es den Grinch enttarnt. Drei gestohlene Pakete gewinnen für den Grinch.',
      ...Object.values(nightRoles).map(role => 'Ab ' + role.seats + ' Plätzen gibt es die Rolle «' + role.title + '» im Dorf. ' + role.detail),
    ],
  },
  council: {
    title: 'Der Geschenkrat', symbol: 'gift', flavor: 'Wählt ein Team. Einer kann die Lieferung kippen.',
    time: 'ca. 12–20 Min.', type: 'Geheime Allianzen',
    rules: [
      'Der Ratsvorsitz wechselt jede Runde und schlägt zwei Personen für Route A vor. Route B mit zwei anderen Personen steht schon fest. Alle stimmen heimlich ab. Route A braucht mehr als die Hälfte der Stimmen.',
      'Die zwei gewählten Kuriere entscheiden geheim, ob sie das Paket sichern oder umleiten. Eine einzige Umleitung reicht. Öffentlich wird nur bekannt, ob das Paket ankam.',
      'Drei zugestellte Pakete gewinnen für das Dorf, drei umgeleitete Pakete für die Schatten. Ab sieben Plätzen kennt der Grinch einen eingeweihten Schattenwichtel.',
    ],
  },
  quick: {
    title: 'Wer ist der Grinch?', symbol: 'mask', flavor: 'Alle kennen das Geheimwort. Fast alle.',
    time: 'ca. 5–8 Min.', type: 'Schnelle Bluffrunde',
    rules: [
      'Alle sehen ihre Rolle und ihren Decknamen. Das Dorf erfährt ein gemeinsames Geheimwort. Der Grinch kennt nur die Kategorie.',
      'Gebt in zwei Umläufen je einen kurzen mündlichen Hinweis. Verwendet das Geheimwort und erkennbare Teile des Worts nicht. Danach diskutiert ihr und stimmt geheim ab.',
      'Bei einem Gleichstand folgt eine Stichwahl. Bleibt sie unentschieden oder wählt ihr jemand Falsches, entwischt der Grinch. Wird er erwischt, hat er noch einen Versuch, das Wort aus drei Möglichkeiten zu erraten.',
    ],
  },
};

export const places = ['Glockenturm', 'Backstube', 'Schlittenstall'];

export const aliases = [
  'Rote Flocke', 'Kupferfuchs', 'Blaue Laterne', 'Mooskrone',
  'Silberspur', 'Kalter Zimt', 'Nachtbirne', 'Bernstein',
  'Wilde Tanne', 'Frostfeder', 'Mohnmond', 'Goldschnee',
  'Nebelwolf', 'Sternapfel', 'Rauhreif', 'Eisblume',
];

export const words = [
  { category: 'Etwas Warmes zum Trinken', hints: ['Wärmt an kalten Fingern', 'Man pustet zuerst'], entries: [
    ['Kakao', 'Bei mir liegt oft etwas Weisses obendrauf', 'In meiner Tasse wird es braun'],
    ['Punsch', 'Der Duft kommt oft von Früchten', 'Den gibt es am Markt auch für Kinder'],
    ['Tee', 'Man lässt ihn gern noch etwas ziehen', 'Bei mir landet ein kleiner Beutel in der Tasse'],
  ] },
  { category: 'Etwas für die Christbaumdeko', hints: ['Man kann darüber streiten, wohin damit', 'Jedes Jahr aus derselben Schachtel'], entries: [
    ['Lametta', 'Viele einzelne Streifen', 'Früher war mehr davon'],
    ['Christbaumkugel', 'Ich passe auf, dass das nicht runterfällt', 'Darin sieht man sich manchmal gespiegelt'],
    ['Lichterkette', 'Man entwirrt sie zuerst', 'Ausgeschaltet wirkt sie ziemlich unscheinbar'],
  ] },
  { category: 'Eine Winteraktivität', hints: ['Mit Freunden macht es mehr Spass', 'Warme Kleider helfen'], entries: [
    ['Schlitteln', 'Bergauf bin ich langsamer als bergab', 'Man kann gut zu zweit auf einer Bank sitzen'],
    ['Schlittschuhlaufen', 'Am Anfang klammert man sich gern am Rand fest', 'Die Schuhe haben unten Metall'],
    ['Schneemann bauen', 'Drei unterschiedlich grosse Bälle reichen oft', 'Der letzte Schliff kommt aus der Küche'],
  ] },
  { category: 'Etwas aus der Weihnachtsküche', hints: ['Vieles riecht man schon an der Tür', 'In kleinen Portionen ist es schnell weg'], entries: [
    ['Mailänderli', 'Die Oberfläche glänzt oft gelb', 'Die Formen machen den halben Spass'],
    ['Lebkuchen', 'Ich denke an Herzen und Häuschen', 'Den kann man mit Zuckerschrift verzieren'],
    ['Grittibänz', 'Der hat üblicherweise zwei Augen', 'Ein Schwumm im Kakao passt gut dazu'],
  ] },
  { category: 'Etwas, das draussen im Winter vorkommt', hints: ['Je nach Temperatur sieht man es öfter', 'Bei Sonne kann es verschwinden'], entries: [
    ['Eiszapfen', 'Ich würde mich nicht direkt drunter stellen', 'Wächst Richtung Boden'],
    ['Raureif', 'Der Zaun sieht morgens plötzlich anders aus', 'Feine weisse Härchen an Zweigen'],
    ['Schneeflocke', 'Auf der Jacke kann man sie kurz anschauen', 'Sechs Ecken, viele Formen'],
  ] },
  { category: 'Etwas, das man im Winter trägt', hints: ['Mir fällt es erst auf, wenn ich es vergessen habe', 'Kann aus Wolle sein'], entries: [
    ['Mütze', 'Damit sind meine Haare nachher platt', 'Manche haben einen Bommel'],
    ['Schal', 'Ich trage ihn manchmal doppelt gewickelt', 'Ein langer kann am Reissverschluss hängen bleiben'],
    ['Handschuhe', 'Damit sind meine Finger warm', 'Auf einem Touchscreen funktionieren manche schlecht'],
  ] },
  { category: 'Etwas rund um Geschenke', hints: ['Meistens liegt es schon vor dem Fest bereit', 'Es gibt unzählige Farben und Muster'], entries: [
    ['Geschenkpapier', 'Ich brauche oft noch eine Schere', 'Viele falten an den Ecken zwei Dreiecke'],
    ['Schleife', 'Manche zieht man mit einem einzigen Ruck auf', 'Mit der Schere kann man so etwas kräuseln'],
    ['Geschenkanhänger', 'Darauf passt meistens nur wenig Text', 'Er verhindert, dass Pakete verwechselt werden'],
  ] },
  { category: 'Eine Figur aus dem Winter', hints: ['Die sieht man oft auf Karten', 'Kinder kennen sie manchmal schon aus Bilderbüchern'], entries: [
    ['Samichlaus', 'Viele üben tagelang ein Versli dafür', 'Ich denke an Nüsse und Mandarinen'],
    ['Rentier', 'Eines davon hat wohl eine rote Nase', 'Es ist auch ohne Geschirr gut im Schnee unterwegs'],
    ['Schneekönigin', 'Ich denke an einen Spiegel und einen Schlitten', 'Ihr Palast ist ziemlich kalt'],
  ] },
  { category: 'Ein Geräusch in der Winternacht', hints: ['In der Stille fällt es sofort auf', 'Man könnte dabei kurz innehalten'], entries: [
    ['Glockenläuten', 'Manchmal zählt man mit', 'Es kommt oft von weit oben'],
    ['Schneeknirschen', 'Es folgt meinen Schritten', 'Mit frischem Schnee hört man es besonders gut'],
    ['Feuerknistern', 'Dabei würde ich am liebsten sitzen bleiben', 'Das Holz macht unregelmässige kleine Geräusche'],
  ] },
  { category: 'Etwas vom Weihnachtsmarkt', hints: ['An den Buden muss man manchmal anstehen', 'Man riecht es oft schon von Weitem'], entries: [
    ['Gebrannte Mandeln', 'In der Tüte sind sie oft noch warm', 'Die Zuckerschicht knackt beim Beissen'],
    ['Raclette', 'Traditionell wird dabei etwas abgeschabt', 'Oft gibt es Gschwellti dazu'],
    ['Marroni', 'Man muss sie meistens erst schälen', 'Auf dem Feuer kann man sie in einer löchrigen Pfanne rösten'],
  ] },
];
