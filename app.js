'use strict';
// 旧缓存的 index（.shell 结构）配到新 JS 时，直接换成当前结构，绝不白屏或只剩列表。
if(!document.querySelector('.blog')){document.body.dataset.view='stream';document.body.innerHTML="<div class=\"blog\">\n    <header class=\"head\">\n      <div class=\"head-title\">\n        <a class=\"brand\" href=\"#/\">Kevin</a>\n        <span>项目记录 · 国际新闻</span>\n      </div>\n      <div class=\"head-tools\">\n        <nav class=\"capsule\" aria-label=\"主导航\">\n          <a href=\"#/\" data-nav=\"home\">文章</a>\n          <a href=\"#/news\" data-nav=\"news\">新闻</a>\n          <a href=\"#/projects\" data-nav=\"projects\">项目</a>\n          <a href=\"#/about\" data-nav=\"about\">关于</a>\n        </nav>\n        <button id=\"sync-button\" class=\"circle-btn\" type=\"button\" aria-label=\"重新载入数据\" title=\"重新载入数据\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 12a9 9 0 1 1-2.64-6.36\"/><path d=\"M21 3v6h-6\"/></svg>\n        </button>\n        <button id=\"theme-toggle\" class=\"circle-btn\" type=\"button\" aria-label=\"外观：跟随系统\" title=\"外观：跟随系统\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 1 0 18Z\" fill=\"currentColor\" stroke=\"none\"/></svg>\n        </button>\n      </div>\n      <label class=\"search-pill\">\n        <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.8-3.8\"/></svg>\n        <input id=\"card-search\" type=\"search\" placeholder=\"搜索文章、新闻、项目\" autocomplete=\"off\" aria-label=\"搜索文章、新闻、项目\">\n        <button id=\"search-clear\" class=\"search-clear\" type=\"button\" aria-label=\"清除搜索\" hidden>×</button>\n      </label>\n    </header>\n    <aside class=\"stream\" aria-label=\"博客卡片\">\n      <div id=\"card-flow\" class=\"card-flow\"></div>\n      <footer class=\"stream-footer\"><span id=\"sync-status\">正在载入…</span><span id=\"theme-status\">外观：跟随系统</span></footer>\n    </aside>\n    <main class=\"detail\" id=\"detail\" tabindex=\"-1\"><div class=\"detail-inner\" id=\"app\"><p class=\"muted\">正在载入…</p></div></main>\n  </div>";}
const app=document.querySelector('#app'), detail=document.querySelector('#detail'),
  flow=document.querySelector('#card-flow'), search=document.querySelector('#card-search'),
  clearBtn=document.querySelector('#search-clear');
