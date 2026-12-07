import { bondProtection, modes, nightRoles, places, words } from './cases.js';
import { advance, BOT_NAME, clueTurn, createGame, currentTask, isPrivate, nightPriority, teamNames, VERSION } from './game.js';

const screen = document.querySelector('#screen');
const lobby = document.querySelector('#lobby');
const dialog = document.querySelector('#dialog');
const dialogBody = document.querySelector('#dialog-body');
const speechButton = document.querySelector('#speech');
const storeKey = '24times26.catch-the-grinch.v1';
const supportsSpeech = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const roleNames = { town: 'Dorfwichtel', shadow: 'Schattenwichtel', grinch: 'Der Grinch' };
const roleName = player => nightRoles[player.power]?.title ?? roleNames[player.role];
const rulesIntro = 'Ein Handy wandert um den Tisch. Wartet beim Weiterreichen auf den verdeckten Bildschirm. Die Stimme des Handys liest auf Wunsch öffentliche Ansagen vor. Funk kann als Mitspieler dazukommen und reagiert auf das, was die App mitbekommt.';

let game = null;
let settings = { mode: 'night', seats: 4, names: [], bot: false, speech: false, lastCase: null };
let revealed = false;
let selection = [];
let timerId;
let wakeRun;

try {
  const stored = JSON.parse(sessionStorage.getItem(storeKey));
  if (stored?.settings) settings = { ...settings, ...stored.settings };
  if (stored?.game?.version === VERSION && Object.hasOwn(modes, stored.game.mode)) game = stored.game;
} catch {
  // The game also works in browsers with storage disabled.
}

function save() {
  try { sessionStorage.setItem(storeKey, JSON.stringify({ game, settings })); } catch {}
}

function node(tag, properties, ...children) {
  const element = document.createElement(tag);
  for (const [key, value] of Object.entries(properties ?? {})) {
    if (key === 'class') element.className = value;
    else if (key === 'onClick') element.addEventListener('click', value);
    else if (value !== undefined) element.setAttribute(key, value);
  }
  element.append(...children.filter(child => child !== undefined && child !== null));
  return element;
}

const label = text => node('p', { class: 'eyebrow' }, text);
const description = text => node('p', { class: 'detail' }, text);
const button = (text, onClick, kind = 'primary') => node('button', { type: 'button', class: 'button ' + kind, onClick }, text);
const mark = symbol => node('span', { class: 'mark', 'data-symbol': symbol, 'aria-hidden': 'true' });
const actionRow = (...buttons) => node('div', { class: 'actions' }, ...buttons);

function makeUtterance(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'de-CH';
  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find(item => item.lang.toLowerCase() === 'de-ch') ??
    voices.find(item => item.lang.toLowerCase().startsWith('de'));
  if (voice) utterance.voice = voice;
  utterance.rate = 0.93;
  return utterance;
}

function speak(text) {
  if (!supportsSpeech) return;
  window.speechSynthesis.cancel();
  if (settings.speech && text) window.speechSynthesis.speak(makeUtterance(text));
}

function announce() {
  if (game?.phase === 'wake' && wakeRun) return;
  if (!game || isPrivate(game) || game.phase === 'wake') return speak('');
  const board = screen.querySelector('.board');
  const voiceText = [board?.querySelector('h2')?.textContent, board?.querySelector('.detail')?.textContent,
    board?.querySelector('.clue')?.textContent].filter(Boolean).join('. ');
  speak(voiceText);
}

function change(action, value) {
  if (!advance(game, action, value)) return;
  revealed = false;
  selection = [];
  save();
  renderGame();
  announce();
}

function openRules() {
  if (stopWake()) renderGame(false);
  dialogBody.replaceChildren(node('h2', { id: 'dialog-title' }, 'Spielregeln'), description(rulesIntro));
  for (const [id, mode] of Object.entries(modes)) {
    const detail = node('details', { open: id === (game?.mode ?? settings.mode) ? '' : undefined },
      node('summary', {}, mode.title),
      node('ol', {}, ...mode.rules.map(rule => node('li', {}, rule))));
    dialogBody.append(detail);
  }
  dialog.showModal();
}

