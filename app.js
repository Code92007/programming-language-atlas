import {visibleGraph,focusPositions,findLanguages,project3D} from './atlas-core.js';

const $=s=>document.querySelector(s);
const canvas=$('#graph'),ctx=canvas.getContext('2d'),region=$('#graphRegion');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const shortNames={go:'Go',cangjie:'仓颉',delphi:'Delphi',asm:'ASM',vbnet:'VB.NET',sh:'Bourne sh',st:'PLC · ST',ladder:'PLC · LD',fbd:'PLC · FBD',q:'q / kdb+',m:'Power Query M'};
const featured=new Set(['c','cpp','rust','go','java','kotlin','csharp','swift','cangjie','js','ts','python','ruby','php','lua','sql','haskell','erlang','elixir','ocaml','bash','powershell','cobol','fortran','r','matlab','scala','dart','clojure','solidity','zig']);
const helpCopy={derive:'以原语言为基础演进或扩展，箭头指向派生者。',influence:'从来源借鉴特定设计；并不表示整体继承。',similar:'语法或机制的定性对照，不是历史传承或相似度评分。',ecosystem:'FFI、运行时、工具或产品生态联系；具体能力以说明为准。',compile:'源语言可以编译输出为目标语言，不表示两者语法相似。'};
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const name=n=>shortNames[n.id]||n.label;
let data,byId,view,positions,projected=[],edgeHits=[];
const state={selected:null,mode:'2d',groups:new Set(),types:new Set(),hover:null,edgeHover:null,yaw:-.2,pitch:.26,autoRotate:false};
const camera={scale:1,x:0,y:0};
let width=0,height=0,dpr=1,frame=0,lastTime=0,toastTimer,searchNodes=[];

function lineIcon(kind){
  const t=data.types[kind];
  return `<span class="relation-line"><svg viewBox="0 0 26 10" aria-hidden="true"><path d="M0 5H23" stroke="${t.color}" stroke-width="1.2" ${t.dash?`stroke-dasharray="${kind==='similar'?'2 3':kind==='ecosystem'?'7 3 1 3':'5 3'}"`:''}/>${t.directed?`<path d="m20 2 4 3-4 3" fill="none" stroke="${t.color}"/>`:''}</svg></span>`;
}

function setHash(){
  const params=new URLSearchParams();
  if(state.selected) params.set('lang',state.selected);
  if(state.mode==='3d') params.set('view','3d');
  if(state.types.size!==Object.keys(data.types).length)params.set('types',[...state.types].join(','));
  if(state.groups.size!==Object.keys(data.groups).length)params.set('groups',[...state.groups].join(','));
  const suffix=params.toString();
  history.replaceState(null,'',location.pathname+location.search+(suffix?'#'+suffix:''));
}

function readHash(){
  const params=new URLSearchParams(location.hash.slice(1));
  state.selected=byId.has(params.get('lang'))?params.get('lang'):null;
  state.mode=params.get('view')==='3d'?'3d':'2d';
  state.groups=new Set(params.has('groups')?params.get('groups').split(',').filter(g=>g in data.groups):Object.keys(data.groups));
  state.types=new Set(params.has('types')?params.get('types').split(',').filter(t=>t in data.types):Object.keys(data.types));
}

