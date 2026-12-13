import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const block=source.split('/* PHYSICS-START */')[1].split('/* PHYSICS-END */')[0];
const sandbox=vm.createContext({structuredClone});
vm.runInContext(block+';globalThis.physics={LEVELS,simulate,stepProbe,launchSpeed,STEP}',sandbox);
const {LEVELS,simulate,stepProbe,launchSpeed,STEP}=sandbox.physics;
assert.equal(LEVELS.length,30);

for(const [index,level] of LEVELS.entries()){
  let solution;
  const orbital=level.target?.type==='orbit';
  const center=level.planets[0], radial=Math.atan2(level.sling[1]-center.y,level.sling[0]-center.x)*180/Math.PI;
  const angles=orbital?[-90,90].flatMap(d=>Array.from({length:15},(_,i)=>radial+d-14+i*2)):Array.from({length:180},(_,i)=>i*2);
  for(const angle of angles){
    if(solution)break;
    for(let power=orbital?25:10;power<=(orbital?75:100);power+=orbital?1:5){
      const radians=angle*Math.PI/180,speed=launchSpeed(level,power/100);
      const velocity=[speed*Math.cos(radians),speed*Math.sin(radians)];
      const guess=simulate(level,0,...level.sling,...velocity,12);
      if(guess.result==='win'){solution={velocity,guess};break;}
    }
  }
  assert.ok(solution,'Mission '+(index+1)+' is solvable');
  assert.ok(solution.guess.points.length>2,'simulation contains a trajectory');
  for(const p of level.planets){const o=p.orbit,x=o?o.cx+Math.cos(o.a0)*o.r:p.x,y=o?o.cy+Math.sin(o.a0)*o.r:p.y;
    assert.ok(Math.hypot(x-level.sling[0],y-level.sling[1])>p.r+8,'sling outside planet');}
  const state={x:level.sling[0],y:level.sling[1],vx:solution.velocity[0],vy:solution.velocity[1]};
  let result;
  for(let i=0;i<12/STEP&&!result;i++)result=stepProbe(level,i*STEP,state,STEP);
  assert.equal(result,'win','same fixed steps as the simulation');
  if(orbital)assert.ok(Math.abs(state.orbitTravel)>=2*Math.PI,'full orbit required');
  console.log('Mission '+(index+1)+': OK');
}
