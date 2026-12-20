(() => {
  'use strict';

  const {
    newGame, applyAction, tickTime, F, CONT, CHANCE, FIGS, SECTORS, LEVELS, SALARY, START_MONEY, MINE_FEE,
    cur, player, owned, contFields, hasCont, level, rent, wealth, buildCost, canBuild, tradeTerms,
  } = globalThis.__XMU;
  const $ = id => document.getElementById(id);
  const dialog = $('details');
  const content = $('dialog-content');
  const peers = new Set();
  const rtcConfig = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
  let state, myId, mode, hostConnection, guestChannel;
  const degreesPerSector = 360 / SECTORS.length;
  let peerIndex = 0, renderedSpin = 0, wheelAngle = 0, modalKind = null;
  const tiles = [];
  let movingPawn;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const money = value => value + ' M';
  const nameInput = $('name');
  const readName = () => nameInput.value.trim() || 'Spieler 1';

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function button(label, handler, style = 'secondary') {
    const control = node('button', label, style);
    control.type = 'button';
    control.addEventListener('click', handler);
    return control;
  }

  function buildBoard() {
    F.forEach((f, i) => {
      const tile = button('', () => showProperty(i), 'tile');
      const degrees = i * 360 / F.length;
      const angle = degrees * Math.PI / 180;
      const radius = 42;
      tile.style.left = 50 + Math.sin(angle) * radius + '%';
      tile.style.top = 50 - Math.cos(angle) * radius + '%';
      tile.style.setProperty('--field-angle', degrees + 'deg');
      tile.dataset.type = f.t;
      if (f.t === 'land') tile.style.setProperty('--group', CONT[f.g].c);
      const icon = node('span', f.em, 'tile-icon');
      icon.setAttribute('aria-hidden', 'true');
      const label = node('span', f.short || f.n, 'tile-name');
      const meta = node('span', '', 'tile-meta');
      const owner = node('span', '', 'tile-owner');
      const stage = node('span', '', 'tile-level');
      const pawns = node('span', '', 'tile-pawns');
      pawns.setAttribute('aria-hidden', 'true');
      const details = node('span', undefined, 'tile-details');
      details.append(icon, label, meta, owner, stage, pawns);
      tile.append(details);
      $('board').append(tile);
      tiles.push({ tile, meta, owner, stage, pawns });
    });
    const wheel = $('wheel'), palette = ['#efe4c7', '#9c3442', '#efe4c7', '#33634c'];
    const wedges = SECTORS.map((sector, i) => {
      const chance = typeof sector !== 'number';
      const label = node('span', undefined, 'wheel-slice');
      label.append(node('span', sector));
      label.classList.toggle('dark-ink', chance || i % 2 === 0);
      label.style.setProperty('--angle', i * degreesPerSector + 'deg');
      wheel.append(label);
      const colour = chance ? '#cc9447' : palette[i % palette.length];
      return colour + ' ' + i * degreesPerSector + 'deg ' + (i + 1) * degreesPerSector + 'deg';
    });
    wheel.style.backgroundImage = 'conic-gradient(from ' + -degreesPerSector / 2 + 'deg, ' + wedges.join(', ') + ')';
  }

  function showScreen(screen) {
    for (const id of ['setup', 'lobby', 'game', 'results']) $(id).hidden = id !== screen;
  }

  function renderBoard() {
    for (const [i, view] of tiles.entries()) {
      const f = F[i], owner = player(state, state.owners[i]);
      const stage = level(state, i);
      view.meta.textContent = f.price ? money(owner ? rent(state, i) : f.price) : i === 0 ? '+' + money(SALARY) : '';
      view.owner.hidden = !owner;
      if (owner) view.owner.style.setProperty('--owner', owner.color);
      view.stage.textContent = stage === 3 ? 'M' : stage || '';
      view.tile.classList.toggle('active', cur(state).pos === i);
      view.tile.setAttribute('aria-label', f.n + (owner ? ', ' + owner.name + ', Miete ' + money(rent(state, i)) : f.price ? ', Kaufpreis ' + money(f.price) : ''));
      const here = state.players.filter(p => p.alive && p.pos === i);
      view.pawns.replaceChildren(...here.map(p => {
        const pawn = node('span', p.fig, 'pawn');
        pawn.dataset.team = p.id;
        pawn.hidden = movingPawn?.team === p.id;
        return pawn;
      }));
    }
    if (state.rollCount !== renderedSpin) {
      const target = (360 - state.die * degreesPerSector) % 360;
      const previous = wheelAngle % 360;
      wheelAngle += 1080 + (target - previous + 360) % 360;
      $('wheel').style.setProperty('--wheel-rotation', wheelAngle + 'deg');
      renderedSpin = state.rollCount;
      animatePawn();
    }
    $('spin-result').textContent = state.die === null ? '★' : SECTORS[state.die];
  }

  function animatePawn() {
    movingPawn?.animation.cancel();
    movingPawn?.finish();
    const move = state.movement;
    if (!move || move.path.length < 2 || reducedMotion.matches) return;
    const team = player(state, move.id);
    const board = $('board'), origin = board.getBoundingClientRect();
    const pawns = () => board.querySelectorAll('.pawn[data-team="' + CSS.escape(team.id) + '"]');
    const marker = node('span', team.fig, 'moving-pawn');
    marker.setAttribute('aria-hidden', 'true');
    const frames = [];
    for (const step of move.path) {
      const rect = tiles[step.i].pawns.getBoundingClientRect();
      const transform = 'translate(' + (rect.x - origin.x + rect.width / 2) + 'px, ' +
        (rect.y - origin.y + rect.height / 2) + 'px) translate(-50%, -50%)';
      if (step.jump) frames.push({ transform: frames.at(-1).transform, opacity: 0 }, { transform, opacity: 0 });
      frames.push({ transform, opacity: 1 });
    }
    board.append(marker);
    pawns().forEach(pawn => { pawn.hidden = true; });
    const animation = marker.animate(frames, { duration: Math.max(210, (frames.length - 1) * 85), delay: 150, fill: 'backwards' });
    const finish = () => {
      marker.remove();
      if (movingPawn?.animation !== animation) return;
      movingPawn = undefined;
      pawns().forEach(pawn => { pawn.hidden = false; });
    };
    movingPawn = { team: team.id, animation, finish };
    animation.onfinish = finish;
  }

  function renderPlayers() {
    const cards = state.players.map(p => {
      const card = node('div', undefined, 'player-card');
      card.classList.toggle('current', cur(state).id === p.id);
      card.classList.toggle('out', !p.alive);
      card.style.setProperty('--team', p.color);
      const trains = owned(state, p.id, 'train').length;
      const notes = CONT.flatMap((c, g) => {
        const fields = contFields(g);
        const count = fields.filter(i => state.owners[i] === p.id).length;
        return count ? [c.n + ' ' + count + '/' + fields.length] : [];
      });
      if (trains) notes.push(trains + (trains === 1 ? ' Zug' : ' Züge'));
      if (p.voucher) notes.push('Baugutschein');
      if (p.pass) notes.push('Minenpass');
      if (p.jail) notes.push('In der Nordpol-Mine');
      if (!p.alive) notes.push('Ausgeschieden');
      card.append(node('span', p.fig), node('strong', p.name + (p.id === myId ? ' (du)' : ''), 'player-name'),
        node('span', money(p.money), 'player-money'),
        node('span', notes.join(' · ') || 'Noch kein Besitz', 'player-holdings'));
      return card;
    });
    $('players').replaceChildren(...cards);
  }

  function canControl(id) {
    return mode === 'local' || id === myId;
  }

  function renderTurn() {
    const p = cur(state), card = CHANCE[state.card], bar = $('actions');
    $('turn-name').textContent = p.fig + ' ' + p.name;
    $('turn-label').textContent = p.id === myId ? 'Du bist am Zug' : 'Am Zug';
    $('turn-summary').textContent = state.log.at(-1);
    const rolled = state.spinTurn === state.turnNo;
    $('wheel-outcome').hidden = !rolled;
    if (rolled) {
      const sector = SECTORS[state.die];
      $('wheel-outcome').textContent = typeof sector === 'number'
        ? 'Rad · ' + sector + (sector === 1 ? ' Feld vorwärts' : ' Felder vorwärts')
        : 'Rad · Chance-Karte ziehen';
    }
    $('card').hidden = !card;
    if (card) {
      $('card-title').textContent = card.title;
      $('card-copy').textContent = card.txt;
    }
    bar.replaceChildren();
    const add = (label, handler, style, disabled = false) => {
      const control = button(label, handler, style);
      control.disabled = disabled;
      bar.append(control);
    };
    if (state.trade) {
      const offer = state.trade;
      if (canControl(offer.to)) add('Angebot ansehen', showTradeReview, 'primary');
      if (canControl(offer.from)) add('Zurückziehen', () => dispatch('withdraw', offer.from, { tradeId: offer.id }));
      $('turn-summary').textContent = 'Angebot an ' + player(state, offer.to).name + ' wartet auf Antwort.';
      return;
    }
    if (!canControl(p.id)) return;
    const act = (a, extra) => dispatch(a, p.id, extra);
    if (state.pending) {
      add('Chance-Karte entscheiden', showChanceChoice, 'primary');
      return;
    }
    if (state.phase === 'roll') {
      if (!p.jail && !state.rollCount) $('turn-summary').textContent = 'Dreh das Rad, um loszuziehen.';
      add(p.jail ? 'Aussetzen · Freikauf ' + money(MINE_FEE) : 'Glücksrad drehen', () => act('roll'), 'primary');
    } else if (state.phase === 'decide') {
      const f = F[state.pendingBuy];
      add(f.n + ' kaufen · ' + money(f.price), () => act('buy'), 'primary', p.money < f.price);
      add('Weiter', () => act('skip'));
      const remaining = p.money - f.price;
      $('turn-summary').textContent = remaining < 0 ? 'Dafür reicht dein Bargeld nicht.'
        : 'Nach dem Kauf bleiben ' + money(remaining) + '.' + (remaining < 6 ? ' Unter 6 M wird es bei der nächsten Miete knapp.' : '');
    } else {
      add('Zug beenden', () => act('end'), 'primary');
      if (owned(state, p.id, 'land').some(i => canBuild(state, p, i))) add('Ausbauen', showBuildMenu);
      if (!p.jail && state.players.some(q => q.alive && q.id !== p.id && (owned(state, q.id).length || owned(state, p.id).length))) {
        add('Handeln', showTradeForm);
      }
    }
  }

  function render() {
    if (!state) return;
    if (state.screen === 'lobby') {
      showScreen('lobby');
      $('host-controls').hidden = mode !== 'host';
      $('lobby-status').textContent = mode === 'host' ? state.players.length + ' von 4 Plätzen besetzt' : 'Warte auf den Host.';
      $('start-game').disabled = state.players.length < 2;
      $('make-offer').disabled = state.players.length >= 4;
      $('lobby-players').replaceChildren(...state.players.map((p, i) =>
        node('li', FIGS[i] + ' ' + p.name + (p.id === myId ? ' (du)' : ''))));
      return;
    }
    if (state.over) {
      closeDialog();
      showScreen('results');
      const winners = state.winners.map(id => player(state, id).name);
      $('result-title').textContent = winners.length === 1 ? winners[0] + ' gewinnt!' : 'Gleichstand · ' + winners.join(' & ');
      $('result-copy').textContent = state.result.how;
      $('ranking').replaceChildren(...state.ranking.map(p => {
        const item = node('li');
        item.append(node('span', p.fig + ' ' + p.name), node('strong', money(p.wealth) + ' · ' + p.assets + ' Felder'));
        return item;
      }));
      return;
    }
    showScreen('game');
    renderBoard();
    renderPlayers();
    renderTurn();
    $('log').replaceChildren(...state.log.slice(-10).reverse().map(line => node('li', line)));
    if ((!state.pending && modalKind === 'chance') || (!state.trade && modalKind === 'review')) closeDialog();
    updateClock();
  }

  function updateClock() {
    const seconds = Math.max(0, Math.ceil((state.tEnd - Date.now()) / 1000));
    $('timer').textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    $('timer').parentElement.classList.toggle('urgent', seconds < 60);
  }

  function openDialog(title, kind, ...children) {
    modalKind = kind;
    $('dialog-title').textContent = title;
    content.replaceChildren(...children);
    if (!dialog.open) dialog.showModal();
  }

  function closeDialog() {
    if (dialog.open) dialog.close();
    modalKind = null;
  }

  function actions(...buttons) {
    const row = node('div', undefined, 'dialog-actions');
    row.append(...buttons);
    return row;
  }

  function showRules() {
    const rules = node('ul', undefined, 'rules');
    const lines = [
      'Das Rad hat zwölf gleich grosse Sektoren. Die Zahlen 1–9 geben an, wie viele Felder du ziehst. Die 5 und Chance sind je zweimal vertreten. Chance gibt es ausschliesslich im Rad. «Ab an den Nordpol» schickt dich direkt in die Mine. Du setzt einen ganzen Zug aus und zahlst danach ' + money(MINE_FEE) + ' für die Freilassung.',
      'Jedes Team startet mit ' + money(START_MONEY) + '. Beim Los erhältst du ' + money(SALARY) + '.',
      'Kaufe freie Märkte und Weihnachtszüge, wenn du darauf landest. Auf fremdem Besitz zahlst du Miete. Wer nicht zahlen kann, scheidet aus.',
      'Ein ganzer Kontinent verdoppelt die Grundmiete. Danach kannst du einmal pro Zug einen Markt ausbauen: 1 Store, 2 Stores, Shopping-Mall. Die Stufen erhöhen die Miete um 2, 4 oder 8 M.',
      'Drei Weihnachtszüge vermarkten deine Firma. Je mehr du hast, desto mehr wirft jede einzelne Strecke ab: 2 M pro eigenem Zug.',
      'Nach dem Drehen und dem Feldeffekt kannst du Land oder Züge verkaufen und tauschen, auch mit Geld drauf. Das andere Team muss zustimmen. Ausbauten reisen beim Handel mit.',
      'Die 20 Chance-Karten werden zu Beginn gemischt. Wer nach 14:30 Minuten das höchste Vermögen aus Bargeld, Besitz und Ausbauten hat oder als letztes Team übrig bleibt, gewinnt. Bei gleichem Vermögen entscheidet mehr Bargeld.',
    ];
    rules.append(...lines.map(line => node('li', line)));
    openDialog('Spielregeln', 'rules', rules);
  }

  function showProperty(i) {
    const f = F[i], p = cur(state), owner = player(state, state.owners[i]);
    const info = [];
    if (f.t === 'train') info.push(node('p', f.campaign + ' · 2 M Werbeeinnahmen pro eigenem Weihnachtszug.'));
    if (f.t === 'land') info.push(node('p', CONT[f.g].n + ' · ' + LEVELS[level(state, i)].name));
    if (f.price) info.push(node('p', owner ? 'Besitz: ' + owner.name + ' · Miete: ' + money(rent(state, i)) : 'Kaufpreis: ' + money(f.price)));
    const descriptions = { los: 'Beim Vorbeiziehen oder Landen erhältst du ' + money(SALARY) + '.', jail: 'Wer hier normal landet, ist zu Besuch. Wer hierher geschickt wird, setzt einen Zug aus und zahlt danach ' + money(MINE_FEE) + '.', 'go-jail': 'Ziehe direkt zur Nordpol-Mine. Beim Versetzen erhältst du kein Geld am Los.', grinch: 'Der Grinch nimmt dir 2 M ab.' };
    if (descriptions[f.t]) info.push(node('p', descriptions[f.t]));
    if (canControl(p.id) && !state.trade && !state.pending && canBuild(state, p, i)) info.push(actions(buildButton(p, i)));
    openDialog(f.em + ' ' + f.n, 'property', ...info);
  }

  function buildButton(p, i) {
    const cost = buildCost(state, p, i);
    const control = button(F[i].n + ' · ' + LEVELS[level(state, i) + 1].name + ' · ' + money(cost), () => {
      closeDialog();
      dispatch('build', p.id, { field: i });
    }, 'primary');
    control.disabled = cost > p.money;
    return control;
  }

  function showBuildMenu() {
    const p = cur(state);
    const options = owned(state, p.id, 'land').filter(i => canBuild(state, p, i));
    openDialog('Markt ausbauen', 'build', node('p', 'Ein Ausbau pro Zug. Wähle einen Markt aus einem vollständigen Kontinent.'),
      actions(...options.map(i => buildButton(p, i))));
  }

  function showChanceChoice() {
    const p = cur(state), pending = state.pending;
    if (!pending || !canControl(p.id)) return;
    const options = pending.opts.map(opt =>
      button(typeof opt === 'number' ? F[opt].n : player(state, opt).name, () => {
        dispatch('choose', p.id, { opt });
        if (state.pending && mode !== 'guest') showChanceChoice();
        else closeDialog();
      }));
    options.push(button('Überspringen', () => {
      closeDialog();
      dispatch('choose', p.id, { opt: null });
    }));
    const question = pending.kind === 'steal' ? 'Von wem übernimmst du einen Markt?'
      : pending.foe ? 'Welchen Markt gibst du ab?' : 'Mit wem ziehst du einen Tausch?';
    openDialog(CHANCE[state.card].title, 'chance', node('p', question), actions(...options));
  }

  function option(value, label) {
    const el = node('option', label);
    el.value = value;
    return el;
  }

  function labelFor(text, input) {
    const label = node('label', text);
    label.append(input);
    return label;
  }

  function fillAssets(select, id) {
    select.replaceChildren(option('', 'Kein Feld'), ...owned(state, id).map(i => {
      const f = F[i];
      return option(i, f.n + (level(state, i) ? ' · ' + LEVELS[level(state, i)].name : ''));
    }));
  }

  function tradePreview(offer, preview) {
    const from = player(state, offer.from), to = player(state, offer.to);
    const before = id => owned(state, id);
    const after = (id, give, take) => new Set([...before(id).filter(i => i !== give), ...(take === null ? [] : [take])]);
    const describe = (p, give, take, cash) => {
      const holdings = after(p.id, give, take);
      const notes = ['Bargeld ' + money(p.money + cash)];
      for (const [g, group] of CONT.entries()) {
        const fields = contFields(g);
        const completedBefore = hasCont(state, g, p.id);
        const completedAfter = fields.every(i => holdings.has(i));
        if (completedBefore !== completedAfter) notes.push(group.n + (completedAfter ? ' komplett' : ' nicht mehr komplett'));
      }
      const priorTrains = owned(state, p.id, 'train').length;
      const nextTrains = [...holdings].filter(i => F[i].t === 'train').length;
      if (priorTrains !== nextTrains) notes.push(nextTrains ? money(nextTrains * 2) + ' je Zug' : 'kein Zug mehr');
      const row = node('p');
      row.append(node('strong', p.name + ' · '), document.createTextNode(notes.join(' · ')));
      return row;
    };
    preview.replaceChildren(describe(from, offer.give, offer.take, -offer.cash), describe(to, offer.take, offer.give, offer.cash));
  }

  function showTradeForm() {
    const p = cur(state);
    const partner = node('select');
    for (const q of state.players) {
      if (q.alive && q.id !== p.id) partner.append(option(q.id, q.name));
    }
    if (!partner.options.length) return;
    const give = node('select'), take = node('select'), cash = node('input'), direction = node('select');
    direction.append(option('1', 'Ich zahle'), option('-1', 'Gegenüber zahlt'));
    cash.type = 'number';
    cash.min = '0';
    cash.step = '1';
    cash.value = '0';
    fillAssets(give, p.id);
    fillAssets(take, partner.value);
    const preview = node('div', undefined, 'trade-preview');
    const form = node('form', undefined, 'connection');
    const submit = node('button', 'Angebot senden', 'primary');
    submit.type = 'submit';
    const status = node('p', '', 'feedback');
    status.setAttribute('aria-live', 'polite');
    const offer = () => ({
      from: p.id, to: partner.value, give: give.value === '' ? null : Number(give.value),
      take: take.value === '' ? null : Number(take.value), cash: Number(cash.value) * Number(direction.value),
    });
    const update = () => {
      const current = offer(), q = player(state, current.to);
      cash.max = direction.value === '1' ? p.money : q.money;
      const valid = tradeTerms(state, p, q, current);
      submit.disabled = !valid;
      status.textContent = valid ? '' : 'Beide Seiten müssen etwas anbieten und den Geldbetrag bezahlen können.';
      tradePreview(current, preview);
    };
    partner.addEventListener('change', () => fillAssets(take, partner.value));
    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const current = offer();
      if (!tradeTerms(state, p, player(state, current.to), current)) return;
      closeDialog();
      dispatch('offer', p.id, current);
    });
    const assets = node('div', undefined, 'trade-column'), funds = node('div', undefined, 'trade-column');
    assets.append(labelFor('Ich gebe', give), labelFor('Ich erhalte', take));
    funds.append(labelFor('Ausgleich', direction), labelFor('Geldbetrag in M', cash));
    form.append(labelFor('Mit wem handeln?', partner), assets, funds, preview, status, submit);
    update();
    openDialog('Handelsangebot', 'compose', form);
  }

  function showTradeReview() {
    const trade = state.trade;
    if (!trade || !canControl(trade.to)) return;
    const from = player(state, trade.from), to = player(state, trade.to);
    const items = (field, amount) => [F[field]?.n, amount > 0 ? money(amount) : ''].filter(Boolean).join(' + ');
    const preview = node('div', undefined, 'trade-preview');
    tradePreview(trade, preview);
    const respond = a => {
      closeDialog();
      dispatch(a, to.id, { tradeId: trade.id });
    };
    openDialog('Angebot für ' + to.name, 'review',
      node('p', mode === 'local' ? 'Gib das Gerät zur Entscheidung an ' + to.name + ' weiter.' : 'Angebot von ' + from.name + '.'),
      node('p', from.name + ' gibt ' + items(trade.give, trade.cash) + '.'),
      node('p', to.name + ' gibt ' + items(trade.take, -trade.cash) + '.'),
      preview, actions(button('Annehmen', () => respond('accept'), 'primary'), button('Ablehnen', () => respond('decline'))));
  }

  function send(channel, message) {
    if (channel?.readyState === 'open') channel.send(JSON.stringify(message));
  }

  function broadcast() {
    if (mode === 'host') for (const channel of peers) send(channel, { type: 'state', state });
    render();
  }

  function perform(a, id) {
    if (state?.screen !== 'game') return;
    const previousTrade = state.trade;
    const previousChoice = state.pending;
    if (tickTime(state, Date.now()) || applyAction(state, id, a)) {
      broadcast();
      if (!previousTrade && state.trade && canControl(state.trade.to)) showTradeReview();
      if (!previousChoice && state.pending && canControl(cur(state).id)) showChanceChoice();
    }
  }

  function dispatch(a, id, extra) {
    if (!canControl(id)) return;
    const action = { ...extra, a };
    if (mode === 'guest') send(guestChannel, { type: 'action', action });
    else perform(action, id);
  }

  function startGame(players) {
    state = newGame(players.length, crypto.getRandomValues(new Uint32Array(1))[0], Date.now(), players);
    broadcast();
  }

  function decode(value) {
    return JSON.parse(atob(value.trim()));
  }

  async function localCode(connection, description) {
    await connection.setLocalDescription(description);
    if (connection.iceGatheringState !== 'complete') {
      await new Promise(resolve => {
        const finish = () => {
          clearTimeout(timeout);
          connection.removeEventListener('icegatheringstatechange', check);
          resolve();
        };
        const check = () => {
          if (connection.iceGatheringState === 'complete') finish();
        };
        const timeout = setTimeout(finish, 5000);
        connection.addEventListener('icegatheringstatechange', check);
        check();
      });
    }
    return btoa(JSON.stringify(connection.localDescription));
  }

  function receive(channel, handler, status) {
    channel.addEventListener('message', event => {
      let msg;
      try { msg = JSON.parse(event.data); } catch { return; }
      if (msg && typeof msg === 'object') handler(msg);
    });
    channel.addEventListener('close', () => { $(status).textContent = 'Die Verbindung wurde getrennt.'; });
  }

  function wireHost(channel) {
    const id = 'peer-' + (++peerIndex);
    receive(channel, message => {
      if (message.type === 'join' && !peers.has(channel)) {
        if (message.version !== 6) { send(channel, { type: 'version' }); return; }
        if (state.screen !== 'lobby' || state.players.length >= 4) {
          send(channel, { type: 'full' });
          return;
        }
        const name = typeof message.name === 'string' ? message.name.trim().slice(0, 14) : '';
        state.players.push({ id, name: name || 'Spieler ' + (state.players.length + 1) });
        peers.add(channel);
        send(channel, { type: 'welcome', id });
        $('host-status').textContent = state.players.at(-1).name + ' ist beigetreten.';
        broadcast();
      } else if (message.type === 'action' && peers.has(channel) && message.action?.a) {
        // The channel identifies the sender. The host rolls for everyone.
        const { r, ...action } = message.action;
        perform(action, id);
      }
    }, 'host-status');
    channel.addEventListener('close', () => {
      peers.delete(channel);
      if (state.screen !== 'lobby') return;
      state.players = state.players.filter(p => p.id !== id);
      broadcast();
    });
  }

  function wireGuest(channel) {
    guestChannel = channel;
    const join = () => send(channel, { type: 'join', version: 6, name: readName() });
    receive(channel, message => {
      if (message.type === 'version') $('join-status').textContent = 'Bitte lade die aktuelle Spielversion neu.';
      if (message.type === 'welcome') myId = message.id;
      if (message.type === 'full') $('join-status').textContent = 'Die Lobby ist voll oder die Partie hat bereits begonnen.';
      if (message.type === 'state') {
        if (message.state?.screen !== 'lobby' && message.state?.v !== 6) { channel.close(); alert('Diese Partie verwendet eine ältere Version. Bitte lade auf beiden Geräten neu.'); return; }
        const previousTrade = state?.trade;
        const previousChoice = state?.pending;
        state = message.state;
        render();
        if (state.trade && state.trade.to === myId && !previousTrade) showTradeReview();
        if (state.pending && cur(state).id === myId && JSON.stringify(previousChoice) !== JSON.stringify(state.pending)) showChanceChoice();
      }
    }, 'join-status');
    if (channel.readyState === 'open') join();
    else channel.addEventListener('open', join, { once: true });
    channel.addEventListener('close', () => {
      if (state?.screen === 'game' && !state.over) {
        $('turn-summary').textContent = 'Verbindung zum Host getrennt.';
        $('actions').replaceChildren();
      } else if (state?.screen === 'lobby') $('lobby-status').textContent = 'Verbindung zum Host getrennt.';
    });
  }

  function asyncControl(id, status, task) {
    $(id).addEventListener('click', async () => {
      $(id).disabled = true;
      try { await task(); }
      catch { $(status).textContent = 'Die Verbindung konnte nicht eingerichtet werden. Prüfe die Codes und versuche es erneut.'; }
      finally { $(id).disabled = id === 'make-offer' && state?.players.length >= 4; }
    });
  }

  $('open-rules').addEventListener('click', showRules);
  $('close-details').addEventListener('click', closeDialog);
  dialog.addEventListener('cancel', closeDialog);
  try { nameInput.value = localStorage.getItem('xu_name') || ''; } catch {}
  nameInput.addEventListener('input', () => {
    try { localStorage.setItem('xu_name', nameInput.value); } catch {}
  });
  $('play-local').addEventListener('click', () => {
    mode = 'local';
    startGame(Array.from({ length: Number($('player-count').value) }, (_, i) => ({
      id: 'p' + i, name: i === 0 ? readName() : 'Spieler ' + (i + 1),
    })));
  });
  $('host-game').addEventListener('click', () => {
    mode = 'host';
    myId = 'host';
    state = { screen: 'lobby', players: [{ id: myId, name: readName() }] };
    render();
  });
  $('show-join').addEventListener('click', () => {
    $('join').hidden = !$('join').hidden;
    $('show-join').setAttribute('aria-expanded', String(!$('join').hidden));
  });
  asyncControl('make-offer', 'host-status', async () => {
    const connection = new RTCPeerConnection(rtcConfig);
    hostConnection = connection;
    const channel = connection.createDataChannel('game');
    wireHost(channel);
    $('answer-in').value = '';
    $('offer-out').value = '';
    $('host-status').textContent = 'Code wird erzeugt …';
    $('offer-out').value = await localCode(connection, await connection.createOffer());
    $('host-status').textContent = 'Code kopieren und der eingeladenen Person schicken.';
  });
  asyncControl('use-answer', 'host-status', async () => {
    if (!hostConnection) throw Error('Missing offer');
    await hostConnection.setRemoteDescription(decode($('answer-in').value));
    if (hostConnection.connectionState !== 'connected') $('host-status').textContent = 'Verbinde …';
  });
  asyncControl('make-answer', 'join-status', async () => {
    mode = 'guest';
    const connection = new RTCPeerConnection(rtcConfig);
    connection.addEventListener('datachannel', event => wireGuest(event.channel));
    await connection.setRemoteDescription(decode($('offer-in').value));
    $('join-status').textContent = 'Antwort wird erzeugt …';
    $('answer-out').value = await localCode(connection, await connection.createAnswer());
    $('join-status').textContent = 'Antwort kopieren und an den Host schicken.';
  });
  $('start-game').addEventListener('click', () => {
    if (state.players.length >= 2) startGame(state.players);
  });

  function tick() {
    if (state?.screen !== 'game' || state.over) return;
    if (mode !== 'guest' && tickTime(state, Date.now())) broadcast();
    else updateClock();
  }
  buildBoard();
  setInterval(tick, 300);
  document.addEventListener('visibilitychange', tick);
})();
