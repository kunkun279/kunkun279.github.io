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
  }
  addEventListener('hashchange',selectTopic);selectTopic()
}
