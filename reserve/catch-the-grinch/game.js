import { aliases, modes, nightRoles, places, words } from './cases.js';

export const VERSION = 1;
export const BOT_NAME = 'Funk';
const privatePhases = ['briefing', 'search', 'watch', 'delivery', 'vote', 'guess'];
export const isPrivate = state => privatePhases.includes(state.phase);
const playerIds = state => state.players.map(player => player.id);
const shadows = state => state.players.filter(player => player.role !== 'town');
const grinch = state => state.players.find(player => player.role === 'grinch');
const sample = (values, random) => values[Math.floor(random() * values.length)];

function shuffle(values, random) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export function createGame({ mode, names, bot }, random = Math.random, previousCase) {
  if (!Object.hasOwn(modes, mode) || !Array.isArray(names)) throw new Error('Ungültige Runde.');
  const seats = names.length + Number(bot);
  if (seats < 4 || seats > 8) throw new Error('Ihr braucht 4 bis 8 Plätze.');
  const roster = names.map((name, index) => name.trim() || `Person ${index + 1}`);
  if (bot) roster.push(BOT_NAME);
  const namesInUse = new Set(roster.map(name => name.toLocaleLowerCase('de-CH')));
  if (namesInUse.size !== seats) {
    throw new Error('Jeder Platz braucht einen eigenen Namen.');
  }
  const roles = ['grinch', ...Array(seats - 1).fill('town')];
  if (mode === 'council' && seats >= 7) roles[1] = 'shadow';
  const deck = shuffle(roles, random);
  const undercover = shuffle(aliases.filter(alias => !namesInUse.has(alias.toLocaleLowerCase('de-CH'))), random);
  const options = words.map((_, index) => index).filter(index => index !== previousCase);
  const wordCase = mode === 'quick' ? sample(options, random) : null;
  const players = roster.map((name, id) => ({
    id, name, bot: bot && id === seats - 1, role: deck[id], alias: undercover[id],
  }));
  const state = {
    version: VERSION, mode, players, round: 1, start: Math.floor(random() * seats),
    queue: [], answers: {}, score: { town: 0, shadow: 0 }, evidence: {}, cleared: [], history: [],
    leaders: [], teamA: [], teamB: [], chosen: [], clueIndex: 0, wordCase,
    wordIndex: mode === 'quick' ? Math.floor(random() * words[wordCase].entries.length) : null,
  };
  if (mode === 'night') {
    const humans = players.filter(player => !player.bot);
    state.winterBond = shuffle(humans.map(player => player.id), random).slice(0, 2);
    state.bondUsed = false;

    const village = shuffle(humans.filter(player => player.role === 'town'), random);
    const powers = Object.keys(nightRoles).filter(power => seats >= nightRoles[power].seats);
    powers.forEach((power, index) => { village[index].power = power; });
    const tracker = village.find(player => player.power === 'tracker');
    if (tracker) {
      const decoys = players.filter(player => player.role === 'town' && player.id !== tracker.id);
      tracker.trail = shuffle([grinch(state).id, sample(decoys, random).id], random);
    }
  }
  setPrivate(state, 'briefing', playerIds(state));
  return state;
}

function setPrivate(state, phase, queue) {
  state.phase = phase;
  state.queue = queue;
  state.answers = {};
}

function namesAsOptions(state, ids) {
  return ids.map(id => ({ value: id, label: state.players[id].name }));
}

