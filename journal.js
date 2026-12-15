const $=s=>document.querySelector(s)
let night=false
function paint(){
  const c=$('canvas')
  if(!c)return
  const g=c.getContext('2d')
  c.width=1800;c.height=1000
  g.scale(2,2)
  const line=(path,col,w=1)=>{
    g.lineWidth=w;g.strokeStyle=col;g.stroke(new Path2D(path))
  }
  function disc(x,y,r,col){
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=col;g.fill()
  }
  function halo(x,y,r,stops){
    const grad=g.createRadialGradient(x,y,0,x,y,r)
    stops.forEach(([p,k])=>grad.addColorStop(p,k))
    disc(x,y,r,grad)
  }
  const white='#ffffef',orange='#ffa014',ink='#171615'
  if(night){
    for(let i=0;i<515;i++)disc(i*257%900,i*i*31%501,i%15?.55:1.3,'#fff9')
    halo(445,253,248,[[0,white],[.63,'#fcf4dd'],[.7,'#bcb7a891'],[1,'#fff0']])
    disc(445,253,162,white);disc(454,262,164,'#0b0b0e')
    g.save();g.translate(435,249);g.rotate(-.22)
    for(let k=0;k<5;k++){
      g.beginPath();g.ellipse(0,0,400+k*3,49+k*3,0,0,Math.PI*2)
      g.strokeStyle=k?'#fff6':white;g.lineWidth=k?1:3;g.stroke()
    }
    g.scale(1,.07);halo(-150,0,310,[[0,white],[1,'#fff0']]);g.restore()
    halo(310,167,65,[[0,white],[.1,'#fffedfbd'],[1,'#fff0']])
    g.fillStyle=white;g.font='bold 15px Arial';g.fillText('02    /    ECLIPSE',410,264)
    return
  }
  halo(439,252,278,[[0,'#09080a'],[.68,'#0e0c10'],[.79,'#17131a'],[.86,'#35302d'],[.94,'#b5c07899'],[1,'#b5c07800']])
  for(const [x,y,o] of [[253,242,1],[298,197,.95],[343,242,.63],[388,197,.34],[388,287,.24],[433,332,.8],[478,197,.18],[523,242,.32],[568,287,.75],[613,242,1],[523,332,.35],[388,377,.7]]){
    g.save();g.translate(x,y);g.rotate(Math.PI/4);g.globalAlpha=o
    const a=g.createLinearGradient(-30,0,30,0);a.addColorStop(0,'#e3e5ab');a.addColorStop(1,'#838761')
    g.fillStyle=a;g.fillRect(-31,-31,62,62);g.restore()
  }
  for(const [x,w] of [[412,3],[418,1],[426,10],[437,2],[467,1],[589,4],[598,1]])line('M'+x+' 0V500',white,w)
  line('M285 -8C285 81 426 71 426 205V510',white,9)
  line('M190 -10L373 138Q451 201 451 264V410Q451 460 495 510M604 -8C604 125 451 115 451 258M451 0V500',orange,8)
  for(let i=0;i<12;i++)line('M394 '+(i*6)+'H430',ink,2)
  for(const x of [418,451,589]){disc(x,242,8,ink);disc(x,242,4,white)}
  g.fillStyle=white;g.font='bold 18px Arial';g.fillText('Trimounts',466,248)
  g.font='12px Consolas';g.fillText('01 / COLUMBIA',467,265)
  g.fillStyle=ink;g.fillRect(355,424,190,26);g.fillStyle=white;g.font='bold 13px Arial';g.fillText('TRIMOUNTS    /    特里蒙',376,442)
}
paint()
if($('#scene'))$('#scene').onclick=()=>{
  night=!night
  $('.hero').classList.toggle('eclipse',night)
  $('#scene').textContent=night?'02　/　02　 ←':'01　/　02　 →'
  paint()
}

