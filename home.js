let scene=0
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
  if(scene>1)return extra(g,scene,disc,halo,line)
  if(scene===1){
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

if($('#notes input')){
  const search=$('#notes input')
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
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!$('#finder').open&&document.activeElement!==search){e.preventDefault();search.focus()}})
}
function extra(g,n,disc,halo,line){
  if(n===2){
    const grad=g.createLinearGradient(150,0,760,440)
    grad.addColorStop(0,'#fbab27');grad.addColorStop(1,'#f3430c')
    disc(444,244,205,grad)
    for(let k=0;k<38;k++){
      const y=230+k*7
      g.fillStyle='#efe9db';g.fillRect(150,y,600,1+k*.16)
    }
    for(let i=0;i<8;i++)line('M120 '+(386+i*7)+' Q430 '+(-210+i*21)+' 828 '+(330+i*6),'#191818',i?1:4)
    for(let x=165;x<740;x+=8)line('M'+x+' 393v'+(x%40===5?17:6),'#151515')
    g.fillStyle='#161616';g.font='900 26px Arial';g.fillText('Horizon Arc',450,211)
    g.fillRect(245,283,91,96);g.fillRect(265,228,18,85);g.fillRect(305,193,4,150)
  }else{
    for(let i=1;i<640;i++)disc(i*113%897,i*i*79%499,i%17?.6:1.4,'#fffc')
    halo(460,234,232,[[0,'#fff'],[.13,'#cedaff99'],[1,'#3348b800']])
    g.save();g.translate(460,234);g.scale(1,.035);halo(0,0,410,[[0,'#fff'],[1,'#bbceff00']]);g.restore()
    for(let i=0;i<10;i++){
      const x=450+324*Math.cos(.628*i+.24),y=240+152*Math.sin(.628*i+.24)
      disc(x,y,26,'#fff');disc(x+(x-450)/85,y+(y-240)/35,26,'#0b0c12')
    }
    g.font='bold 14px Arial';g.fillStyle='#fff';g.fillText('BEYOND THE SKY',396,296)
  }
}
function present(){
  const hero=$('.hero')
  hero.className='hero '+['','eclipse','alt','alt deep'][scene]
  $('#scene').textContent='0'+(scene+1)+'　/　04　 →'
  $('#scene').setAttribute('aria-label',['特里蒙','日蚀','弧光计划','天穹之外'][scene]+'，切换下一场景')
  paint()
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)
    $('canvas').animate([{opacity:.35,clipPath:'inset(0 85% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:480,easing:'ease-out'})
}
present()
$('#scene').onclick=()=>{scene=(scene+1)%4;present()}
const motion=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)')
$('.hero').onpointermove=e=>{
  if(!motion.matches)return
  const r=e.currentTarget.getBoundingClientRect()
  $('.orbital').style.transform='translateX('+(((e.clientX-r.left)/r.width-.5)*14)+'px)'
}
$('.hero').onpointerleave=()=>$('.orbital').style.transform=''