document.querySelector('#rules').addEventListener('click', openRules);
speechButton.hidden = !supportsSpeech;
speechButton.addEventListener('click', () => {
  settings.speech = !settings.speech;
  save();
  refreshSpeechButton();
  if (game) announce();
  else speak('Die Stimme ist eingeschaltet.');
});

function refreshSpeechButton() {
  speechButton.textContent = settings.speech ? 'Stimme an' : 'Stimme aus';
  speechButton.setAttribute('aria-pressed', settings.speech);
}

function closeRound(keepPlayers) {
  stopWake();
  settings.lastCase = game.wordCase ?? settings.lastCase;
  if (keepPlayers) {
    game = createGame({ ...settings, names: activeNames() }, undefined, settings.lastCase);
    revealed = false;
    selection = [];
    save();
    renderGame();
  } else {
    game = null;
    revealed = false;
    selection = [];
    save();
    clearInterval(timerId);
    renderLobby();
    window.scrollTo(0, 0);
    screen.focus({ preventScroll: true });
  }
  speak('');
}

function confirmExit() {
  if (stopWake()) renderGame(false);
  const leave = button('Partie beenden', () => {
    dialog.close();
    closeRound(false);
  }, 'line');
  dialogBody.replaceChildren(
    node('h2', { id: 'dialog-title' }, 'Partie beenden?'),
    description('Ihr könnt danach mit denselben Namen neu starten.'),
    actionRow(leave),
  );
  dialog.showModal();
}

function renderLobby() {
  screen.replaceChildren(lobby.content.cloneNode(true));
  const grid = screen.querySelector('.case-grid');
  const form = screen.querySelector('#setup');
  const bot = form.elements.bot;
  const add = form.querySelector('#add');
  const remove = form.querySelector('#remove');
  const names = form.querySelector('#names');
  const error = form.querySelector('#setup-error');

  for (const [id, mode] of Object.entries(modes)) {
    const choice = node('button', {
      type: 'button', class: 'case', 'data-mode': id, 'aria-pressed': id === settings.mode, onClick: () => {
        settings.mode = id;
        grid.querySelectorAll('.case').forEach(item => item.setAttribute('aria-pressed', item.dataset.mode === id));
        save();
      },
    }, mark(mode.symbol), node('span', { class: 'case-type' }, mode.type),
    node('strong', {}, mode.title), node('span', { class: 'case-flavor' }, mode.flavor), node('small', {}, mode.time));
    grid.append(choice);
  }
  function updateNames() {
    form.querySelector('#seats').textContent = settings.seats + ' Plätze' + (settings.bot ? ' · inkl. Funk' : '');
    add.disabled = settings.seats === 8;
    remove.disabled = settings.seats === 4;
    const humans = settings.seats - Number(settings.bot);
    names.replaceChildren();
    for (let index = 0; index < humans; index++) {
      const fallback = 'Person ' + (index + 1);
      const input = node('input', { name: 'player' + index, type: 'text', maxlength: '24', autocomplete: 'off', placeholder: fallback });
      input.value = settings.names[index] ?? '';
      input.addEventListener('input', () => {
        settings.names[index] = input.value;
        error.textContent = '';
        save();
      });
      names.append(node('label', { class: 'name-field' }, node('span', {}, fallback), input));
    }
    if (settings.bot) names.append(node('label', { class: 'name-field bot-field' },
      node('span', {}, 'Handy-Mitspieler'), node('input', { value: BOT_NAME, readonly: '' })));
    error.textContent = '';
    save();
  }
  bot.checked = settings.bot;
  bot.addEventListener('change', () => { settings.bot = bot.checked; updateNames(); });
  add.addEventListener('click', () => { settings.seats++; updateNames(); if (add.disabled) remove.focus(); });
  remove.addEventListener('click', () => { settings.seats--; updateNames(); if (remove.disabled) add.focus(); });
  updateNames();
  form.addEventListener('submit', event => {
    event.preventDefault();
    try {
      game = createGame({ ...settings, names: activeNames() }, undefined, settings.lastCase);
      save();
      renderGame();
    } catch (issue) {
      error.textContent = issue.message;
    }
  });
}