export function currentTask(state) {
  const id = state.queue[0];
  if (!isPrivate(state) || id === undefined) return undefined;
  const player = state.players[id];
  const wordCase = words[state.wordCase];
  switch (state.phase) {
    case 'briefing':
      return { player, title: 'Geheime Rollenkarte', partner: player.role !== 'town' ? shadows(state).find(other => id !== other.id) : null,
        winterBond: state.winterBond?.includes(id), category: wordCase?.category,
        word: player.role === 'town' ? wordCase?.entries[state.wordIndex][0] : undefined };
    case 'watch': {
      const options = places.map((label, value) => ({ value, label }));
      const canRing = player.power === 'bell' && !player.powerUsed;
      if (canRing) options.push(...places.map((label, place) => ({
        value: place + places.length, label, detail: 'Mit Glocke · doppelte Stimme',
      })));
      return { player, title: 'Dein Ort in der Nacht',
        text: player.role === 'grinch' ? 'Wo willst du das Paket stehlen?' : 'Wo soll das Dorf die Laternen aufstellen?',
        bondProtection: state.bondUsed === false && state.winterBond.includes(id),
        powerHint: canRing ? nightRoles.bell.detail : undefined, options };
    }
    case 'delivery':
      return { player, title: 'Das Paket ist bei dir', text: 'Wie behandelst du die Lieferung?',
        options: [{ value: 'secure', label: 'Paket sichern' }, { value: 'reroute', label: 'Paket umleiten' }] };
    case 'vote':
      return { player, title: 'Deine Stimme im Rat', text: 'Welche Route soll das Paket nehmen?',
        options: [{ value: 'A', label: 'Route A', detail: teamNames(state, state.teamA) }, { value: 'B', label: 'Route B', detail: teamNames(state, state.teamB) }] };
    case 'guess':
      return { player, title: 'Dein letzter Bluff', text: 'Welches Wort hatte das Dorf?',
        options: wordCase.entries.map(([label], value) => ({ value, label })) };
    case 'search': {
      const eligible = (state.mode === 'night' ? playerIds(state).filter(other => !state.cleared.includes(other)) : state.leaders)
        .filter(other => other !== id);
      const options = namesAsOptions(state, eligible);
      if (state.mode === 'night' || options.length === 0) options.push({ value: 'skip', label: 'Enthalten' });
      const seals = player.power === 'keeper' && !player.powerUsed
        ? playerIds(state).filter(other => state.evidence[other] === 1) : [];
      options.push(...seals.map(other => ({
        value: 'erase:' + other, label: state.players[other].name, detail: 'Erstes Siegel entfernen',
      })));
      return { player, title: state.runoff ? 'Deine Stimme in der Stichwahl' : 'Dein Verdacht', text: 'Wen verdächtigst du?',
        powerHint: seals.length ? nightRoles.keeper.detail : undefined, options };
    }
  }
}

export function teamNames(state, ids) {
  return ids.map(id => state.players[id].name).join(' & ');
}

export function nightPriority(state) {
  return places.map((_, index) => (state.start + state.round + index - 1) % places.length);
}

function mostVotes(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  const max = Math.max(0, ...counts.values());
  return { max, leaders: [...counts].filter(([, count]) => count === max).map(([value]) => value) };
}

function finish(state, winner, title, text) {
  state.phase = 'final';
  state.outcome = { winner, title, text };
}

function scorePackage(state, team, item) {
  state.score[team]++;
  state.history.push({ round: state.round, team, ...item });
  if (state.score.town === 3) finish(state, 'town', 'Das Dorf gewinnt', 'Drei Pakete sind sicher angekommen. Das Fest kann beginnen.');
  else if (state.score.shadow === 3) finish(state, 'shadow', 'Die Schatten gewinnen', 'Drei Pakete sind verschwunden. Heute war Nachtschicht für den Grinch.');
  else state.phase = 'report';
}

function beginRound(state) {
  state.answers = {};
  if (state.mode === 'night') {
    state.phase = state.round === 1 && state.winterBond?.length === 2 ? 'wake' : 'night';
    return;
  }
  if (state.mode === 'quick') {
    state.phase = 'clues';
    state.clueIndex = 0;
    return;
  }
  const ids = playerIds(state);
  state.chair = (state.start + state.round - 1) % ids.length;
  const first = (state.chair + 1) % ids.length;
  state.teamB = [first, (first + 1) % ids.length];
  state.teamA = [];
  state.chosen = [];
  state.phase = 'propose';
}

export function clueTurn(state) {
  const id = (state.start + state.round - 1 + state.clueIndex) % state.players.length;
  const player = state.players[id];
  const wordCase = words[state.wordCase];
  const hint = player.bot
    ? player.role === 'town' ? wordCase.entries[state.wordIndex][state.round] : wordCase.hints[state.round - 1]
    : null;
  return { player, hint };
}

function nextDiscussion(state, now) {
  state.phase = 'discussion';
  state.discussionEndsAt = now + (state.mode === 'quick' ? 45000 : 60000);
}

