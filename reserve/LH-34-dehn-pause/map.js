const BodyMap=(()=>{
 const outline='M60 4 C44 4 45 23 53 32 L52 39 Q49 42 36 45 Q25 47 23 63 L17 93 Q12 99 10 119 L5 137 Q2 153 7 153 Q10 154 14 137 L19 127 L29 101 L37 76 Q43 98 37 114 Q28 130 36 161 L40 190 Q36 204 42 224 L46 246 Q36 256 40 260 L54 260 Q57 257 53 247 L54 220 Q57 207 54 189 L59 144 Q60 140 61 144 L66 189 Q63 207 66 220 L67 247 Q63 257 66 260 L80 260 Q84 256 74 246 L78 224 Q84 204 80 190 L84 161 Q92 130 83 114 Q77 98 83 76 L91 101 L101 127 L106 137 Q110 154 113 153 Q118 153 115 137 L110 119 Q108 99 103 93 L97 63 Q95 47 84 45 Q71 42 68 39 L67 32 C75 23 76 4 60 4Z';
 const front='M35 53Q53 53 60 60Q67 53 85 53 M38 70Q52 80 60 72Q68 80 82 70 M60 79V109 M39 116L60 136L81 116 M46 149L48 178M74 149L72 178 M42 187Q47 195 53 187M67 187Q73 195 78 187 M48 201L50 234 M72 201L70 234';
 const back='M60 36V117 M38 54Q59 60 53 79Q39 70 38 54 M82 54Q61 60 67 79Q81 70 82 54 M42 84L60 110L78 84 M36 133Q50 143 60 132Q70 143 84 133 M43 146L49 181 M77 146L71 181 M42 205Q46 223 52 220M78 205Q74 223 68 220';
 const anchors=[[60,31,0],[33,53,1],[60,63,2],[23,92,3],[13,130,3],[60,95,4],[49,126,5],[46,154,5],[47,187,6],[47,216,7],[49,247,7]];
 function measure(x,y,rear){
   const dist=Array(8).fill(2);
   for(const [ax,ay,zone] of anchors){
     const z=rear&&zone===2?4:zone;
     dist[z]=Math.min(dist[z],Math.hypot(Math.min(x,120-x)-ax,(y-ay)*.8)/65);
   }
   const n=dist.indexOf(Math.min(...dist));
   const name=rear&&n===4?(y<78?'Oberer Rücken':'Unterer Rücken'):!rear&&n===4?'Rumpf':Training.zones[n];
   return {dist,name};
 }
 function init(el,rear){
   el.innerHTML=`<svg viewBox="0 0 120 264" width="100%" height="100%" aria-hidden="true">
     <defs><linearGradient id="skin" x2="1" y2="0"><stop stop-color="#998ce5"/><stop offset=".5" stop-color="#c9bff9"/><stop offset="1" stop-color="#8879de"/></linearGradient>
     <clipPath id="body"><path d="${outline}"/></clipPath>
     <radialGradient id="spot"><stop stop-color="#ff336f"/><stop offset="1" stop-color="#ff6b68" stop-opacity="0"/></radialGradient></defs>
     <path d="${outline}" fill="url(#skin)" stroke="#8f80d4" stroke-width="1.3"/>
     <path d="${rear?back:front} M33 60L25 92 M87 60L95 92 M21 102L12 129 M99 102L108 129" fill="none" stroke="#7565c3" opacity=".6" stroke-linecap="round"/>
     <g clip-path="url(#body)"><circle id="hot" r="35" fill="url(#spot)"/></g>
     <g id="pin"><circle r="13" fill="#ff346a" fill-opacity=".18" stroke="white"/><circle r="6" fill="#ff346a" stroke="white" stroke-width="2"/></g></svg>`;
 }
 function paint(el,pt){
   const pin=el.querySelector('#pin'),hot=el.querySelector('#hot');
   for(const item of [pin,hot]){
     item.style.display=pt?'':'none';
     if(pt)item.setAttribute('transform',`translate(${pt.x} ${pt.y})`);
   }
 }
 // Project touches in empty space onto the nearest point of the body.
 function clamp(el,x,y){
   const shape=el.querySelector('svg>path');
   if(shape.isPointInFill(new DOMPoint(x,y))) return {x,y};
   let best=Infinity,point;
   const len=shape.getTotalLength();
   for(let i=0;i<len;i+=1.5){
     const p=shape.getPointAtLength(i),d=(p.x-x)**2+(p.y-y)**2;
     if(d<best){best=d;point={x:p.x,y:p.y}}
   }
   return point;
 }
 return {init,paint,measure,clamp};
})();