function activeNames() {
  return Array.from({ length: settings.seats - Number(settings.bot) }, (_, index) => settings.names[index] ?? '');
}

function track(team, name) {
  const score = game.score[team];
  return node('div', { class: 'track' + (team === 'shadow' ? ' shadow-pips' : '') },
    node('span', {}, name), node('span', { class: 'pips', role: 'img', 'aria-label': score + ' von 3' },
      ...Array.from({ length: 3 }, (_, index) => node('i', { class: 'pip' + (index < score ? ' filled' : '') }))));
}

function panel(heading, kicker, body, actions, options = {}) {
  const mode = modes[game.mode];
  const board = node('section', {
    class: ['board', options.secret ? 'secret' : '', options.shadow ? 'shadow' : ''].filter(Boolean).join(' '),
    'aria-labelledby': 'phase-title',
  }, mark(options.symbol ?? mode.symbol), label(kicker),
  node('h2', { id: 'phase-title', tabindex: '-1' }, heading), ...body);
  if (actions.length) board.append(actionRow(...actions));
  return board;
}

function roleCard(task) {
  const role = task.player.role;
  const text = game.mode === 'quick'
    ? role === 'town' ? 'Gib Hinweise zum Geheimwort und finde den Grinch.' : 'Bluffe dich durch die Runde. Du kennst nur die Kategorie.'
    : game.mode === 'night'
      ? role === 'town' ? 'Du spielst fürs Dorf. Lenke die Laternen zum richtigen Ort und enttarne den Grinch.' : 'Stiehl drei Pakete und bleib unentdeckt.'
      : role === 'town' ? 'Sorge dafür, dass drei Pakete sicher ankommen.' : 'Gewinnt mit drei umgeleiteten Paketen. Du entscheidest, wann du sabotierst.';
  const card = node('div', { class: 'role-card' },
    label('Dein Deckname'), node('p', { class: 'alias' }, task.player.alias),
    description(text));
  if (task.partner) card.append(node('p', {}, node('strong', {}, 'Dein Komplize: '), task.partner.name + ' (' + task.partner.alias + ')'));
  const power = nightRoles[task.player.power];
  if (power) card.append(node('p', {}, power.detail));
  if (task.player.trail) card.append(node('p', {}, node('strong', {}, teamNames(game, task.player.trail))));
  if (task.winterBond) {
    card.append(node('p', {}, node('strong', {}, 'Winterbund. '),
      'In der ersten Nacht öffnest du die Augen, wenn dein Deckname fällt oder du «Winterbund, wacht auf» hörst.'));
    if (game.bondUsed === false) card.append(node('p', {}, bondProtection));
  }
  if (task.category) card.append(node('p', {}, node('strong', {}, 'Kategorie: '), task.category));
  if (task.word) card.append(node('p', {}, 'Dein Geheimwort', node('strong', { class: 'secret-word' }, task.word)));
  return card;
}

function choices(options, commit, multiple = false) {
  const confirm = button(multiple ? 'Route A vorschlagen' : 'Bestätigen & verdecken', () => commit(multiple ? [...selection] : selection[0]));
  confirm.disabled = true;
  const optionsList = node('div', { class: 'choices', role: 'group', 'aria-label': 'Auswahl' });
  for (const { value, label: name, detail } of options) {
    const choice = node('button', {
      type: 'button', class: 'choice', 'aria-pressed': 'false', onClick: () => {
        if (!multiple) selection = [value];
        else if (selection.includes(value)) selection = selection.filter(item => item !== value);
        else if (selection.length < 2) selection.push(value);
        else return;
        for (const [index, element] of [...optionsList.children].entries()) {
          element.setAttribute('aria-pressed', selection.includes(options[index].value));
        }
        confirm.disabled = selection.length !== (multiple ? 2 : 1);
      },
    }, node('strong', {}, name), detail ? node('small', {}, detail) : null);
    optionsList.append(choice);
  }
  return [optionsList, confirm];
}

