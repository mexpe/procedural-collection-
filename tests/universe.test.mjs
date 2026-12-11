import {test} from 'node:test';import assert from 'node:assert/strict';import {sector,mineral} from '../src/universe.mjs?v=043';
test('determinismo',()=>assert.deepEqual(sector('orion',1,2,3),sector('orion',1,2,3)));
test('coordinate distinte',()=>assert.notEqual(sector('orion',1,2,3).dna,sector('orion',1,2,4).dna));
test('radiazioni influenzano energia',()=>assert.ok(mineral('a',{gravity:0,dust:0,radiation:100}).energy>mineral('a',{gravity:0,dust:0,radiation:0}).energy));
test('coordinate non valide',()=>assert.throws(()=>sector('a',1.2,0,0)));
test('gerarchia e gravità',()=>{let deposits=0;for(let x=0;x<100;x++){const s=sector('a',x,0,0);assert.equal(s.env.gravity,undefined);const ids=new Set();function visit(o,parent){assert.ok(!ids.has(o.id));ids.add(o.id);if(o.physics)assert.ok(o.physics.gravity>0);if(o.material){assert.ok(parent);assert.equal(o.material.origin.hostId,parent.id);assert.ok(o.quantity>0);deposits++;}for(const c of o.children)visit(c,o);}for(const o of s.objects)visit(o,null);}assert.ok(deposits>0);});
 test('geografia deterministica e posizioni finite',()=>{for(let x=0;x<100;x++){const s=sector('geo',x,0,0);function visit(o){if(!o.material)assert.ok(o.position?.length===3&&o.position.every(Number.isFinite));if(o.orbit)assert.ok(o.orbit.periodDays>0);for(const c of o.children)visit(c);}s.objects.forEach(visit);}});

import {createMaterial,ELEMENTS} from '../src/materials.mjs?v=043';
test('composizione e determinismo',()=>{for(const kind of ['mineral','gas','alloy','electronic','refined']){const c={radiation:80,temperature:300,gravity:1,dust:10};const m=createMaterial('test',c,kind);assert.deepEqual(m,createMaterial('test',c,kind));assert.equal(m.composition.reduce((a,v)=>a+v.percent,0),100);assert.ok(m.composition.every(v=>ELEMENTS[v.symbol]));assert.ok(m.density>0);if(kind==='gas')assert.equal(m.hardness,0);}});

import {AXES,eligible,FAMILIES} from '../src/environment.mjs?v=043';
test('ambiente e compatibilità gerarchica',()=>{let count=0;for(let x=0;x<300;x++){const s=sector('env',x,0,0);function visit(o,chain){if(o.env)for(const k of AXES){assert.ok(o.env[k]>=0&&o.env[k]<=100);assert.ok(Math.abs(o.env[k]-chain.at(-1)[k])<=15);}if(o.material?.kind==='mineral'){const f=FAMILIES.find(f=>f.name===o.material.family);assert.ok(eligible(chain.at(-1),chain.slice(0,-1)).includes(f));assert.ok(o.material.hardness>=f.hardness[0]&&o.material.hardness<=f.hardness[1]);count++;}o.children.forEach(c=>visit(c,o.env?[...chain,o.env]:chain));}s.objects.forEach(o=>visit(o,[s.env]));}assert.ok(count>0);});

test('strutture e materiali senza ambiente proprio',()=>{let count=0;for(let x=0;x<200;x++){const s=sector('structures',x,0,0);function visit(o){if(['Stazione spaziale','Relitto','Anomalia energetica','Materiale recuperabile','Giacimento','Riserva di gas'].includes(o.type)){assert.equal(o.env,undefined);count++;}if(o.material?.origin.formation==='industriale')assert.ok(o.material.composition.length);o.children.forEach(visit);}s.objects.forEach(visit);}assert.ok(count>0);});

test('regressione stazione orion -44 303 -242',()=>{const s=sector('orion',-44,303,-242);const station=s.objects.find(o=>o.type==='Stazione spaziale');if(station)assert.equal(station.env,undefined);});

test('contesti storici coerenti e settori vuoti',()=>{let empty=0,events=0;for(let x=0;x<300;x++){const s=sector('history',x,0,0);if(!s.objects.length)empty++;for(const e of s.events){events++;assert.ok(e.objectIds.length>=3);for(const id of e.objectIds){const o=s.objects.find(o=>o.id===id);assert.ok(o&&o.eventId===e.id&&o.clue);assert.equal(o.env,undefined);}}}assert.ok(empty>0&&events>0);});

import {starterShip,entitySVG,STARTER} from '../src/entities.mjs?v=043';
test('parità iniziale e diversità estetica',()=>{const a=starterShip('a'),b=starterShip('b');assert.deepEqual(a.stats,STARTER);assert.deepEqual(a.stats,b.stats);assert.equal(a.functionalDNA,b.functionalDNA);assert.notEqual(a.aestheticDNA,b.aestheticDNA);assert.notEqual(entitySVG(a),entitySVG(b));assert.deepEqual(a,starterShip('a'));});
test('entità artificiali indipendenti dall ambiente',()=>{let n=0;for(let x=0;x<100;x++)for(const o of sector('entity',x,0,0).objects){if(o.entity){assert.equal(o.env,undefined);assert.ok(o.entity.modules.length);assert.ok(o.entity.modules.every(m=>m.material.composition.length));n++;}}assert.ok(n>0);});

import {startPilot,travel,travelCost,scanContacts,scanPilot} from '../src/navigation.mjs?v=043';
test('navigazione deterministica e consumo',()=>{const p=startPilot('orion','test');assert.deepEqual(p,startPilot('orion','test'));const target=p.coordinates.map((v,i)=>v+(i===0?1:0));assert.equal(travelCost(p,target),5);const q=travel(p,target);assert.equal(q.fuel,95);assert.equal(p.fuel,100);assert.throws(()=>travel({...p,fuel:0},target));assert.ok(scanContacts(p).every(c=>c.distance<=5));assert.ok(scanPilot(p).known.length>=0);});

import {regionalEnvironment} from '../src/environment.mjs?v=043';
test('campi regionali deterministici, continui e limitati',()=>{let changed=false;for(let x=-25;x<=25;x++)for(const y of [-13,0,13]){const a=regionalEnvironment('regional',x,y,3);assert.deepEqual(a,regionalEnvironment('regional',x,y,3));for(const delta of [[1,0,0],[0,1,0],[0,0,1]]){const b=regionalEnvironment('regional',x+delta[0],y+delta[1],3+delta[2]);for(const k of AXES){assert.ok(a[k]>=0&&a[k]<=100);assert.ok(Math.abs(a[k]-b[k])<=18);if(a[k]!==b[k])changed=true;}}}assert.ok(changed);assert.notDeepEqual(regionalEnvironment('a',0,0,0),regionalEnvironment('b',0,0,0));assert.deepEqual(sector('regional',-3,2,1).env,regionalEnvironment('regional',-3,2,1));});
