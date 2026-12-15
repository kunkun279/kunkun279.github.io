const graphEdges=[[0,1,2],[0,2,5],[1,2,1],[1,3,5],[2,4,2],[3,4,1],[3,5,2],[4,5,6]]
function sortTrace(kind,input){
  const a=input.slice(),frames=[]
  let comparisons=0,swaps=0
  function save(msg,pair=[]){frames.push({a:a.slice(),pair,msg,comparisons,swaps})}
  function swap(i,j){[a[i],a[j]]=[a[j],a[i]];swaps++}
  function compare(i,j,exchange){
    const x=a[i],y=a[j],larger=x>y
    comparisons++
    if(larger&&exchange)swap(i,j)
    save(x+' 与 '+y+(exchange?(larger?'，交换':'，不交换'):'，当前较小值 '+Math.min(x,y)),[i,j])
    return larger
  }
  save('橙色表示当前比较的两个数。')
  if(kind==='bubble')for(let e=a.length-1;e>0;e--)for(let i=0;i<e;i++)compare(i,i+1,true)
  if(kind==='insert')for(let i=1;i<a.length;i++)for(let j=i;j>0;j--)if(!compare(j-1,j,true))break
  if(kind==='select')for(let i=0;i<a.length-1;i++){
    let m=i
    for(let j=i+1;j<a.length;j++)if(compare(m,j,false))m=j
    if(m!==i){swap(i,m);save('最小值归位',[i,m])}
  }
  save('排序完成 · '+a.join(' ≤ '))
  return frames
}
function graphTrace(mode,start){
  const frames=[],order=[],dist=Array(6).fill(Infinity),parent=Array(6).fill(-1)
  const label=i=>'ABCDEF'[i]
  const neighbors=i=>graphEdges.filter(([a,b])=>a===i||b===i).map(([a,b,w])=>[a===i?b:a,w])
  function save(i,msg){frames.push({order:order.slice(),dist:dist.slice(),parent:parent.slice(),i,msg})}
  dist[start]=0;save(-1,'从 '+label(start)+' 出发')
  function visit(v){order.push(v);save(v,'访问顺序 · '+order.map(label).join(' → '))}
  if(mode==='bfs'){
    const q=[start]
    while(q.length){const v=q.shift();visit(v);for(const [u] of neighbors(v))if(!order.includes(u)&&!q.includes(u)){parent[u]=v;q.push(u)}}
  }else if(mode==='dfs'){
    function dfs(v){visit(v);for(const [u] of neighbors(v))if(!order.includes(u)){parent[u]=v;dfs(u)}}
    dfs(start)
  }else{
    while(order.length<6){
      const v=dist.map((_,i)=>i).filter(i=>!order.includes(i)).sort((a,b)=>dist[a]-dist[b])[0]
      order.push(v)
      for(const [u,w] of neighbors(v))if(dist[u]>dist[v]+w){parent[u]=v;dist[u]=dist[v]+w}
      save(v,'确定 '+label(v)+' 的距离为 '+dist[v]+'，更新相邻节点。')
    }
  }
  return frames
}
function kmpTrace(t,p){
  const lps=Array(p.length).fill(0),frames=[]
  for(let i=1,j=0;i<p.length;){if(p[i]===p[j])lps[i++]=++j;else if(j)j=lps[j-1];else i++}
  let i=0,j=0
  const save=msg=>frames.push({t,p,i,j,lps,msg})
  while(i<t.length){
    if(t[i]===p[j]){save('字符相同，两个指针同时前进。');i++;j++;if(j===p.length){save('匹配起点 · '+(i-j)+'（从 0 开始）');return frames}}
    else if(j){save('失配，模式指针回退至 '+lps[j-1]);j=lps[j-1]}
    else{save('首字符不同，原文指针前进。');i++}
  }
  save('未找到匹配项');return frames
}
function floydTrace(start){
  const d=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i===j?0:Infinity))
  for(const [i,j,w] of graphEdges)d[i][j]=d[j][i]=w
  const frames=[]
  function snapshot(i,msg){frames.push({matrix:d.map(r=>r.slice()),start,i,msg})}
  snapshot(-1,'初始矩阵 · ∞ 表示没有直接连接')
  for(let k=0;k<6;k++){
    let changes=0
    for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(d[i][k]+d[k][j]<d[i][j]){
      d[i][j]=d[i][k]+d[k][j];changes++
    }
    snapshot(k,'加入中转节点 '+'ABCDEF'[k]+'，更新 '+changes+' 个有序点对。')
  }
  return frames
}
function modelTrace(mode,u){
  const result=[]
  for(let i=0;i<=60;i++){
    const t=i/60,theta=t*Math.PI*2
    if(mode==='gradient'){
      const x=4*(1-2*u)**i
      result.push({model:mode,x,msg:'第 '+i+' 次迭代　x = '+x.toFixed(5)+'　损失 = '+(x*x).toFixed(6)})
    }else if(mode==='neural'){
      const x=6*t-3,y=1/(1+Math.exp(-u*x))
      result.push({model:mode,x,y,u,msg:'输入 '+x.toFixed(1)+'　权重 '+u+'　激活值 '+y.toFixed(4)})
    }else if(mode==='cube'){
      result.push({model:mode,theta,u,msg:'绕 Y 轴旋转 '+i*6+'°　俯仰 '+u+'°'})
    }else{
      let E=theta
      for(let k=0;k<10;k++)E-=(E-u*Math.sin(E)-theta)/(1-u*Math.cos(E))
      result.push({model:mode,E,u,msg:'轨道周期 '+(100*t).toFixed(1)+'%　相对距离 '+(1-u*Math.cos(E)).toFixed(3)})
    }
  }
  return result
}

