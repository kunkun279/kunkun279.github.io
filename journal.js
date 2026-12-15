const $=s=>document.querySelector(s)
$('#mode').onclick=()=>{
  const h=document.documentElement
  h.dataset.mode=h.dataset.mode==='dark'?'light':'dark'

  try{localStorage.setItem('rl-mode',h.dataset.mode)}catch{}
}
if ($('[data-labels]') && $('.section h1').textContent==='标签'){
  const selectTopic=()=>{
    let label
    try{label=decodeURIComponent(location.hash.slice(1))}catch{}
    const options=[...document.querySelectorAll('[data-label]')]
    if(!options.some(x=>x.dataset.label===label)) label='全部'
    for(const a of options)a.classList.toggle('selected',a.dataset.label===label)
    for(const a of document.querySelectorAll('[data-labels]'))a.hidden=label!=='全部'&&!JSON.parse(a.dataset.labels).includes(label)
    $('#topicTotal').textContent=label+'　/　'+document.querySelectorAll('[data-labels]:not([hidden])').length+' 篇'
  }
  addEventListener('hashchange',selectTopic);selectTopic()
}
{
  const modal=$('#finder'),input=$('#query'),hits=$('#hits')
  let docs,selected=0
  function highlight(el,text,key){
    const start=text.toLowerCase().indexOf(key)
    if(!key||start<0){el.textContent=text;return}
    const mark=document.createElement('mark')
    mark.textContent=text.slice(start,start+key.length)
    el.append(text.slice(0,start),mark,text.slice(start+key.length))
  }
  function select(i){
    if(!hits.children.length)return
    selected=(i+hits.children.length)%hits.children.length
    Array.from(hits.children).forEach((a,n)=>a.classList.toggle('chosen',n===selected))
    hits.children[selected].scrollIntoView({block:'nearest'})
  }
  function render(){
    if(!docs)return
    const key=input.value.trim().toLowerCase()
    const list=docs.map(d=>({...d,rank:d.title.toLowerCase().includes(key)?3:d.tag.toLowerCase().includes(key)?2:d.body.toLowerCase().includes(key)?1:0})).filter(d=>d.rank).sort((a,b)=>b.rank-a.rank)
    hits.replaceChildren()
    $('#matches').textContent=list.length?'匹配 '+list.length+' 条记录':'没有找到匹配项'
    for(const d of list){
      const a=document.createElement('a'),b=document.createElement('b'),p=document.createElement('p')
      a.href=d.url
      highlight(b,d.title+'　/　'+d.tag,key)
      const offset=Math.max(0,d.body.toLowerCase().indexOf(key)-30)
      highlight(p,(offset?'…':'')+d.body.slice(offset,offset+100),key)
      a.append(b,p);hits.append(a)
    }
    select(0)
  }
  async function open(){
    if(!modal.open)modal.showModal()
    input.focus();input.select()
    if(!docs){
      $('#matches').textContent='正在加载本地索引…'
      try{
        const res=await fetch('/fulltext.json',{cache:'no-cache'})
        if(!res.ok)throw Error()
        docs=await res.json()
      }catch{$('#matches').textContent='索引加载失败，关闭后重试';return}
    }
    render()
  }
  $('#find').onclick=open
  $('#closeSearch').onclick=()=>modal.close()
  input.oninput=render
  addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open();return}
    if(!modal.open||e.isComposing)return
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();select(selected+(e.key==='ArrowDown'?1:-1))}
    if(e.key==='Enter'&&e.target===input){e.preventDefault();hits.children[selected]?.click()}
  })
}
