// Run with Node without installing dependencies.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const context = vm.createContext({});
for (const file of ['programs.js','training.js','coach.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),context);
}
const {Training,Coach,WORKBOOK_PROGRAMS} = vm.runInContext('({Training,Coach,WORKBOOK_PROGRAMS})',context);
for(const minutes of [3,7,12]) for(let angle=0;angle<360;angle++) for(const power of [0,30,65,100]){
  const plan = Training.makePlan({angle,minutes,power});
  assert.equal(plan.exs.length,minutes);
  assert.equal(plan.exs.reduce((t,e)=>t+e.sec+plan.pause,0),minutes*60);
  plan.exs.forEach((e,i)=>assert.notEqual(e.pose,plan.exs[i-1]?.pose));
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
