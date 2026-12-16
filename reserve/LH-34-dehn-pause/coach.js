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
 // ---- Zusätzliche Posen (V2) ----
 const hingeLow=[148,160,136,128,98,122,146,150,148,178,148,152,150,180,101,157,96,193,103,157,100,193];
 pose('fold',stand,hingeLow,'',6);
 pose('press',arms(84,100,90,78,136,100,130,78),arms(93,57,94,30,127,57,126,30),'',3);
 pose('armcircle',stand,arms(72,80,41,80,148,80,179,80),'',4);
 pose('neckcircle',stand,stand,'',6);
 pose('jaw',stand,stand,'',3);
 pose('eyes',stand,stand,'',6);
 pose('sumo',patch(stand,{14:84,15:156,16:72,17:193,18:136,19:156,20:148,21:193,6:90,7:106,8:105,9:93,10:130,11:106,12:115,13:93}),[110,76,110,98,110,141,90,120,106,106,130,120,114,106,76,160,62,193,144,160,158,193],'',5);
 pose('sidelunge',patch(stand,{14:84,15:156,16:72,17:193,18:136,19:156,20:148,21:193}),[128,76,127,99,131,142,106,112,117,106,150,112,139,106,92,168,60,193,156,162,166,193],'',5,true);
 pose('jump',stand,patch(stand.map((n,i)=>i%2?n-14:n),{6:84,7:50,8:76,9:26,10:136,11:50,12:144,13:26,15:134,17:160,19:134,21:160}),'',1.6);
 const prone=[166,182,146,186,100,187,146,190,160,194,146,190,160,194,64,190,26,193,64,190,26,193];
 pose('cobra',prone,[166,152,148,168,100,186,150,188,160,194,150,188,160,194,64,190,26,193,64,190,26,193],'mat',6);
 pose('sphinx',prone,[166,162,148,176,100,187,152,190,164,194,152,190,164,194,64,190,26,193,64,190,26,193],'mat',6);
 pose('happy',patch(floor,{14:96,15:158,16:88,17:136,18:104,19:158,20:112,21:136}),patch(floor,{6:130,7:138,8:100,9:132,10:140,11:138,12:112,13:132,14:112,15:150,16:96,17:126,18:124,19:150,20:112,21:126}),'mat',5);
 pose('legsup',floor,patch(floor,{14:103,15:148,16:104,17:112,18:107,19:148,20:108,21:112}),'mat',6);
 pose('bear',[160,116,138,129,86,129,139,162,139,193,144,162,144,193,84,185,44,192,92,185,53,192],[160,112,138,124,90,118,139,160,139,193,144,160,144,193,88,166,60,192,94,166,66,192],'mat',2,true);
 pose('inch',hingeLow,plank,'mat',5);
 pose('exrot',arms(98,104,116,104,122,104,104,104),arms(98,104,72,102,122,104,148,102),'',3);
 pose('palming',arms(90,100,104,86,130,100,116,86),arms(90,84,103,58,130,84,117,58),'',6);
 pose('shake',stand,stand,'',1);
 pose('sprint',arms(86,103,104,86,134,101,122,118),arms(86,101,98,118,134,103,116,86),'',.7);
 pose('hiplift',floor,patch(floor,{3:171,5:172,14:84,15:130,16:55,17:187,18:88,19:130,20:59,21:187}),'mat',4);
 pose('reachback',seat,patch(seat,{0:96,2:94,6:58,7:92,8:34,9:70,10:68,11:92}),'seat',5,true);
 pose('wallangel',lean,patch(lean,{1:50,3:72,6:166,7:60,8:171,9:36,10:170,11:70,12:176,13:48}),'wall',4);
 // ---- Planks, Brücken und Bodenübungen (V3) ----
 const fplank=[158,148,140,160,96,172,140,192,166,194,138,192,164,194,62,182,28,192,64,181,30,191];
 pose('fplank',fplank,patch(fplank,{1:146,3:158,5:170}),'mat',5);
 pose('planktap',plank,patch(plank,{10:150,11:150,12:154,13:128}),'mat',2.4,true);
 pose('plankleg',plank,patch(plank,{18:66,19:152,20:28,21:146}),'mat',3,true);
 pose('revplank',[62,114,78,132,128,160,78,163,80,193,80,163,82,193,162,172,196,191,164,171,198,190],[62,110,78,128,128,144,78,160,80,193,80,160,82,193,162,158,196,190,164,157,198,189],'mat',5);
 const bridgeUp=patch(floor,{5:151,14:71,15:139,16:55,18:74,19:139,20:59});
 pose('bridge1',bridgeUp,patch(bridgeUp,{18:62,19:131,20:26,21:112}),'mat',3,true);
 pose('bridgemarch',bridgeUp,patch(bridgeUp,{18:100,19:120,20:76,21:138}),'mat',2.4,true);
 pose('donkey',four,patch(four,{18:40,19:140,20:38,21:98}),'mat',3,true);
 pose('superman',prone,[170,166,148,176,100,187,172,168,196,160,172,168,196,160,64,180,28,172,64,180,28,172],'mat',4);
 const crunchStart=patch(floor,{14:86,15:143,16:55,18:89,19:143,20:58});
 pose('crunch',crunchStart,patch(crunchStart,{0:170,1:158,2:148,3:168,6:160,7:150,8:168,9:160,10:158,11:152,12:166,13:162}),'mat',3);
 for(const k of ['pigeon','bird','bug','leg','clam','sideplank','heelpull','knee','ankle','hipback','single','lizard'])if(poses[k])poses[k].alternate=true;
 const ZONE_OF={neck:0,chin:0,nod:0,turn:0,forehead:0,temple:0,cheek:0,neckcircle:0,jaw:0,eyes:0,palming:0,
  roll:1,shrug:1,scapula:1,angel:1,wallangel:1,hug:1,eagle:1,press:1,band:1,row:1,armcircle:1,exrot:1,reachback:1,
  chest:2,open:2,raise:2,wall:2,wallhold:2,reach:2,sitbreath:2,breath:2,
  triceps:3,prayer:3,curl:3,wrist:3,fingers:3,shake:3,boxing:3,
  cat:4,twist:4,side:4,seatside:4,sitextend:4,tilt:4,sitcat:4,table:4,bird:4,bug:4,plank:4,sideplank:4,dog:4,child:4,cobra:4,sphinx:4,twistlie:4,lie:4,fold:4,
  lunge:5,hinge:5,warrior:5,warrior2:5,pigeon:5,clam:5,abduct:5,lateral:5,hipback:5,sidelunge:5,sumo:5,hiplift:5,happy:5,bridge:5,fplank:4,planktap:4,plankleg:5,revplank:4,bridge1:5,bridgemarch:5,donkey:5,superman:4,crunch:4,sit:5,fourseat:5,
  knee:6,quad:6,wallsit:6,squat:6,chair:6,step:6,ham:6,legsup:6,leg:6,seatedmarch:6,march:6,heelpull:6,
  ankle:7,calf:7,heel:7,single:7,balance:7,walk:7};
 const defaultZone=id=>ZONE_OF[id]??-1;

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
 // ---------- Darstellung (V2): natürlichere Figur, Kamera-Zoom, Hervorhebung ----------
 const C={ink:'#2e2440',skin:'#f1b996',skin2:'#d9a07e',shade:'#c98866',hair:'#3a2640',top:'#f2556f',top2:'#d6405b',pants:'#41419e',pants2:'#2f2f82',shoe:'#fff',lace:'#7c6cf0'};
 const SIDE=new Set(['hinge','sit','squat','chair','fold','cobra','sphinx','happy','legsup','bear','inch','reachback']);
 const FACEUP=new Set(['lie','leg','bridge','twistlie','clam','bug','happy','legsup','hiplift','crunch','bridge1','bridgemarch']);
 const r1=n=>Math.round(n*10)/10;
 const P=p=>r1(p[0])+' '+r1(p[1]);
 const mixp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
 const group=(x,y,angle,inner)=>`<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(angle)})">${inner}</g>`;
 const path=(d,fill,stroke='none',w=0,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
 const oval=(x,y,rx,ry,c,extra='')=>`<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${rx}" ry="${ry}" fill="${c}"${extra}/>`;
 // Verjüngte Gliedmasse mit runden Enden
 function cap(p,q,a,b,fill){
   const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
   const A=[p[0]+nx*a,p[1]+ny*a],B=[q[0]+nx*b,q[1]+ny*b],Cc=[q[0]-nx*b,q[1]-ny*b],D=[p[0]-nx*a,p[1]-ny*a];
   return `<path d="M${P(A)}L${P(B)}A${b} ${b} 0 0 0 ${P(Cc)}L${P(D)}A${a} ${a} 0 0 0 ${P(A)}Z" fill="${fill}"/>`;
 }
 const shine=(p,q,a,b)=>{
   const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
   return `<path d="M${P([p[0]-nx*a*.35,p[1]-ny*a*.35])}L${P([q[0]-nx*b*.35,q[1]-ny*b*.35])}" stroke="#fff" stroke-opacity=".22" stroke-width="${r1((a+b)*.35)}" stroke-linecap="round" fill="none"/>`;
 };
 function applySpecial(id,v,f,cycle,prop){
   if(['reach','raise','steps','jacks'].includes(id)){
     const a=.26+f*(id==='reach'?2.6:id==='raise'?1.28:1.82);
     for(const sign of [-1,1]){
       const i=sign<0?6:10;
       v[i]=110+sign*(14+27*Math.sin(a));v[i+1]=79+27*Math.cos(a);
       v[i+2]=v[i]+sign*27*Math.sin(a+.18*f);v[i+3]=v[i+1]+27*Math.cos(a+.18*f);
     }
   }
   if(id==='side'){v[6]-=30*Math.sin(f*Math.PI);v[8]-=52*Math.sin(f*Math.PI)}
   if(id==='knee'){const a=f*1.47;v[20]=148+62*Math.sin(a);v[21]=131+62*Math.cos(a)}
   if(id==='step'){
     const lift=Math.max(0,(f-.5)*2);
     for(let i=0;i<18;i+=2){v[i]+=34*lift;v[i+1]-=18*lift}
     v[18]=120+32*Math.min(1,f*2);v[19]=157-20*f;
     v[20]=125+25*Math.min(1,f*2);v[21]=193-17*Math.min(1,f*2)-12*Math.max(0,Math.sin(f*2*Math.PI));
   }
   if(id==='walk'){v[16]-=15*f;v[20]-=10*f}
   if(id==='single'){v[18]=143;v[19]=151;v[20]=136;v[21]=173}
   if(prop==='heel')for(let i=1;i<v.length;i+=2)v[i]-=8*f;
   if(id==='roll'){v[6]+=5*Math.sin(Math.PI*cycle*2);v[10]-=5*Math.sin(Math.PI*cycle*2)}
   if(id==='ankle'){v[21]-=4*f}
   if(id==='neckcircle'){const a=cycle*2*Math.PI;v[0]+=8*Math.sin(a);v[1]+=3.5*(1-Math.cos(a))}
   if(id==='armcircle'){const a=cycle*4*Math.PI;for(const k of [8,12]){v[k]+=5*Math.cos(a);v[k+1]+=5*Math.sin(a)}}
   if(id==='shake'){const j=Math.sin(cycle*40*Math.PI);for(const k of [6,8,10,12])v[k]+=(k<9?1:-1)*3*j;v[9]+=2*j;v[13]-=2*j}
   if(id==='sprint'){}
 }
 const GLOW=(zone,v)=>{
   const pt=i=>[v[2*i],v[2*i+1]];
   const head=pt(0),chest=pt(1),hip=pt(2),el=pt(3),hl=pt(4),er=pt(5),hr=pt(6),kl=pt(7),fl=pt(8),kr=pt(9),fr=pt(10);
   switch(zone){
     case 0:return [[...mixp(chest,head,.55),15]];
     case 1:return [[chest[0]-14,chest[1]+2,13],[chest[0]+14,chest[1]+2,13]];
     case 2:return [[chest[0],chest[1]+9,17]];
     case 3:return [[...mixp(el,hl,.5),11],[...mixp(er,hr,.5),11]];
     case 4:return [[...mixp(chest,hip,.5),18]];
     case 5:return [[hip[0],hip[1]+2,16],[...mixp(hip,kl,.25),9],[...mixp(hip,kr,.25),9]];
     case 6:return [[kl[0],kl[1],11],[kr[0],kr[1],11]];
     case 7:return [[fl[0],fl[1]-3,10],[fr[0],fr[1]-3,10]];
     default:return [];
   }
 };
 // Kamera: Ausschnitt um die betroffene Region, nie näher als 3,1-fach
 function target(zone,v){
   const pt=i=>[v[2*i],v[2*i+1]];
   const head=pt(0),chest=pt(1),hip=pt(2),el=pt(3),hl=pt(4),er=pt(5),hr=pt(6),kl=pt(7),fl=pt(8),kr=pt(9),fr=pt(10);
   const sets={0:[[head,chest],62,2.5],1:[[head,chest,el,er],56,2.1],2:[[head,chest,el,er,mixp(chest,hip,.5)],54,2.0],3:[[head,chest,el,hl,er,hr],40,2.0],
     4:[[head,chest,hip],56,1.8],5:[[head,chest,hip,kl,kr],46,1.9],6:[[hip,kl,fl,kr,fr],48,1.9],7:[[hip,kl,fl,kr,fr],34,2.2]};
   const set=sets[zone];
   if(!set)return {s:1,cx:110,cy:106};
   const xs=set[0].map(p=>p[0]),ys=set[0].map(p=>p[1]);
   const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
   const s=Math.max(1,Math.min(set[2],220/(x1-x0+set[1]*1.3),212/(y1-y0+set[1])));
   return {s,cx:(x0+x1)/2,cy:(y0+y1)/2};
 }
 function props(prop){
   let a='';
   if(prop==='seat')a+=path('M62 88Q62 84 66 84H68Q71 84 71 88V139H126Q131 139 131 143Q131 147 126 147H62Z','#7aa6cf')+path('M72 147L68 195M121 147L125 195','none','#5b86b0',6)+path('M64 90V137','none','#fff',1.6,' opacity=".35"');
   if(prop==='step')a+=path('M138 184H181V199H138Z','#639fc3')+path('M138 184H181','none','#9bc8e4',2);
   if(prop==='table')a+=path('M168 130H216Q218 130 218 132V136H168Z','#8bb4d6')+path('M178 136V196M208 136V196','none','#5b90b3',6);
   if(prop==='wall'||prop==='backwall'){const x=prop==='wall'?189:66;a+=path(`M${x-3} 20H${x+3}V198H${x-3}Z`,'#a9c8e8')+path(`M${x} 24V196`,'none','#fff',1.4,' opacity=".5"');}
   if(prop==='mat')a+=`<rect x="10" y="195" width="200" height="7" rx="3.5" fill="#8f78ef"/><rect x="10" y="195" width="200" height="2.6" rx="1.3" fill="#fff" opacity=".28"/>`;
   return a;
 }
 // Gesicht (frontal oder Profil)
 function face(profile,flip,look,mouth){
   if(profile){
     return `<g transform="scale(${flip} 1)">`+oval(0,-1,10.6,12.6,C.skin)+oval(-3.6,1.2,2.2,3,C.skin2)+path('M10 -3Q15.5 2.5 10.6 5','none',C.skin2,1.4)+
       oval(5.6+look,-1.6,1.15,1.7,C.ink)+path('M3 -5.2Q6 -6.6 8.8 -5','none',C.ink,1.1)+path('M5 8.2Q7.4 '+(9.6+mouth)+' 9 8','none','#b5524a',1.4)+oval(4.4,4.2,2.2,1.4,'#f08a7a',' opacity=".45"')+
       path('M10 -7Q9 -17 -2 -17.5Q-14 -16.5 -13.2 -3Q-12.6 7 -8.6 11Q-9.2 2.5 -4.6 -2.4Q4 -5 10 -7Z',C.hair)+oval(-11,-13.5,5.4,5.4,C.hair)+`</g>`;
   }
   return oval(0,-1,11,13,C.skin)+oval(-11,1,2,3,C.skin2)+oval(11,1,2,3,C.skin2)+
     oval(-4.4+look,-1,1.3,1.8,C.ink)+oval(4.4+look,-1,1.3,1.8,C.ink)+path('M-7.4 -4.6Q-4.6 -6.2 -2 -4.8M2 -4.8Q4.6 -6.2 7.4 -4.6','none',C.ink,1.1)+
     path('M0 1.2Q1.7 4.2 0 4.8','none',C.skin2,1.3)+(mouth>.8?oval(0,8.4,2.3,mouth*.5,'#8a2d3b'):path('M-3.2 7.6Q0 9.8 3.2 7.6','none','#b5524a',1.4))+oval(-6.8,4.2,2.2,1.4,'#f08a7a',' opacity=".45"')+oval(6.8,4.2,2.2,1.4,'#f08a7a',' opacity=".45"')+
     path('M-12.4 -2Q-14.6 -16.5 0 -17.4Q14.6 -16.5 12.4 -2Q9.4 -9.6 2 -11.2Q-6.6 -10 -12.4 -2Z',C.hair)+oval(-8,-17.6,5.2,5.2,C.hair);
 }
 function figure(id,v,prop,f,cycle,opts){
   const pt=i=>[v[2*i],v[2*i+1]];
   const head=pt(0),chest=pt(1),hip=pt(2),el=pt(3),hl=pt(4),er=pt(5),hr=pt(6),kl=pt(7),fl=pt(8),kr=pt(9),fr=pt(10);
   const ang=Math.atan2(chest[0]-hip[0],hip[1]-chest[1]);
   const angle=ang*180/Math.PI;
   const faceAngle=Math.atan2(head[0]-chest[0],chest[1]-head[1])*180/Math.PI;
   const side=['seat','wall','mat','table','backwall'].includes(prop)||SIDE.has(id);
   const shoulder=sign=>[chest[0]+(side?3:14)*Math.cos(ang)*sign,chest[1]+(side?3:14)*Math.sin(ang)*sign];
   const hipJ=sign=>[hip[0]+(side?2:6)*sign,hip[1]];
   const leg=(k,foot,sign,main)=>{
     const p=hipJ(sign),c1=main?C.pants:C.pants2;
     const rot=prop==='mat'?(foot[0]>k[0]?0:64):prop==='heel'?30*f:id==='ankle'&&sign===1?-45*f:id==='knee'&&sign===1?-62*f:0;
     const flip=side?1:sign;
     return cap(p,k,8.4,6.4,c1)+cap(k,foot,6.2,4.2,c1)+(main?shine(p,k,8.4,6.4)+shine(k,foot,6.2,4.2):'')+
       group(foot[0],foot[1],rot,`<g transform="scale(${flip} 1)">`+path('M-6.5 -5.5L5 -5.5Q6.6 0 13.5 1.4Q18.5 3.6 16.4 7.4H-6.5Z',C.shoe,'#4a3f78',1.1)+path('M-6.5 4.4H16.6V7.6H-6.5Z','#d9d4f3')+path('M-2 -2.6Q3 -1 8 1.2','none',C.lace,1.8)+'</g>');
   };
   const arm=(e,h,sign,main)=>{
     const s=shoulder(sign),skin=main?C.skin:C.skin2,sl=main?C.top:C.top2,m=mixp(s,e,.5);
     const fa=Math.atan2(h[1]-e[1],h[0]-e[0])*180/Math.PI-90;
     return cap(s,e,5.6,4.5,skin)+cap(e,h,4.4,3.3,skin)+cap(s,m,6.2,5.5,sl)+(main?shine(e,h,4.4,3.3):'')+
       group(h[0],h[1],fa,oval(0,3.4,3.5,4.9,skin)+oval(-3.1,1.4,1.5,2.9,skin,' transform="rotate(-18 -3.1 1.4)"'));
   };
   let art='';
   // Schatten
   art+=oval(110,200,78,5,'#52359b',' opacity=".13"');
   art+=props(prop);
   if(FACEUP.has(id)&&prop==='mat')art+='<rect x="'+r1(head[0]-12)+'" y="186" width="36" height="11" rx="5.5" fill="#f3efff" stroke="#d2c8f6" stroke-width="1"/>';
   const length=Math.hypot(hip[0]-chest[0],hip[1]-chest[1])/44;
   const sx=side?.66:1;
   const torso=group(chest[0],chest[1],angle,`<g transform="scale(${sx} ${r1(length)})">`+
     path('M-6.5 -8Q0 -4 6.5 -8L8 2H-8Z',C.skin)+
     path('M-15 -3Q-9 -8.4 0 -7.6Q9 -8.4 15 -3Q19.4 4 16.4 14L12.6 31Q0 34.4 -12.6 31L-16.4 14Q-19.4 4 -15 -3Z',C.top)+
     path('M-6.4 -7.4Q0 3.6 6.4 -7.4Q0 -4.6 -6.4 -7.4Z',C.skin)+path('M-15 -3Q-19.4 4 -16.4 14L-12.6 31L-8 31Q-12 14 -9 -4Z',C.top2,'none',0,' opacity=".55"')+
     path('M-12.4 29Q0 33 12.4 29L14.4 40Q8 51 0 46Q-8 51 -14.4 40Z',C.pants)+path('M-12.4 29Q0 33 12.4 29','none','#2a2a70',1.4)+`</g>`);
   const profile=side;
   const flip=FACEUP.has(id)?-1:1;
   const headG=group(head[0],head[1]-1,Math.max(-48,Math.min(110,faceAngle*(FACEUP.has(id)?1:.8))),face(profile,flip,opts.look||0,opts.mouth||0));
   art+=leg(kl,fl,-1,false)+arm(el,hl,-1,false)+leg(kr,fr,1,true)+cap(chest,mixp(chest,head,.8),4.6,4.4,C.skin2)+torso+headG+arm(er,hr,1,true);
   if(id==='cat')art+=path('M86 119 Q111 '+(121-f*32)+' 138 117 L137 130 L86 130Z',C.top,'none',0,' opacity=".9"');
   if(prop==='band')art+=path('M'+P(hl)+'L'+P(hr),'none','#16a69e',3);
   return art;
 }
 const DEFS='<defs><radialGradient id="cg"><stop offset="0" stop-color="#ff2d6f" stop-opacity=".62"/><stop offset=".55" stop-color="#ff6a4d" stop-opacity=".28"/><stop offset="1" stop-color="#ff8a4d" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="bgw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf9ff"/><stop offset="1" stop-color="#e9e2ff"/></linearGradient>'+
   '<linearGradient id="bgf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd3fb"/><stop offset="1" stop-color="#cbbff3"/></linearGradient>'+
   '<clipPath id="inclip"><rect width="68" height="66" rx="9"/></clipPath></defs>';
 const BG='<rect width="220" height="212" fill="url(#bgw)"/><rect x="18" y="26" width="46" height="58" rx="5" fill="#fff" opacity=".55"/><path d="M41 26V84M18 55H64" stroke="#e1d9fa" stroke-width="2"/><rect y="196" width="220" height="16" fill="url(#bgf)"/><path d="M0 196H220" stroke="#b9acee" stroke-width="1.2"/>';
 function scene(id,t,zone,forceMirror){
   const rig=poses[id]||poses.breath;
   const {start,end,prop,seconds,alternate}=rig;
   const cycle=t/seconds,f=(1-Math.cos(2*Math.PI*cycle))*.5;
   const v=start.map((n,i)=>n+(end[i]-n)*f);
   applySpecial(id,v,f,cycle,prop);
   const opts={};
   if(id==='jaw')opts.mouth=3.4*f;
   if(id==='eyes')opts.look=2.2*Math.sin(cycle*2*Math.PI);
   const mirror=forceMirror!==undefined?forceMirror:(alternate&&Math.floor(cycle)%2===1);
   const z=zone==null||zone<0?defaultZone(id):zone;
   const tg=target(z,v);
   const glow=GLOW(z,v).map(([x,y,r])=>`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r*(1.3+.4*f))}" fill="url(#cg)" opacity="${r1(.8+.2*f)}"/>`).join('');
   return {art:figure(id,v,prop,f,cycle,opts),glow,mirror,tg,hasZone:z>=0&&tg.s>1.05};
 }
 const flipG=(m,inner)=>m?`<g transform="translate(220 0) scale(-1 1)">${inner}</g>`:inner;
 const twoSided=id=>{const r=poses[id];return !!(r&&r.alternate&&r.seconds>=3)};
 const badgeSvg=(text,flash)=>`<g><rect x="150" y="8" width="62" height="19" rx="9.5" fill="#6d4df2"/><text x="181" y="21" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">${text}</text></g>`+(flash?'<g><rect x="40" y="90" width="140" height="32" rx="16" fill="#ff2d6f" opacity=".94"/><text x="110" y="111" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">Seite wechseln ⇄</text></g>':'');
 function assemble(sc,cam,badge=''){
   const cx=sc.mirror?220-cam.cx:cam.cx,s=cam.s;
   const ccx=Math.min(220-110/s,Math.max(110/s,cx)),ccy=Math.min(212-106/s,Math.max(106/s,cam.cy));
   let out=BG+`<g transform="translate(${r1(110-s*ccx)} ${r1(106-s*ccy)}) scale(${r1(s*100)/100})">`+flipG(sc.mirror,sc.art+sc.glow)+'</g>';
   if(s>1.3){
     const wx=(ccx-110/s)*.3,wy=(ccy-106/s)*.3,ww=220/s*.3,wh=212/s*.3;
     out+=`<g transform="translate(7 7)"><g clip-path="url(#inclip)"><rect width="68" height="66" fill="#fff" opacity=".92"/><g transform="scale(.3)">${BG}${flipG(sc.mirror,sc.art)}</g></g>`+
       `<rect x="${r1(wx)}" y="${r1(wy)}" width="${r1(ww)}" height="${r1(wh)}" rx="2" fill="none" stroke="#ff2d6f" stroke-width="1.4"/><rect width="68" height="66" rx="9" fill="none" stroke="#9a8ce0" stroke-width="1.2"/></g>`;
   }
   return out+badge;
 }
 const wrap=inner=>`<svg viewBox="0 0 220 212" width="100%" height="100%" aria-hidden="true">${DEFS}${inner}</svg>`;
 let frame,paused=false;
 function play(el,id,opts={}){
   cancelAnimationFrame(frame);
   let prev=0,t=1,cam=null,lastMirror=null;
   const prog=typeof opts.progress==='function'?opts.progress:null,two=twoSided(id);
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
   el.innerHTML=wrap('<g id="cv"></g>');
   const cv=el.querySelector('#cv');
   function update(now){
     if(!prev||now-prev>40){
       if(!paused||!prev){
         if(prev)t+=Math.min(100,now-prev)/1000;
         const p=prog&&two?Math.max(0,Math.min(1,prog())):null;
         const sc=scene(id,t,opts.zone,p===null?undefined:p>=.5);
         if(!cam||reduced)cam={...sc.tg};
         else{
           const k=.1;
           cam.s+=(sc.tg.s-cam.s)*k;
           if(lastMirror!==null&&lastMirror!==sc.mirror)cam.cx=sc.tg.cx;else cam.cx+=(sc.tg.cx-cam.cx)*k;
           cam.cy+=(sc.tg.cy-cam.cy)*k;
         }
         lastMirror=sc.mirror;
         const badge=!two?'':p===null?badgeSvg('⇄ Beide Seiten',false):badgeSvg(p<.5?'Seite 1 von 2':'Seite 2 von 2',p>=.5&&(p-.5)*(opts.span||40)<1.8);
         cv.innerHTML=assemble(sc,cam,badge);
       }
       prev=now;
     }
     if(!reduced)frame=requestAnimationFrame(update);
   }
   update(performance.now());
 }
 // Einzelbild für Tests und Vorschau
 const still=(id,t=1,zone)=>{const sc=scene(id,t,zone);return wrap(assemble(sc,sc.tg))};
 return {twoSided,info:id=>poses[id],hasPose:id=>Object.hasOwn(poses,id),poseIds:()=>Object.keys(poses),bindPresets,getPose,defaultZone,still,play,stop(){cancelAnimationFrame(frame)},pause(v){paused=v}};
})();
