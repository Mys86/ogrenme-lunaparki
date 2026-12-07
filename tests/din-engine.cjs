const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({structuredClone});
vm.runInContext(fs.readFileSync(root+'/din-kulturu/content.js','utf8')+fs.readFileSync(root+'/din-kulturu/engine.js','utf8')+';globalThis.api={UNITS,LESSONS,MISSIONS,initial,reduce,evaluate,stars,validState,shuffled,seeded};',ctx);
const {UNITS,LESSONS,MISSIONS,initial,reduce,evaluate,stars,validState,shuffled,seeded}=ctx.api;
assert.equal(UNITS.length,5);assert.equal(LESSONS.length,20);assert.equal(MISSIONS.length,30);
for(let u=0;u<5;u++)assert.equal(MISSIONS.filter(m=>m.u===u).length,6);
for(const l of LESSONS){assert(l.paras.length>=3);assert(MISSIONS.some(m=>m.lessonId===l.id),l.id);}
let runs=0;
for(const m of MISSIONS)for(let tier=0;tier<3;tier++)for(let seed=0;seed<32;seed++){
 let s=initial(m,tier,seed);assert(validState(s,m));assert(!evaluate(m,s).ok);const frozen=JSON.stringify(s);
 const act=a=>{s=reduce(m,s,a);assert(validState(s,m));};
 act({type:'tab',value:'play'});assert.equal(frozen,JSON.stringify(initial(m,tier,seed)));
 assert.equal(new Set(shuffled(m.items.map((_,i)=>i),seeded(seed))).size,m.items.length);
 if(['match','classify'].includes(m.kind))m.items.forEach((v,i)=>{act({type:'pick',i});act({type:'place',target:v[1]});});
 else if(m.kind==='select')m.items.forEach((v,i)=>{if(v[1])act({type:'toggle',i});});
 else if(m.kind==='order'){act({type:'append',i:0});act({type:'undo'});assert.equal(s.order.length,0);m.items.forEach((v,i)=>act({type:'append',i}));}
 else if(m.kind==='story')m.items.forEach(v=>{act({type:'story',i:(v.c+1)%v.a.length});assert(!s.storyReady);act({type:'story',i:v.c});act({type:'next-story'});});
 if(m.kind!=='story')act({type:'check'});
 assert(s.puzzleDone);if(tier===2){assert(!s.success);act({type:'reason',i:1-m.reason[2]});assert(!s.success);act({type:'reason',i:m.reason[2]});}
 assert(s.success);assert(stars(s)>=1&&stars(s)<=3);act({type:'tab',value:'learn'});assert.equal(s.tab,'learn');runs++;
}
assert(!validState({},MISSIONS[0]));assert(!validState({...initial(MISSIONS[0],1,1),order:[500]},MISSIONS[0]));
console.log(`PASS: ${runs} complete mission/level/seed runs; coverage, incorrect answers, undo, completion tabs, save validation.`);