function privatePanel() {
  const task = currentTask(game);
  const name = task.player.name;
  if (!revealed) {
    return panel('Handy an ' + name, 'Verdeckter Zug', [description('Nur wenn du ' + name + ' bist und niemand mitliest, öffne die Karte.')],
      [button('Karte öffnen', () => { revealed = true; renderGame(); })], { secret: true, symbol: 'lock' });
  }
  if (game.phase === 'briefing') {
    return panel(roleName(task.player), 'Nur für ' + name, [roleCard(task)],
      [button('Gemerkt & verdecken', () => change('submit'))], { secret: true });
  }
  const [options, confirm] = choices(task.options, value => change('submit', value));
  const details = [description(task.text)];
  if (task.powerHint) details.push(node('p', { class: 'aside' }, task.powerHint));
  if (task.bondProtection) details.push(node('p', { class: 'aside' }, bondProtection));
  if (game.phase === 'delivery') {
    details.push(node('p', { class: 'aside' }, 'Wähle entsprechend deiner Rolle. Eine Umleitung genügt.'));
  }
  return panel(task.title, 'Nur für ' + name, [...details, options], [confirm], { secret: true });
}

function timer() {
  const element = node('p', { class: 'timer', role: 'timer', 'aria-label': 'Verbleibende Gesprächszeit' });
  function tick() {
    const remaining = Math.max(0, Math.ceil((game.discussionEndsAt - Date.now()) / 1000));
    element.textContent = Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0');
    if (remaining === 0) {
      element.setAttribute('aria-label', 'Gesprächszeit abgelaufen. Ihr könnt abstimmen.');
      clearInterval(timerId);
    }
  }
  timerId = setInterval(tick, 200);
  tick();
  return element;
}

function teams() {
  return node('div', { class: 'team-grid' },
    node('div', { class: 'team' }, node('small', {}, 'Route A'), node('strong', {}, teamNames(game, game.teamA) || 'Noch offen')),
    node('div', { class: 'team' }, node('small', {}, 'Route B'), node('strong', {}, teamNames(game, game.teamB))));
}

function stopWake() {
  if (!wakeRun) return false;
  clearTimeout(wakeRun.timer);
  wakeRun = null;
  window.speechSynthesis.cancel();
  return true;
}

function runWake(status, start, next, script) {
  window.speechSynthesis.cancel();
  const run = {};
  wakeRun = run;
  start.disabled = true;
  next.disabled = true;
  status.hidden = false;
  status.textContent = 'Die Ansage läuft.';
  const aliases = game.winterBond.map(id => game.players[id].alias);
  const cues = [
    ['Alle schliessen jetzt die Augen.', 1800],
    [aliases.join(' und ') + ', wacht auf und schaut euch an.', 5000],
    ['Winterbund, schliesst wieder die Augen.', 1500],
    ['Jetzt darf das ganze Dorf die Augen öffnen.', 0],
  ];

  function fail() {
    if (wakeRun !== run) return;
    stopWake();
    status.textContent = 'Die Ansage wurde unterbrochen. Öffnet alle die Augen und verwendet den Weckruf ohne Stimme.';
    start.disabled = false;
    next.disabled = false;
    script.open = true;
  }

  function say(index) {
    if (wakeRun !== run) return;
    if (index === cues.length) {
      stopWake();
      change('next');
      return;
    }
    const [text, pause] = cues[index];
    const utterance = makeUtterance(text);
    utterance.onend = () => {
      if (wakeRun !== run) return;
      clearTimeout(run.timer);
      run.timer = setTimeout(() => say(index + 1), pause);
    };
    utterance.onerror = fail;
    run.timer = setTimeout(fail, 12000);
    window.speechSynthesis.speak(utterance);
  }
  say(0);
}

