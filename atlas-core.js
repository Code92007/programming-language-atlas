/** Relationship filtering is independent of the renderer so data can be audited. */
export function visibleGraph(data, { groups, types, selected = null }) {
  const allowed = new Set(data.nodes.filter(n => groups.has(n.group)).map(n => n.id));
  const edges = data.edges.filter(e => types.has(e.kind) && allowed.has(e.source) && allowed.has(e.target));
  if (!selected || !allowed.has(selected)) return {nodes:data.nodes.filter(n=>allowed.has(n.id)),edges,selected:null};
  const neighbors = new Set([selected]);
  const direct = edges.filter(e => e.source === selected || e.target === selected);
  direct.forEach(e => {neighbors.add(e.source);neighbors.add(e.target);});
  return {nodes:data.nodes.filter(n=>neighbors.has(n.id)),edges:direct,selected};
}

export function focusPositions(nodes, selected) {
  const sorted = nodes.filter(n=>n.id!==selected).sort((a,b)=>a.group.localeCompare(b.group)||a.label.localeCompare(b.label));
  const positions = new Map([[selected,{x:0,y:0,z:0}]]);
  // One ring keeps the selected language's direct relations easy to trace.
  const radius = Math.max(250,sorted.length*24);
  sorted.forEach((n,i)=>{
    const a = -Math.PI/2 + i/Math.max(1,sorted.length)*Math.PI*2;
    positions.set(n.id,{x:Math.cos(a)*radius,y:Math.sin(a)*radius,z:Math.sin(a*2)*radius*.18});
  });
  return positions;
}

export function findLanguages(nodes, query) {
  const aliases = {golang:'go',cangjie:'仓颉',cplusplus:'c++',csharp:'c#',fsharp:'f#',javascript:'javascript',typescript:'typescript',shell:'shell',汇编:'asm'};
  const q=query.trim().toLocaleLowerCase();
  if(!q) return [];
  const tokens=[q,aliases[q]].filter(Boolean);
  return nodes.map(n=>{
    const label=n.label.toLocaleLowerCase();
    const score=tokens.some(t=>label===t||n.id===t)?0:tokens.some(t=>label.startsWith(t))?1:tokens.some(t=>label.includes(t))?2:tokens.some(t=>n.note.toLocaleLowerCase().includes(t))?3:99;
    return {n,score};
  }).filter(x=>x.score<99).sort((a,b)=>a.score-b.score||b.n.degree-a.n.degree||a.n.label.localeCompare(b.n.label)).slice(0,12).map(x=>x.n);
}

export function project3D(point, yaw, pitch) {
  const x=point.x*Math.cos(yaw)+point.z*Math.sin(yaw);
  const z=-point.x*Math.sin(yaw)+point.z*Math.cos(yaw);
  return {x,y:point.y*Math.cos(pitch)-z*Math.sin(pitch),z:point.y*Math.sin(pitch)+z*Math.cos(pitch)};
}
