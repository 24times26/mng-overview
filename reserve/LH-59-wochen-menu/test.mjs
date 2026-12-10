import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const source=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const block=source.split('  const ING =')[1].split('  state=load();')[0];
const sandbox=vm.createContext({structuredClone,crypto:globalThis.crypto,localStorage:{getItem:()=>null}});
vm.runInContext('const ING ='+block+';state=load();globalThis.test={D,ING,ingredients,variants,valid,isVeg,autoPlan,normalize,getState:()=>state,setState:s=>{state=s}};',sandbox);
const w=sandbox.test;
assert.equal(w.D.length,108);
assert.equal(new Set(w.D.map(d=>d[0])).size,108);
const animal=['hx','sw','rb','la','th','sh','sc','ba','duck','lamb','clams','mstock','brd2'];
for(const dish of w.D)for(const variant of w.variants(dish)){
  for(let slot=0;slot<3;slot++)if(w.valid(dish,variant,slot,{diet:'veg',excl:[]})){
    assert.ok(!w.ingredients(dish,variant).some(x=>animal.includes(x.id)),dish[1]+' '+variant);
  }
}
const s=w.getState();
s.diet='veg';s.excl=['Lachs'];s.home.time=180;
let proposal=w.autoPlan(s);
assert.equal(proposal.plan.filter(Boolean).length,21);
assert.ok(proposal.plan.every((entry,i)=>w.valid(w.D.find(d=>d[0]===entry[0]),entry[1],i,s)));
s.excl=['unbekannte Zutat'];
assert.equal(w.autoPlan(s).plan.filter(Boolean).length,0);
s.excl=[];s.plan[2]=['d02',''];s.locked[2]=true;
proposal=w.autoPlan(s);
assert.notEqual(proposal.plan[2]?.[0],'d02');
assert.equal(s.plan[2][0],'d02','proposal does not mutate accepted plan');
const raw=structuredClone(s);
raw.ingredients={ctest:'Testzutat'};
raw.custom=[['cmeal','Testgericht','Eigen','🍽️','bld',0,0,0,0,0,1,[['ctest',100,'g']]]];
raw.plan[0]=['cmeal',''];raw.locked[0]=true;
const restored=w.normalize(raw);w.setState(restored);
proposal=w.autoPlan(restored);
assert.equal(proposal.plan[0][0],'cmeal');
assert.equal(w.ING.ctest,'Testzutat');
assert.equal(restored.custom.length,1);
console.log('Katalog, vegetarische Varianten, Ausschlüsse, Sperren und eigene Rezepte: OK');