function wakePanel() {
  const status = node('p', { class: 'aside', role: 'status', hidden: '' });
  const script = node('details', { class: 'history', open: supportsSpeech ? undefined : '' },
    node('summary', {}, 'Weckruf ohne Stimme'),
    node('p', {}, 'Eine Person merkt sich diese drei Rufe und schliesst beim ersten Ruf selbst die Augen.'),
    node('ol', {},
      node('li', {}, '«Alle schliessen die Augen. Winterbund, wacht auf.» Wartet fünf Sekunden.'),
      node('li', {}, '«Winterbund, Augen wieder zu.» Wartet kurz.'),
      node('li', {}, '«Alle dürfen die Augen öffnen.»')));
  const next = button('Weiter zur Ortswahl', () => change('next'), supportsSpeech ? 'line' : 'primary');
  const start = supportsSpeech ? button('Decknamen vorlesen', () => runWake(status, start, next, script)) : null;
  return panel('Der Winterbund erwacht', 'Erste Nacht', [
    description('Legt das Handy in die Mitte. Alle schliessen die Augen. Nur die beiden aufgerufenen Personen schauen sich kurz an.'),
    script, status,
  ], [start, next]);
}

function publicPanel() {
  const mode = modes[game.mode];
  const phase = game.phase;
  const summary = game.history.at(-1);
  const next = text => button(text, () => change('next'));
  const round = 'Runde ' + game.round;
  switch (phase) {
    case 'wake':
      return wakePanel();
    case 'night': {
      const priority = nightPriority(game).map(id => places[id]);
      return panel('Das Dorf wird dunkel', round + ' · Nacht', [
        description('Jede Person wählt heimlich einen Ort. Das Dorf stellt dort Laternen auf, wo es die meisten Dorfstimmen gibt.'),
        node('p', { class: 'aside' }, 'Bei Gleichstand gilt diese Reihenfolge: ' + priority.join(' → ') + '.'),
      ], [next('Geheime Ortswahl öffnen')]);
    }
    case 'report':
      return panel(summary.title, round + ' · Ergebnis', [description(summary.detail)],
        [next(game.mode === 'night' ? 'Am Dorfplatz beraten' : 'Nächste Lieferung')], { shadow: summary.team === 'shadow' });
    case 'discussion':
      if (game.mode === 'council') {
        return panel('Welche Route bekommt das Paket?', round + ' · Beratung', [
          description(game.players[game.chair].name + ' schlägt Route A vor. Sie braucht mehr als die Hälfte der Stimmen.'),
          teams(), timer(),
        ], [next('Geheim abstimmen')]);
      }
      return panel(game.mode === 'night' ? 'Rat am Dorfplatz' : 'Wer blufft?', 'Gemeinsam beraten', [
        description(game.mode === 'night'
          ? 'Besprecht, wer ein Siegel bekommen soll. Zwei Siegel führen zur Überprüfung. Wer schon überprüft ist, bleibt am Tisch.'
          : 'Besprecht eure Hinweise. Stimmt danach getrennt und geheim darüber ab, wer der Grinch sein könnte.'),
        timer(),
      ], [next('Geheim abstimmen')]);
    case 'verdict':
      return panel('Die Siegel sind vergeben', round + ' · Ergebnis', [description(summary.followup)], [next('Nacht einläuten')]);
    case 'propose': {
      const options = game.players.filter(player => !game.teamB.includes(player.id)).map(player => ({ value: player.id, label: player.name }));
      const [picker, confirm] = choices(options, ids => change('nominate', ids), true);
      return panel(game.players[game.chair].name + ' hat den Vorsitz', round + ' · Geschenkrat', [
        description('Wähle zwei Personen für Route A. Die beiden Kuriere für Route B stehen fest. Du darfst dich selbst wählen.'),
        teams(), picker,
      ], [confirm]);
    }
    case 'route':
      return panel('Route ' + game.route + ' übernimmt', round + ' · Abstimmung', [
        description('Route A erhielt ' + game.routeVotes + ', Route B ' + (game.players.length - game.routeVotes) + ' Stimmen.'),
        node('p', {}, 'Das Paket geht an ', node('strong', {}, teamNames(game, game.chosen)), '.'),
      ], [next('Paket an Kuriere übergeben')]);
    case 'clues': {
      const { player, hint } = clueTurn(game);
      return panel(player.name + ' ist dran', 'Hinweisrunde ' + game.round + ' / 2 · ' + (game.clueIndex + 1) + ' / ' + game.players.length, [
        description(hint ? 'Funk gibt diesen Hinweis am Tisch.' : 'Sag einen kurzen Hinweis, der zum Geheimwort passen könnte.'),
        hint ? node('blockquote', { class: 'clue' }, hint) : null,
      ], [next(game.round === 2 && game.clueIndex === game.players.length - 1 ? 'Hinweise besprechen' : 'Weitergeben')]);
    }
    case 'runoff':
      return panel('Es gibt eine Stichwahl', mode.title, [description('Gleichstand bei ' + teamNames(game, game.leaders) + '. Jetzt stehen nur diese Personen zur Wahl.')],
        [next('Stichwahl starten')]);
    case 'caught':
      return panel('Der Grinch ist erwischt', 'Der letzte Bluff', [description('Jetzt entscheidet sich alles am Geheimwort. Errät der Grinch das Wort, kann er noch entkommen.')],
        [next('Letzten Bluff starten')]);
    case 'final': {
      const outcome = game.outcome;
      const reveal = node('div', { class: 'reveals', 'aria-label': 'Auflösung' }, ...game.players.map(player => node('div', {
        class: player.role === 'town' ? 'reveal' : 'reveal shadow',
      }, node('strong', {}, player.name), node('small', {}, roleName(player) + ' · ' + player.alias))));
      return panel(outcome.title, 'Auflösung', [
        description(outcome.text),
        game.mode === 'quick' ? node('p', {}, 'Das Geheimwort war ', node('strong', {}, words[game.wordCase].entries[game.wordIndex][0]), '.') : null,
        game.winterBond ? node('p', {}, 'Im Winterbund waren ', node('strong', {}, teamNames(game, game.winterBond)), '.') : null,
        reveal,
      ], [button('Revanche', () => closeRound(true)), button('Runde einrichten', () => closeRound(false), 'line')],
      { shadow: outcome.winner === 'shadow' });
    }
  }
}

