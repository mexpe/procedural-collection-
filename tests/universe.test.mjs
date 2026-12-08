import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sector,mineral} from '../src/universe.mjs';
test('determinismo',()=>assert.deepEqual(sector('orion',1,2,3),sector('orion',1,2,3)));
test('coordinate distinte',()=>assert.notEqual(sector('orion',1,2,3).dna,sector('orion',1,2,4).dna));
test('contesto influenza energia',()=>assert.ok(mineral('a',{gravity:0,dust:0,radiation:100}).energy>mineral('a',{gravity:0,dust:0,radiation:0}).energy));
test('coordinate non valide',()=>assert.throws(()=>sector('a',1.2,0,0)));
test('identità e intervalli',()=>{for(let x=0;x<100;x++){const s=sector('a',x,0,0);assert.equal(new Set(s.objects.map(o=>o.id)).size,s.objects.length);for(const o of s.objects)if(o.material)for(const k of ['purity','hardness','energy','stability'])assert.ok(o.material[k]>=0&&o.material[k]<=100);}});