if(typeof module!=='undefined')module.exports={sortTrace,kmpTrace,graphTrace,floydTrace,modelTrace}

const params={neural:['权重',-5,5,.1,1],gradient:['学习率',.01,1,.01,.15],cube:['俯仰角',-80,80,1,25],orbit:['偏心率',0,.8,.05,.5]}
const modes={
  neural:'单神经元 · y = 1 / (1 + exp(−wx))。调整权重，观察 Sigmoid 的方向与斜率。',
  gradient:'梯度下降 · 最小化 x²，从 x = 4 出发。每步令 x ← x − 2ηx，试试 η = 0.5 和 1。',
  cube:'三维旋转 · 对立方体做旋转和透视投影，橙点标记同一顶点。',
  orbit:'开普勒轨道 · 等时间步长，中心天体位于右焦点，距离以半长轴为单位。',
  floyd:'Floyd · 与最短路径实验使用相同的图。每步增加一个允许中转的节点，粗体行对应所选起点。',
  bubble:'冒泡排序 · 相邻元素逆序时交换。每轮把剩余最大值移到末端。',
  insert:'插入排序 · 把下一个元素向左移动到已排序区间的正确位置。',
  select:'选择排序 · 每轮选出未排序区间的最小值，放在区间开头。',
  bfs:'BFS · 按层访问节点，橙线表示搜索树。这里忽略边权。',
  dfs:'DFS · 沿当前分支深入，遇到已访问节点时回溯。这里忽略边权。',
  dijkstra:'Dijkstra · 每次确定一个最近节点。边上数字为权重，节点下方为当前距离。',
  kmp:'KMP · 比较字符，失配时利用前缀表移动模式串。橙色标记当前字符。'
}
let mode,frames=[],pos=0,timer
const stop=()=>{clearInterval(timer);timer=null;$('#run').textContent='播放'}
const stage=$('#stage')
function chart(f){
  const pts=[[42,123],[168,46],[168,200],[340,46],[340,200],[466,123]]
  const svg=['<svg viewBox="0 0 510 255" role="img" aria-label="搜索路径">']
  for(const [a,b,w] of graphEdges){
    const [x,y]=pts[a],[u,v]=pts[b],on=f.parent[a]===b||f.parent[b]===a
    svg.push('<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+(on?'var(--signal)':'var(--soft)')+'" stroke-width="'+(on?4:1.4)+'"/>')
    if(mode==='dijkstra')svg.push('<text x="'+((x+u)/2+9)+'" y="'+((y+v)/2-8)+'">'+w+'</text>')
  }
  pts.forEach(([x,y],i)=>{
    const color=i===f.i?'#ff9717':f.order.includes(i)?'#b5be70':'#e4e4dd'
    svg.push('<g transform="translate('+x+' '+y+')"><circle r="21" fill="'+color+'"/><text y="6" style="fill:#111">'+'ABCDEF'[i]+'</text>'+(mode==='dijkstra'?'<text y="43">'+(isFinite(f.dist[i])?f.dist[i]:'∞')+'</text>':'')+'</g>')
  })
  stage.innerHTML=svg.join('')+'</svg>'
}
function draw(){
  const f=frames[pos]
  stage.replaceChildren()
  $('#prev').disabled=!pos
  $('#step').disabled=$('#run').disabled=pos>=frames.length-1
  if($('#step').disabled)stop()
  $('#count').textContent=f?'步骤 '+pos+' / '+(frames.length-1):''
  if(!f)return
  $('#status').textContent=f.msg
  if(f.model)modelView(f)
  else if(f.matrix)matrixView(f)
  else if(f.a){
    const bars=document.createElement('div');bars.id='bars'
    f.a.forEach((v,k)=>{
      const b=document.createElement('div');b.dataset.value=v;b.style.height=100*v/Math.max(...f.a)+'%'
      b.className=f.pair.includes(k)?'pair':pos===frames.length-1?'done':''
      bars.append(b)
    })
    stage.append(bars);$('#count').textContent+='　比较 '+f.comparisons+' 次　交换 '+f.swaps+' 次'
  }else if(f.order)chart(f)
  else{
    for(const [a,offset,j] of [[f.t,0,f.i],[f.p,f.i-f.j,f.j]]){
      const row=document.createElement('div');row.className='chars';row.style.paddingLeft=offset*28+'px'
      a.forEach((v,k)=>{const b=document.createElement('b');b.textContent=v;if(j===k)b.className='focus';row.append(b)})
      stage.append(row)
    }
    stage.scrollLeft=Math.max(0,f.i*28-stage.clientWidth/2)
    $('#count').textContent+='　前缀表 ['+f.lps.join(', ')+']'
  }
}
function resetLab(){
  stop();frames=[];pos=0
  const previous=mode,hash=location.hash.slice(1)
  mode=Object.hasOwn(modes,hash)?hash:'bubble'
  const model=params[mode],graph=['bfs','dfs','dijkstra','floyd'].includes(mode),sort=!model&&!graph&&mode!=='kmp'
  for(const a of document.querySelectorAll('#algos a'))a.classList.toggle('selected',a.dataset.key===mode)
  $('#sortInput').hidden=$('#analysis').hidden=$('#random').hidden=!sort
  $('#sample').hidden=mode!=='bubble'
  $('#stringInput').hidden=mode!=='kmp';$('#graphInput').hidden=!graph
  $('#explain').textContent=modes[mode]
  $('#params').hidden=!model
  if(model){
    const [name,min,max,step,value]=model,p=$('#param')
    if(previous!==mode)Object.assign(p,{min,max,step,value})
    $('#params label').textContent=name
    $('#value').textContent=p.value
    frames=modelTrace(mode,Number(p.value))
  }else if(mode==='floyd')frames=floydTrace($('#start').selectedIndex)
  else if(graph)frames=graphTrace(mode,$('#start').selectedIndex)
  else if(sort){
    const a=$('#numbers').value.trim().split(/[,，\s]+/).map(Number)
    $('#compare').replaceChildren()
    if(a.length<2||a.length>12||a.some(x=>!Number.isInteger(x)||x<1||x>99))$('#status').textContent='请检查输入范围和数量。'
    else for(const k of ['bubble','insert','select']){
      const steps=sortTrace(k,a),last=steps.at(-1)
      if(mode===k)frames=steps
      const row=document.createElement('div');row.className='rec'
      row.textContent=modes[k].slice(0,4)+'　比较 '+last.comparisons+' 次　交换 '+last.swaps+' 次'
      $('#compare').append(row)
    }
  }else{
    const t=Array.from($('#text').value),p=Array.from($('#pattern').value)
    if(!t.length||!p.length)$('#status').textContent='请填写原文与模式串。'
    else frames=kmpTrace(t,p)
  }
  draw()
}
function play(){timer=setInterval(()=>{if(pos<frames.length-1)pos++;draw()},Number($('#speed').value));$('#run').textContent='暂停'}
$('#run').onclick=()=>timer?stop():play()
$('#step').onclick=()=>{stop();if(pos<frames.length-1)pos++;draw()}
$('#prev').onclick=()=>{stop();if(pos)pos--;draw()}
$('#speed').onchange=()=>{if(timer){stop();play()}}
$('#reset').onclick=resetLab
$('#random').onclick=()=>{$('#numbers').value=Array.from({length:8},()=>1+Math.floor(Math.random()*99)).join(', ');resetLab()}
for(const input of document.querySelectorAll('#lab input,#start'))input.oninput=resetLab
addEventListener('hashchange',resetLab);resetLab()
function modelView(f){
  const line=(x,y,a,b,c='currentColor')=>'<path stroke="'+c+'" stroke-width="2" d="M'+x+' '+y+'L'+a+' '+b+'"/>'
  const dot=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ff9517"/>'
  let h=''
  if(f.model==='cube'){
    const a=f.theta,b=f.u*Math.PI/180
    const points=Array.from({length:8},(_,i)=>{
      const x=(i&1)?1:-1,y=(i&2)?1:-1,z=(i&4)?1:-1
      const X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a)
      const scale=340/(6+Z*Math.cos(b)+y*Math.sin(b))
      return [255+scale*X,124+scale*(y*Math.cos(b)-Z*Math.sin(b))]
    })
    points.forEach((p,i)=>{for(const bit of [1,2,4])if(!(i&bit))h+=line(...p,...points[i|bit],bit===4?'#ff9517':'currentColor')})
    h+=dot(...points[7],6)
  }else if(f.model==='orbit'){
    const b=116*Math.sqrt(1-f.u*f.u)
    h='<ellipse cx="255" cy="126" rx="116" ry="'+b+'" stroke="currentColor" fill="none"/>'+dot(255+116*f.u,126,9)+dot(255+116*Math.cos(f.E),126+b*Math.sin(f.E),5)
  }else{
    const neural=f.model==='neural',value=x=>neural?1/(1+Math.exp(-f.u*x)):x*x
    const point=x=>[255+x*(neural?70:50),223-value(x)*(neural?188:11)]
    h=line(34,223,476,223)+line(255,20,255,230)
    for(let i=-100;i<100;i++)h+=line(...point(i*(neural?.03:.04)),...point((i+1)*(neural?.03:.04)),'#939856')
    h+=line(point(f.x)[0],223,...point(f.x),'#ff9517')+dot(...point(f.x),7)
  }
  stage.innerHTML='<svg viewBox="0 0 510 255" role="img" aria-label="参数演示">'+h+'</svg>'
}
function matrixView(f){
  const table=document.createElement('table')
  for(let r=-1;r<6;r++){
    const tr=table.insertRow()
    for(let c=-1;c<6;c++){
      const td=tr.insertCell()
      td.textContent=r<0||c<0?'ABCDEF'[Math.max(r,c)]||'':Number.isFinite(f.matrix[r][c])?f.matrix[r][c]:'∞'
      if(r===f.start)td.style.fontWeight='bold'
      if(f.i>=0&&(r===f.i||c===f.i))td.style.background='var(--panel)'
    }
  }
  stage.append(table)
}