function history() {
  return node('details', { class: 'history' },
    node('summary', {}, 'Was bisher geschah'),
    node('ol', {}, ...game.history.map(event => node('li', {},
      node('strong', {}, event.title), node('span', {}, event.detail),
      event.followup ? node('span', {}, event.followup) : null))));
}

function renderGame(focus = true) {
  clearInterval(timerId);
  const match = node('div', { class: 'game' },
    node('div', { class: 'game-head' }, node('h1', {}, modes[game.mode].title), game.phase !== 'final' ? button('Beenden', confirmExit, 'line') : null),
    game.mode !== 'quick' && game.phase !== 'briefing'
      ? node('div', { class: 'score', 'aria-label': 'Spielstand' }, track('town', game.mode === 'night' ? 'Gerettet' : 'Zugestellt'),
        track('shadow', game.mode === 'night' ? 'Gestohlen' : 'Umgeleitet')) : null,
    isPrivate(game) ? privatePanel() : publicPanel(),
    !isPrivate(game) && game.history.length ? history() : null,
  );
  screen.replaceChildren(match);
  if (focus) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    match.querySelector('#phase-title').focus({ preventScroll: true });
  }
}

function coverSecrets() {
  const stopped = stopWake();
  speak('');
  if (game && (revealed || stopped)) {
    revealed = false;
    selection = [];
    renderGame(false);
  }
}

window.addEventListener('pagehide', coverSecrets);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) coverSecrets();
});

refreshSpeechButton();
if (game) renderGame(false);
else renderLobby();