function createControls(){
  $('#typeFilters').innerHTML=Object.entries(data.types).map(([kind,t])=>`<label class="filter-row"><input type="checkbox" data-type="${kind}" checked>${lineIcon(kind)}<span class="filter-name">${t.name}</span><span class="count">${data.edges.filter(e=>e.kind===kind).length}</span></label>`).join('');
  $('#groupFilters').innerHTML=Object.entries(data.groups).map(([g,label])=>`<label class="filter-row"><input type="checkbox" data-group="${g}" checked><span class="color-dot" style="--dot:${data.groupColors[g]}"></span><span class="filter-name">${label}</span><span class="count">${data.nodes.filter(n=>n.group===g).length}</span></label>`).join('');
  $('#allLanguages').innerHTML=[...data.nodes].sort((a,b)=>a.label.localeCompare(b.label)).map(n=>`<button data-select="${n.id}">${escapeHTML(n.label)}</button>`).join('');
  $('#helpTypes').innerHTML=Object.entries(data.types).map(([kind,t])=>`<div class="help-type">${lineIcon(kind)}<div><strong>${t.name}</strong><span>${helpCopy[kind]}</span></div></div>`).join('');
  $('#typeFilters').addEventListener('change',e=>{
    const kind=e.target.dataset.type;
    if(!kind)return;
    e.target.checked?state.types.add(kind):state.types.delete(kind);
    update();
  });
  $('#groupFilters').addEventListener('change',e=>{
    const group=e.target.dataset.group;
    if(!group)return;
    e.target.checked?state.groups.add(group):state.groups.delete(group);
    update();
  });
  document.addEventListener('click',e=>{
    const target=e.target.closest('[data-select]');
    if(target)selectNode(target.dataset.select,true);
  });
  $('#resetTypes').onclick=()=>{state.types=new Set(Object.keys(data.types));update();};
  $('#resetGroups').onclick=()=>{state.groups=new Set(Object.keys(data.groups));update();};
  $('#emptyReset').onclick=resetAll;
  $('#backOverview').onclick=()=>selectNode(null);
  $('#mode2d').onclick=()=>switchMode('2d');
  $('#mode3d').onclick=()=>switchMode('3d');
  $('#rotate').onclick=()=>{
    state.autoRotate=!state.autoRotate;
    $('#rotate').setAttribute('aria-pressed',String(state.autoRotate));
    requestDraw();
  };
  $('#zoomIn').onclick=()=>zoomAt(1.3,width/2,height/2);
  $('#zoomOut').onclick=()=>zoomAt(1/1.3,width/2,height/2);
  $('#fitView').onclick=()=>{fit();requestDraw();};
  $('#openFilters').onclick=()=>{$('#filters').classList.add('open');$('#search').focus();};
  $('#closeFilters').onclick=()=>$('#filters').classList.remove('open');
  $('#helpButton').onclick=()=>$('#helpDialog').showModal();
  $('#helpDialog').onclick=e=>{if(e.target===$('#helpDialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}};
  document.addEventListener('keydown',e=>{
    const input=e.target.matches('input,textarea,[contenteditable]');
    if(e.key==='/'&&!input&&!$('#helpDialog').open){e.preventDefault();$('#filters').classList.add('open');$('#search').focus();}
    if(e.key==='Escape'&&!$('#helpDialog').open){
      if(!$('#searchResults').hidden){clearSearch();$('#search').blur();}
      else if($('#filters').classList.contains('open'))$('#filters').classList.remove('open');
      else if(state.selected)selectNode(null);
    }
    if(e.target===canvas){
      if(e.key==='+'||e.key==='='){e.preventDefault();zoomAt(1.2,width/2,height/2);}
      if(e.key==='-'){e.preventDefault();zoomAt(1/1.2,width/2,height/2);}
      const moves={ArrowLeft:[30,0],ArrowRight:[-30,0],ArrowUp:[0,30],ArrowDown:[0,-30]};
      if(moves[e.key]){e.preventDefault();camera.x+=moves[e.key][0];camera.y+=moves[e.key][1];requestDraw();}
      if(e.key==='0'){fit();requestDraw();}
    }
  });
  $('#search').addEventListener('input',search);
  $('#search').addEventListener('keydown',e=>{
    if(e.key==='Enter'&&searchNodes.length){e.preventDefault();selectNode(searchNodes[0].id,true);}
    if(e.key==='ArrowDown'&&searchNodes.length){e.preventDefault();$('#searchResults button')?.focus();}
  });
  $('#searchResults').addEventListener('keydown',e=>{
    const buttons=[...$('#searchResults').querySelectorAll('button')],i=buttons.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){e.preventDefault();buttons[(i+1)%buttons.length]?.focus();}
    if(e.key==='ArrowUp'){e.preventDefault();i<=0?$('#search').focus():buttons[i-1].focus();}
  });
  window.addEventListener('hashchange',()=>{readHash();update(false);});
}

function search(){
  const query=$('#search').value.trim();
  searchNodes=findLanguages(data.nodes,query);
  $('#searchResults').hidden=!query;
  $('#searchResults').innerHTML=searchNodes.length?searchNodes.map(n=>`<button data-select="${n.id}"><span class="color-dot" style="--dot:${data.groupColors[n.group]}"></span><span><strong>${escapeHTML(n.label)}</strong><small>${data.groups[n.group]}</small></span></button>`).join(''):'<p class="search-empty">没有找到这个语言。试试英文名称或浏览全部语言。</p>';
}
function clearSearch(){$('#search').value='';$('#searchResults').hidden=true;searchNodes=[];}
function resetAll(){state.groups=new Set(Object.keys(data.groups));state.types=new Set(Object.keys(data.types));state.selected=null;update();}

function selectNode(id,fromSearch=false){
  state.selected=id;
  state.hover=null;state.edgeHover=null;$('#tooltip').hidden=true;
  if(id&&fromSearch){
    // An explicit search result should be visible, even if its group was hidden.
    state.groups.add(byId.get(id).group);
  }
  clearSearch();$('#filters').classList.remove('open');
  update();$('#details').scrollTop=0;
}
function switchMode(mode){
  if(state.mode===mode)return;
  state.mode=mode;state.autoRotate=false;state.yaw=-.2;state.pitch=.26;update();
}

function update(writeURL=true){
  view=visibleGraph(data,state);
  state.selected=view.selected;
  positions=state.selected?focusPositions(view.nodes,state.selected):new Map(view.nodes.map(n=>[n.id,{x:n.x,y:n.y,z:n.z}]));
  document.querySelectorAll('[data-type]').forEach(el=>el.checked=state.types.has(el.dataset.type));
  document.querySelectorAll('[data-group]').forEach(el=>el.checked=state.groups.has(el.dataset.group));
  for(const mode of ['2d','3d']){const b=$('#mode'+mode);b.classList.toggle('active',state.mode===mode);b.setAttribute('aria-pressed',String(state.mode===mode));}
  $('#rotate').hidden=state.mode!=='3d';$('#rotate').setAttribute('aria-pressed',String(state.autoRotate));
  $('#interactionHint').textContent=state.mode==='3d'?'拖动旋转 · Shift 拖动平移 · 滚轮缩放':'拖动平移 · 滚轮缩放 · 点击节点聚焦';
  $('#focusBanner').hidden=!state.selected;
  $('#viewTitle').textContent=state.selected?name(byId.get(state.selected))+' 的关系网':'全部语言';
  $('#viewSubtitle').textContent=state.selected?'只显示经过筛选的直接关联':'按用途分区 · 位置不表示年代';
  $('#viewIndex').textContent=state.mode==='3d'?'SPACE / 02':'ATLAS / 01';
  $('#graphCount').textContent=`${view.nodes.length} 个节点 / ${view.edges.length} 条关系`;
  $('#emptyState').hidden=!!view.nodes.length;
  $('#introPanel').hidden=!!state.selected;$('#nodePanel').hidden=!state.selected;
  $('#details').classList.toggle('has-selection',!!state.selected);
  region.classList.toggle('has-selection',!!state.selected);
  if(state.selected)renderDetails();
  resize();fit();requestDraw();
  if(writeURL)setHash();
}

function renderDetails(){
  const n=byId.get(state.selected),edges=view.edges;
  const unique=new Set(edges.map(e=>e.source===n.id?e.target:e.source));
  const order=Object.keys(data.types);
  const sorted=[...edges].sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind)||byId.get(a.source===n.id?a.target:a.source).label.localeCompare(byId.get(b.source===n.id?b.target:b.source).label));
  $('#nodePanel').innerHTML=`<div class="node-head"><button id="closeNode">← 全部语言</button><button class="icon-button" id="closeNodeIcon" aria-label="关闭节点详情">×</button></div><div class="node-category"><span class="color-dot" style="--dot:${data.groupColors[n.group]}"></span>${data.groups[n.group]}</div><h2 class="node-title">${escapeHTML(n.label)}</h2><p class="node-note">${escapeHTML(n.note)}</p>${n.historical?'<div class="node-historical">历史 / 家族 / 设计参照节点，详见本节点说明。</div>':''}<div class="node-metrics"><div><strong>${unique.size}</strong><span>关联节点</span></div><div><strong>${edges.length}</strong><span>当前关系</span></div><div><strong>${n.degree}</strong><span>收录关系总数</span></div></div><div class="node-tabs"><h3>逐条看关系</h3><span>展开卡片查看依据 ↙</span></div>${sorted.length?sorted.map((e,i)=>relationCard(e,n.id,i===0)).join(''):'<p class="relations-empty">当前筛选下没有关联。可以勾选更多关系类型或语言分区。</p>'}<p class="details-list-foot">“特征相似”是特征对照；“同生态”不表示语法兼容。连线方向仅对派生、借鉴和编译关系有效。</p><button id="copyLink" class="copy-link">复制当前视图链接 ↗</button>`;
  $('#closeNode').onclick=$('#closeNodeIcon').onclick=()=>selectNode(null);
  $('#copyLink').onclick=async()=>{
    try{await navigator.clipboard.writeText(location.href);toast('当前视图链接已复制');}
    catch{toast('可直接复制浏览器地址栏，链接已包含当前视图');}
  };
  $('#nodePanel').querySelectorAll('[data-edge]').forEach(el=>{
    el.addEventListener('pointerenter',()=>{state.edgeHover=el.dataset.edge;requestDraw();});
    el.addEventListener('pointerleave',()=>{state.edgeHover=null;requestDraw();});
    el.addEventListener('focusin',()=>{state.edgeHover=el.dataset.edge;requestDraw();});
    el.addEventListener('focusout',()=>{state.edgeHover=null;requestDraw();});
  });
}

