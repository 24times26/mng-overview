
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const KEY = 'dehnPauseV2';
  const EMOJIS = ['🧘','🙆','🤸','🦒','🐍','🧗','🚶','💪','🦵','🪑','🌿','⚡'];
  const exercise = (emo, name, sec, note = '') => ({ emo, name, sec, note, on: true });
  const MODES = {
    stretch: {
      title: 'Dehn-Pause', accent: '#b9e0a1', ink: '#18301f',
      hint: 'Ruhige Dehnungen mit sanftem Zug und entspanntem Atem.',
      presets: [
        { name: 'Büro-Pause', pause: 10, rounds: 1, lastRest: false, exs: [
          exercise('🦒','Nacken dehnen',30,'Kopf sanft zur Seite neigen, nach der Hälfte wechseln.'),
          exercise('🙆','Schultern rollen',30,'Schultern langsam nach hinten und vorne kreisen.'),
          exercise('🤸','Rücken strecken',45,'Arme nach oben strecken, ruhig weiteratmen.'),
          exercise('🐍','Katze-Kuh',45,'Im Vierfüsslerstand Rücken langsam runden und lösen.'),
          exercise('🧘','Ruhig atmen',60,'Bequem sitzen oder stehen und gleichmässig atmen.')
        ]},
        { name: 'Ganzkörper', pause: 10, rounds: 1, lastRest: false, exs: [
          exercise('🙆','Brust öffnen',40,'Hände hinter dem Rücken locker zusammenführen.'),
          exercise('🤸','Seitlich strecken',40,'Einen Arm über den Kopf führen, Seiten wechseln.'),
          exercise('🦵','Waden dehnen',40,'Mit Händen an der Wand ein Bein nach hinten stellen; wechseln.'),
          exercise('🦵','Oberschenkel dehnen',40,'Im Stand mit Halt einen Fuss Richtung Gesäss führen; wechseln.'),
          exercise('🧘','Ruhig atmen',40,'In einer bequemen Position ruhig atmen.')
        ]}
      ]
    },
    physio: {
      title: 'Physio-Pause', accent: '#a8d8e6', ink: '#17313a',
      hint: 'Sanfte, kontrollierte Mobilisation. Nutze auch eigene Übungen aus deinem Therapieplan.',
      presets: [
        { name: 'Sanfte Mobilität', pause: 10, rounds: 1, lastRest: false, exs: [
          exercise('🙆','Schulterkreisen',40,'Kleine, langsame Kreise in beide Richtungen.'),
          exercise('🪑','Becken kippen',40,'Im Sitzen das Becken behutsam vor- und zurückkippen.'),
          exercise('🦵','Knie strecken',40,'Im Sitzen abwechselnd ein Bein bequem anheben und senken.'),
          exercise('🦵','Fussgelenke bewegen',40,'Im Sitzen Füsse heben, senken und locker kreisen.'),
          exercise('🚶','Gewicht verlagern',40,'Mit Halt langsam Gewicht von einem Bein aufs andere verlagern.')
        ]},
        { name: 'Rücken & Schulter', pause: 10, rounds: 1, lastRest: false, exs: [
          exercise('🐍','Katze-Kuh',40,'Rücken langsam runden und lösen; nur im bequemen Bewegungsbereich.'),
          exercise('🪑','Brustkorb drehen',40,'Im Sitzen Oberkörper sanft zu beiden Seiten drehen.'),
          exercise('🙆','Schulterblätter bewegen',40,'Schultern locker lassen und Schulterblätter sanft zusammenführen.'),
          exercise('🙆','Arme heben',40,'Arme langsam im angenehmen Bereich heben und senken.')
        ]}
      ]
    },
    hiit: {
      title: 'HIIT-Pause', accent: '#f4bc83', ink: '#382513',
      hint: 'Kurze Belastung im Wechsel mit Erholung. Wähle dein Tempo selbst und wärme dich vorher auf.',
      presets: [
        { name: '7-Minuten-Training', pause: 15, rounds: 1, lastRest: true, exs: [
          exercise('🚶','Zügig marschieren',45,'Knie und Arme im selbst gewählten Tempo bewegen.'),
          exercise('🪑','Stuhl-Kniebeugen',45,'Gesäss kontrolliert zum Stuhl führen und wieder aufstehen.'),
          exercise('💪','Wand-Liegestütze',45,'Hände an die Wand, Oberkörper heranführen und wegdrücken.'),
          exercise('🤸','Seitwärtsschritte',45,'Seitlich treten und Arme locker mitbewegen.'),
          exercise('🦵','Knieheben',45,'Knie abwechselnd in bequemer Höhe anheben.'),
          exercise('🦵','Hüfte nach hinten',45,'Mit leicht gebeugten Knien aus der Hüfte nach vorne neigen und aufrichten.'),
          exercise('🚶','Schnelle Schritte',45,'Kurze Schritte am Platz; zum Ende das Tempo reduzieren.')
        ]},
        { name: 'Kurze Intervallpause', pause: 10, rounds: 1, lastRest: true, exs: [
          exercise('🚶','Marschieren',40,'Arme und Beine im eigenen Tempo bewegen.'),
          exercise('🪑','Aufstehen und hinsetzen',40,'Stabilen Stuhl verwenden und kontrolliert bewegen.'),
          exercise('💪','Wand-Liegestütze',40,'Bewegung gleichmässig ausführen.'),
          exercise('🤸','Seitwärtsschritte',40,'Seitlich treten und locker mit den Armen arbeiten.')
        ]}
      ]
    }
  };
  const programs = typeof WORKBOOK_PROGRAMS === 'undefined' ? [] : WORKBOOK_PROGRAMS;
  const copy = value => JSON.parse(JSON.stringify(value));
  const bound = (value, min, max, fallback) => {
    if (value === '' || value === null || value === undefined) return fallback;
    const n = Number(value);
    return Number.isFinite(n) ? Math.round(Math.max(min, Math.min(max,n))) : fallback;
  };
  function normalizeRoutine(value, fallback) {
    const source = value && typeof value === 'object' ? value : fallback;
    return {
      name: typeof source.name === 'string' ? source.name : fallback.name,
      pause: bound(source.pause,0,180,fallback.pause),
      rounds: bound(source.rounds,1,10,fallback.rounds),
      lastRest: typeof source.lastRest === 'boolean' ? source.lastRest : fallback.lastRest,
      library: source.library && programs.some(p=>p.id===source.library.id) ? {
        id:source.library.id, context:source.library.context==='Zuhause'?'Zuhause':'Büro',
        level:bound(source.library.level,1,3,1)
      } : null,
      exs: (Array.isArray(source.exs) ? source.exs : fallback.exs).filter(e => e && typeof e === 'object').map(e => ({
        emo: typeof e.emo === 'string' ? e.emo : '🧘',
        name: typeof e.name === 'string' ? e.name : 'Übung',
        sec: bound(e.sec,5,600,30),
        note: typeof e.note === 'string' ? e.note : '',
        dose: typeof e.dose === 'string' ? e.dose : '',
        block: typeof e.block === 'string' ? e.block : '',
        focus: typeof e.focus === 'string' ? e.focus : '',
        manual: e.manual === true,
        on: e.on !== false
      }))
    };
  }
  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function parse(raw) { try { return JSON.parse(raw); } catch { return null; } }
  function load() {
    const old = parse(read(KEY));
    const routines = {};
    for (const [id, definition] of Object.entries(MODES)) {
      routines[id] = normalizeRoutine(old?.routines?.[id],definition.presets[0]);
    }
    if (!old) {
      const legacy = parse(read('dehnPauseV1'));
      if (Array.isArray(legacy)) routines.stretch = normalizeRoutine({
        ...routines.stretch, name:'Meine bisherige Dehn-Routine · angepasst', exs:legacy,
        pause:read('dehnPausePause')
      },routines.stretch);
    }
    return {
      mode: Object.hasOwn(MODES,old?.mode) ? old.mode : 'stretch',
      speech: old?.speech !== false,
      routines
    };
  }
  const state = load();
  Coach.bindPresets(MODES);
  const recordKey='happyMoveProgress1', setupKey='happyMovePlan1';
  const pref=parse(read(setupKey))||{};
  const config={radius:typeof pref.radius==='number'?Math.max(0,Math.min(1,pref.radius)):1,
    seed:Math.floor(Math.random()*4294967296),angle:bound(pref.angle,0,359,0),minutes:[3,7,12].includes(pref.minutes)?pref.minutes:7,
    power:bound(pref.power,0,100,30),auto:pref.auto!==false,rear:!!pref.rear,
    point:pref.point&&Number.isFinite(pref.point.x)&&Number.isFinite(pref.point.y)?pref.point:null};
  const historyData=()=>{const h=parse(read(recordKey)); return h?.log && typeof h.log==='object'?h:{log:{},extra:0}};
  const status=()=>Training.stats(historyData().log);
  function persist(key,v){
    try{localStorage.setItem(key,JSON.stringify(v))}catch{$('storage').textContent='Speicher nicht verfügbar. Änderungen bleiben nur bis zum Neuladen.'}
  }
  function award(complete){
    const h=historyData(),n=session.completed,day=Training.day();
    if(complete&&n>0)h.log[day]=(h.log[day]||0)+n;
    else h.extra=(h.extra||0)+n;
    persist(recordKey,h);
    return n*10;
  }
  function updateScore(){
    const s=status(),xp=s.xp+(historyData().extra||0)*10;
    $('streakValue').textContent=s.streak;
    $('levelBadge').textContent='Level '+s.level;
    $('points').textContent=xp+' XP';
    return {...s,xp};
  }
  function renderStats(){
    const {xp,best,days,level,streak}=updateScore();
    $('numbers').innerHTML=[[streak,'Streak'],[best,'Rekord'],[days,'Aktive Tage'],[xp,'XP']].map(([n,t])=>'<div><b>'+n+'</b>'+t+'</div>').join('');
    const today=Training.day(),h=historyData();
    $('week').replaceChildren(...Array.from({length:7},(_,i)=>{
      const d=today-6+i;
      const name=['So','Mo','Di','Mi','Do','Fr','Sa'][new Date(d*86400000).getUTCDay()];
      return make('span',{className:h.log[d]?'active':''},name+'\n'+(h.log[d]?'✓':'·'));
    }));
    $('rank').textContent='Level '+level+' / 10';
    $('growth').value=level*10;
    $('progressText').textContent=level===10?'Höchstes Level erreicht!':h.log[today]?'Heute geschafft! Morgen kannst du weiter aufsteigen.':'Eine vollständige Einheit bringt dich heute ein Level weiter.';
    $('medals').replaceChildren(...[[days>=1,'Erster Schritt'],[best>=3,'3 Tage in Folge'],[best>=7,'Wochenstar'],[xp>=500,'500 XP'],[days>=30,'30 aktive Tage']].map(([earned,t])=>make('span',{className:earned?'active':''},(earned?'★ ':'☆ ')+t)));
  }
  const icons=[
    'M4 20l6-8 6 8M10 12l3-6 6 4m-9 2-6-3M15 3a1.5 1.5 0 1 0 .1 0',
    'M10 4a2 2 0 1 0 4 0a2 2 0 1 0-4 0M3 14l6-5h6l6 5M9 9l1 6-6 3q-1 3 8 1q9 2 8-1l-6-3 1-6',
    'M12 20Q3 19 2 10Q10 11 12 20Q14 11 22 10Q21 19 12 20M7 11Q7 8 12 3Q17 8 17 11',
    'M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12ZM4 12h5l2-3 2 6 2-3h5',
    'M14 2L4 14h7l-1 8 10-13h-7Z'
  ];
  function position(el,deg,r){
    const a=deg*Math.PI/180;
    el.style.left=(50+r*Math.sin(a))+'%';el.style.top=(50-r*Math.cos(a))+'%';
  }
  const modeButtons=Training.modes.map((name,i)=>{
    const b=make('button',{className:'node','aria-label':name});
    b.innerHTML='<svg viewBox="0 0 24 24" width="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg><span>'+name+'</span>';
    position(b,i*72,39);
    let down,dragged=false;
    b.onpointerdown=e=>{
      if(!e.isPrimary||e.button)return;
      down=[e.clientX,e.clientY];dragged=false;b.setPointerCapture(e.pointerId);
    };
    b.onpointermove=e=>{
      if(!down||!b.hasPointerCapture(e.pointerId))return;
      if(Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)dragged=true;
      if(dragged){
        const r=$('track').getBoundingClientRect();
        turn((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
      }
    };
    b.onclick=e=>{if(!dragged||!e.detail){config.angle=i*72;config.radius=1;refresh()}dragged=false};
    $('modes').append(b);return b;
  });
  let plan,avatarPose;
  function refresh(){
    const {power}=updateScore();
    if(config.auto)config.power=power;
    const weights=Training.mix(config.angle,config.radius),names=Training.modes;
    const a=weights.indexOf(Math.max(...weights));
    const shares=weights.map((w,i)=>({w,i})).sort((l,r)=>r.w-l.w);
    $('picked').textContent=config.radius<.01?'Alle fünf':names[a];
    $('mix').textContent=shares.filter(({w})=>w>=.005).map(({w,i})=>names[i]+' '+Math.round(w*100)+' %').join(' + ');
    $('track').setAttribute('aria-valuenow',Math.round(config.angle)%360);
    $('track').setAttribute('aria-valuetext',$('mix').textContent);
    modeButtons.forEach((button,i)=>button.setAttribute('aria-pressed',config.radius>.01&&a===i));
    position($('cursor'),config.angle,33*config.radius);
    const pose=['side','tree','breath','raise','march'][a];
    if(avatarPose!==pose){Coach.play($('avatar'),pose);avatarPose=pose}
    const pt=config.point,region=pt?BodyMap.measure(pt.x,pt.y,config.rear):null;
    BodyMap.paint($('bodyMap'),pt);
    $('focusLabel').textContent=region?.name||'Ganzkörper';
    $('resetFocus').hidden=!pt;
    $('bodyMap').setAttribute('aria-valuenow',Math.round(pt?.y||0));
    $('bodyMap').setAttribute('aria-valuetext',$('focusLabel').textContent);
    $('flip').textContent=config.rear?'↻ Vorne':'↻ Hinten';
    $('flip').setAttribute('aria-label',config.rear?'Vorderansicht zeigen':'Rückansicht zeigen');
    $('power').value=config.power;
    $('percent').textContent=config.power+' %';
    $('auto').checked=config.auto;
    plan=Training.makePlan({...config,point:region});
    $('ratio').textContent=(60-plan.pause)+' s aktiv · '+plan.pause+' s Pause';
    document.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.time)===config.minutes));
    $('planTitle').textContent=plan.exs.length+' Übungen ansehen';
    $('preview').replaceChildren(...plan.exs.map(e=>make('li',{},e.name+' · '+e.block)));
    $('go').textContent='Training starten  ·  '+config.minutes+':00  →';
    const hints=['Stabilen Stuhl und freie Wand bereithalten. Bei Schmerzen stoppen.'];
    if(plan.exs.some(e=>e.block==='HIIT'))hints.push('Vor HIIT aufwärmen.');
    if(plan.exs.some(e=>e.block==='Physio'))hints.push('Allgemeine Mobilität. Bei Beschwerden fachlich abklären.');


    $('safety').textContent=hints.join(' ');
    persist(setupKey,config);
  }
  function drag(el,apply){
    const move=e=>{
      const r=el.getBoundingClientRect();
      apply((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
    };
    el.onpointerdown=e=>{if(e.isPrimary && !e.button){el.setPointerCapture(e.pointerId);move(e)}};
    el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(e)};
  }
  function turn(x,y){
    config.radius=Math.min(1,Math.hypot(x-.5,y-.5)/.33);if(config.radius<.012)config.radius=0;
    config.angle=(Math.atan2(x-.5,.5-y)*180/Math.PI+360)%360;refresh();
  }
  drag($('track'),turn);
  $('track').onkeydown=e=>{
    const a=config.angle*Math.PI/180,r=config.radius*.33,d=e.shiftKey?.005:.025;
    const delta={ArrowUp:[0,-d],ArrowDown:[0,d],ArrowRight:[d,0],ArrowLeft:[-d,0]}[e.key];
    if(e.key==='Home'){e.preventDefault();turn(.5,.5)}
    if(delta){e.preventDefault();turn(.5+r*Math.sin(a)+delta[0],.5-r*Math.cos(a)+delta[1])}
  };
  const body=$('bodyMap');
  BodyMap.init(body,config.rear);
  function selectPoint(x,y){config.point=BodyMap.clamp(body,x,y);refresh()}
  drag(body,(x,y)=>selectPoint(120*x,264*y));
  body.onkeydown=e=>{
    const pos=config.point||{x:60,y:94};
    const delta={ArrowDown:[0,5],ArrowUp:[0,-5],ArrowLeft:[-5,0],ArrowRight:[5,0]}[e.key];
    if(delta){e.preventDefault();selectPoint(pos.x+delta[0],pos.y+delta[1])}
  };
  $('flip').onclick=()=>{config.rear=!config.rear;BodyMap.init(body,config.rear);refresh()};
  $('resetFocus').onclick=()=>{config.point=null;refresh()};
  $('power').oninput=e=>{config.power=+e.target.value;config.auto=false;refresh()};
  $('auto').onchange=e=>{config.auto=e.target.checked;refresh()};
  document.querySelectorAll('[data-time]').forEach(b=>b.onclick=()=>{config.minutes=Number(b.dataset.time);refresh()});
  document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>show(b.dataset.page));
  $('home').onclick=$('again').onclick=()=>show('dashboard');
  $('more').onclick=()=>show('setup');
  $('streak').onclick=$('summary').onclick=()=>show('stats');
  $('resetStats').onclick=()=>{
    if(confirm('Alle XP, Abzeichen und Trainingstage in diesem Browser löschen?')){
      persist(recordKey,{log:{},extra:0});renderStats();
    }
  };
  const anchors=[[60,31],[33,53],[60,63],[23,92],[60,95],[49,126],[47,187],[49,247]];
  const short=['Dehn','Yoga','Ruhe','Physio','HIIT'];
  $('unique').textContent=Training.movements.size+' Übungen';
  $('matrix').append(make('span',{},'Region'),...short.map((s,i)=>make('span',{title:Training.modes[i]},s)));
  function selectCell(m,z){
    const items=Training.cells[m][z];
    for(const btn of $('matrix').querySelectorAll('button'))btn.setAttribute('aria-pressed',btn.dataset.cell===m+'-'+z);
    $('selection').textContent=Training.modes[m]+' · '+Training.zones[z];
    $('matrixNote').textContent=m===4&&z===0?'Intervalle mit ruhiger Kopfhaltung. Keine schnellen Nackenbewegungen.':z===5?'Das spezielle Beckenbodenprogramm findest du weiter unten unter Physio.':'Die Anleitung öffnet sich beim Antippen.';
    Coach.stop();
    $('matches').replaceChildren(...items.map(e=>{
      const el=make('details'),demo=make('div',{className:'libdemo'});
      el.append(make('summary',{},e.name),make('p',{},e.note),demo);
      el.addEventListener('toggle',()=>{
        if(el.open){
          for(const o of $('matches').querySelectorAll('details[open]'))if(o!==el)o.open=false;
          Coach.play(demo,e.pose,{zone:z});
        }else if(!$('matches').querySelector('details[open]'))Coach.stop();
      });
      return el;
    }));
    $('useCell').onclick=()=>{
      config.angle=m*72;config.radius=1;
      const [x,y]=anchors[z];config.point={x,y};
      config.rear=z===4;BodyMap.init(body,config.rear);
      show('dashboard');$('plan').open=true;$('plan').scrollIntoView({block:'center'});
    };
  }
  Training.zones.forEach((zone,z)=>{
    $('matrix').append(make('span',{},zone));
    Training.modes.forEach((mode,m)=>{
      const b=make('button',{'data-cell':m+'-'+z,'aria-label':mode+' · '+zone+' · '+Training.cells[m][z].length+' Übungen'},Training.cells[m][z].length);
      b.onclick=()=>selectCell(m,z);$('matrix').append(b);
    });
  });
  selectCell(3,6);
  $('explore').onclick=()=>{
    const weights=Training.mix(config.angle,config.radius);
    const dist=config.point&&BodyMap.measure(config.point.x,config.point.y,config.rear).dist;
    selectCell(weights.indexOf(Math.max(...weights)),dist?dist.indexOf(Math.min(...dist)):0);
    show('setup');
  };
  $('shuffle').onclick=()=>{config.seed=(config.seed+1)>>>0;refresh()};

  $('go').onclick=()=>{refresh();start(plan,'dashboard')};

  let session = null, ticker = null, wakeLock = null;
  function save() { try { localStorage.setItem(KEY,JSON.stringify(state)); } catch {} }
  const routine = () => state.routines[state.mode];
  const fmt = seconds => Math.floor(Math.max(0,seconds)/60) + ':' + String(Math.max(0,seconds)%60).padStart(2,'0');
  function phasesFor(r) {
    const active = r.exs.filter(e=>e.on);
    const items = [];
    for (let round = 1; round <= r.rounds; round++) {
      active.forEach((e,i) => {
        const last = round === r.rounds && i === active.length-1;
        items.push({...e, kind:'work', round, number:i+1});
        if (r.pause > 0 && (!last || r.lastRest)) {
          items.push({kind:'rest',name:'Erholung',emo:'🌬️',sec:r.pause,note:'Atme ruhig und lockere dich.',round,number:i+1});
        }
      });
    }
    return items;
  }
  const duration = phases => phases.reduce((sum,p)=>sum+(p.manual?0:p.sec),0);
  const includesManual = phases => phases.some(p=>p.manual);
  const displayDuration = phases => includesManual(phases)?'Timer '+fmt(duration(phases))+' + manuell':fmt(duration(phases));
  function librarySelection() {
    const program=programs.find(p=>p.id===$('program').value && p.mode===state.mode);
    return program?{program,context:$('context').value,level:Number($('level').value)}:null;
  }
  function updateLibraryPreview() {
    const selection=librarySelection();
    if(!selection) return;
    const {program,context,level}=selection;
    const template=program.sessions[context];
    const quick=program.mode==='hiit';
    $('programInfo').replaceChildren(
      make('strong',{},template.items.length+' Übungen · '+template.target+' Richtwert'),
      make('span',{},'Material: '+template.equipment),
      make('span',{},'Fokus: '+program.focus),
      make('span',{},quick?'Intervalle: '+[40,45,50][level-1]+' s Bewegung / '+[20,15,10][level-1]+' s Erholung':template.structure)
    );
    $('programInfo').append(make('span',{},'Abwechslung: '+template.variation));
    if (program.mode==='physio') $('programInfo').append(make('span',{},'Bei Reha oder Beschwerden fachlich geeignete Übungen und Stufe wählen.'));
    if (program.id==='P5') $('programInfo').append(make('strong',{},'Sportreturn: erst nach individueller Freigabe; Sprünge und andere intensive Varianten fachlich abklären.'));
    if (program.mode==='hiit') $('programInfo').append(make('span',{},'Intensive Varianten nur bei geeigneter Belastbarkeit auswählen.'));
  }
  function renderLibrary() {
    const options=programs.filter(p=>p.mode===state.mode);
    $('library').hidden=!options.length;
    if(!options.length) return;
    const current=routine().library;
    $('program').replaceChildren(...options.map(p=>make('option',{value:p.id},p.name)));
    $('program').value=options.some(p=>p.id===current?.id)?current.id:options[0].id;
    $('context').value=current?.context||'Büro';
    $('level').value=current?.level||1;
    updateLibraryPreview();
  }
  // Only unambiguous continuous holds are timed. Sets, sides and repetitions stay manual.
  function simpleHold(dose) {
    const match=dose.trim().match(/^(\d+)\s*(s|Min)$/i);
    return match?Number(match[1])*(match[2].toLowerCase()==='min'?60:1):null;
  }
  function workbookRoutine(program, context, level) {
    const template=program.sessions[context];
    const hiit=program.mode==='hiit';
    return {
      name:program.name+' · '+context+' · Stufe '+level,
      pause:hiit?[20,15,10][level-1]:10, rounds:1, lastRest:hiit,
      library:{id:program.id,context,level},
      exs:template.items.map(item=>{
        const dose=item.levels[level-1];
        const seconds=hiit?[40,45,50][level-1]:simpleHold(dose);
        return { ...exercise(hiit?'⚡':program.mode==='stretch'?'🧘':'🤲',item.name,seconds??30,item.hint),
          manual:seconds===null,dose,block:item.block,focus:item.focus,
          on:!item.name.includes('(B-Tag)') };
      })
    };
  }
  function make(tag, props = {}, text = '') {
    const node = document.createElement(tag);
    for (const [key,value] of Object.entries(props)) {
      if (key === 'className') node.className = value;
      else node.setAttribute(key,value);
    }
    node.textContent = text;
    return node;
  }
  function speak(text) {
    if (!state.speech || !('speechSynthesis' in window)) return;
    try {
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang='de-CH';
      speechSynthesis.speak(utterance);
    } catch {}
  }
  function stopSpeech() { try { window.speechSynthesis?.cancel(); } catch {} }
  function updateTotal() {
    const r = routine(), items = phasesFor(r);
    $('total').textContent=displayDuration(items);
    $('startBtn').disabled=!items.length;
    $('startBtn').textContent=items.length ? 'Routine starten · '+displayDuration(items) : 'Übungen auswählen';
    $('presetName').textContent='Aktuell: '+r.name;
    const source=programs.find(p=>p.id===r.library?.id);
    $('routineMeta').textContent=source?'Katalog-Richtwert: '+source.sessions[r.library.context].target+(includesManual(items)?' · Übungen mit Wiederholungen nach eigenem Tempo abschliessen.':''):'';
    save();
  }
  function markCustom() {
    const r = routine();
    if (!r.name.endsWith(' · angepasst')) r.name += ' · angepasst';
    updateTotal();
  }
  function render() {
    const r = routine();

    for (const button of document.querySelectorAll('[data-mode]')) {
      button.setAttribute('aria-pressed', String(button.dataset.mode===state.mode));
    }
    $('modeHint').textContent=MODES[state.mode].hint;
    $('speech').checked=state.speech;
    $('pauseSec').value=r.pause; $('rounds').value=r.rounds; $('lastRest').checked=r.lastRest;
    const templates = MODES[state.mode].presets.map(p=>{
      const button=make('button',{type:'button'},p.name+' · '+fmt(duration(phasesFor(p))));
      button.onclick=()=>{
        if (r.name.endsWith(' · angepasst') && !confirm('Deine angepasste Routine durch diese Vorlage ersetzen?')) return;
        state.routines[state.mode]=copy(p);
        $('setupStatus').textContent='Vorlage geladen.';
        render();
      };
      return button;
    });
    $('presets').replaceChildren(...templates);
    renderLibrary();
    $('list').replaceChildren(...r.exs.map((e,i)=>{
      const row=make('div',{className:'exercise'+(e.on?'':' off')});
      const toggle=make('button',{type:'button',className:'toggle','aria-pressed':String(e.on),'aria-label':'Übung '+(i+1)+' aktivieren/deaktivieren'},e.on?'✓':'○');
      toggle.onclick=()=>{e.on=!e.on;markCustom();render();};
      const name=make('input',{className:'name',maxlength:'60','aria-label':'Name der Übung '+(i+1)});
      name.value=e.name;
      name.oninput=()=>{e.name=name.value;markCustom();};
      const sec=e.manual?make('span',{className:'manual'},'Manuell'):
        make('input',{className:'duration',type:'number',min:'5',max:'600',step:'1','aria-label':'Dauer der Übung '+(i+1)+' in Sekunden'});
      if(!e.manual) {
        sec.value=e.sec;
        sec.onchange=()=>{e.sec=bound(sec.value,5,600,e.sec);sec.value=e.sec;markCustom();};
      }
      const del=make('button',{type:'button',className:'delete','aria-label':'Übung '+(i+1)+' löschen'},'×');
      del.onclick=()=>{r.exs.splice(i,1);markCustom();render();};
      const line=make('div',{className:'emoji'});
      const emoji=make('button',{type:'button','aria-label':'Symbol ändern'},e.emo);
      emoji.onclick=()=>{e.emo=EMOJIS[(EMOJIS.indexOf(e.emo)+1)%EMOJIS.length];emoji.textContent=e.emo;markCustom();};
      const note=make('input',{className:'small',placeholder:'Anleitung (optional)','aria-label':'Anleitung zur Übung '+(i+1)});
      note.value=e.note; note.oninput=()=>{e.note=note.value;markCustom();};
      line.append(emoji,note);row.append(toggle,name,sec,del,line);
      const doseLine=make('div',{className:'dose'});
      const timing=make('button',{type:'button',className:'manual','aria-label':'Zeitmodus der Übung '+(i+1)+' wechseln'},e.manual?'Per Timer':'Manuell');
      timing.onclick=()=>{e.manual=!e.manual;markCustom();render();};
      const dose=make('input',{placeholder:'Wiederholungen / Haltezeit (optional)','aria-label':'Dosierung der Übung '+(i+1)});
      dose.value=e.dose||'';dose.oninput=()=>{e.dose=dose.value;markCustom();};
      doseLine.append(timing,dose);
      if(e.block||e.focus) doseLine.append(make('div',{className:'small'},[e.block,e.focus].filter(Boolean).join(' · ')));
      row.append(doseLine);
      return row;
    }));
    updateTotal();
  }
  function show(id) {
    for (const section of ['setup','run','done','dashboard','stats']) $(section).hidden=section!==id;
    $('tabs').hidden=$('streak').hidden=$('home').disabled=['run','done'].includes(id);
    document.querySelectorAll('[data-page]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.page===id));
    Coach.stop(); avatarPose=null; Coach.pause(false);
    if(id==='dashboard') refresh();
    if(id==='stats') renderStats();
    window.scrollTo(0,0);
  }
  async function keepAwake() {
    if (!session || session.paused || wakeLock || !navigator.wakeLock || document.hidden) return;
    const current=session;
    try {
      const lock=await navigator.wakeLock.request('screen');
      if (session!==current || current.paused || document.hidden || wakeLock) { await lock.release(); return; }
      wakeLock=lock;
      lock.addEventListener('release',()=>{if(wakeLock===lock) wakeLock=null;});
    } catch {}
  }
  function releaseAwake() {
    const lock=wakeLock;wakeLock=null;
    if(lock) lock.release().catch(()=>{});
  }
  let lastPlan=null,originPage='dashboard';
  function start(plan,from) {
    if(session) return;
    const steps=phasesFor(plan);
    lastPlan=plan;originPage=from;
    if(!steps.length) return;
    session={steps,index:0,deadline:steps[0].manual?null:Date.now()+steps[0].sec*1000,paused:false,remaining:0,skipped:false,completed:0};
    $('runMode').textContent=plan.name.replace(' · angepasst','');
    $('runStatus').textContent='';
    show('run');
    renderPhase(true);
    ticker=setInterval(tick,100);
    keepAwake();
  }
  
  function renderPhase(announce) {
    const current=session.steps[session.index], next=session.steps[session.index+1];
    $('run').classList.toggle('rest',current.kind==='rest');
    $('runPhase').textContent=(current.kind==='rest'?'Erholung':'Übung '+current.number+' von '+lastPlan.exs.filter(e=>e.on).length)+(lastPlan.rounds>1?' · Runde '+current.round+' / '+lastPlan.rounds:'');
    $('runName').textContent=current.name || 'Übung';
    $('runDose').hidden=!current.dose;
    $('runDose').textContent=current.dose||'';
    if(current.block) $('runPhase').textContent+=' · '+current.block;
    const pose=current.kind==='rest'?'breath':Coach.getPose(current);
    $('demo').hidden=!pose;
    const zone=current.kind==='rest'?-1:(Number.isInteger(current.zone)?current.zone:Coach.defaultZone(pose));
    $('demoHint').textContent=!pose?'Eigene Übung · ohne Demo':current.kind==='rest'?'Durchatmen':'Schematisch'+(zone>=0?' · Fokus: '+Training.zones[zone]:' · Ganzkörper');
    current.twoSided=current.kind==='work'&&!current.manual&&current.sec>=16&&!!pose&&Coach.twoSided(pose);
    current.sideSaid=false;
    const progress=current.twoSided?()=>{if(!session)return 0;const left=session.paused?session.remaining:Math.max(0,(session.deadline||Date.now())-Date.now());return 1-left/(current.sec*1000)}:null;
    if(current.twoSided)$('demoHint').textContent+=' · erst eine, dann die andere Seite';
    if(pose) Coach.play($('demo'),pose,{zone,progress,span:current.sec}); else Coach.stop();
    Coach.pause(session.paused);
    $('runNote').textContent=[current.note,current.focus?'Fokus: '+current.focus:''].filter(Boolean).join(' · ');
    $('next').textContent=next?'Danach: '+(next.name || 'Übung')+' · '+(next.manual?'Manuell':fmt(next.sec)):'Letztes Intervall';
    $('dots').replaceChildren(...session.steps.flatMap((p,i)=>p.kind==='work'?[make('span',{className:i<session.index?'done':i===session.index?'current':''})]:[]));
    if(announce) speak([current.name||'Übung',current.dose,current.note].filter(Boolean).join('. '));
    renderTime();
  }
  function renderTime() {
    if(!session) return;
    const phase=session.steps[session.index];
    const future=session.steps.slice(session.index+1);
    $('runTime').classList.toggle('manual-time',!!phase.manual);
    $('pauseBtn').disabled=!!phase.manual;
    $('skipBtn').textContent=phase.manual?'Übung erledigt':phase.kind==='rest'?'Weiter':'Überspringen';
    if(phase.manual) {
      $('runTime').textContent='Manuell';
      $('runRemaining').textContent='In deinem Tempo';
      $('ring').style.setProperty('--progress','0%');
      $('pauseBtn').textContent='Ohne Timer';
      return;
    }
    const ms=Math.max(0,session.paused?session.remaining:session.deadline-Date.now());
    const left=Math.ceil(ms/1000);
    const rest=duration(future);
    $('runTime').textContent=fmt(left);
    $('runRemaining').textContent='Noch '+fmt(left+rest)+(includesManual(future)?' Timer + manuell':' gesamt');
    $('ring').style.setProperty('--progress',(100*(1-ms/(phase.sec*1000)))+'%');
    Coach.pause(session.paused);
    $('pauseBtn').textContent=session.paused?'Fortsetzen':'Pausieren';
  }
  function advance(origin,skipWork=false) {
    const active=session.steps[session.index];
    if(active.kind==='work'){
      if(skipWork)session.skipped=true;
      else session.completed++;
    }
    session.index++;
    if(session.index>=session.steps.length) {finish();return false;}
    const next=session.steps[session.index];
    session.remaining=next.manual?0:next.sec*1000;
    session.deadline=next.manual?null:origin+session.remaining;
    if(next.manual && session.paused) {
      session.paused=false;
      keepAwake();
    }
    return true;
  }
  function tick() {
    if(!session || session.paused) return;
    const now=Date.now();let changed=false;
    while(session && session.deadline!==null && now>=session.deadline) {
      if(!advance(session.deadline)) return;
      changed=true;
    }
    const cur=session&&session.steps[session.index];
    if(cur&&cur.twoSided&&!cur.sideSaid&&session.deadline!==null&&session.deadline-now<=cur.sec*500){
      cur.sideSaid=true;speak('Seite wechseln');$('runStatus').textContent='Seite wechseln.';
    }
    if(changed) renderPhase(true); else renderTime();
  }
  function togglePause() {
    if(!session || session.deadline===null) return;
    if(session.paused) {
      session.deadline=Date.now()+session.remaining;
      session.paused=false;
      $('runStatus').textContent='Fortgesetzt.';
      keepAwake();
    } else {
      tick();
      if(!session || session.deadline===null) return;
      session.remaining=Math.max(0,session.deadline-Date.now());
      session.paused=true;
      stopSpeech();releaseAwake();
      $('runStatus').textContent='Pausiert.';
    }
    renderTime();
  }
  function skip() {
    if(!session) return;
    if(advance(Date.now(),!session.steps[session.index].manual)) renderPhase(!session.paused);
  }
  function cleanup() {
    clearInterval(ticker);ticker=null;
    session=null;stopSpeech();releaseAwake();
  }
  function finish() {
    const planned=duration(session.steps), skipped=session.skipped, manual=includesManual(session.steps);
    if(originPage==='dashboard')config.seed=(config.seed+1)>>>0;
    const complete=!skipped;
    const xp=award(complete);
    cleanup();
    $('finishTitle').textContent=complete?'Geschafft!':'Runde beendet';
    $('reward').textContent='+'+xp+' XP';
    $('newLevel').textContent=complete?'Level '+status().level+' · '+status().streak+' Tage in Folge':'Ausgelassene Übungen zählen nicht zum Streak.';
    $('doneText').textContent=skipped?'Du kannst jederzeit wieder einsteigen.':manual?'Alle ausgewählten Übungen abgeschlossen.':'Deine '+fmt(planned)+'-Routine ist abgeschlossen.';
    show('done');speak('Routine fertig. Gut gemacht!');
  }
  for(const id of ['program','context','level']) $(id).onchange=updateLibraryPreview;
  $('loadProgram').onclick=()=>{
    const selection=librarySelection();
    if(!selection) return;
    if(routine().name.endsWith(' · angepasst') && !confirm('Deine angepasste Routine durch dieses Programm ersetzen?')) return;
    const {program,context,level}=selection;
    state.routines[state.mode]=workbookRoutine(program,context,level);
    $('setupStatus').textContent='Programm geladen.';
    render();
  };
  $('speech').onchange=e=>{state.speech=e.target.checked;if(!state.speech)stopSpeech();save();};
  document.querySelectorAll('[data-mode]').forEach(button=>{
    button.onclick=()=>{state.mode=button.dataset.mode;$('setupStatus').textContent='';render();};
  });
  $('pauseSec').onchange=e=>{routine().pause=bound(e.target.value,0,180,routine().pause);e.target.value=routine().pause;markCustom();};
  $('rounds').onchange=e=>{routine().rounds=bound(e.target.value,1,10,routine().rounds);e.target.value=routine().rounds;markCustom();};
  $('lastRest').onchange=e=>{routine().lastRest=e.target.checked;markCustom();};
  $('addBtn').onclick=()=>{routine().exs.push(exercise('🧘','Neue Übung',30));markCustom();render();};
  $('startBtn').onclick=()=>start(routine(),'setup');
  $('stopBtn').onclick=()=>{award(false);cleanup();show(originPage);render();};
  $('pauseBtn').onclick=togglePause;
  $('skipBtn').onclick=skip;
  $('repeatBtn').onclick=()=>start(lastPlan,originPage);
  $('backBtn').onclick=()=>{stopSpeech();show(originPage);render();};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();keepAwake();}});
  render();show('dashboard');
})();