function resolveSearch(state) {
  const ballots = Object.entries(state.answers);
  const votes = ballots.map(([, value]) => value).filter(Number.isInteger);
  const { leaders, max } = mostVotes(votes);
  if (state.mode === 'night') {
    const sealRemoval = ballots.find(([, value]) => typeof value === 'string' && value.startsWith('erase:'));
    let removalNotice = '';
    if (sealRemoval) {
      const [keeper, action] = sealRemoval;
      const person = state.players[Number(action.slice('erase:'.length))];
      delete state.evidence[person.id];
      state.players[keeper].powerUsed = true;
      removalNotice = `Das erste Siegel für ${person.name} wurde entfernt. `;
    }
    let detail = 'Kein Siegel. Es gab einen Gleichstand oder keine gültige Stimme.';
    if (leaders.length === 1) {
      const player = state.players[leaders[0]];
      const seals = state.evidence[player.id] = (state.evidence[player.id] ?? 0) + 1;
      if (seals === 2 && player.role === 'grinch') {
        state.history.at(-1).followup = removalNotice + `${player.name} bekam das zweite Siegel.`;
        finish(state, 'town', 'Der Grinch ist enttarnt', `${player.name} wurde beim zweiten Siegel überprüft. Das Dorf rettet das Fest.`);
        return;
      }
      if (seals === 2) {
        state.cleared.push(player.id);
        detail = `${player.name} hat zwei Siegel und ist überprüft. Diese Person gehört zum Dorf.`;
      } else detail = `${player.name} hat das erste Siegel (${max} Stimmen).`;
    }
    state.history.at(-1).followup = removalNotice + detail;
    state.phase = 'verdict';
    return;
  }
  if (leaders.length > 1 && !state.runoff) {
    state.runoff = true;
    state.leaders = leaders;
    state.phase = 'runoff';
  } else if (leaders.length !== 1) {
    finish(state, 'shadow', 'Der Grinch entwischt', 'Die Stichwahl blieb unentschieden. Der Grinch ist im Schneetreiben verschwunden.');
  } else if (state.players[leaders[0]].role === 'grinch') {
    state.phase = 'caught';
  } else {
    finish(state, 'shadow', 'Der Grinch entwischt', `Ihr habt ${state.players[leaders[0]].name} verdächtigt. Das war eine falsche Spur.`);
  }
}

function resolvePrivate(state) {
  switch (state.phase) {
    case 'briefing':
      beginRound(state);
      break;
    case 'watch': {
      const thief = grinch(state);
      const target = state.answers[thief.id];
      const votes = [];
      for (const player of state.players) {
        if (player.id === thief.id) continue;
        const answer = state.answers[player.id];
        const place = answer % places.length;
        votes.push(place);
        if (answer >= places.length) {
          player.powerUsed = true;
          votes.push(place);
        }
      }
      const { leaders } = mostVotes(votes);
      const guarded = nightPriority(state).find(place => leaders.includes(place));
      const bondSaved = target !== guarded && state.bondUsed === false &&
        state.winterBond.every(id => state.answers[id] % places.length === target);
      if (bondSaved) state.bondUsed = true;
      const saved = target === guarded || bondSaved;
      const report = `Die Laternen standen beim Ort «${places[guarded]}». Der Grinch schlug beim Ort «${places[target]}» zu.`;
      scorePackage(state, saved ? 'town' : 'shadow', {
        title: saved ? 'Das Paket ist gerettet' : 'Das Paket ist gestohlen',
        detail: bondSaved ? report + ' Die zusätzliche Laterne des Winterbunds hat das Paket gerettet.' : report,
        target, guarded,
      });
      break;
    }
    case 'search':
      resolveSearch(state);
      break;
    case 'vote': {
      const approvals = Object.values(state.answers).filter(value => value === 'A').length;
      state.route = approvals > state.players.length / 2 ? 'A' : 'B';
      state.chosen = state.route === 'A' ? state.teamA : state.teamB;
      state.routeVotes = approvals;
      state.phase = 'route';
      break;
    }
    case 'delivery': {
      const saved = Object.values(state.answers).every(value => value === 'secure');
      scorePackage(state, saved ? 'town' : 'shadow', {
        title: saved ? 'Das Paket ist angekommen' : 'Das Paket wurde umgeleitet',
        detail: `Route ${state.route} mit ${teamNames(state, state.chosen)} erhielt ${state.route === 'A' ? state.routeVotes : state.players.length - state.routeVotes} Stimmen.`,
        chosen: [...state.chosen],
      });
      break;
    }
    case 'guess': {
      const correct = state.answers[grinch(state).id] === state.wordIndex;
      finish(state, correct ? 'shadow' : 'town', correct ? 'Der letzte Bluff gelingt' : 'Der Grinch ist enttarnt',
        correct ? 'Der Grinch hat das Geheimwort erraten und seine Flucht geschafft.' : 'Eure Hinweise haben das Wort gut getarnt. Der Grinch konnte es nicht erraten.');
      break;
    }
  }
}