function relationCard(e,selected,open){
  const t=data.types[e.kind],other=e.source===selected?e.target:e.source;
  return `<details class="relation-card" data-edge="${e.id}" style="--edge:${t.color}" ${open?'open':''}><summary><span class="relation-meta"><span>${t.name}</span><i>＋</i></span><span class="relation-path"><${e.source===selected?'strong':'span'}>${escapeHTML(name(byId.get(e.source)))}</${e.source===selected?'strong':'span'}><span style="color:${t.color}">${t.directed?'→':'↔'}</span><${e.target===selected?'strong':'span'}>${escapeHTML(name(byId.get(e.target)))}</${e.target===selected?'strong':'span'}></span><small>${escapeHTML(e.label)}</small></summary><div class="relation-body"><p>${escapeHTML(e.detail)}</p><small>${escapeHTML(e.basis)}</small>${e.refs.map(r=>`<a class="source-link" href="${escapeHTML(data.sources[r].url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(data.sources[r].title)} ↗</a>`).join('')}<button class="relation-jump" data-select="${other}">继续探索 ${escapeHTML(name(byId.get(other)))} →</button></div></details>`;
}
function toast(text){clearTimeout(toastTimer);$('#toast').textContent=text;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,3000);}

function resize(){
  const r=region.getBoundingClientRect(),oldW=width,oldH=height;
  width=r.width;height=r.height;dpr=Math.max(1,Math.min(devicePixelRatio||1,2));
  if(canvas.width!==Math.round(width*dpr)||canvas.height!==Math.round(height*dpr)){
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    if(oldW&&oldH){camera.x+= (width-oldW)/2;camera.y+=(height-oldH)/2;}
  }
}
function transformed(p){return state.mode==='3d'?project3D(p,state.yaw,state.pitch):{x:p.x,y:p.y,z:0};}
function fit(){
  if(!view?.nodes.length)return;
  const points=[...positions.values()].map(transformed),xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const margin=state.selected?170:130;
  minX-=margin;maxX+=margin;minY-=margin;maxY+=margin;
  const contentHeight=Math.max(100,height-(state.selected?180:150));
  camera.scale=Math.min((width-90)/Math.max(1,maxX-minX),contentHeight/Math.max(1,maxY-minY),2.5);
  camera.scale=Math.max(.04,camera.scale);
  camera.x=width/2-(maxX+minX)/2*camera.scale;
  camera.y=height/2+10-(maxY+minY)/2*camera.scale;
}
function zoomAt(factor,x,y){
  const next=Math.max(.025,Math.min(5,camera.scale*factor)),f=next/camera.scale;
  camera.x=x-(x-camera.x)*f;camera.y=y-(y-camera.y)*f;camera.scale=next;
  requestDraw();
}
function requestDraw(){if(!frame)frame=requestAnimationFrame(draw);}

