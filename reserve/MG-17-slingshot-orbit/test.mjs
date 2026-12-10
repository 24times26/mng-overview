import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const block=source.split('/* PHYSICS-START */')[1].split('/* PHYSICS-END */')[0];
const sandbox=vm.createContext({structuredClone});
vm.runInContext(block+';globalThis.physics={LEVELS,simulate,stepProbe,STEP}',sandbox);
const {LEVELS,simulate,stepProbe,STEP}=sandbox.physics;
assert.equal(LEVELS.length,30);

for(const [index,level] of LEVELS.entries()){
  let solution;
  for(let angle=0;angle<360&&!solution;angle+=2){
    for(let power=10;power<=100;power+=5){
      const radians=angle*Math.PI/180,speed=110+5*power;
      const velocity=[speed*Math.cos(radians),speed*Math.sin(radians)];
      const guess=simulate(level,0,...level.sling,...velocity,12);
      if(guess.result==='win'){solution={velocity,guess};break;}
    }
  }
  assert.ok(solution,'Mission '+(index+1)+' is solvable');
  assert.ok(solution.guess.points.length>2,'preview contains a trajectory');
  const state={x:level.sling[0],y:level.sling[1],vx:solution.velocity[0],vy:solution.velocity[1]};
  let result;
  for(let i=0;i<12/STEP&&!result;i++)result=stepProbe(level,i*STEP,state,STEP);
  assert.equal(result,'win','same fixed steps as the preview');
  console.log('Mission '+(index+1)+': OK');
}
