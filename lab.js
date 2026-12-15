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