function draw(time){
  frame=0;resize();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  if(!view)return;
  const dt=Math.min(40,time-(lastTime||time));lastTime=time;
  if(state.autoRotate&&state.mode==='3d')state.yaw+=dt*.00012;
  drawStars();
  const perspective=state.mode==='3d';
  projected=view.nodes.map(n=>{
    const p=transformed(positions.get(n.id));
    const depth=perspective?Math.max(.7,Math.min(1.32,1+p.z/3500)):1;
    const selected=n.id===state.selected;
    return {n,x:p.x*camera.scale+camera.x,y:p.y*camera.scale+camera.y,z:p.z,depth,r:(selected?10:3+Math.sqrt(n.degree)*.88)*Math.max(.65,Math.min(1.2,camera.scale*.9+.56))*depth};
  }).sort((a,b)=>a.z-b.z);
  const screen=new Map(projected.map(p=>[p.n.id,p]));
  if(!state.selected)drawGroups();
  edgeHits=[];
  const pairCounts=new Map(),pairIndices=new Map();
  for(const e of view.edges){const key=[e.source,e.target].sort().join(':');pairCounts.set(key,(pairCounts.get(key)||0)+1);}
  const highlighted=e=>state.edgeHover===e.id||state.hover&&(e.source===state.hover||e.target===state.hover);
  for(const e of [...view.edges].sort((a,b)=>Number(highlighted(a))-Number(highlighted(b)))){
    const a=screen.get(e.source),b=screen.get(e.target);if(!a||!b)continue;
    const key=[e.source,e.target].sort().join(':'),index=pairIndices.get(key)||0;pairIndices.set(key,index+1);
    const count=pairCounts.get(key),offset=(index-(count-1)/2)*26;
    drawEdge(e,a,b,offset,!!highlighted(e));
  }
  for(const p of projected)drawNode(p);
  drawLabels();
  if(state.autoRotate&&state.mode==='3d')requestDraw();
}

