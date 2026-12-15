const headings=[...document.querySelectorAll('.prose :is(h1,h2,h3,h4,h5,h6)')]
const links=headings.map((h,i)=>{
  h.id=h.id||'part-'+i
  const a=document.createElement('a')
  a.href='#'+h.id;a.textContent=h.textContent
  $('aside').append(a)
  const m=a.cloneNode(true)
  m.onclick=()=>$('#mobile-toc').open=false
  $('#mobile-toc').append(m)
  return a
})
if(!links.length){$('aside').hidden=true;$('#mobile-toc').hidden=true}
const key='reading:'+document.querySelector('link[rel=canonical]').href
function update(){
  const progress=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
  $('progress').value=progress
  const active=Math.max(0,headings.filter(h=>h.getBoundingClientRect().top<=100).length-1)
  links.forEach((a,i)=>a.classList.toggle('active',active===i))
}
addEventListener('scroll',update,{passive:true});update()
try{
  const y=Number(localStorage.getItem(key))
  if(y>150){
    const b=document.createElement('button');b.textContent='继续上次阅读 ↓';b.className='back'
    b.onclick=()=>{b.remove();scrollTo(0,y)}
    $('.metadata').append(b)
  }
}catch{}
addEventListener('pagehide',()=>{try{localStorage.setItem(key,$('progress').value>.98?0:scrollY)}catch{}})
for(const img of document.querySelectorAll('.prose img')){
  img.loading='lazy';img.decoding='async';img.tabIndex=0
  img.onclick=e=>{
    e.preventDefault()
    const dialog=document.createElement('dialog')
    dialog.append(img.cloneNode());document.body.append(dialog)
    dialog.onclick=()=>dialog.close()
    dialog.onclose=()=>dialog.remove()
    dialog.showModal()
  }
  img.onkeydown=e=>{if(e.key==='Enter')img.click()}
}
for(const pre of document.querySelectorAll('.prose pre')){
  if(pre.closest('.gutter'))continue
  const block=pre.closest('figure.highlight')||pre
  const lang=block.classList[1]||pre.querySelector('code')?.className.replace('language-','')||'text'
  const lines=[...pre.querySelectorAll('.line')]
  const text=lines.length?lines.map(x=>x.textContent).join('\n'):pre.textContent
  const box=document.createElement('div'),details=document.createElement('details'),summary=document.createElement('summary'),copy=document.createElement('button')
  box.className='sourcebox';details.open=true
  summary.textContent=lang.toUpperCase()+'　 /　'+text.split('\n').length+' 行'
  copy.textContent='复制'
  copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(text);copy.textContent='已复制'}
    catch{const t=document.createElement('textarea');t.value=text;box.append(t);t.select();if(document.execCommand('copy')){t.remove();copy.textContent='已复制'}else copy.textContent='请手动复制'}
    setTimeout(()=>copy.textContent='复制',1800)
  }
  block.before(box);box.append(copy,details);details.append(summary,pre)
  if(block!==pre)block.remove()
}
