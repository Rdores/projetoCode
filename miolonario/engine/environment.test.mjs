import test from 'node:test';
import assert from 'node:assert/strict';
import {environment} from './environment.mjs';
test('shared projection preserves vertical edges',()=>{
 const e=environment();
 const a=e.project(20,30),b=e.project(20,30,100);
 assert.equal(a[0],b[0]);assert.equal(a[1]-b[1],100);
});
test('actor anchor matches projected ground',()=>{
 const e=environment({origin:[0,0],depth:[1,-1]});
 assert.match(e.anchor('<circle/>',{x:100,z:50,foot:[20,100],scale:.5}),/translate\(140 -100\)/);
});
test('architecture and street produce finite SVG coordinates',()=>{
 const e=environment();
 for(const s of [e.house(0,0,100,80,120,45),e.street(),e.box(0,0,100,80,120)]) {
  assert.ok(s.includes('<polygon'));assert.doesNotMatch(s,/NaN|Infinity|undefined/);
 }
});
