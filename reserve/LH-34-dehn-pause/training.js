// Each point on the dial interpolates between adjacent styles.
const Training = (() => {
  const modes = ['Dehnen','Yoga','Entspannung','Physio','HIIT'];
  const zones = ['Nacken','Schultern','Brust','Arme','Rücken','Hüfte','Knie','Füsse'];
  // Region indices follow the front/back body map. No floor work in quick sessions.
  const pool = [
    [
      ['neck','Nacken dehnen','Kopf sanft zur Seite neigen. Nach der Hälfte wechseln.',[0,1]],
      ['reach','Lang strecken','Beide Arme in die Höhe führen. Schultern entspannt lassen.',[1,3,4]],
      ['chest','Brust öffnen','Arme seitlich öffnen und langsam zurückführen.',[2,1,3]],
      ['side','Seitlich dehnen','Einen Arm über den Kopf führen. Beide Seiten abwechseln.',[4,3,5]],
      ['lunge','Hüftbeuger dehnen','Kleiner Ausfallschritt, Becken nach vorne. Seite wechseln.',[5,6]],
      ['calf','Waden dehnen','An der Wand abstützen, hintere Ferse am Boden lassen. Seite wechseln.',[7,6]],
      ['quad','Oberschenkel dehnen','Mit Halt eine Ferse zum Gesäss führen. Seite wechseln.',[6,5]],
      ['open','Schulterdehnung','Einen Arm vor die Brust führen und locker halten. Seite wechseln.',[1,3]]
    ],[
      ['tree','Baum mit Bodenkontakt','Eine Fussspitze seitlich aufsetzen. Hände vor die Brust, dann wechseln.',[7,6,5]],
      ['reach','Berg mit Armhebung','Aufrecht stehen und beim Einatmen beide Arme anheben.',[1,3,0]],
      ['warrior','Krieger I','Im Schrittstand das vordere Knie beugen und die Arme heben. Seiten wechseln.',[5,6,7]],
      ['side','Halbmond im Stand','Sanft zur Seite neigen und über die Mitte wechseln.',[4,1,3]],
      ['chair','Stuhlhaltung','Gesäss leicht nach hinten schieben und Arme schräg anheben.',[5,6]],
      ['chest','Herzöffnung','Mit der Einatmung die Arme öffnen, beim Ausatmen lösen.',[2,1]],
      ['breath','Berghaltung','Füsse gleichmässig belasten. Nacken lang, ruhig atmen.',[0,7,4]]
    ],[
      ['breath','Atem spüren','Aufrecht stehen und den Atem ohne Druck fliessen lassen.',[2,4]],
      ['roll','Schultern lösen','Langsam kleine Kreise nach hinten ziehen.',[0,1]],
      ['neck','Nacken entspannen','Kopf leicht zur Seite sinken lassen, dann wechseln.',[0,1]],
      ['sway','Sanft wiegen','Gewicht langsam von Fuss zu Fuss verlagern.',[7,6,5]],
      ['chest','Arme schweben lassen','Arme mit dem Atem sanft öffnen und sinken lassen.',[3,2,1]],
      ['tilt','Becken entspannen','Im Sitzen das Becken ganz leicht vor und zurück bewegen.',[4,5]],
      ['ankle','Lockere Füsse','Im Sitzen abwechselnd die Zehen anheben und ablegen.',[7,6]]
    ],[
      ['roll','Schulterkreisen','Kleine Kreise in beide Richtungen ausführen.',[0,1]],
      ['tilt','Beckenwippen','Auf einem stabilen Stuhl das Becken sanft vor und zurück kippen.',[5,4]],
      ['knee','Knie strecken','Im Sitzen abwechselnd ein Bein anheben und wieder senken.',[6,5]],
      ['ankle','Fusswippe','Im Sitzen abwechselnd die Fussspitzen anheben.',[7,6]],
      ['scapula','Schulterblätter bewegen','Schulterblätter behutsam annähern, dann lösen.',[2,1,4]],
      ['chin','Kinn zurückziehen','Kopf waagrecht zurückschieben und wieder lösen.',[0]],
      ['raise','Arme heben','Arme langsam zur Seite anheben und wieder senken.',[3,1]],
      ['sway','Gewicht verlagern','Mit sicherem Stand das Gewicht von links nach rechts verlagern.',[5,6,7]]
    ],[
      ['march','Zügig marschieren','Knie abwechselnd heben und die Arme mitnehmen.',[7,6,5]],
      ['squat','Kniebeugen','Gesäss nach hinten schieben und kontrolliert aufrichten.',[6,5]],
      ['wall','Wand-Liegestütze','Hände auf Schulterhöhe an die Wand setzen und wieder wegdrücken.',[3,2,1]],
      ['steps','Side Steps','Seitlich treten, Arme dabei öffnen und schliessen.',[7,5,3]],
      ['hinge','Hüftbeuge','Knie leicht beugen, Rücken lang lassen, Hüfte nach hinten schieben.',[4,5]],
      ['lunge','Ausfallschritte','Abwechselnd einen Schritt zurücksetzen. Vorderes Knie leicht beugen.',[6,5,7]],
      ['raise','Arm-Power','Arme im Stand seitlich anheben und kontrolliert senken.',[3,1,0]],
      ['boxing','Schattenboxen','Abwechselnd die Arme locker nach vorne strecken.',[3,2,1]]
    ]
  ];
  function mix(angle) {
    const p = ((angle % 360 + 360) % 360) / 72, a = Math.floor(p), b = (a+1)%5, f=p-a;
    return f<=.5 ? [a,b,f] : [b,a,1-f];
  }
  function makePlan({angle,minutes,power,point}) {
    const [a,b,f]=mix(angle);
    const count=Math.round(minutes*f);
    const work=30+Math.round(power/5);
    const seen = new Map();
    let previous;
    const exs=Array.from({length:minutes},(_,i)=>{
      const mode = Math.round((i+1)*count/minutes)>Math.round(i*count/minutes)?b:a;
      const score=e=>(previous===e[0]?5:0)+(seen.get(e[0])||0)*.38+(point?Math.min(...e[3].map(z=>point.dist[z])):0);
      const [pose,name,note]=pool[mode].slice().sort((l,r)=>score(l)-score(r))[0];
      previous=pose;
      seen.set(pose,(seen.get(pose)||0)+1);
      return {name,pose,note,block:modes[mode],on:true,sec:work};
    });
    return {exs,pause:60-work,rounds:1,lastRest:true,name:modes[a]+(count?' + '+modes[b]:'')+' · '+minutes+' Min'};
  }
  const day=(d=new Date())=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
  function stats(log,today=day()) {
    const days=Object.keys(log).map(Number).filter(n=>n<=today && log[n]>0).sort((a,b)=>a-b);
    let streak=0, best=0, xp=0, level=1, last;
    for(const n of days){
      const gap=n-last;
      streak=gap===1?streak+1:1;
      best=Math.max(best,streak);
      xp+=log[n]*10;
      if(last!==undefined) level=Math.max(1,level-Math.floor(gap/7));
      level=Math.min(10,level+1);
      last=n;
    }
    if(last!==undefined) {
      level=Math.max(1,level-Math.floor((today-last)/7));
      if(today-last>1) streak=0;
    }
    return {streak,best,xp,level,power:30+5*(level-1),days:days.length};
  }
  return {modes,zones,mix,makePlan,stats,day};
})();