function suspicion(state, id) {
  return state.history.reduce((score, record) => {
    if (!record.chosen?.includes(id)) return score;
    return score + (record.team === 'shadow' ? 1 : -1);
  }, 0);
}

function chooseTeam(state, player, random) {
  const alternatives = playerIds(state).filter(id => !state.teamB.includes(id));
  const ownTeam = player.role === 'town' ? [player.id] : shadows(state).map(member => member.id);
  const allies = alternatives.filter(id => ownTeam.includes(id));
  const choices = shuffle(alternatives.filter(id => !allies.includes(id)), random).sort((a, b) => suspicion(state, a) - suspicion(state, b));
  return [...allies, ...choices].slice(0, 2);
}

function botChoice(state, task, random) {
  const { player, options } = task;
  const fallback = () => sample(options.map(option => option.value), random);
  switch (state.phase) {
    case 'briefing':
      return undefined;
    case 'delivery':
      return player.role === 'town' ? 'secure' : 'reroute';
    case 'vote': {
      const rank = team => player.role === 'town'
        ? team.reduce((score, id) => score + suspicion(state, id), 0) - Number(team.includes(player.id))
        : -team.filter(id => shadows(state).some(member => member.id === id)).length;
      const a = rank(state.teamA), b = rank(state.teamB);
      return a === b ? fallback() : a < b ? 'A' : 'B';
    }
    case 'watch':
      if (state.history.length > 0 && random() < 0.55) {
        const last = state.history.at(-1);
        const exclude = player.role === 'town' ? last.target : last.guarded;
        return sample(options.map(option => option.value).filter(value => value !== exclude), random);
      }
      return fallback();
    case 'search': {
      const candidates = options.map(option => option.value).filter(value => value !== 'skip');
      if (candidates.length === 0) return 'skip';
      const marked = candidates.filter(id => state.evidence[id]);
      return sample(marked.length ? marked : candidates, random);
    }
    default:
      return fallback();
  }
}

function submit(state, value) {
  const task = currentTask(state);
  if (!task || (state.phase !== 'briefing' && !task.options.some(option => option.value === value))) return false;
  if (state.phase !== 'briefing') state.answers[task.player.id] = value;
  state.queue.shift();
  if (!state.queue.length) {
    resolvePrivate(state);
    state.answers = {};
  }
  return true;
}

function playBot(state, random, now) {
  let task = currentTask(state);
  while (task?.player.bot) {
    submit(state, botChoice(state, task, random));
    task = currentTask(state);
  }
  if (state.phase === 'propose' && state.players[state.chair].bot) {
    state.teamA = chooseTeam(state, state.players[state.chair], random);
    nextDiscussion(state, now);
  }
}

export function advance(state, action, value, { now = Date.now(), random = Math.random } = {}) {
  if (action === 'submit') {
    if (currentTask(state)?.player.bot || !submit(state, value)) return false;
  } else if (action === 'nominate' && state.phase === 'propose') {
    if (!Array.isArray(value) || value.length !== 2 || value[0] === value[1] ||
        value.some(id => !state.players[id] || state.teamB.includes(id))) return false;
    state.teamA = value;
    nextDiscussion(state, now);
  } else if (action === 'next') {
    switch (state.phase) {
      case 'wake':
        state.phase = 'night';
        break;
      case 'night':
        setPrivate(state, 'watch', playerIds(state));
        break;
      case 'report':
        if (state.mode === 'night') nextDiscussion(state, now);
        else { state.round++; beginRound(state); }
        break;
      case 'verdict':
        state.round++;
        beginRound(state);
        break;
      case 'discussion':
        if (state.mode === 'council') setPrivate(state, 'vote', playerIds(state));
        else {
          if (state.mode === 'quick') state.leaders = playerIds(state);
          setPrivate(state, 'search', playerIds(state));
        }
        break;
      case 'route':
        setPrivate(state, 'delivery', state.chosen);
        break;
      case 'clues':
        if (++state.clueIndex === state.players.length) {
          if (state.round === 1) { state.round++; beginRound(state); }
          else nextDiscussion(state, now);
        }
        break;
      case 'runoff':
        setPrivate(state, 'search', playerIds(state));
        break;
      case 'caught':
        setPrivate(state, 'guess', [grinch(state).id]);
        break;
      default:
        return false;
    }
  } else return false;
  playBot(state, random, now);
  return true;
}
