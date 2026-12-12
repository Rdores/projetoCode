import test from 'node:test';
import assert from 'node:assert/strict';
import {scene2d} from './scene2d.mjs';
import {surface} from './spatial.mjs';
function fixture(depth) {
 const s=scene2d();
 s.support('ground',{line:surface({x:0,y:200},{x:300,y:200}),depth});
 s.add({id:'tree',svg:'<tree/>',x:150,y:200,depth:1,solid:{halfWidth:12,halfDepth:.1}});
 s.add({id:'actor',svg:'<actor/>',x:30,on:'ground',foot:[10,50],scale:2});
 return s;
}
test('tree behind actor does not block',()=>{const s=fixture(2);assert.equal(s.move('actor',270).ok,true);assert.ok(s.render().indexOf('<tree/>')<s.render().indexOf('<actor/>'));});
test('tree in front occludes actor without blocking',()=>{const s=fixture(0);assert.equal(s.move('actor',270).ok,true);assert.ok(s.render().indexOf('<actor/>')<s.render().indexOf('<tree/>'));});
test('same-plane tree blocks even a large movement',()=>{const s=fixture(1);assert.deepEqual(s.move('actor',270),{ok:false,hits:['tree']});});
test('scaled feet stay on support',()=>{const s=fixture(2);assert.match(s.render(),/translate\(10 100\) scale\(2\)/);});