let content=null, news=[], section='all', selected=new Set();
const scrollPos={}, smallScreen=matchMedia('(max-width:820px)'); let currentHash=null;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// 日期和版本号整段不拆，窄卡片里宁可整段换行，也不出现「2026-12- / 15」
const noBreak=t=>esc(t).replace(/\d{4}-\d{2}-\d{2}|v\d+(?:\.\d+)+|新闻摘要/g,m=>`<span class="nowrap">${m}</span>`);
const metaHtml=t=>String(t).split(' · ').map(x=>`<span class="nowrap">${esc(x)}</span>`).join(' · ');
function setNav(name){document.querySelectorAll('[data-nav]').forEach(a=>{const on=a.dataset.nav===name;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}

function newsCard(n){return{id:`news:${n.date}`,href:`#/news/${n.date}`,meta:`国际新闻 · ${n.date}`,title:`${n.date} 新闻摘要`,summary:n.international[0]||''}}
function postCard(p){return{id:`post:${p.id}`,href:`#/post/${p.id}`,meta:[p.date,p.category].filter(Boolean).join(' · '),title:p.title,summary:p.summary}}
function projectCard(p){return{id:`project:${p.post}`,href:`#/post/${p.post}`,meta:`${p.version} · ${p.status}`,title:p.name,summary:p.description}}
function allCards(){
  return [...(news[0]?[newsCard(news[0])]:[]),
    ...content.posts.map(postCard),
    ...content.projects.map(projectCard),
    ...news.slice(1).map(newsCard)];
}
function cardsFor(){
  if(section==='news') return news.map(newsCard);
  if(section==='projects') return content.projects.map(projectCard);
  return allCards();
}
function renderStream(){
  const q=search.value.trim().toLowerCase();
  clearBtn.hidden=!search.value;
  const shown=cardsFor().filter(c=>!q||`${c.meta} ${c.title} ${c.summary}`.toLowerCase().includes(q));
  flow.innerHTML=shown.length
    ? shown.map(c=>`<a class="card${selected.has(c.id)?' selected':''}" href="${esc(c.href)}"><div class="card-meta">${metaHtml(c.meta)}</div><h2>${noBreak(c.title)}</h2><p>${esc(c.summary)}</p></a>`).join('')
    : `<p class="stream-empty">没有匹配「${esc(search.value.trim())}」的内容。</p>`;
}
function setPage(nav,sec,view,sel=[]){
  setNav(nav); section=sec; selected=new Set(sel);
  document.body.dataset.view=view; renderStream();
}
function postRow(p){return `<article class="row"><div class="meta">${esc(p.date||p.category)}${p.date?`<br>${esc(p.category)}`:''}</div><div><h3><a href="#/post/${esc(p.id)}">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p></div></article>`}
function projectRow(p){return `<article class="row"><div class="meta">${esc(p.version)}<br>${esc(p.status)}</div><div><h3><a href="#/post/${esc(p.post)}">${esc(p.name)}</a></h3><p>${esc(p.description)}</p></div></article>`}
function home(){
  setPage('home','all','stream'); document.title='个人博客';
  const latest=news[0];
  app.innerHTML=`
  <header class="intro"><h1>项目记录</h1><p>正在做的 iOS 项目，以及每天的国际新闻摘要。版本状态按实际情况记录。</p><p class="stats">${content.posts.length} 篇文章 · ${content.projects.length} 个项目 · ${news.length} 期新闻</p></header>
  ${latest?`<div class="glass-panel latest-news"><div class="meta">国际新闻 · ${esc(latest.date)}</div><h2><a href="#/news/${esc(latest.date)}">${esc(latest.date)} 新闻摘要</a></h2><ol>${latest.international.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="more"><a href="#/news/${esc(latest.date)}">阅读本期</a> · <a href="#/news">全部归档</a></p></div>`:''}
  <section><div class="section-head"><h2>文章</h2></div>${content.posts.map(postRow).join('')}</section>
  <section><div class="section-head"><h2>项目</h2><a href="#/projects">全部项目</a></div>${content.projects.map(projectRow).join('')}</section>
  <div class="watermark" aria-hidden="true">K</div>`;
}
function post(id){
  const p=content.posts.find(x=>x.id===id);
  setPage('home','all','detail',[`post:${id}`,`project:${id}`]);
  if(!p){app.innerHTML='<h1 class="page-title">文章不存在</h1><p><a href="#/">返回首页</a></p>';return}
  document.title=`${p.title} · 个人博客`;
  app.innerHTML=`<article><a class="back" href="#/">← 文章</a><h1>${esc(p.title)}</h1><div class="meta">${esc([p.date,p.category].filter(Boolean).join(' · '))}</div><p class="lede">${esc(p.summary)}</p>${p.sections.map(s=>`<h2>${esc(s.heading)}</h2>${s.paragraphs.map(x=>`<p>${esc(x)}</p>`).join('')}`).join('')}</article>`;
}
function newsArchive(){
  setPage('news','news','stream'); document.title='国际新闻 · 个人博客';
  app.innerHTML=`<h1 class="page-title">国际新闻</h1><p class="page-note">每日摘要，分国际和中国两部分。内容为事实转述，每条注明来源。</p>${news.map(n=>`<div class="archive-row"><a href="#/news/${esc(n.date)}">${esc(n.date)}</a><span>国际 ${n.international.length} 条 · 中国 ${n.china.length} 条</span></div>`).join('')}`;
}
function newsIssue(date){
  const n=news.find(x=>x.date===date);
  setPage('news','news','detail',[`news:${date}`]);
  if(!n){app.innerHTML='<h1 class="page-title">这一期不存在</h1><p><a href="#/news">返回归档</a></p>';return}
  document.title=`${n.date} 国际新闻 · 个人博客`;
  const list=items=>`<ol class="news-list">${items.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol>`;
  app.innerHTML=`<article><a class="back" href="#/news">← 国际新闻</a><h1>${esc(n.date)} 新闻摘要</h1><h2>国际</h2>${list(n.international)}<h2>中国</h2>${list(n.china)}</article>`;
}
function projects(){
  setPage('projects','projects','stream'); document.title='项目 · 个人博客';
  app.innerHTML=`<h1 class="page-title">项目</h1><p class="page-note">当前版本和验证状态。</p>${content.projects.map(projectRow).join('')}`;
}
function about(){
  setPage('about','all','detail'); document.title='关于 · 个人博客';
  app.innerHTML=`<article><h1 class="page-title">关于</h1>${content.about.paragraphs.map(x=>`<p>${esc(x)}</p>`).join('')}<h2>音乐</h2><ul class="plain-list">${content.about.music.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`;
}
function route(){
  if(!content)return;
  const h=location.hash||'#/';
  if(currentHash&&currentHash!==h)scrollPos[currentHash]=window.scrollY;
  if(h==='#/'||h==='#')home();
  else if(h==='#/news')newsArchive();
  else if(h.startsWith('#/news/'))newsIssue(decodeURIComponent(h.slice(7)));
  else if(h==='#/projects')projects();
  else if(h==='#/about')about();
  else if(h.startsWith('#/post/'))post(decodeURIComponent(h.slice(7)));
  else home();
  detail.scrollTo({top:0,behavior:'auto'});
  window.scrollTo(0,smallScreen.matches?(scrollPos[h]||0):0);
  currentHash=h;
}
function themeMode(){return document.documentElement.dataset.theme||'system'}
function paintTheme(){
  const m=themeMode(), label=`外观：${m==='system'?'跟随系统':m==='dark'?'深色':'浅色'}`;
  const b=document.querySelector('#theme-toggle');
  b.title=label; b.setAttribute('aria-label',label);
  document.querySelector('#theme-status').textContent=label;
}
document.querySelector('#theme-toggle').addEventListener('click',()=>{
  const next=themeMode()==='system'?'dark':themeMode()==='dark'?'light':'system';
  if(next==='system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme=next;
  try{if(next==='system')localStorage.removeItem('kevin-blog-theme-mode');else localStorage.setItem('kevin-blog-theme-mode',next)}catch(e){}
  paintTheme();
});
paintTheme();
let searchQueued=false;
search.addEventListener('input',()=>{
  if(!content||searchQueued)return; searchQueued=true;
  requestAnimationFrame(()=>{searchQueued=false;
    if(smallScreen.matches&&search.value.trim())document.body.dataset.view='stream';
    renderStream()});
});
clearBtn.addEventListener('click',()=>{search.value='';if(content)renderStream();search.focus()});
addEventListener('hashchange',route);
async function load(force=false){
  const opts={cache:force?'no-store':'default'};
  const [c,n]=await Promise.all([
    fetch('content.json',opts).then(r=>{if(!r.ok)throw new Error('content');return r.json()}),
    fetch('news.json',opts).then(r=>{if(!r.ok)throw new Error('news');return r.json()})
  ]);
  content=c; news=[...n].sort((a,b)=>b.date.localeCompare(a.date));
  document.querySelector('#sync-status').textContent=news[0]?`最新新闻 ${news[0].date}`:'已载入';
  route();
}
document.querySelector('#sync-button').addEventListener('click',async e=>{
  const b=e.currentTarget; b.disabled=true; b.classList.add('spinning');
  try{await load(true)}catch(err){document.querySelector('#sync-status').textContent='载入失败'}
  b.disabled=false; b.classList.remove('spinning');
});
function showError(){
  document.querySelector('#sync-status').textContent='载入失败';
  const msg='<p class="muted">数据没载入进来，可能是网络慢。</p><button class="retry-btn" type="button">重试</button>';
  flow.innerHTML=msg; app.innerHTML='<h1 class="page-title">载入失败</h1>'+msg;
  document.querySelectorAll('.retry-btn').forEach(b=>b.addEventListener('click',()=>load(true).catch(showError)));
}
load().catch(showError);
