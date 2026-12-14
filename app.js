'use strict';

const posts = [
  {
    id: 'music-i-like',
    title: '我喜欢的歌，先从《晴天》说起',
    category: '音乐',
    status: '个人喜好',
    glow: '#ffd36e',
    summary: '周杰伦、東京真中，还有 shino 的《バケモノの唄》。不是排行榜，就是把我真喜欢的几首记下来。',
    sections: [
      {
        heading: '《晴天》还是最特别',
        paragraphs: [
          '我喜欢周杰伦，尤其喜欢《晴天》。这句话不用绕，也不用写成一篇乐评。喜欢一首歌，有时候就是旋律一出来，你就知道自己想把它听完。',
          '所以这个博客第一篇先不讲应用，也不讲界面，先把音乐放前面。后面做的东西再多，歌单还是歌单。'
        ]
      },
      {
        heading: '认识東京真中的入口',
        paragraphs: [
          '我也喜欢日本 Vocaloid 制作人東京真中。入口曲是「フォーモ」(FOMO)，feat. Kasane Teto。很多人认识一个制作人，都是先被一首歌抓住，我也是这样。',
          '这类歌和《晴天》完全不是一个路子，但放在同一个歌单里并不奇怪。一个人本来就不用只听一种声音。'
        ]
      },
      {
        heading: '以后剪视频想用的歌',
        paragraphs: [
          'shino 的《バケモノの唄》我也喜欢，还想过以后剪视频的时候用它。先记在这里，免得真要剪的时候又满世界找。',
          '当然，真公开发布视频之前还得看歌曲的使用规则。喜欢归喜欢，能不能直接拿来用是另一回事。'
        ],
        callout: ['我的简单歌单', '周杰伦《晴天》、東京真中「フォーモ」(FOMO)、shino《バケモノの唄》。']
      }
    ]
  },
  {
    id: 'boundless-notes',
    title: '无界画布笔记：画布要大，但别吹成真无限',
    category: '应用',
    status: 'v1.2 · 还在打磨',
    glow: '#7cc7ff',
    summary: '原生画笔、函数坐标系、文字、便签和导图都放进去了。画布是 20000×20000，很大，但我不想把它吹成真的无限。',
    sections: [
      {
        heading: '为什么要一块大画布',
        paragraphs: [
          '普通笔记最烦人的地方，是写到一半发现纸不够了。思路刚接上，页面先到头。无界画布笔记想解决的就是这个：先给一块足够大的地方，让手写、文字和图能放在一起。',
          '现在做到 v1.2，画布是 20000×20000。它不是数学意义上的真无限，我也不想在介绍里糊弄。够不够用是一回事，名字叫得响不响是另一回事。'
        ]
      },
      {
        heading: '画笔用原生的',
        paragraphs: [
          '手写部分用的是 Apple 的 PencilKit 原生画笔。这个选择很直接：系统已经有成熟的画笔，就没必要自己再造一套手感可疑的东西。',
          '除了手写，里面还有文字、便签、导图和多本笔记。不是只能画两笔的演示，而是想让一页东西真的能整理起来。'
        ]
      },
      {
        heading: '函数坐标系不能被橡皮擦掉',
        paragraphs: [
          '我比较在意的一个细节，是 -10 到 10 的函数坐标系。坐标系应该留在底下当参照，橡皮擦过的时候不能把坐标轴一起擦没。',
          '这种细节听起来小，真用的时候很明显。画函数时如果还要躲着坐标轴擦，那这个功能基本就白做了。'
        ],
        list: ['PencilKit 原生画笔', '-10 到 10 函数坐标系，橡皮擦不掉', '文字、便签、导图', '多本笔记', '20000×20000 超大画布']
      },
      {
        heading: '现在到哪一步',
        paragraphs: [
          '如实说，v1.2 还没有完成真机确认，也不能写成已经上架。功能摆在那里不等于手感已经过关，尤其是画布缩放、书写和大范围移动，都得拿真设备慢慢磨。',
          '所以这篇不是发布公告，只是一次进度记录。等真机用顺了，再说下一步。'
        ]
      }
    ]
  },
  {
    id: 'toolbox',
    title: '工具箱：14 个小工具，为什么要塞进一个应用',
    category: '应用',
    status: 'Toolbox v1.2',
    glow: '#8ee6c3',
    summary: '计算器、换算、二维码、水平仪、秒表……单独看都不大，放在一起才像一个顺手打开的工具箱。',
    sections: [
      {
        heading: '小工具最怕找不到',
        paragraphs: [
          '很多工具一年用不了几次，但真要用的时候又很急。单位怎么换算、日期隔了多少天、临时生成一个二维码，这些事都不值得各装一个应用。',
          '工具箱 Toolbox v1.2 的想法很简单：把 14 个小工具收在一起，打开就能找，找完就能用。'
        ]
      },
      {
        heading: '里面到底有什么',
        paragraphs: [
          '现在有计算器、单位换算、BMI、日期、文本、二维码、颜色、设备和网络信息、水平仪、手电筒、随机、秒表和倒计时、笔记等工具。',
          '它们不是同一种东西，所以界面更不能乱。入口要清楚，名字要说人话，不能为了显得高级，把一个计算器藏得像彩蛋。'
        ],
        list: ['算和换算：计算器、单位换算、BMI、日期', '处理内容：文本、二维码、颜色、笔记', '用设备本身：水平仪、手电筒、设备和网络信息', '临时需要：随机、秒表、倒计时']
      },
      {
        heading: '工具箱不该越做越重',
        paragraphs: [
          '工具箱最容易犯的错，是什么都往里塞，最后首页像仓库。14 个已经不少了，再加东西之前，得先问一句：它是不是真的会有人打开？',
          '我更在意每个工具能不能马上用，而不是把数量堆到看起来很厉害。数量写在介绍里好看，手感才是每天要面对的。'
        ]
      }
    ]
  },
  {
    id: 'neon-survivor',
    title: '《霓虹幸存者》：小游戏也不能糊弄',
    category: '游戏',
    status: 'v1.0 · 未真机确认',
    glow: '#c4a1ff',
    summary: '摇杆走位、自动开火、5 种怪和 12 种升级。做的是原创竞技场生存，不是换个颜色就交差。',
    sections: [
      {
        heading: '先把核心玩法立住',
        paragraphs: [
          '《霓虹幸存者》v1.0 是一个原创竞技场生存游戏。玩家用摇杆走位，武器自动开火，注意力主要放在躲怪、找空位和选升级上。',
          '自动开火不是偷懒。手机屏幕就这么大，如果一边走位一边瞄准一边点技能，手很快就忙不过来了。把操作收干净，紧张感反而更清楚。'
        ]
      },
      {
        heading: '怪和升级都要有变化',
        paragraphs: [
          '现在有 5 种怪，其中包括精英怪；升级有 12 种，每次三选一。只加一点攻击力、再加一点攻击力，玩几分钟就会腻，所以选择本身得让人犹豫。',
          '纪录也会保存。生存游戏如果打完一局什么都不留，下一局就少了点想超过自己的劲儿。'
        ],
        list: ['摇杆走位，自动开火', '5 种怪，包括精英怪', '12 种升级，每次三选一', '保存游戏纪录']
      },
      {
        heading: '还没到吹手感的时候',
        paragraphs: [
          'v1.0 还没有完成真机确认。游戏这东西，代码里数值看着合理没用，手指一放上去，摇杆跟不跟手、怪多时会不会乱、升级节奏拖不拖，马上就知道了。',
          '我不喜欢糊弄小游戏，所以这篇也不写“已经非常好玩”。现在只能说骨架有了，手感还得真机说了算。'
        ]
      }
    ]
  },
  {
    id: 'subway-guide',
    title: '北京地铁快速换乘指南：个人整理，不是官方',
    category: '项目',
    status: '13 站 · 4 档 · 4 贴士',
    glow: '#ffb08a',
    summary: '把换乘信息整理成能快速看的原生界面，适配折叠屏和 iPad。先说清：这是个人整理，不冒充官方。',
    sections: [
      {
        heading: '换乘时最需要的是快',
        paragraphs: [
          '换乘指南如果写得像说明书，站在站台上根本没耐心看。它应该先告诉你最重要的事，再把补充说明放在后面。',
          '这个原生版现在整理了 13 站、4 档和 4 条贴士。数量不算夸张，重点是打开以后能快速找到自己要看的那一站。'
        ]
      },
      {
        heading: '折叠屏和 iPad 不能只是放大',
        paragraphs: [
          '大屏适配不是把手机界面拉宽。折叠屏和 iPad 有更多横向空间，列表、详情和提示应该重新排，不然看起来只是一个被撑大的手机页面。',
          '所以这个版本专门考虑了折叠屏和 iPad。原生界面做这件事更顺，也更容易跟系统本身长得像一家人。'
        ]
      },
      {
        heading: '边界先写明白',
        paragraphs: [
          '这是个人整理，不是北京地铁官方应用，也不使用官方 Logo。线路和车站信息会变，真要赶时间，还是应该以现场指示和官方信息为准。',
          '把这句话写在明处，比事后解释强。个人项目就老老实实做个人项目。'
        ],
        callout: ['使用提醒', '本指南为个人整理，不代表任何运营单位。出行前请再核对现场指示。']
      }
    ]
  },
  {
    id: 'design-taste',
    title: '我喜欢的界面：原生、玻璃、说人话',
    category: '设计',
    status: '设计偏好',
    glow: '#8fd8ff',
    summary: 'Apple 原生 UI、Liquid Glass、中文界面。好看可以，但不能好看得让人找不到按钮。',
    sections: [
      {
        heading: '原生不是没想法',
        paragraphs: [
          '我喜欢 Apple 原生 UI。原生不等于偷懒，它的好处是用户不用重新学：导航在哪里、按钮长什么样、滑动会发生什么，心里大概都有数。',
          '如果一个应用非要把所有控件都重做一遍，最后还不如系统自己的顺手，那就不叫有个性，叫给自己找麻烦。'
        ]
      },
      {
        heading: 'Liquid Glass 要服务内容',
        paragraphs: [
          '我喜欢 Liquid Glass 那种通透、分层的感觉。这个博客也用了玻璃卡片、模糊和一点颜色，但文字底下不能花得看不清。',
          '玻璃适合做导航、卡片和浮起来的层级，不适合把每一行字都泡在反光里。好看和清楚得同时在。'
        ]
      },
      {
        heading: '中文界面，别写翻译腔',
        paragraphs: [
          '界面是中文，就直接说中文。按钮上写“开始”“保存”“继续”，比堆一串正式但没人会说的话强。',
          '我也不喜欢 AI 味太重的正式条目。文章可以有结构，但不用每段都像会议纪要。个人博客就应该像人写的。'
        ],
        list: ['优先原生控件和系统习惯', 'Liquid Glass 有层级，但文字必须清楚', '中文界面说人话', '不做糊弄小游戏，也不拿占位内容充数']
      }
    ]
  }
];

