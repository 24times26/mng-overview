// Run with Node without installing dependencies.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const context = vm.createContext({});
for (const file of ['programs.js','catalogue.js','training.js','coach.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),context);
}
const {Training,Coach,WORKBOOK_PROGRAMS} = vm.runInContext('({Training,Coach,WORKBOOK_PROGRAMS})',context);
for(const minutes of [3,7,12]) for(let angle=0;angle<360;angle++) for(const power of [0,30,65,100]){
  const plan = Training.makePlan({angle,minutes,power});
  assert.equal(plan.exs.length,minutes);
  assert.equal(plan.exs.reduce((t,e)=>t+e.sec+plan.pause,0),minutes*60);
  assert.equal(new Set(plan.exs.map(e=>e.id)).size,minutes);
}
const items=WORKBOOK_PROGRAMS.flatMap(p=>Object.values(p.sessions).flatMap(s=>s.items));
assert.equal(items.length,84);
for(const item of items) assert.ok(Coach.getPose(item),item.name);
const log={101:3,102:7,103:4,104:4};
for(const [today,level,streak] of [[104,5,4],[105,5,4],[106,5,0],[111,4,0],[118,3,0],[200,1,0]]){
  const s=Training.stats(log,today);
  assert.equal(s.level,level);
  assert.equal(s.streak,streak);
  assert.equal(s.xp,180);
  assert.equal(s.best,4);
}
console.log('4320 plans, 84 pose mappings and progression passed.');
for(const [m,column] of Training.cells.entries())for(const [z,items] of column.entries()){
  assert.ok(items.length>=24&&items.length<=36,m+'-'+z+': '+items.length);
  for(const e of items)assert.ok(Coach.hasPose(e.pose),e.name);
  assert.equal(new Set(items.map(e=>e.id)).size,items.length);
  assert.equal(new Set(items.map(e=>e.name)).size,items.length);
  const point={dist:Training.zones.map((_,i)=>i===z?0:1)};
  for(const radius of [0,.1,.5,.9,1])for(let seed=0;seed<50;seed++){
    const plan=Training.makePlan({angle:m*72+(seed%2)*33,radius,minutes:12,power:55,point,seed});
    assert.equal(new Set(plan.exs.map(e=>e.id)).size,12);
    assert.equal(new Set(plan.exs.map(e=>e.name)).size,12);
    if(radius===1&&seed%2===0)assert.ok(plan.exs.every(e=>items.some(x=>x.id===e.id)));
  }
}
const all=[...Training.movements.values()];
assert.ok(all.length>=296,'mindestens doppelt so viele Bewegungen wie vorher (148)');
assert.equal(new Set(all.map(e=>e.name)).size,all.length,'Namen eindeutig');
for(const e of all){assert.ok(Coach.hasPose(e.pose),e.id);assert.ok(Number.isInteger(e.zone)&&e.zone>=0&&e.zone<8,e.id+' ohne Region');assert.ok(e.note&&e.note.length>20,e.id+' ohne Anleitung');}
for(const id of Coach.poseIds()){const svg=Coach.still(id,1.3);assert.ok(svg.includes('<svg')&&!svg.includes('NaN'),id+' Darstellung');for(const z of [0,1,2,3,4,5,6,7]){assert.ok(!Coach.still(id,2.1,z).includes('NaN'),id+' Zone '+z)}}
const planZ=Training.makePlan({angle:0,radius:1,minutes:7,power:50,point:{dist:[1,0,1,1,1,1,1,1]},seed:3});
assert.ok(planZ.exs.every(e=>e.zone===1),'Regions-Plan trägt die Region');
console.log(all.length+' Bewegungen, 40 Zellen à 24–36, alle Posen und Kamerazonen gültig');
console.log('40 cells and 10000 full-length selections passed');