function drawStars(){
  let seed=9013;
  const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  for(let i=0;i<150;i++){
    const x=rand()*width,y=rand()*height,r=rand(),alpha=rand()*.23+.05;
    ctx.fillStyle=`rgba(161,191,221,${alpha})`;ctx.beginPath();ctx.arc(x,y,r<.92?.6:1,0,Math.PI*2);ctx.fill();
  }
  ctx.strokeStyle='#12304555';ctx.lineWidth=.6;
  const midX=width/2,midY=height/2;
  for(const r of [Math.min(width,height)*.31,Math.min(width,height)*.48]){ctx.beginPath();ctx.arc(midX,midY,r,0,Math.PI*2);ctx.stroke();}
  ctx.setLineDash([2,8]);ctx.beginPath();ctx.moveTo(midX,60);ctx.lineTo(midX,height-55);ctx.moveTo(25,midY);ctx.lineTo(width-25,midY);ctx.stroke();ctx.setLineDash([]);
}

function drawGroups(){
  for(const [g,center] of Object.entries(data.groupCenters)){
    if(!state.groups.has(g))continue;
    const nodes=projected.filter(p=>p.n.group===g);if(!nodes.length)continue;
    const p=transformed({...center,z:(Object.keys(data.groups).indexOf(g)-4)*65}),x=p.x*camera.scale+camera.x,y=p.y*camera.scale+camera.y;
    const rx=260*camera.scale,ry=225*camera.scale;
    const glow=ctx.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));
    glow.addColorStop(0,data.groupColors[g]+'0c');glow.addColorStop(1,data.groupColors[g]+'00');ctx.fillStyle=glow;
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
    const headingY=Math.min(...nodes.map(n=>n.y))-28;
    ctx.font=`500 ${Math.max(8,Math.min(12,camera.scale*17))}px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign='center';ctx.fillStyle=data.groupColors[g]+'a8';ctx.fillText(data.groups[g],x,headingY);
  }
}

function drawEdge(e,a,b,offset,highlight){
  const t=data.types[e.kind],len=Math.hypot(b.x-a.x,b.y-a.y);if(len<1)return;
  const nx=-(b.y-a.y)/len,ny=(b.x-a.x)/len;
  // A gentle curve separates opposite directions and multiple relationship types.
  const curve=offset+(state.selected?0:Math.min(35,len*.09));
  const cx=(a.x+b.x)/2+nx*curve,cy=(a.y+b.y)/2+ny*curve;
  const dim=(state.hover||state.edgeHover)&&!highlight;
  ctx.globalAlpha=highlight?.92:state.selected?(dim?.13:.4):(dim?.035:.13);
  ctx.strokeStyle=t.color;ctx.lineWidth=highlight?1.8:state.selected?1:.65;
  const dash=e.kind==='similar'?[2,4]:e.kind==='influence'?[5,4]:e.kind==='compile'?[4,4]:e.kind==='ecosystem'?[8,3,1,3]:[];
  ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(cx,cy,b.x,b.y);ctx.stroke();ctx.setLineDash([]);
  if(t.directed&&(state.selected||highlight||camera.scale>.6)){
    const q=.88,px=(1-q)**2*a.x+2*(1-q)*q*cx+q*q*b.x,py=(1-q)**2*a.y+2*(1-q)*q*cy+q*q*b.y;
    const angle=Math.atan2((1-q)*(cy-a.y)+q*(b.y-cy),(1-q)*(cx-a.x)+q*(b.x-cx));
    ctx.beginPath();ctx.moveTo(px-Math.cos(angle-.45)*5,py-Math.sin(angle-.45)*5);ctx.lineTo(px,py);ctx.lineTo(px-Math.cos(angle+.45)*5,py-Math.sin(angle+.45)*5);ctx.stroke();
  }
  const q=.58,lx=(1-q)**2*a.x+2*(1-q)*q*cx+q*q*b.x,ly=(1-q)**2*a.y+2*(1-q)*q*cy+q*q*b.y;
  if(highlight||(state.selected&&view.edges.length<=20)){
    const fontSize=highlight?10:8;
    ctx.font=`${fontSize}px ${getComputedStyle(document.body).fontFamily}`;
    const text=e.label,tw=ctx.measureText(text).width;
    ctx.globalAlpha=highlight?1:.85;ctx.fillStyle='#0c1523';roundedRect(lx-tw/2-6,ly-7,tw+12,15,3);ctx.fill();
    ctx.fillStyle=t.color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,lx,ly+.5);ctx.textBaseline='alphabetic';
  }
  edgeHits.push({e,a,b,cx,cy,lx,ly});ctx.globalAlpha=1;
}

function drawNode(p){
  const {n,x,y,r}=p;if(x<-90||x>width+90||y<-50||y>height+50)return;
  const selected=n.id===state.selected,hovered=n.id===state.hover;
  const highlightedEdge=state.edgeHover&&view.edges.find(e=>e.id===state.edgeHover);
  const connected=!highlightedEdge||highlightedEdge.source===n.id||highlightedEdge.target===n.id;
  const color=data.groupColors[n.group];
  ctx.globalAlpha=connected?1:.24;
  if(selected||hovered||featured.has(n.id)){
    const glow=ctx.createRadialGradient(x,y,0,x,y,r*4.5);
    glow.addColorStop(0,color+(selected?'50':'24'));glow.addColorStop(1,color+'00');ctx.fillStyle=glow;
    ctx.beginPath();ctx.arc(x,y,r*4.5,0,Math.PI*2);ctx.fill();
  }
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#eafff6';ctx.globalAlpha*=.7;ctx.beginPath();ctx.arc(x-r*.22,y-r*.22,r*.29,0,Math.PI*2);ctx.fill();
  ctx.globalAlpha=1;
  if(selected||hovered){ctx.strokeStyle=color;ctx.lineWidth=selected?1.1:.8;ctx.beginPath();ctx.arc(x,y,r+5,0,Math.PI*2);ctx.stroke();}
  if(n.historical){ctx.strokeStyle=color+'88';ctx.lineWidth=.65;ctx.setLineDash([1,2]);ctx.beginPath();ctx.arc(x,y,r+3,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);}
}

function drawLabels(){
  const occupied=[];
  const sorted=[...projected].sort((a,b)=>Number(b.n.id===state.selected)-Number(a.n.id===state.selected)||Number(b.n.id===state.hover)-Number(a.n.id===state.hover)||Number(featured.has(b.n.id))-Number(featured.has(a.n.id))||b.n.degree-a.n.degree);
  for(const p of sorted){
    const {n,x,y,r}=p;
    const selected=n.id===state.selected,hovered=n.id===state.hover;
    if(x<0||x>width||y<50||y>height-50)continue;
    if(!state.selected&&!featured.has(n.id)&&camera.scale<.58&&!hovered)continue;
    const label=name(n),size=selected?Math.max(14,Math.min(24,camera.scale*25)):state.selected?Math.max(10,Math.min(14,camera.scale*18)):hovered?12:Math.max(8,Math.min(14,camera.scale*18));
    ctx.font=`${selected?600:400} ${size}px ${getComputedStyle(document.body).fontFamily}`;
    const tw=ctx.measureText(label).width,ly=y+r+size+5;
    const box={x:x-tw/2-3,y:ly-size,w:tw+6,h:size+5};
    if(!selected&&!hovered&&!state.selected&&occupied.some(b=>box.x<b.x+b.w&&box.x+box.w>b.x&&box.y<b.y+b.h&&box.y+box.h>b.y))continue;
    occupied.push(box);
    ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='#080f1bea';ctx.lineJoin='round';ctx.strokeText(label,x,ly);
    ctx.fillStyle=selected?'#effffb':hovered?'#ffffff':featured.has(n.id)||state.selected?'#bdcee0':'#829bb5';ctx.fillText(label,x,ly);
  }
}
function roundedRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);}

function hitNode(x,y){
  return [...projected].reverse().find(p=>Math.hypot(p.x-x,p.y-y)<Math.max(11,p.r+5))?.n||null;
}
function hitEdge(x,y){
  if(!state.selected)return null;
  let nearest=null,best=7;
  for(const h of edgeHits){
    // Sample the actual quadratic path for robust pointer hit testing.
    for(let i=3;i<18;i++){
      const t=i/20,px=(1-t)**2*h.a.x+2*(1-t)*t*h.cx+t*t*h.b.x,py=(1-t)**2*h.a.y+2*(1-t)*t*h.cy+t*t*h.b.y;
      const d=Math.hypot(px-x,py-y);if(d<best){best=d;nearest=h.e;}
    }
  }
  return nearest;
}
function showTooltip(node,edge,x,y){
  const tip=$('#tooltip');
  if(!node&&!edge){tip.hidden=true;return;}
  tip.innerHTML=node?`<strong style="color:${data.groupColors[node.group]}">${escapeHTML(node.label)}</strong><small>${data.groups[node.group]} · ${node.degree} 条收录关系</small><p>${escapeHTML(node.note)}</p>`:`<strong style="color:${data.types[edge.kind].color}">${escapeHTML(edge.label)}</strong><small>${escapeHTML(name(byId.get(edge.source)))} ${data.types[edge.kind].directed?'→':'↔'} ${escapeHTML(name(byId.get(edge.target)))} · ${data.types[edge.kind].name}</small><p>${escapeHTML(edge.detail)}</p>`;
  tip.hidden=false;
  const tw=tip.offsetWidth,th=tip.offsetHeight;
  tip.style.left=Math.max(8,Math.min(width-tw-8,x+18))+'px';tip.style.top=Math.max(60,Math.min(height-th-50,y+18))+'px';
}

const pointers=new Map();let drag=null,pinch=null;
function point(e){const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
canvas.addEventListener('pointerdown',e=>{
  if(!data)return;
  canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId);
  const p=point(e);pointers.set(e.pointerId,p);
  drag={id:e.pointerId,start:p,last:p,moved:false,pan:e.shiftKey||e.button===2};
  if(pointers.size===2){const [a,b]=[...pointers.values()];pinch={distance:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2};drag.moved=true;}
  state.autoRotate=false;$('#rotate').setAttribute('aria-pressed','false');$('#tooltip').hidden=true;
});
canvas.addEventListener('pointermove',e=>{
  if(!data)return;
  const p=point(e);
  if(pointers.has(e.pointerId)){
    pointers.set(e.pointerId,p);
    if(pointers.size>=2&&pinch){
      const [a,b]=[...pointers.values()],distance=Math.hypot(a.x-b.x,a.y-b.y),x=(a.x+b.x)/2,y=(a.y+b.y)/2;
      if(pinch.distance>0)zoomAt(distance/pinch.distance,pinch.x,pinch.y);
      camera.x+=x-pinch.x;camera.y+=y-pinch.y;pinch={distance,x,y};requestDraw();return;
    }
    if(!drag)return;
    const dx=p.x-drag.last.x,dy=p.y-drag.last.y;
    if(Math.hypot(p.x-drag.start.x,p.y-drag.start.y)>4)drag.moved=true;
    if(state.mode==='3d'&&!drag.pan){state.yaw+=dx*.006;state.pitch=Math.max(-1.25,Math.min(1.25,state.pitch+dy*.006));}
    else{camera.x+=dx;camera.y+=dy;}
    drag.last=p;requestDraw();return;
  }
  const node=hitNode(p.x,p.y),edge=node?null:hitEdge(p.x,p.y);
  if(state.hover!==node?.id||state.edgeHover!==edge?.id){state.hover=node?.id||null;state.edgeHover=edge?.id||null;requestDraw();}
  canvas.style.cursor=node||edge?'pointer':'grab';showTooltip(node,edge,p.x,p.y);
});
canvas.addEventListener('pointerup',e=>{
  const p=point(e),wasPinch=!!pinch;
  pointers.delete(e.pointerId);
  if(drag&&!drag.moved&&!wasPinch&&e.button!==2){
    const node=hitNode(p.x,p.y),edge=node?null:hitEdge(p.x,p.y);
    if(node)selectNode(node.id);
    else if(edge){const card=$(`[data-edge="${edge.id}"]`);if(card){card.open=true;card.scrollIntoView({block:'nearest',behavior:reducedMotion?'instant':'smooth'});state.edgeHover=edge.id;requestDraw();}}
  }
  if(pointers.size===0){drag=null;pinch=null;}else if(drag){drag.moved=true;drag.last=[...pointers.values()][0];pinch=null;}
});
canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);drag=null;pinch=null;});
canvas.addEventListener('pointerleave',()=>{if(!pointers.size){state.hover=null;state.edgeHover=null;$('#tooltip').hidden=true;requestDraw();}});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{if(!data)return;e.preventDefault();const p=point(e);zoomAt(Math.exp(-e.deltaY*.0015),p.x,p.y);},{passive:false});
new ResizeObserver(()=>{resize();if(view){fit();requestDraw();}}).observe(region);

async function start(){
  try{
    const response=await fetch('./data.json');if(!response.ok)throw new Error('HTTP '+response.status);
    data=await response.json();byId=new Map(data.nodes.map(n=>[n.id,n]));
    readHash();createControls();$('#loading').hidden=true;update(false);
  }catch(error){
    $('#loading').innerHTML='星图数据未能载入。<br><br>请刷新页面重试，或阅读 <a href="./sources.md" style="text-decoration:underline">完整关系与来源</a>。';
    console.error('Atlas could not load:',error);
  }
}
start();
