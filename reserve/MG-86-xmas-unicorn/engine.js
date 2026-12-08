(() => {
  'use strict';

  const GAME_MS = 14.5 * 60 * 1000;
  const SALARY = 6;
  const START_MONEY = 30;
  const MINE_FEE = 1;
  const FIGS = ['🦄', '🎅', '🤶', '🦌'];
  const PLAYER_COLORS = ['#b12e3d', '#246887', '#895516', '#7758a1'];
  const CONT = [
    { n: 'Ozeanien', c: '#377da9' }, { n: 'Afrika', c: '#9b7418' },
    { n: 'Asien', c: '#bb6329' }, { n: 'Europa', c: '#bd3547' },
    { n: 'Südamerika', c: '#24816d' }, { n: 'Nordamerika', c: '#8867a8' },
  ];
  const F = [
    { t: 'los', em: '★', n: 'Los' },
    { t: 'land', g: 0, em: '🥝', n: 'Neuseeland', short: 'Neuseel.', price: 2 },
    { t: 'land', g: 0, em: '🦘', n: 'Australien', short: 'Austral.', price: 3 },
    { t: 'train', em: '🚂', n: 'Lichter-Express', short: 'Lichterzug', price: 5, campaign: 'Mobile Lichtershow' },
    { t: 'land', g: 1, em: '🐪', n: 'Ägypten', price: 3 },
    { t: 'land', g: 1, em: '🦒', n: 'Kenia', price: 4 },
    { t: 'land', g: 1, em: '🦁', n: 'Südafrika', price: 5 },
    { t: 'chance', em: '✦', n: 'Chance' },
    { t: 'jail', em: '⛏', n: 'North Pole Mines', short: 'Nordpol-Mine' },
    { t: 'land', g: 2, em: '🪔', n: 'Indien', price: 5 },
    { t: 'land', g: 2, em: '🏮', n: 'China', price: 6 },
    { t: 'land', g: 2, em: '🗾', n: 'Japan', price: 7 },
    { t: 'train', em: '🚂', n: 'Geschenke-Express', short: 'Paket-Zug', price: 5, campaign: 'Geschenkproben auf Tour' },
    { t: 'land', g: 3, em: '🏔️', n: 'Schweiz', price: 7 },
    { t: 'land', g: 3, em: '🐻', n: 'Deutschland', short: 'Deutschl.', price: 8 },
    { t: 'chance', em: '✦', n: 'Chance' },
    { t: 'go-jail', em: '⛏', n: 'Ab an den Nordpol', short: 'Zum Nordpol' },
    { t: 'land', g: 4, em: '🦙', n: 'Peru', price: 8 },
    { t: 'land', g: 4, em: '🧉', n: 'Argentinien', short: 'Argent.', price: 9 },
    { t: 'land', g: 4, em: '🪅', n: 'Brasilien', price: 10 },
    { t: 'train', em: '🚂', n: 'Nordlicht-Express', short: 'Nordlicht', price: 5, campaign: 'Polarlicht-Werbetour' },
    { t: 'land', g: 5, em: '🍁', n: 'Kanada', price: 11 },
    { t: 'grinch', em: '👹', n: 'Grinch' },
    { t: 'land', g: 5, em: '🗽', n: 'USA', price: 12 },
  ];
  const JAIL = F.findIndex(field => field.t === 'jail');
  const SECTORS = [1, 6, '✦', 4, 9, 5, 2, 7, '✦', 3, 8, 5];
  const LEVELS = [
    { name: 'Marktstand', bonus: 0 },
    { name: '1 Store', bonus: 2 },
    { name: '2 Stores', bonus: 4 },
    { name: 'Shopping-Mall', bonus: 8 },
  ];
  const CHANCE = [
    { title: 'Zurück zum Weihnachtsmarkt', txt: 'Rücke zum Los vor und kassiere ' + SALARY + ' M.', effect: 'start' },
    { title: 'Weihnachtsengel', txt: 'Ein Engel schenkt dir 2 M.', effect: 'money', amount: 2 },
    { title: 'Marktgebühr', txt: 'Zahle 1 M an die Bank.', effect: 'money', amount: -1 },
    { title: 'Schneesturm', txt: 'Ab in die North Pole Mines.', effect: 'jail' },
    { title: 'Blinder Wichteltausch', txt: 'Tausche optional einen unbebauten Markt gegen einen zufälligen unbebauten Markt eines Mitspielers.', effect: 'swap' },
    { title: 'Grinch-Coup', txt: 'Wähle einen Mitspieler und übernimm einen seiner zufälligen unbebauten Märkte.', effect: 'steal' },
    { title: 'Geschenkrunde', txt: 'Alle anderen zahlen dir je 1 M.', effect: 'collect' },
    { title: 'Schlittenpanne', txt: 'Die Reparatur kostet 2 M.', effect: 'money', amount: -2 },
    { title: 'Weihnachtsbonus', txt: 'Du erhältst 3 M.', effect: 'money', amount: 3 },
    { title: 'Zweite Runde', txt: 'Drehe das Rad noch einmal.', effect: 'again' },
    { title: 'Nächster Halt', txt: 'Fahre zum nächsten Weihnachtszug und handle das Feld ab.', effect: 'train' },
    { title: 'Pop-up-Gelegenheit', txt: 'Ziehe zum nächsten freien Markt. Sind alle belegt, erhältst du 2 M.', effect: 'market' },
    { title: 'Baugutschein', txt: 'Dein nächster Ausbau kostet bis zu 2 M weniger.', effect: 'voucher' },
    { title: 'Warmer Empfang', txt: 'Du erhältst einen Pass, der dich einmal vor den North Pole Mines schützt.', effect: 'pass' },
    { title: 'Sponsorenfahrt', txt: 'Erhalte 1 M je Weihnachtszug. Ohne Zug erhältst du 1 M.', effect: 'sponsor' },
    { title: 'Advent vor Ladenschluss', txt: 'Erhalte 1 M je ausgebautem Markt, mindestens 1 M und höchstens 3 M.', effect: 'shops' },
    { title: 'Festbeleuchtung', txt: 'Zahle 1 M je ausgebautem Markt, insgesamt höchstens 3 M.', effect: 'maintenance' },
    { title: 'Glühwein-Kooperation', txt: 'Dein Team und alle anderen aktiven Spieler erhalten je 1 M von der Bank.', effect: 'everyone' },
    { title: 'Express-Kurier', txt: 'Ziehe 3 Felder weiter und handle dein Zielfeld ab.', effect: 'forward' },
    { title: 'Weihnachtsauktion', txt: 'Erhalte 2 M je komplettem Kontinent, insgesamt höchstens 4 M.', effect: 'sets' },
  ];

  function random(s) {
    s.rng = (s.rng + 0x6D2B79F5) >>> 0;
    let value = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  }

  function refillDeck(s) {
    s.deck = CHANCE.map((_, i) => i);
    for (let i = s.deck.length - 1; i > 0; i--) {
      const j = Math.floor(random(s) * (i + 1));
      [s.deck[i], s.deck[j]] = [s.deck[j], s.deck[i]];
    }
    if (s.deck.at(-1) === s.lastCard) {
      [s.deck[0], s.deck[s.deck.length - 1]] = [s.deck.at(-1), s.deck[0]];
    }
  }

  function newGame(n, seed, now, roster = []) {
    const players = Array.from({ length: n }, (_, i) => ({
      id: roster[i]?.id ?? 'p' + i, name: roster[i]?.name ?? 'Spieler ' + (i + 1),
      fig: FIGS[i], color: PLAYER_COLORS[i], pos: 0, money: START_MONEY, jail: false,
      voucher: false, pass: false, alive: true,
    }));
    const state = {
      v: 5, screen: 'game', players, turn: 0, turnNo: 0, phase: 'roll',
      rng: seed >>> 0, rollCount: 0, spinTurn: null, movement: null, tradeCount: 0, die: null, lastCard: null, card: null, deck: [],
      owners: {}, levels: {}, built: false, trade: null, pending: null, pendingBuy: null,
      log: ['Der Weihnachtsmarkt ist eröffnet.'], tEnd: (now ?? Date.now()) + GAME_MS, over: false,
    };
    refillDeck(state);
    return state;
  }

  const cur = s => s.players[s.turn];
  const player = (s, id) => s.players.find(p => p.id === id);
  const owned = (s, id, type) => F.flatMap((f, i) => s.owners[i] === id && (!type || f.t === type) ? [i] : []);
  const contFields = group => F.flatMap((f, i) => f.g === group ? [i] : []);
  const hasCont = (s, group, id) => contFields(group).every(i => s.owners[i] === id);
  const level = (s, i) => s.levels[i] || 0;
  const buildPrice = (i, toLevel) => Math.ceil(F[i].price / 2) + toLevel;
  const buildCost = (s, p, i) => buildPrice(i, level(s, i) + 1) - (p.voucher ? 2 : 0);
  const canBuild = (s, p, i) => s.phase === 'end' && !s.built && !p.jail &&
    s.owners[i] === p.id && F[i]?.t === 'land' && level(s, i) < 3 && hasCont(s, F[i].g, p.id);
  const log = (s, message) => {
    s.log.push(message);
    if (s.log.length > 60) s.log.shift();
  };

  function rent(s, i) {
    const f = F[i], owner = s.owners[i];
    if (!owner) return 0;
    if (f.t === 'train') return 2 * owned(s, owner, 'train').length;
    return Math.ceil(f.price / 3) * (hasCont(s, f.g, owner) ? 2 : 1) + LEVELS[level(s, i)].bonus;
  }

  function wealth(s, p) {
    return p.money + owned(s, p.id).reduce((sum, i) => {
      let value = F[i].price;
      for (let stage = 1; stage <= level(s, i); stage++) value += buildPrice(i, stage);
      return sum + value;
    }, 0);
  }

  function endGame(s, reason) {
    const rank = [...s.players].sort((a, b) =>
      Number(b.alive) - Number(a.alive) || wealth(s, b) - wealth(s, a) || b.money - a.money);
    const leader = rank[0];
    const winners = rank.filter(p =>
      p.alive === leader.alive && wealth(s, p) === wealth(s, leader) && p.money === leader.money);
    s.over = true;
    s.winner = leader.id;
    s.winners = winners.map(p => p.id);
    s.result = { how: reason };
    s.pending = null;
    s.trade = null;
    s.ranking = rank.map(p => ({
      id: p.id, name: p.name, fig: p.fig, money: p.money, assets: owned(s, p.id).length, wealth: wealth(s, p),
    }));
  }

  function tickTime(s, now) {
    if (!s.over && now >= s.tEnd) endGame(s, 'Zeitlimit erreicht. Das höchste Vermögen gewinnt.');
    return s.over;
  }

  function nextTurn(s) {
    do { s.turn = (s.turn + 1) % s.players.length; } while (!cur(s).alive);
    s.turnNo++;
    s.phase = 'roll';
    s.pendingBuy = null;
    s.pending = null;
    s.trade = null;
    s.built = false;
    s.card = null;
  }

  function charge(s, p, amount, recipient) {
    const paid = Math.min(p.money, amount);
    p.money -= paid;
    if (recipient) recipient.money += paid;
    if (paid === amount) return;
    p.alive = false;
    for (const i of owned(s, p.id)) {
      delete s.owners[i];
      delete s.levels[i];
    }
    log(s, p.name + ' konnte nicht zahlen und scheidet aus. Der Besitz geht zurück an die Bank.');
    if (s.players.filter(q => q.alive).length === 1) endGame(s, 'Nur ein Team ist übrig.');
    else if (cur(s).id === p.id) nextTurn(s);
  }

  function sendToJail(s, p) {
    if (p.pass) {
      p.pass = false;
      log(s, p.name + ' löst den Minenpass ein.');
      return;
    }
    if (p.pos !== JAIL) s.movement.path.push({ i: JAIL, jump: true });
    p.pos = JAIL;
    p.jail = true;
    log(s, p.name + ' kommt in die North Pole Mines. Der nächste Zug fällt aus, danach kostet die Freilassung 1 M.');
  }

  function move(s, p, steps) {
    const destination = p.pos + steps;
    if (destination >= F.length) {
      p.money += SALARY;
      log(s, p.name + ' erhält ' + SALARY + ' M beim Los.');
    }
    for (let step = 1; step <= steps; step++) s.movement.path.push({ i: (p.pos + step) % F.length });
    p.pos = destination % F.length;
    land(s, p);
  }

  function land(s, p) {
    const i = p.pos, f = F[i], owner = s.owners[i];
    s.phase = 'end';
    log(s, p.name + ' landet auf ' + f.n + '.');
    if (f.t === 'chance') drawChance(s, p);
    else if (f.t === 'go-jail') sendToJail(s, p);
    else if (f.t === 'grinch') {
      log(s, 'Der Grinch kassiert 2 M.');
      charge(s, p, 2);
    } else if (f.price && !owner) {
      s.phase = 'decide';
      s.pendingBuy = i;
    } else if (owner && owner !== p.id) {
      const q = player(s, owner), amount = rent(s, i);
      log(s, f.n + ' verlangt ' + amount + ' M von ' + p.name + ' für ' + q.name + '.');
      charge(s, p, amount, q);
    }
  }

  function moveToNext(s, p, match) {
    for (let steps = 1; steps <= F.length; steps++) {
      const i = (p.pos + steps) % F.length;
      if (match(F[i], i)) {
        move(s, p, steps);
        return true;
      }
    }
    return false;
  }

  function addMoney(s, p, amount) {
    if (amount < 0) charge(s, p, -amount);
    else p.money += amount;
    if (amount) log(s, p.name + (amount > 0 ? ' erhält ' : ' schuldet ') + Math.abs(amount) + ' M.');
  }

  function chanceFields(s, id) {
    return owned(s, id, 'land').filter(i => level(s, i) === 0);
  }

  function drawChance(s, p) {
    if (!s.deck.length) refillDeck(s);
    const index = s.deck.pop(), card = CHANCE[index];
    s.lastCard = index;
    s.card = index;
    s.phase = 'end';
    log(s, 'Chance · ' + card.title + ' — ' + card.txt);
    const shops = owned(s, p.id, 'land').filter(i => level(s, i) > 0).length;
    switch (card.effect) {
      case 'start': move(s, p, F.length - p.pos); break;
      case 'money': addMoney(s, p, card.amount); break;
      case 'jail': sendToJail(s, p); break;
      case 'again': s.phase = 'roll'; break;
      case 'train': moveToNext(s, p, f => f.t === 'train'); break;
      case 'market':
        if (!moveToNext(s, p, (f, i) => f.t === 'land' && !s.owners[i])) addMoney(s, p, 2);
        break;
      case 'forward': move(s, p, 3); break;
      case 'voucher': p.voucher = true; break;
      case 'pass': p.pass = true; break;
      case 'sponsor': addMoney(s, p, Math.max(1, owned(s, p.id, 'train').length)); break;
      case 'shops': addMoney(s, p, Math.max(1, Math.min(3, shops))); break;
      case 'maintenance': addMoney(s, p, -Math.min(3, shops)); break;
      case 'sets': addMoney(s, p, Math.min(4, 2 * CONT.filter((_, g) => hasCont(s, g, p.id)).length)); break;
      case 'everyone':
        s.players.filter(q => q.alive).forEach(q => q.money++);
        break;
      case 'collect':
        for (const q of s.players.filter(q => q.alive && q.id !== p.id)) {
          charge(s, q, 1, p);
          if (s.over) break;
        }
        break;
      case 'swap':
      case 'steal': {
        const opts = s.players.filter(q => q.alive && q.id !== p.id && chanceFields(s, q.id).length).map(q => q.id);
        if (opts.length && (card.effect === 'steal' || chanceFields(s, p.id).length))
          s.pending = { kind: card.effect, opts };
        else log(s, 'Für diese Karte gibt es keine passenden Märkte.');
        break;
      }
    }
  }

  function chooseChance(s, p, opt) {
    const pending = s.pending;
    if (opt === null) {
      s.pending = null;
      return true;
    }
    if (!pending.opts.includes(opt)) return false;
    if (pending.kind === 'swap' && !pending.foe) {
      s.pending = { kind: 'swap', foe: opt, opts: chanceFields(s, p.id) };
      return true;
    }
    const foe = player(s, pending.foe ?? opt);
    const fields = chanceFields(s, foe.id);
    const theirs = fields[Math.floor(random(s) * fields.length)];
    s.owners[theirs] = p.id;
    if (pending.kind === 'swap') {
      s.owners[opt] = foe.id;
      log(s, p.name + ' tauscht ' + F[opt].n + ' gegen ' + F[theirs].n + '.');
    } else log(s, p.name + ' übernimmt ' + F[theirs].n + ' von ' + foe.name + '.');
    s.pending = null;
    return true;
  }

  function tradeTerms(s, from, to, offer) {
    const { give, take, cash } = offer;
    if (!from?.alive || !to?.alive || from.id === to.id || !Number.isSafeInteger(cash)) return false;
    if (give !== null && (!Number.isInteger(give) || !F[give]?.price || s.owners[give] !== from.id)) return false;
    if (take !== null && (!Number.isInteger(take) || !F[take]?.price || s.owners[take] !== to.id)) return false;
    if ((give === null && cash <= 0) || (take === null && cash >= 0)) return false;
    return cash <= from.money && -cash <= to.money;
  }

  function answerTrade(s, pid, { a, tradeId }) {
    const offer = s.trade;
    if (tradeId !== offer.id) return false;
    const from = player(s, offer.from), to = player(s, offer.to);
    if (a === 'withdraw' && pid === from.id) {
      s.trade = null;
      log(s, from.name + ' zieht das Angebot zurück.');
      return true;
    }
    if (pid !== to.id || (a !== 'accept' && a !== 'decline')) return false;
    s.trade = null;
    if (a === 'decline') log(s, to.name + ' lehnt den Handel ab.');
    else if (tradeTerms(s, from, to, offer)) {
      if (offer.give !== null) s.owners[offer.give] = to.id;
      if (offer.take !== null) s.owners[offer.take] = from.id;
      from.money -= offer.cash;
      to.money += offer.cash;
      const exchanged = [F[offer.give]?.n, F[offer.take]?.n, offer.cash ? Math.abs(offer.cash) + ' M' : null].filter(Boolean);
      log(s, from.name + ' und ' + to.name + ' handeln: ' + exchanged.join(' · ') + '.');
    }
    return true;
  }

  function applyAction(s, pid, act) {
    if (s.over || !act) return false;
    if (s.trade) return answerTrade(s, pid, act);
    const p = cur(s);
    if (!p.alive || p.id !== pid) return false;
    if (s.pending) return act.a === 'choose' && chooseChance(s, p, act.opt);
    if (act.a === 'roll' && s.phase === 'roll') {
      if (p.jail) {
        p.jail = false;
        log(s, p.name + ' setzt aus. Die Freilassung aus der Mine kostet ' + MINE_FEE + ' M.');
        charge(s, p, MINE_FEE);
        if (!s.over && p.alive) nextTurn(s);
        return true;
      }
      const spin = act.r ?? random(s);
      if (!Number.isFinite(spin) || spin < 0 || spin >= 1) return false;
      s.die = Math.floor(spin * SECTORS.length);
      s.rollCount++;
      s.spinTurn = s.turnNo;
      s.movement = { id: p.id, path: [{ i: p.pos }] };
      s.card = null;
      s.phase = 'end';
      const sector = SECTORS[s.die];
      if (typeof sector === 'number') move(s, p, sector);
      else drawChance(s, p);
      return true;
    }
    if (s.phase === 'decide' && (act.a === 'buy' || act.a === 'skip')) {
      const i = s.pendingBuy, f = F[i];
      if (act.a === 'buy') {
        if (p.money < f.price) return false;
        p.money -= f.price;
        s.owners[i] = p.id;
        log(s, p.name + ' kauft ' + f.n + ' für ' + f.price + ' M.');
      } else log(s, p.name + ' lässt ' + f.n + ' frei.');
      s.pendingBuy = null;
      s.phase = 'end';
      return true;
    }
    if (s.phase !== 'end') return false;
    if (act.a === 'end') {
      nextTurn(s);
      return true;
    }
    if (act.a === 'build' && canBuild(s, p, act.field)) {
      const cost = buildCost(s, p, act.field);
      if (p.money < cost) return false;
      p.money -= cost;
      p.voucher = false;
      s.levels[act.field] = level(s, act.field) + 1;
      s.built = true;
      log(s, p.name + ' baut ' + F[act.field].n + ' aus: ' + LEVELS[s.levels[act.field]].name + '.');
      return true;
    }
    if (act.a === 'offer' && !p.jail && tradeTerms(s, p, player(s, act.to), act)) {
      s.trade = { id: ++s.tradeCount, from: p.id, to: act.to, give: act.give, take: act.take, cash: act.cash };
      return true;
    }
    return false;
  }

  globalThis.__XMU = {
    newGame, applyAction, tickTime, F, CONT, CHANCE, FIGS, SECTORS, LEVELS, GAME_MS, SALARY, START_MONEY, MINE_FEE,
    cur, player, owned, contFields, hasCont, level, rent, wealth, buildCost, canBuild, tradeTerms,
  };
})();