$('#mode').onclick=()=>{
  const h=document.documentElement
  h.dataset.mode=h.dataset.mode==='dark'?'light':'dark'
  paint()
  try{localStorage.setItem('rl-mode',h.dataset.mode)}catch{}
}
if($('input')){
  const search=$('input')
  function filter(){
    const tag=$('.tabs [aria-pressed=true]').textContent
    let n=0
    for(const row of document.querySelectorAll('.row')){
      row.hidden=(tag!=='全部'&&row.dataset.tag!==tag)||!row.textContent.toLowerCase().includes(search.value.trim().toLowerCase())
      if(!row.hidden)n++
    }
    $('#empty').hidden=!!n
  }
  search.oninput=filter
  document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{
    $('.tabs [aria-pressed=true]').setAttribute('aria-pressed','false')
    b.setAttribute('aria-pressed','true');filter()
  })
  document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==search){e.preventDefault();search.focus()}})
}else if($(".reading")){
  document.querySelectorAll('.prose :is(h2,h3,h4,h5)').forEach((h,i)=>{
    h.id=h.id||'part-'+i
    const a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;$('aside').append(a)
  })
  if(!$('aside a'))$('aside').hidden=true
  const update=()=>$('progress').value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
  addEventListener('scroll',update,{passive:true});update()
  document.querySelectorAll('pre').forEach(pre=>{
    const text=pre.textContent,b=document.createElement('button')
    b.textContent='复制';pre.prepend(b)
    b.onclick=async()=>{try{await navigator.clipboard.writeText(text);b.textContent='已复制'}catch{b.textContent='请手动复制'}setTimeout(()=>b.textContent='复制',1800)}
  })
}

if ($('[data-labels]') && $('.section h1').textContent==='标签'){
  const selectTopic=()=>{
    let label
    try{label=decodeURIComponent(location.hash.slice(1))}catch{}
    const options=[...document.querySelectorAll('[data-label]')]
    if(!options.some(x=>x.dataset.label===label)) label='全部'
    for(const a of options)a.classList.toggle('selected',a.dataset.label===label)
    for(const a of document.querySelectorAll('[data-labels]'))a.hidden=label!=='全部'&&!JSON.parse(a.dataset.labels).includes(label)
  }
  addEventListener('hashchange',selectTopic);selectTopic()
}
if($('#lab')){
  let a,i,end,timer,total,steps
  const stop=()=>{clearInterval(timer);timer=null;$('#run').textContent='播放'}
  function draw(msg){
    $('#status').textContent=msg
    $('#bars').replaceChildren(...a.map((v,k)=>{
      const b=document.createElement('div')
      b.dataset.value=b.textContent=v;b.style.height=100*v/Math.max(...a)+'%'
      b.className=k>end?'done':k===i||k===i+1?'pair':''
      return b
    }))
    $('#count').textContent=a.length?'当前序列长度 '+a.length+'，共需比较 '+total+' 次，已完成 '+steps+' 次。':''
    $('#run').disabled=$('#step').disabled=!end
    if(!end)stop()
  }
  function reset(){
    stop()
    a=$('#numbers').value.trim().split(/[,，\s]+/).map(Number)
    if(a.length<2||a.length>12||a.some(v=>!Number.isInteger(v)||v<1||v>99)){
      a=[];end=0;draw('请检查输入范围和数量。');return
    }
    i=steps=0;end=a.length-1;total=a.length*end/2
    draw('橙色表示下一组要比较的数，绿色表示已经就位。')
  }
  function step(){
    if(!end)return
    const x=a[i],y=a[i+1]
    if(x>y)[a[i],a[i+1]]=[y,x]
    steps++
    if(++i===end){i=0;end--}
    draw(end?'第 '+steps+' 次比较 · '+x+' 和 '+y+(x>y?'，交换位置。':'，保持顺序。'):'排序完成 · '+a.join(' ≤ '))
  }
  $('#run').onclick=()=>{if(timer)return stop();$('#run').textContent='暂停';timer=setInterval(step,460)}
  $('#step').onclick=()=>{stop();step()}
  $('#reset').onclick=$('#numbers').oninput=reset
  $('#random').onclick=()=>{$('#numbers').value=Array.from({length:8},()=>1+Math.floor(Math.random()*99)).join(', ');reset()}
  reset()
}

