'use strict';
const app=document.querySelector('#app');
let content=null, news=[], railCards=[], selectedHref='';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function setNav(name){document.querySelectorAll('[data-nav]').forEach(a=>{const on=a.dataset.nav===name;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}

function card(href,date,title,summary){return {href,date,title,summary}}
function cardsFor(section){
 if(section==='news') return news.map(n=>card(`#/news/${n.date}`,n.date,`${n.date} 新闻摘要`,n.international[0]||''));
 if(section==='projects') return content.projects.map(p=>card(`#/post/${p.post}`,`${p.version} · ${p.status}`,p.name,p.description));
 if(section==='about') return [card('#/about','关于','Kevin',content.about.paragraphs[0]),...content.about.music.map(x=>card('#/about','音乐',x,''))];
 const latest=news[0];
 return [...(latest?[card(`#/news/${latest.date}`,latest.date,`${latest.date} 新闻摘要`,latest.international[0]||'')]:[]),
  ...content.posts.map(p=>card(`#/post/${p.id}`,p.date||p.category,p.title,p.summary)),
  ...content.projects.map(p=>card(`#/post/${p.post}`,`${p.version} · ${p.status}`,p.name,p.description))];
}
function renderRail(section,selected=''){
 selectedHref=selected; railCards=cardsFor(section);
 const q=document.querySelector('#card-search').value.trim().toLowerCase();
 const shown=railCards.filter(c=>!q||`${c.date} ${c.title} ${c.summary}`.toLowerCase().includes(q));
 document.querySelector('#rail-cards').innerHTML=shown.length?shown.map((c,i)=>`<a class="rail-card${i===shown.findIndex(x=>x.href===selectedHref)?' selected':''}" href="${esc(c.href)}"><div class="card-date">${esc(c.date)}</div><h2>${esc(c.title)}</h2><p>${esc(c.summary)}</p></a>`).join(''):'<p class="rail-empty">没有找到。</p>';
}
let railSection='home';
function setRail(section,selected='',detail=false){railSection=section;document.body.dataset.detail=detail?'true':'false';renderRail(section,selected)}
function postRow(p){return `<article class="row"><div class="meta">${esc(p.date||p.category)}${p.date?`<br>${esc(p.category)}`:''}</div><div><h3><a href="#/post/${esc(p.id)}">${esc(p.title)}</a></h3><p>${esc(p.summary)}</p></div></article>`}
function projectRow(p){return `<article class="row"><div class="meta">${esc(p.version)}<br>${esc(p.status)}</div><div><h3><a href="#/post/${esc(p.post)}">${esc(p.name)}</a></h3><p>${esc(p.description)}</p></div></article>`}
function home(){
 setNav('home');setRail('home',news[0]?`#/news/${news[0].date}`:'');document.title='Kevin';
 const latest=news[0];
 app.innerHTML=`
  <header class="intro"><h1>项目记录</h1><p>正在做的 iOS 项目，以及每天的国际新闻摘要。版本状态按实际情况记录。</p></header>
  ${latest?`<section class="latest-news"><div class="meta">国际新闻 · ${esc(latest.date)}</div><h2><a href="#/news/${esc(latest.date)}">${esc(latest.date)} 新闻摘要</a></h2><ol>${latest.international.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p><a href="#/news/${esc(latest.date)}">阅读本期</a> · <a href="#/news">全部归档</a></p></section>`:''}
  <section><div class="section-head"><h2>文章</h2></div>${content.posts.map(postRow).join('')}</section>
  <section><div class="section-head"><h2>项目</h2><a href="#/projects">全部项目</a></div>${content.projects.map(projectRow).join('')}</section>`;
}
function post(id){
 const p=content.posts.find(x=>x.id===id); setNav('home');setRail('home',`#/post/${id}`,true);
 if(!p){app.innerHTML='<h1 class="page-title">文章不存在</h1><p><a href="#/">返回首页</a></p>';return}
 document.title=`${p.title} · Kevin`;
 app.innerHTML=`<article class="glass-panel"><a class="back" href="#/">← 文章</a><h1>${esc(p.title)}</h1><div class="meta">${esc([p.date,p.category].filter(Boolean).join(' · '))}</div><p class="lede">${esc(p.summary)}</p>${p.sections.map(s=>`<h2>${esc(s.heading)}</h2>${s.paragraphs.map(x=>`<p>${esc(x)}</p>`).join('')}`).join('')}</article>`;
}
function newsArchive(){
 setNav('news');setRail('news',news[0]?`#/news/${news[0].date}`:'');document.title='国际新闻 · Kevin';
 app.innerHTML=`<h1 class="page-title">国际新闻</h1><p class="page-note">每日摘要，分国际和中国两部分。内容为事实转述，每条注明来源。</p>${news.map(n=>`<div class="archive-row"><a href="#/news/${esc(n.date)}">${esc(n.date)}</a><span>国际 ${n.international.length} 条 · 中国 ${n.china.length} 条</span></div>`).join('')}`;
}
function newsIssue(date){
 const n=news.find(x=>x.date===date); setNav('news');setRail('news',`#/news/${date}`,true);
 if(!n){app.innerHTML='<h1 class="page-title">这一期不存在</h1><p><a href="#/news">返回归档</a></p>';return}
 document.title=`${n.date} 国际新闻 · Kevin`;
 const list=items=>`<ol class="news-list">${items.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol>`;
 app.innerHTML=`<article class="glass-panel"><a class="back" href="#/news">← 国际新闻</a><h1>${esc(n.date)} 新闻摘要</h1><h2>国际</h2>${list(n.international)}<h2>中国</h2>${list(n.china)}</article>`;
}
function projects(){setNav('projects');setRail('projects');document.title='项目 · Kevin';app.innerHTML=`<h1 class="page-title">项目</h1><p class="page-note">当前版本和验证状态。</p>${content.projects.map(projectRow).join('')}`}
function about(){setNav('about');setRail('about','#/about',true);document.title='关于 · Kevin';app.innerHTML=`<article class="glass-panel"><h1 class="page-title">关于</h1>${content.about.paragraphs.map(x=>`<p>${esc(x)}</p>`).join('')}<h2>音乐</h2><ul class="plain-list">${content.about.music.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`}
function route(){
 if(!content)return;
 const h=location.hash||'#/';
 if(h==='#/'||h==='#')home();
 else if(h==='#/news')newsArchive();
 else if(h.startsWith('#/news/'))newsIssue(decodeURIComponent(h.slice(7)));
 else if(h==='#/projects')projects();
 else if(h==='#/about')about();
 else if(h.startsWith('#/post/'))post(decodeURIComponent(h.slice(7)));
 else home();
 scrollTo(0,0);
}
function themeMode(){return document.documentElement.dataset.theme||'auto'}
function paintThemeButton(){const b=document.querySelector('#theme-toggle'),m=themeMode();b.textContent=m==='auto'?'◐':m==='dark'?'●':'○';b.title=m==='auto'?'外观：跟随系统':m==='dark'?'外观：深色':'外观：浅色';b.setAttribute('aria-label',b.title)}
document.querySelector('#theme-toggle').addEventListener('click',()=>{
 const next=themeMode()==='auto'?'dark':themeMode()==='dark'?'light':'auto';
 if(next==='auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme=next;
 try{if(next==='auto')localStorage.removeItem('kevin-blog-theme-v2');else localStorage.setItem('kevin-blog-theme-v2',next)}catch(e){}
 paintThemeButton();
});
paintThemeButton();
document.querySelector('#card-search').addEventListener('input',()=>{if(content)renderRail(railSection,selectedHref)});
addEventListener('hashchange',route);
Promise.all([
 fetch('content.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('content');return r.json()}),
 fetch('news.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('news');return r.json()})
]).then(([c,n])=>{content=c;news=[...n].sort((a,b)=>b.date.localeCompare(a.date));route()})
.catch(()=>{app.innerHTML='<h1 class="page-title">载入失败</h1><p class="muted">请稍后刷新页面。</p>'});
