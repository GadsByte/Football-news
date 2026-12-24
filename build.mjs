import {mkdirSync,writeFileSync,cpSync} from 'node:fs'
import stories from './stories.mjs'
mkdirSync('dist',{recursive:true})
for(const file of ['images','style.css','app.js','ball.svg']) cpSync(file,'dist/'+file,{recursive:true})
const icon=(d)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true">${d}</svg>`
const bookmark=icon('<path d="M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16L5 21Z"/>')
const brand='<a href="/" class="brand"><img src="/ball.svg" alt="">EXTRA<i>TIME</i></a>'
const image=s=>`<img class="photo" src="/images/${s.slug}.webp" alt="">`
const meta=s=>`<small>${s.save} <b>·</b> ${Math.ceil(s.body.split(' ').length/180)} min read</small>`
const label=s=>`<strong>${s.club}</strong>`
const link=s=>`<a href="/${s.slug}/">`
const card=(s,kind='card')=>`<article class="${kind}" data-id="${s.slug}">${link(s)}${image(s)}<div>${label(s)}<h3>${s.title}</h3>${meta(s)}</div></a></article>`
const grid=list=>`<section class="grid">${list.map(s=>card(s)).join('')}</section>`
const sections=['Midlands','Journeyman']
function page(path,title,html,active='',desc='Independent football writing from two Football Manager saves.'){
 mkdirSync('dist/'+path,{recursive:true})
 writeFileSync('dist/'+path+'/index.html',`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} | Extra Time</title><meta name="description" content="${desc}"><link rel="icon" href="/ball.svg"><link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script></head>
<body><header><div class="wrap">${brand}<nav>${['Home',...sections,'All stories'].map((n,i)=>`<a href="/${['','midlands/','journeyman/','archive/'][i]}" ${active===n?'aria-current="page"':''}>${n}</a>`).join('')}</nav>
<div class="tools"><a aria-label="Search stories" href="/archive/#search">${icon('<circle cx="10" cy="10" r="7"/><path d="M15 15L21 21"/>')}</a><a href="/saved/" aria-label="Saved stories">${bookmark}</a></div></div></header>
<main class="wrap">${html}</main><footer><div class="wrap">${brand}<p>Independent coverage of two fictional Football Manager saves.<br>All scenes are AI illustrations. Unofficial fan publication.</p></div></footer></body></html>`)
}
const [lead,...rest]=stories
page('','Football Manager stories',`<div class="eyebrow">Football Manager &nbsp; / &nbsp; Save stories</div>
<div class="top"><article class="hero">${link(lead)}${image(lead)}<div><em>Big read</em><h1>${lead.title}</h1><p>${lead.intro}</p>${meta(lead)}</div></a></article>
<aside><h2>Top stories</h2>${rest.slice(0,3).map(s=>card(s,'row')).join('')}</aside></div>
<div class="section"><h2>More stories</h2><a href="/archive/">View all →</a></div>${grid(rest.slice(3))}`,'Home')
for(const [i,section] of sections.entries()){
 page(section.toLowerCase(),section,`<h1>${section}</h1><p>${i?'From Japan’s third tier to Dortmund, Boundary Park and Anfield.':'Twelve years at Kidderminster Harriers, then a new chapter at Coventry City.'}</p>${grid(stories.filter(s=>s.save===section))}`,section)
}
page('archive','All stories',`<h1>All stories</h1><input type="search" id="search" placeholder="Search by club, player or story…" aria-label="Search all articles"><p id="status" role="status"></p>${grid(stories)}`,'All stories')
writeFileSync('dist/index.json',JSON.stringify(stories))
page('saved','Saved stories',`<h1>Saved stories</h1><p id="saved">Your bookmarks are stored in this browser.</p>${grid(stories)}`)
for(const s of stories){
 page(s.slug,s.title,`<article class="story"><a class="back" href="/${s.save.toLowerCase()}/">← ${s.save}</a>
 <div>${label(s)} · ${s.type}</div><h1>${s.title}</h1><p class="intro">${s.intro}</p>
 <div class="bar">${meta(s)}<button data-save="${s.slug}">${bookmark}<span>Save story</span></button></div>
 ${image(s)}<div class="copy">${s.body.split('\n\n').map(t=>{
  if(t.startsWith('## '))return '<h2>'+t.slice(3)+'</h2>'
  if(t.startsWith('> '))return '<blockquote>'+t.slice(2)+'</blockquote>'
  if(t.startsWith('*'))return '<p class="note">'+t.slice(1,-1)+'</p>'
  return '<p>'+t+'</p>'
 }).join('')}</div></article>
 <h2>More from ${s.save}</h2>${grid(stories.filter(t=>s.save===t.save&&s!==t).slice(0,3))}`,s.save,s.intro)
}
