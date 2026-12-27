'use strict';
const $=q=>document.querySelector(q),root=document.documentElement,main=$('main'),input=$('input'),media=matchMedia('(prefers-color-scheme:dark)');
function theme(mode){
 root.dataset.theme=mode||'system';
 root.classList.toggle('night',media.matches);
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===root.dataset.theme));
}
theme(root.dataset.theme);
media.onchange=()=>theme(root.dataset.theme);
document.onclick=e=>{
 const b=e.target.closest('[data-mode]');
 if(b){theme(b.dataset.mode);try{localStorage.setItem('kevin-blog-theme-mode',b.dataset.mode)}catch{}}
 if(!e.target.closest('summary'))$('details').open=false;
 if(e.target.closest('[data-retry]'))load(e.target.closest('[data-retry]').dataset.retry);
 const anchor=e.target.closest('a');if(anchor&&input.value){input.value='';if(anchor.hash===location.hash)render()}
};
document.onkeydown=e=>{if(e.key==='Escape')$('details').open=false};
let content,news,errors=new Set();
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function landscape(){
 let seed=52,rand=()=>((seed=seed*16807%2147483647)/2147483647);
 let svg=`<svg aria-hidden="true" viewBox="0 0 1120 300" preserveAspectRatio="none"><defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b5dcfc"/><stop offset=".68" stop-color="#eff9ff"/><stop offset="1" stop-color="#96c5e2"/></linearGradient>
 <linearGradient id="rock" x2=".35" y2="1"><stop stop-color="#4e86bf"/><stop offset="1" stop-color="#b9d9f3"/></linearGradient>
 <linearGradient id="water" x2="0" y2="1"><stop stop-color="#d7f0ff"/><stop offset="1" stop-color="#80b5da"/></linearGradient>
 <linearGradient id="haze"><stop stop-color="#e5f4ff" stop-opacity=".85"/><stop offset=".58" stop-color="#e5f4ff" stop-opacity="0"/></linearGradient></defs>
 <path fill="url(#sky)" d="M0 0H1120V300H0Z"/><circle cx="747" cy="96" r="49" fill="#fffdf2"/>
 <path fill="#fff" opacity=".54" d="M335 103Q421 101 460 89Q493 70 523 87Q542 80 560 92L685 100ZM822 62L942 53Q987 23 1021 49Q1050 45 1060 51L1120 55V62Z"/>
 <path fill="#b2d3ef" d="M0 184L139 154 192 176 304 137 411 170 513 125 540 135 595 106 677 159 709 135 813 166 1020 81 1120 108V247H0Z"/>`;
 function peak(x,y,w,h){
 svg+=`<g transform="translate(${x} ${y}) scale(${w/200} ${h/170})">
 <path fill="#f7fcff" d="M-214 170 -132 102 -110 92 -96 76 -78 72 -39 32 -29 33 0 0 28 27 42 29 83 71 109 81 166 143 206 170Z"/>
 <path fill="url(#rock)" d="M0 0 28 27 42 29 83 71 109 81 166 143 206 170H-30L-6 131 -27 144 8 83 -7 92 8 47 -2 54 4 30Z"/>
 <path fill="#87b2db" d="M0 0 -41 64 -34 60 -102 125 -76 92 -153 148 -76 77 -65 75 -34 42 -22 39ZM-21 86 -43 125 -98 163Z"/>
 <path fill="#e3f2ff" d="M7 12 38 45 28 41 66 96 43 75 54 109 19 54 28 59ZM46 39 84 78 98 84 134 125 87 91 94 106Z"/></g>`;
 }
 peak(643,100,178,127);peak(1038,68,180,154);peak(877,28,226,205);
 svg+='<path fill="#78a7cf" d="M0 176Q113 160 275 218L420 194 532 159 640 203 790 182 880 197 1120 116V252H0Z"/><path fill="url(#water)" d="M0 227H1120V300H0Z"/>';
 for(let i=0;i<96;i++)svg+=`<path stroke="white" opacity=".53" d="M${rand()*1120} ${228+rand()*72}h${rand()*72}"/>`;
 function bank(x,y,w,h,color,count,size){
 svg+=`<g transform="translate(${x} ${y}) scale(${Math.sign(w)} 1)" fill="${color}"><path d="M0 0Q${Math.abs(w)*.6} ${-h*.2} ${Math.abs(w)} ${-h}V0Z"/>`;
 for(let i=0;i<count;i++){
 let t=rand(),s=(.1+rand())*size*(.2+t),b=-h*(.35*t+.65*t*t);
 svg+=`<path transform="translate(${Math.abs(w)*t} ${b+3}) scale(${s})" d="M0 -52L-6 -34 -3 -35 -9 -22 -5 -24 -12 -10 -7 -12 -15 0H15L7 -12 12 -10 5 -24 9 -22 3 -35 6 -34Z"/>`;
 }svg+='</g>';
 }
 bank(605,235,-630,41,'#699ac1',160,.38);bank(735,245,410,69,'#487fac',155,.56);
 bank(408,269,-424,43,'#3c79a8',100,.74);bank(790,286,350,65,'#24557d',105,1.35);
 bank(932,300,220,42,'#153d60',54,2.26);
 svg+='<path fill="url(#haze)" d="M0 0H1120V300H0Z"/>';
 for(const [x,y,s] of [[515,63,1],[551,47,.7],[568,72,.55]])svg+=`<path transform="translate(${x} ${y}) scale(${s})" fill="#315980" d="M-13 -5Q-5 -5 0 0Q6 -7 14 -6Q6 -4 0 4Q-5 -2 -13 -5"/>`;
 return svg+'</svg>';
}
const art=landscape();
function icon(id){
 const i=['boundless','neon','toolbox','beijing','starcatch','layout-preview','metro-eye','gestalt-eye'].findIndex(k=>id.startsWith(k))+1;
 const [a,b,d]=[
 ['aad6ff','3676c3','<path d="M22 28H58M22 40H52M22 52H43"/>'],
 ['85d4ff','245dda','<rect x="17" y="14" width="43" height="53" rx="8" fill="white"/><path d="M26 28H48M26 36H43M26 44H36" stroke="#89bdf1"/><path d="M34 59L37 48 62 20Q69 17 70 26L44 55Z" fill="#ffbb52" stroke="#ae701c" stroke-width="1.5"/>'],
 ['422088','100d32','<circle cx="40" cy="40" r="27" stroke="#ed53fb"/><path d="M15 51 31 29 43 49 54 35 65 51" stroke="#58faff" stroke-width="5"/><path d="M40 16V9M40 71V64M9 40H16M64 40H71" stroke="#ff78e0"/>'],
 ['ffbf60','eb601b','<rect x="13" y="28" width="54" height="35" rx="7" fill="white"/><path d="M28 27V22Q28 16 34 16H46Q52 16 52 22V27"/><path stroke="#ed8339" d="M13 43H67M29 40V47M51 40V47"/>'],
 ['54ddc8','007d87','<rect x="20" y="13" width="40" height="44" rx="10" fill="white"/><rect x="25" y="22" width="30" height="17" rx="4" fill="#149da4"/><path stroke="#118d94" d="M29 48H32M48 48H51"/><path d="M28 57 20 67M52 57 60 67M25 63H55"/>'], 
 ['836eff','282375','<path d="M40 12L48 30 68 33 53 47 57 67 40 57 23 67 27 47 12 33 32 30Z" fill="#ffd45b" stroke="#fff0ac" stroke-linejoin="round"/><path d="M34 39v4M46 39v4" stroke="#653d2c"/><path d="M16 13v10M11 18h10M65 53v8M61 57h8" stroke-width="2"/>'],
 ['66cdff','3356ce','<g fill="white" stroke="none"><rect x="14" y="14" width="23" height="23" rx="6"/><rect x="43" y="14" width="23" height="23" rx="6" opacity=".6"/><rect x="14" y="43" width="52" height="23" rx="6"/></g><path d="M23 52h27M23 58h16" stroke="#5f95ec"/>'],
 ['ff866e','bf284c','<circle cx="40" cy="40" r="26"/><path stroke-width="6" d="M24 53V28L40 46 56 28V53" stroke-linejoin="round"/>'],
 ['8daec7','2f475f','<path d="M16 24H64M16 40H64M16 56H64"/><g fill="#faf4e3" stroke="#405f79"><circle cx="29" cy="24" r="7"/><circle cx="52" cy="40" r="7"/><circle cx="35" cy="56" r="7"/></g>']
 ][i];
 return `<svg class="icon" viewBox="0 0 80 80" aria-hidden="true"><defs><linearGradient id="g${i}" x2=".3" y2="1"><stop stop-color="#${a}"/><stop offset="1" stop-color="#${b}"/></linearGradient></defs><rect width="80" height="80" rx="19" fill="url(#g${i})"/><g fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round">${d}</g></svg>`;
}
function row(p){
 const id=p.id||p.post;
 return `<a class="row" href="#/post/${encodeURIComponent(id)}">${icon(id)}<div><h3>${esc(p.title||p.name)}</h3><p>${esc(p.summary||p.description)}</p><span class="meta"><span class="tag">${esc(p.category||p.version)}</span>${esc(p.date||p.status)}</span></div><span class="arrow">›</span></a>`;
}
const link=n=>'#/news/'+encodeURIComponent(n.date);
const short=n=>`<a class="row" href="${link(n)}"><div><h3>${esc(n.date)} 新闻摘要</h3><p>${esc(n.international[0])}</p></div><span class="arrow">›</span></a>`;
const paragraphs=a=>a.map(t=>'<p>'+esc(t)+'</p>').join('');
const list=a=>'<ol>'+a.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>';
const retry=k=>`<p>${k==='news'?'新闻':'博客内容'}加载失败　<button class="back" data-retry="${k}">重新加载</button></p>`;
function render(){
 const [,page='',id='']=location.hash.split('/'),q=input.value.trim().toLowerCase();
 const posts=content?.posts||[],projects=content?.projects||[],days=news||[],n=days[0];
 document.querySelectorAll('nav a').forEach(a=>{
 const on=!q&&a.hash==='#/'+(page==='post'?'':page);
 a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 let html='',title='Kevin 的博客',cls='archive';
 const back='<a class="back" href="#/">← 返回文章</a>';
 const missing=back+'<h1>没有找到这个页面</h1>';
 if(q){
 const match=o=>JSON.stringify(o).toLowerCase().includes(q);
 html=posts.filter(p=>match(p)||projects.some(t=>t.post===p.id&&match(t))).map(row).join('')+days.filter(match).map(short).join('');
 title='搜索结果';html='<h1>搜索结果</h1>'+(html||'<p>没有找到相关内容，试试其他关键词。</p>');
 }else if(!page){
 cls='';
 html=`<section class="hero">${art}<div class="intro"><small>KEVIN’S BLOG</small><h1>Kevin 的博客</h1><p>记录 iOS 开发，分享每日国际新闻。</p></div></section>
 <div class="grid"><section><div class="heading"><svg viewBox="0 0 24 24"><path d="M13 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M9 15l1-4 10-10 3 3-10 10Z"/></svg><h2>最新文章</h2><a href="#/projects">全部项目 ›</a></div>${posts.map(row).join('')}</section>
 <aside><div class="heading"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12H22"/></svg><h2>国际新闻</h2><a href="#/news">往期新闻 ›</a></div>
 ${n?`<div class="panel"><div class="meta"><span class="tag">每日摘要</span>${esc(n.date)}</div>${['国际','中国'].map((t,i)=>`<a class="brief" href="${link(n)}"><strong>${t}</strong><p>${esc((i?n.china:n.international)[0])}</p></a>`).join('')}<a class="more" href="${link(n)}">阅读完整摘要 →</a></div>`:''}</aside></div>`;
 }else if(page==='projects'){title='项目';html='<h1>项目</h1>'+projects.map(row).join('')}
 else if(page==='about'&&content){title='关于 Kevin';cls='reader';html=back+'<h1>关于 Kevin</h1>'+paragraphs(content.about.paragraphs)+'<h2>喜欢的音乐</h2>'+paragraphs(content.about.music)}
 else if(page==='post'&&content){
 const p=posts.find(p=>encodeURIComponent(p.id)===id);cls='reader';title=p?.title||'文章';
 html=p?back+'<h1>'+esc(title)+'</h1><div class="meta">'+esc([p.category,p.date].filter(Boolean).join(' · '))+'</div><p>'+esc(p.summary)+'</p>'+(typeof p.download==='string'&&/^downloads\/[A-Za-z0-9._-]+\.ipa$/.test(p.download)?'<p><a class="more" href="'+esc(p.download)+'" download>下载 IPA（未签名） ↓</a></p>':'')+(typeof p.repository==='string'&&/^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(p.repository)?'<p><a class="more" href="'+esc(p.repository)+'" target="_blank" rel="noopener noreferrer">GitHub 项目仓库 ↗</a></p>':'')+p.sections.map(s=>'<h2>'+esc(s.heading)+'</h2>'+paragraphs(s.paragraphs)).join(''):missing;
 }else if(page==='news'&&!id){title='国际新闻';html='<h1>国际新闻</h1>'+days.map(short).join('')}
 else if(page==='news'&&news){
 const d=days.find(d=>encodeURIComponent(d.date)===id);cls='reader';title=(d?.date||'')+' 新闻摘要';
 html=d?'<a class="back" href="#/news">← 往期新闻</a><h1>'+esc(title)+'</h1><h2>国际</h2>'+list(d.international)+'<h2>中国</h2>'+list(d.china):missing;
 }else if(!errors.size)html=missing;
 main.className=cls;main.innerHTML=[...errors].map(retry).join('')+html;
 document.title=title==='Kevin 的博客'?title:title+' · Kevin';
}
async function load(only){
 $('#sync').disabled=true;
 await Promise.all((only?[only]:['content','news']).map(async k=>{
 try{
 const r=await fetch(k+'.json',{cache:'no-cache'});if(!r.ok)throw Error();
 const a=await r.json();
 if(k==='news'){if(!a.every(n=>Array.isArray(n.international)&&Array.isArray(n.china)))throw Error();news=a.sort((x,y)=>y.date.localeCompare(x.date))}
 else{if(!Array.isArray(a.posts)||!Array.isArray(a.projects)||!a.about)throw Error();content=a}
 errors.delete(k);
 }catch{errors.add(k)}
 }));
 render();$('#sync').disabled=false;
}
input.oninput=()=>{render();scrollTo(0,0)};
window.onhashchange=()=>{input.value='';render();scrollTo(0,0)};
$('#sync').onclick=()=>load();
load();
