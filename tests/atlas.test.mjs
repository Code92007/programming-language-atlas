import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {visibleGraph,focusPositions,findLanguages,project3D} from '../atlas-core.js';

const data=JSON.parse(fs.readFileSync(new URL('../data.json',import.meta.url),'utf8'));
const all={groups:new Set(Object.keys(data.groups)),types:new Set(Object.keys(data.types))};
test('every published relation has endpoints, valid evidence and an explicit semantic type',()=>{
  const ids=new Set(data.nodes.map(n=>n.id));
  assert.equal(ids.size,data.nodes.length);
  for(const n of data.nodes)for(const key of ['x','y','z'])assert.ok(Number.isFinite(n[key]),n.id);
  for(const e of data.edges){
    assert.ok(ids.has(e.source)&&ids.has(e.target)&&e.source!==e.target,e.id);
    assert.ok(data.types[e.kind],e.id);
    assert.ok(e.detail&&e.basis&&e.refs.length,e.id);
    for(const ref of e.refs)assert.match(data.sources[ref]?.url||'',/^https:\/\//,e.id);
  }
  for(const type of ['derive','influence','compile'])assert.equal(data.types[type].directed,true);
  for(const type of ['similar','ecosystem'])assert.equal(data.types[type].directed,false);
});
test('a focused graph keeps only direct relations and respects both filters',()=>{
  const v=visibleGraph(data,{...all,selected:'rust'});
  assert.ok(v.nodes.length>5);
  assert.ok(v.edges.every(e=>e.source==='rust'||e.target==='rust'));
  const onlySimilar=visibleGraph(data,{...all,selected:'rust',types:new Set(['similar'])});
  assert.ok(onlySimilar.edges.length>0);
  assert.ok(onlySimilar.edges.every(e=>e.kind==='similar'));
  const groups=new Set([...all.groups].filter(g=>g!=='history'));
  const noHistory=visibleGraph(data,{...all,groups,selected:'rust'});
  const ids=new Set(noHistory.nodes.map(n=>n.id));
  assert.ok(noHistory.nodes.every(n=>!n.historical));
  assert.ok(noHistory.edges.every(e=>ids.has(e.source)&&ids.has(e.target)));
  assert.ok(noHistory.edges.length<v.edges.length);
});
test('empty filters and a hidden selected group have valid states',()=>{
  assert.equal(visibleGraph(data,{...all,groups:new Set()}).nodes.length,0);
  const isolated=visibleGraph(data,{...all,types:new Set(),selected:'rust'});
  assert.deepEqual(isolated.nodes.map(n=>n.id),['rust']);
  assert.equal(isolated.edges.length,0);
  const v=visibleGraph(data,{...all,groups:new Set(['web']),selected:'rust'});
  assert.equal(v.selected,null);assert.ok(v.nodes.every(n=>n.group==='web'));
});
test('all focused layouts stay finite, distinguish nodes and center their selected node',()=>{
  for(const node of data.nodes){
    const graph=visibleGraph(data,{...all,selected:node.id});
    const positions=focusPositions(graph.nodes,node.id);
    assert.deepEqual(positions.get(node.id),{x:0,y:0,z:0});
    assert.equal(new Set([...positions.values()].map(p=>[p.x,p.y,p.z].join(','))).size,graph.nodes.length);
    for(const p of positions.values()){
      const projected=project3D(p,1.2,.7);
      assert.ok(Object.values(projected).every(Number.isFinite));
    }
  }
});
test('common language names and aliases rank their exact match first',()=>{
  for(const [query,id] of [['Rust','rust'],['仓颉','cangjie'],['Cangjie','cangjie'],['golang','go'],['C++','cpp'],['C#','csharp'],['JS','js'],['Python','python']]){
    assert.equal(findLanguages(data.nodes,query)[0]?.id,id,query);
  }
  assert.deepEqual(findLanguages(data.nodes,'不存在的语言 qwerty'),[]);
});