const projects = [
  {
    name: '无界画布笔记', version: 'v1.2', icon: '画', color: 'linear-gradient(145deg,#38bdf8,#2563eb)',
    description: '一块 20000×20000 的超大画布，把手写、函数坐标系、文字、便签和导图放在一起。还在打磨，未完成真机确认。',
    features: ['PencilKit 原生画笔', '-10 到 10 坐标系，橡皮擦不掉', '文字、便签、导图和多本笔记'],
    post: 'boundless-notes'
  },
  {
    name: '工具箱 Toolbox', version: 'v1.2', icon: '工', color: 'linear-gradient(145deg,#34d399,#0891b2)',
    description: '14 个日常小工具收进一个应用，打开就能找，不用为一次换算或一个二维码再装新东西。',
    features: ['计算器、单位换算、BMI、日期', '文本、二维码、颜色、笔记', '水平仪、手电筒、秒表和倒计时等'],
    post: 'toolbox'
  },
  {
    name: '霓虹幸存者', version: 'v1.0', icon: '霓', color: 'linear-gradient(145deg,#a855f7,#ec4899)',
    description: '原创竞技场生存游戏。摇杆走位、自动开火，在怪群里找空位，再从升级里三选一。未完成真机确认。',
    features: ['5 种怪，包括精英怪', '12 种升级，每次三选一', '保存游戏纪录'],
    post: 'neon-survivor'
  },
  {
    name: '北京地铁快速换乘指南', version: '个人整理', icon: '换', color: 'linear-gradient(145deg,#fb923c,#e11d48)',
    description: '原生版快速换乘指南，13 站、4 档、4 条贴士，适配折叠屏和 iPad。不是官方应用。',
    features: ['快速查看换乘信息', '折叠屏和 iPad 适配', '不使用官方 Logo'],
    post: 'subway-guide'
  }
];

