// A joint rig in a 220 × 212 view. Points: head, chest, pelvis,
// left elbow/hand, right elbow/hand, left knee/foot, right knee/foot.
const Coach = (() => {
 const stand=[110,56,110,79,110,122,84,103,79,127,136,103,141,127,99,157,95,193,121,157,125,193];
 const seat=[100,61,100,85,100,130,109,109,131,126,113,109,138,126,133,131,133,193,148,131,148,193];
 const floor=[172,176,149,180,102,181,125,187,102,191,126,181,102,186,67,187,28,190,66,185,30,188];
 const plank=[162,103,144,121,99,146,146,155,146,193,139,157,138,193,65,165,31,188,67,164,32,189];
 const four=[160,116,138,129,86,129,139,162,139,193,144,162,144,193,84,185,44,192,92,185,53,192];
 const lean=[145,53,133,75,110,119,155,83,181,80,159,80,181,76,92,156,71,193,91,156,70,193];
 const squat=[133,86,117,108,86,143,144,112,172,113,146,109,173,108,122,157,108,193,129,157,114,193];
 const warrior=[116,72,116,96,116,138,92,68,97,38,140,68,135,38,78,164,42,193,153,153,154,193];
 const down=[151,137,134,127,94,90,155,161,181,193,157,161,183,193,70,142,42,193,73,142,45,193];
 const poses={};
 function pose(names,start,end,prop='',seconds=4,alternate=false){
   for(const name of names.split(' ')) poses[name]={start,end,prop,seconds,alternate};
 }
 function patch(base,changes){return Object.assign([...base],changes)}
 const arms=(...coords)=>patch(stand,Object.fromEntries(coords.map((v,i)=>[6+i,v])));
 const breathe=patch(stand,{1:53,3:76,6:80,8:73,10:140,12:147});
 pose('breath',stand,breathe,'',6);
 pose('neck',stand,patch(stand,{0:99,1:59}),'',4,true);
 pose('chin',patch(seat,{0:107}),patch(seat,{0:100}),'seat',4);
 pose('roll',stand,patch(stand,{3:73,6:80,7:94,9:120,10:140,11:94,13:120}));
 pose('chest',stand,arms(69,82,39,82,151,82,181,82));
 pose('raise',stand,arms(69,82,39,82,151,82,181,82));
 pose('scapula',arms(82,101,60,95,138,101,160,95),arms(80,99,62,77,140,99,158,77));
 pose('open',stand,arms(112,89,139,89,113,107,97,85),'',5,true);
 pose('reach',stand,arms(85,52,97,24,135,52,123,24),'',5);
 pose('side',stand,[138,63,129,84,110,122,99,61,115,33,145,112,147,137,99,157,95,193,121,157,125,193],'',5,true);
 pose('tree',stand,[110,56,110,79,110,122,83,101,109,85,137,101,111,85,101,157,100,193,145,158,117,193],'',6,true);
 pose('sway',stand,patch(stand,{0:96,2:96,4:97,6:69,8:66,10:126,12:132,14:88,18:117}),'',3,true);
 pose('steps jacks',stand,patch(arms(73,71,52,49,147,71,168,49),{14:85,16:64,18:135,20:156}),'',2);
 pose('boxing',arms(90,108,97,83,130,108,124,83),arms(75,83,46,79,130,108,124,83),'',1.25,true);
 pose('march',stand,patch(arms(86,101,98,78,140,101,152,115),{18:145,19:135,20:146,21:169}),'',1.55,true);
 pose('balance',stand,patch(arms(71,91,43,99,149,91,177,99),{18:145,19:135,20:146,21:169}),'',5,true);
 pose('quad',stand,patch(stand,{12:143,13:147,18:128,19:161,20:144,21:150}),'',5,true);
 pose('heel single',stand,stand,'heel',3);
 pose('squat',stand,squat);
 pose('chair',stand,patch(squat,{6:139,7:83,8:161,9:59,10:141,11:82,12:162,13:57}));
 pose('sit',seat,patch(stand,{0:133,2:132,4:132,6:144,8:153,10:151,12:158,14:133,16:133,18:148,20:148}),'seat');
 pose('hinge',stand,[158,105,136,115,87,126,149,140,150,169,152,138,156,166,108,158,100,193,116,158,109,193]);
 pose('warrior',stand,warrior,'',6,true);
 pose('lunge',stand,patch(warrior,{6:85,7:115,8:103,9:135,10:147,11:115,12:129,13:135}),'',4,true);
 pose('wall',lean,[164,57,151,79,121,122,149,101,181,80,151,100,181,76,95,157,71,193,96,157,70,193],'wall');
 pose('wallhold',lean,patch(lean,{1:50,3:72}),'wall');
 pose('calf',lean,patch(lean,{18:144,19:151,20:143}),'wall',5);
 pose('wallsit',[84,81,84,104,84,149,111,123,137,132,112,122,137,134,127,149,127,193,131,149,131,193],[84,88,84,111,84,156,111,130,137,139,112,129,137,141,127,156,127,193,131,156,131,193],'backwall');
 pose('angel',arms(71,84,69,57,149,84,151,57),arms(81,58,84,31,139,58,136,31));
 pose('sitbreath',seat,patch(seat,{1:58,3:82}),'seat',6);
 pose('tilt',seat,patch(seat,{0:106,1:60,2:105,3:84,4:97}),'seat',5);
 pose('sitcat',seat,patch(seat,{0:118,1:77,2:98,3:94,4:94,6:104,10:106}),'seat',5);
 pose('twist',seat,patch(seat,{0:90,2:91,6:77,7:107,8:89,9:128,10:122,11:98,12:139,13:121}),'seat',5);
 pose('knee',seat,patch(seat,{20:202,21:137}),'seat');
 pose('ankle',seat,patch(seat,{20:157,21:188}),'seat');
 pose('table',stand,[164,128,140,125,92,125,167,125,193,125,167,126,193,126,93,158,93,193,101,158,101,193],'table',5);
 pose('cat',four,patch(four,{0:159,1:134,3:126,5:128}),'mat',5);
 pose('bird',four,patch(four,{10:170,11:125,12:202,13:124,14:54,15:126,16:19,17:125}),'mat',5);
 pose('child',four,[116,171,96,160,48,162,128,177,163,190,128,175,165,189,86,188,43,192,86,188,43,192],'mat',6);
 pose('bridge walk',patch(floor,{14:80,15:143,16:55,18:84,19:143,20:59}),patch(floor,{5:151,14:71,15:139,16:55,18:74,19:139,20:59}),'mat',5);
 pose('lie',floor,patch(floor,{3:177,5:177}),'mat',6);
 pose('leg',floor,patch(floor,{18:71,19:157,20:40,21:132}),'mat');
 pose('twistlie',patch(floor,{14:86,15:143,16:55,18:89,19:143,20:58}),patch(floor,{14:61,15:167,16:57,18:65,19:166,20:60}),'mat',6);
 pose('clam',patch(floor,{14:64,15:164,16:90,18:64,19:164,20:90}),patch(floor,{14:64,15:164,16:90,18:81,19:139,20:90}),'mat');
 pose('bug',patch(floor,{6:146,7:150,8:145,9:120,10:152,11:150,12:152,13:120,14:102,15:142,16:64,17:142,18:97,19:145,20:59,21:145}),patch(floor,{6:146,7:150,8:145,9:120,10:178,11:174,12:209,13:166,14:102,15:142,16:64,17:142,18:64,19:174,20:26,21:168}),'mat');
 pose('dog',plank,down,'mat',6);
 pose('plank',plank,patch(plank,{1:106,3:124,5:148}),'mat');
 pose('push',plank,patch(plank,{0:168,1:149,2:145,3:156,5:169,6:120,7:172,10:119,11:173,15:178,19:178}),'mat');
 pose('climb',plank,patch(plank,{18:133,19:172,20:96,21:186}),'mat',2);
 pose('sideplank',plank,patch(plank,{10:141,11:90,12:139,13:58}),'mat');
 pose('pigeon',patch(four,{5:161,14:57,15:181,16:23,17:192,18:119,19:183,20:83}),patch(four,{3:145,1:137,5:176,14:57,15:187,16:23,17:192,18:119,19:183,20:83}),'mat',5);
 pose('band',arms(86,101,63,83,134,101,157,83),arms(67,86,40,83,153,86,180,83),'band');
 pose('row',arms(75,89,52,88,145,89,168,88),arms(88,99,102,85,132,99,118,85),'band');
 pose('step',stand,patch(stand,{18:149,19:143,20:149,21:176}),'step');
 pose('drop',stand,squat,'',3);
 pose('skate',stand,patch(squat,{14:90,16:51,17:179,18:140,20:133}),'',2,true);
 pose('sun',arms(85,52,97,24,135,52,123,24),poses.table.end,'',6);
 pose('burpee',squat,plank,'mat',5);
 pose('forehead',arms(84,104,79,127,143,70,117,49),arms(84,104,79,127,142,68,117,49));
 pose('temple',arms(84,104,79,127,146,75,124,57),arms(84,104,79,127,146,73,124,57),'',5,true);
 pose('cheek',arms(84,104,79,127,142,85,121,63),arms(84,104,79,127,143,85,121,63),'',5,true);
 pose('turn',stand,patch(stand,{0:102,1:57}),'',4,true);
 pose('nod',stand,patch(stand,{1:62}),'',4);
 pose('shrug',stand,patch(stand,{3:72,7:96,9:120,11:96,13:120}));
 pose('hug',arms(72,84,45,86,148,84,175,86),arms(101,106,126,83,119,103,94,81));
 pose('triceps',stand,arms(89,49,104,74,143,82,155,87),'',5,true);
 pose('prayer',stand,arms(83,107,109,88,137,107,111,88));
 pose('wrist fingers',arms(82,102,68,87,138,102,152,87),arms(82,102,63,93,138,102,157,93));
 pose('curl',stand,arms(86,106,92,80,134,106,128,80));
 pose('sitextend',seat,patch(seat,{0:86,2:92}),'seat');
 pose('seatside',seat,patch(seat,{0:115,2:110,6:78,7:69,8:95,9:41}),'seat');
 pose('ham',patch(seat,{20:187,21:191}),patch(seat,{0:131,1:71,2:118,3:90,20:187,21:191}),'seat');
 pose('fourseat',seat,patch(seat,{18:167,19:140,20:132,21:124}),'seat');
 pose('seatedmarch',seat,patch(seat,{18:142,19:109,20:143,21:169}),'seat');
 pose('heelpull',patch(seat,{20:178}),patch(seat,{20:126}),'seat');
 pose('lateral',patch(stand,{16:55,20:165,14:79,18:141}),[137,67,137,90,137,133,112,113,121,138,162,113,153,138,96,163,55,193,157,155,165,193],'',4,true);
 pose('abduct',stand,patch(stand,{18:145,19:150,20:174,21:174}),'',4,true);
 pose('hipback',stand,patch(stand,{0:124,2:117,14:87,16:65,17:180}),'',4,true);
 pose('warrior2',stand,patch(warrior,{6:74,7:96,8:43,9:96,10:158,11:96,12:189,13:96}),'',6,true);
 const catalogue = [
   'tilt sitcat sit lunge sway reach cat bridge bird bug leg child',
   'roll chin scapula angel chest neck roll row row band band lie',
   'ankle knee heel sit squat calf march sit step bridge wallsit lunge',
   'sitbreath sitbreath sitbreath tilt sitbreath lie lie bridge clam cat squat',
   'balance single sit wallsit calf march walk drop skate lunge sideplank',
   'sitbreath roll lunge twist side table sun dog pigeon twistlie warrior lie',
   'march squat wall climb lunge wallhold steps march squat push climb lunge plank burpee'
 ];
 const names=new Map();
 WORKBOOK_PROGRAMS.forEach((p,n)=>{
   const codes=catalogue[n].split(' ');
   Object.values(p.sessions).flatMap(s=>s.items).forEach((item,i)=>names.set(item.name,codes[i]));
 });
 const legacy='neck roll reach cat breath chest side calf quad breath roll tilt knee ankle sway cat twist scapula raise march sit wall steps march hinge march march sit wall steps'.split(' ');
 function bindPresets(modes){
   Object.values(modes).flatMap(m=>m.presets.flatMap(p=>p.exs)).forEach((e,i)=>names.set(e.name,legacy[i]));
 }
 const getPose=e=>e.pose||names.get(e.name);
 const ink='#292041',skin='#b85f46', light='#ed936b',pants='#44309d',top='#f55071';
 const path=(d,fill,stroke='none',w=0)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const line=(p,q,c,w)=>path('M'+p+'L'+q,'none',c,w);
 const oval=(p,x,y,c)=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${x}" ry="${y}" fill="${c}"/>`;
 const group=(x,y,angle,inner)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${inner}</g>`;
 function draw(id,t){
   const rig=poses[id]||poses.breath;
   const {start,end,prop,seconds,alternate}=rig;
   const cycle=t/seconds, f=(1-Math.cos(2*Math.PI*cycle))*.5;
   const v=start.map((n,i)=>n+(end[i]-n)*f);
   // Sweep through an arc instead of shortening limbs mid-raise.
   if(['reach','raise','steps','jacks'].includes(id)){
     const a=.26+f*(id==='reach'?2.6:id==='raise'?1.28:1.82);
     for(const sign of [-1,1]){
       const i=sign<0?6:10;
       v[i]=110+sign*(14+27*Math.sin(a));v[i+1]=79+27*Math.cos(a);
       v[i+2]=v[i]+sign*27*Math.sin(a+.18*f);v[i+3]=v[i+1]+27*Math.cos(a+.18*f);
     }
   }
   if(id==='side'){
     v[6]-=30*Math.sin(f*Math.PI);v[8]-=52*Math.sin(f*Math.PI);
   }
   if(id==='knee'){
     const a=f*1.47;
     v[20]=148+62*Math.sin(a);v[21]=131+62*Math.cos(a);
   }
   if(id==='step'){
     const lift=Math.max(0,(f-.5)*2);
     for(let i=0;i<18;i+=2){v[i]+=34*lift;v[i+1]-=18*lift}
     v[18]=120+32*Math.min(1,f*2);v[19]=157-20*f;
     v[20]=125+25*Math.min(1,f*2);v[21]=193-17*Math.min(1,f*2)-12*Math.max(0,Math.sin(f*2*Math.PI));
   }
   if(id==='walk'){v[16]-=15*f;v[20]-=10*f}
   if(id==='single'){v[18]=143;v[19]=151;v[20]=136;v[21]=173}
   if(prop==='heel') for(let i=1;i<v.length;i+=2)v[i]-=8*f;
   if(id==='roll'){v[6]+=5*Math.sin(Math.PI*cycle*2);v[10]-=5*Math.sin(Math.PI*cycle*2)}
   if(id==='ankle'){v[21]-=4*f}
   const [head,chest,hip,el,hl,er,hr,kl,fl,kr,fr]=Array.from({length:11},(_,i)=>v.slice(2*i,2*i+2));
   const angle=Math.atan2(chest[0]-hip[0],hip[1]-chest[1])*180/Math.PI;
   const face=Math.atan2(head[0]-chest[0],chest[1]-head[1])*180/Math.PI;
   const side=['seat','wall','mat','table','backwall'].includes(prop)||['hinge','sit','squat','chair'].includes(id);
   const shoulder=(sign)=>[chest[0]+(side?3:14)*Math.cos(angle*Math.PI/180)*sign,chest[1]+(side?3:14)*Math.sin(angle*Math.PI/180)*sign];
   const leg=(k,foot,sign,c)=>{
     const p=[hip[0]+(side?2:6)*sign,hip[1]];
     const rot=prop==='mat'?(foot[0]>k[0]?0:64):prop==='heel'?30*f:id==='ankle'&&sign===1?-45*f:id==='knee'&&sign===1?-62*f:0;
     return line(p,k,c,16)+line(k,foot,c,11)+line(k,[k[0]*.55+foot[0]*.45,k[1]*.55+foot[1]*.45],c,13)+group(...foot,rot,`<g transform="scale(${side?1:sign} 1)">`+path('M-5 -5 L5 -5 Q6 0 13 1 Q17 3 15 6 H-5Z','#fff',ink,1.3)+line([-4,5],[14,5],ink,2)+'</g>');
   };
   const arm=(e,h,s,c)=>line(shoulder(s),e,c,10)+line(e,h,c,8)+oval(h,4.8,5,c);
   let art=oval([110,199],82,6,'#52359b1a');
   if(prop==='seat')art+=path('M64 87 V139 H126 M72 140 L69 194 M119 140 L123 194','none','#6097bc',7);
   if(prop==='step')art+=path('M138 184H181V199H138Z','#639fc3');
   if(prop==='table')art+=path('M170 130H215 M178 130V196','none','#5b90b3',7);
   if(prop==='wall'||prop==='backwall')art+=line([prop==='wall'?187:68,32],[prop==='wall'?187:68,196],'#87b2d9',7);
   if(prop==='mat')art+=line([13,198],[207,198],'#8f78ef',6);
   const length=Math.hypot(hip[0]-chest[0],hip[1]-chest[1])/44;
   const body=group(...chest,angle,'<g transform="scale(1 '+length+')">'+path('M-13 -5 Q0 -10 13 -5 Q20 -3 16 11 L11 33 H-11 L-16 11Q-20 -3 -13 -5',light)+path('M-15 -4 L-7 -7 Q0 6 7 -7 L15 -4 Q13 6 17 9 L14 23 Q0 27 -14 23 L-17 9 Q-13 6 -15 -4',top)+path('M-13 29 Q0 32 13 29 L15 44 Q0 58 -15 44Z',pants)+'</g>');
   const hair=group(...head,face,oval([-10,-12],8,8,ink)+oval([0,-2],15,16,ink)+oval([1,0],12,14,light)+path('M-13 5 Q-20 -14 0 -17 Q14 -16 14 -5 Q2 -4 -4 -10 Q-6 -3 -13 5',ink)+oval([-4,0],1.15,1.6,ink)+oval([7,0],1.15,1.6,ink)+path('M-1 6 Q2 9 5 5','none',ink,1.4)+oval([-8,4],2,1.4,'#e36a59'));
   art+=leg(kl,fl,-1,'#302568')+arm(el,hl,-1,skin)+leg(kr,fr,1,pants)+line(chest,head,skin,11)+body+hair+arm(er,hr,1,light);
   if(id==='cat')art+=path('M86 119 Q111 '+(121-f*32)+' 138 117 L137 130 L86 130Z',top);
   if(prop==='band')art+=line(hl,hr,'#16a69e',3);
   return alternate&&Math.floor(cycle)%2?`<g transform="translate(220 0) scale(-1 1)">${art}</g>`:art;
 }
 let frame, paused=false;
 function play(el,id){
   cancelAnimationFrame(frame);
   let prev=0,t=1;
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   el.innerHTML='<svg viewBox="0 0 220 212" width="100%" height="100%" aria-hidden="true"></svg>';
   const svg=el.firstChild;
   function update(now){
     if(!prev||now-prev>46){
       if(!paused || !prev){
         if(prev)t+=Math.min(100,now-prev)/1000;
         svg.innerHTML=draw(id,t);
       }
       prev=now;
     }
     if(!reduced)frame=requestAnimationFrame(update);
   }
   update(performance.now());
 }
 return {hasPose:id=>Object.hasOwn(poses,id),bindPresets,getPose,play,stop(){cancelAnimationFrame(frame)},pause(v){paused=v}};
})();
