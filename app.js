const cards=[...document.querySelectorAll('[data-id]')]
const saved=document.querySelector('#saved')
const button=document.querySelector('[data-save]')
const search=document.querySelector('#search')
function refresh(){
 try {
  if(saved){
   cards.forEach(c=>c.hidden=!localStorage.getItem('et:'+c.dataset.id))
   if(cards.every(c=>c.hidden))saved.innerHTML='No saved stories yet. Open an article and select Save story. <a href="/archive/">Explore all stories →</a>'
  }
  if(button){
   const key='et:'+button.dataset.save
   const on=!!localStorage.getItem(key)
   button.setAttribute('aria-pressed',String(on))
   button.querySelector('span').textContent=on?'Saved':'Save story'
   button.onclick=()=>{
    try {on?localStorage.removeItem(key):localStorage.setItem(key,'1');refresh()}
    catch {button.textContent='Storage unavailable'}
   }
  }
 }catch{(saved||button).textContent='Browser storage unavailable'}
}
refresh()
window.onpageshow=window.onstorage=refresh
if(search){
 if(location.hash==='#search')search.focus()
 const statusLine=document.querySelector('#status')
 let index={}
 function filter(){
  const query=search.value.trim().toLowerCase().split(/\s+/)
  cards.forEach(c=>{
   const text=index[c.dataset.id]||c.textContent.toLowerCase()
   c.hidden=!query.every(word=>text.includes(word))
  })
  const count=cards.filter(c=>!c.hidden).length
  statusLine.textContent=count?count+(count===1?' story':' stories'):'No matching stories. Try another player or club.'
 }
 search.oninput=filter
 fetch('/index.json').then(r=>r.json()).then(list=>{
  list.forEach(s=>index[s.slug]=Object.values(s).join(' ').toLowerCase())
  filter()
 }).catch(filter)
}
