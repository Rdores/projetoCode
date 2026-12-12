import test from 'node:test';
import assert from 'node:assert/strict';
import {surface,groundAt,placement,contactError,project} from './spatial.mjs';
test('scaled asset rests on sloped ground',()=>{
 const support=surface({x:0,y:800},{x:720,y:700});
 const anchor={x:80,y:340};
 const p=placement({x:300,support,anchor,scale:.65});
 assert.ok(Math.abs(contactError(p,anchor,support))<1e-9);
});
test('reject unsupported placement',()=>{
 const support=surface({x:0,y:100},{x:100,y:100});
 assert.throws(()=>groundAt(support,101));
 assert.throws(()=>placement({x:50,support,anchor:{x:0,y:0},scale:0}));
});
test('detect floating object',()=>{
 const support=surface({x:0,y:100},{x:100,y:100});
 assert.equal(contactError({x:50,y:60,scale:1},{x:0,y:20},support),-20);
});
test('consistent depth projection',()=>assert.deepEqual(project(10,20,100),{x:75,y:-12}));
