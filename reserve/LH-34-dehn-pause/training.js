// Each point on the dial interpolates between adjacent styles.
const Training = (() => {
  const modes = ['Dehnen','Yoga','Entspannung','Physio','HIIT'];
  const zones = ['Nacken','Schultern','Brustkorb','Arme & Hände','Rücken & Rumpf','Hüfte & Becken','Knie','Füsse & Sprunggelenke'];
  const {cells,movements}=Catalogue;
  // The centre gives equal weight to each axis. The outer edge interpolates neighbours.
  function mix(angle,radius=1){
    const p=((angle%360+360)%360)/72, i=Math.floor(p), f=p-i;
    return modes.map((_,m)=>(1-radius)/5+radius*(m===i?1-f:m===(i+1)%5?f:0));
  }
  const pools=cells.map(column=>[...new Set(column.flat())]);
  function makePlan({angle,radius=1,minutes,power,point,seed=1}){
    const weights=mix(angle,radius),counts=modes.map(()=>0);
    const zone=point?point.dist.indexOf(Math.min(...point.dist)):-1;
    const work=Math.min(55,40+Math.round(power*.15)), used=new Set(),exs=[];
    let state=seed>>>0;
    function random(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
    for(let i=0;i<minutes;i++){
      // Weighted fair scheduling rounds the mix to whole one-minute intervals.
      const need=weights.map((w,m)=>w*(i+1)-counts[m]);
      const m=need.indexOf(Math.max(...need));
      counts[m]++;
      const pool=zone<0?pools[m]:cells[m][zone];
      const eligible=pool.filter(e=>!used.has(e.id));
      const varied=eligible.filter(e=>e.pose!==exs.at(-1)?.pose);
      const choices=varied.length?varied:eligible;
      const e=choices[Math.floor(random()*choices.length)];
      used.add(e.id);
      exs.push({...e,zone:zone>=0?zone:e.zone,block:modes[m],on:true,sec:work});
    }
    const title=counts.filter(Boolean).length>2?'Mix':modes.filter((_,m)=>counts[m]).join(' + ');
    return {exs,pause:60-work,rounds:1,lastRest:true,name:title+' · '+minutes+' Min'};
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
  return {cells,movements,modes,zones,mix,makePlan,stats,day};
})();