const app = document.querySelector('#app');
const progress = document.querySelector('#reading-progress');
let activeCategory = '全部';
let searchText = '';

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function postText(post) {
  return [post.title, post.category, post.status, post.summary,
    ...post.sections.flatMap(section => [section.heading, ...section.paragraphs, ...(section.list || [])])
  ].join(' ').toLowerCase();
}

function setActiveNav(name) {
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === name);
    if (link.dataset.nav === name) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function renderHome() {
  setActiveNav('home');
  document.title = 'Kevin 的博客';
  const categories = ['全部', ...new Set(posts.map(post => post.category))];
  app.innerHTML = `
    <section class="hero">
      <p class="eyebrow">KEVIN'S BLOG</p>
      <h1>听歌，做应用，<br>也不想糊弄。</h1>
      <p>这里记我喜欢的音乐、正在做的应用和游戏，还有我对界面的偏好。没做完的就说没做完，不拿占位文凑数。</p>
    </section>
    <section class="toolbar glass" aria-label="文章搜索和筛选">
      <div class="search-row">
        <label class="search-box">
          <span aria-hidden="true">⌕</span>
          <input id="post-search" type="search" placeholder="搜索文章，比如：晴天、画布、玻璃" value="${escapeHtml(searchText)}" autocomplete="off">
        </label>
        <span class="result-count" id="result-count"></span>
      </div>
      <div class="filters" id="filters">
        ${categories.map(category => `<button class="filter-button${category === activeCategory ? ' active' : ''}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join('')}
      </div>
    </section>
    <section id="post-results" aria-live="polite"></section>`;

  const input = document.querySelector('#post-search');
  input.addEventListener('input', () => {
    searchText = input.value.trim();
    renderPostResults();
  });
  document.querySelector('#filters').addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    activeCategory = button.dataset.category;
    document.querySelectorAll('.filter-button').forEach(item => item.classList.toggle('active', item === button));
    renderPostResults();
  });
  renderPostResults();
}

function renderPostResults() {
  const query = searchText.toLowerCase();
  const visible = posts.filter(post =>
    (activeCategory === '全部' || post.category === activeCategory) &&
    (!query || postText(post).includes(query))
  );
  document.querySelector('#result-count').textContent = `${visible.length} 篇文章`;
  const results = document.querySelector('#post-results');
  if (!visible.length) {
    results.innerHTML = `<div class="empty glass"><h2>没找到</h2><p>换个词试试，或者把分类切回“全部”。</p></div>`;
    return;
  }
  results.innerHTML = `<div class="post-grid">${visible.map(post => `
    <article class="post-card" style="--glow:${post.glow}">
      <div class="card-meta"><span class="chip">${escapeHtml(post.category)}</span><span class="status">${escapeHtml(post.status)}</span></div>
      <h2><a href="#/post/${post.id}">${escapeHtml(post.title)}</a></h2>
      <p>${escapeHtml(post.summary)}</p>
      <a class="read-link" href="#/post/${post.id}">读这篇 →</a>
    </article>`).join('')}</div>`;
}

function renderPost(id) {
  const index = posts.findIndex(post => post.id === id);
  if (index < 0) {
    app.innerHTML = `<section class="empty glass"><h1>这篇不在</h1><p>链接可能写错了。</p><a class="read-link" href="#/">回文章列表 →</a></section>`;
    return;
  }
  setActiveNav('home');
  const post = posts[index];
  const next = posts[(index + 1) % posts.length];
  document.title = `${post.title} · Kevin 的博客`;
  app.innerHTML = `
    <div class="article-layout">
      <div>
        <article class="article glass">
          <a class="back-link" href="#/">← 全部文章</a>
          <h1>${escapeHtml(post.title)}</h1>
          <div class="article-meta"><span class="chip">${escapeHtml(post.category)}</span><span class="status">${escapeHtml(post.status)}</span></div>
          <p class="lede" style="margin-top:22px">${escapeHtml(post.summary)}</p>
          ${post.sections.map((section, sectionIndex) => `
            <section id="section-${sectionIndex + 1}">
              <h2>${escapeHtml(section.heading)}</h2>
              ${section.paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join('')}
              ${section.list ? `<ul>${section.list.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
              ${section.callout ? `<div class="callout"><strong>${escapeHtml(section.callout[0])}</strong>${escapeHtml(section.callout[1])}</div>` : ''}
            </section>`).join('')}
        </article>
        <a class="next-post glass" href="#/post/${next.id}"><small>下一篇</small><strong>${escapeHtml(next.title)} →</strong></a>
      </div>
      <aside class="toc glass" aria-label="文章目录">
        <h2>目录</h2>
        ${post.sections.map((section, sectionIndex) => `<a href="#/post/${post.id}" data-scroll="section-${sectionIndex + 1}">${escapeHtml(section.heading)}</a>`).join('')}
      </aside>
    </div>`;

  document.querySelectorAll('[data-scroll]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      document.getElementById(link.dataset.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function renderProjects() {
  setActiveNav('projects');
  document.title = '项目 · Kevin 的博客';
  app.innerHTML = `
    <section class="page-head">
      <p class="eyebrow">PROJECTS</p><h1>项目</h1>
      <p>四个真在做的东西。版本和状态都按现在的情况写，没真机确认的不会装作已经过关。</p>
    </section>
    <section class="project-grid">
      ${projects.map(project => `
        <article class="project-card glass">
          <div class="project-icon" style="--icon:${project.color}" aria-hidden="true">${escapeHtml(project.icon)}</div>
          <h2>${escapeHtml(project.name)}</h2>
          <span class="chip">${escapeHtml(project.version)}</span>
          <p>${escapeHtml(project.description)}</p>
          <ul class="feature-list">${project.features.map(feature => `<li>${escapeHtml(feature)}</li>`).join('')}</ul>
          <a class="read-link" href="#/post/${project.post}">看项目记录 →</a>
        </article>`).join('')}
    </section>`;
}

function renderAbout() {
  setActiveNav('about');
  document.title = '关于 · Kevin 的博客';
  app.innerHTML = `
    <section class="page-head">
      <p class="eyebrow">ABOUT</p><h1>关于 Kevin</h1>
      <p>不写简历，也不编经历。这里只放这个博客真正会聊的东西。</p>
    </section>
    <section class="about-layout">
      <article class="about-card glass">
        <h2>我在做什么</h2>
        <p>我喜欢把想法做成能打开、能操作的东西：大画布笔记、日常工具箱、竞技场生存游戏，还有快速换乘指南。</p>
        <p>界面上偏爱 Apple 原生 UI 和 Liquid Glass，中文要说人话。玻璃可以通透，但文字必须清楚；功能可以不多，但不能拿演示糊弄。</p>
        <p>没完成真机确认的项目，我会直接写出来。博客不是发布会，不需要把每件事都说得像已经成功。</p>
        <a class="read-link" href="#/projects">去看项目 →</a>
      </article>
      <aside class="about-card glass">
        <h2>喜欢的歌</h2>
        <div class="like-list">
          <div class="like-item"><strong>《晴天》</strong><span>周杰伦 · 尤其喜欢</span></div>
          <div class="like-item"><strong>「フォーモ」(FOMO)</strong><span>東京真中 feat. Kasane Teto · 入口曲</span></div>
          <div class="like-item"><strong>《バケモノの唄》</strong><span>shino · 想以后剪视频时用</span></div>
        </div>
        <a class="read-link" href="#/post/music-i-like">读音乐那篇 →</a>
      </aside>
    </section>`;
}

function updateProgress() {
  const article = document.querySelector('.article');
  if (!article) { progress.style.width = '0'; return; }
  const start = article.offsetTop;
  const end = start + article.offsetHeight - window.innerHeight;
  const ratio = end <= start ? 1 : Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
  progress.style.width = `${ratio * 100}%`;
}

function route() {
  const hash = window.location.hash || '#/';
  if (hash === '#/' || hash === '#') renderHome();
  else if (hash === '#/projects') renderProjects();
  else if (hash === '#/about') renderAbout();
  else if (hash.startsWith('#/post/')) renderPost(decodeURIComponent(hash.slice(7)));
  else renderHome();
  window.scrollTo({ top: 0, behavior: 'auto' });
  updateProgress();
}

function currentTheme() {
  return document.documentElement.dataset.theme ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

document.querySelector('#theme-toggle').addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('kevin-blog-theme', next); } catch (e) {}
});

window.addEventListener('hashchange', route);
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
route();
