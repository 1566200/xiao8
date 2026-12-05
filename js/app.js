/* ============================================================
   肖四背诵 · 2027 考研政治
   肖四为主（刷题 + 背诵卡 + 附录），肖八弱化为练习库
   纯前端单页应用，无依赖、无构建
   ============================================================ */
(function () {
  'use strict';

  /* ============================ 基础工具 ============================ */
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const normAns = (a) => String(a || '').toUpperCase().replace(/[^A-D]/g, '').split('').sort().join('');
  const pad2 = (n) => (n < 10 ? '0' + n : '' + n);
  const CN = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

  const ICON = {
    home: '<path d="M3 10.6 12 3l9 7.6V20a1 1 0 0 1-1 1h-5.2v-6.2H9.2V21H4a1 1 0 0 1-1-1z"/>',
    edit: '<path d="M4 20.5h4.2L20.6 8.1a2.9 2.9 0 0 0-4.1-4.1L4 16.3z"/><path d="M13.8 5.8 18.2 10.2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 7.5h8M8 11.5h8M8 15.5h5"/>',
    cards: '<rect x="6" y="3.5" width="14" height="17" rx="2.2"/><path d="M4 7v12.5A2.5 2.5 0 0 0 6.5 22H17"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
    doc: '<path d="M6 3h8l4.5 4.5V21H6z"/><path d="M14 3v5h5"/><path d="M9.5 12.5h6M9.5 16.5h6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    back: '<path d="m14.5 5-7 7 7 7"/>',
    right: '<path d="m9.5 5 7 7-7 7"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    star: '<path d="m12 3.8 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M4.2 12H1.6M22.4 12h-2.6M6.5 6.5 4.7 4.7M19.3 19.3l-1.8-1.8M17.5 6.5l1.8-1.8M4.7 19.3l1.8-1.8"/>',
    flag: '<path d="M5.5 21V3.5h10l-1.2 3.2 1.2 3.2h-10"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.8V16h7v-2.2A6 6 0 0 0 12 3z"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 6.1A9.5 9.5 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3 3.6M6.4 8.1A17 17 0 0 0 2.5 12S6 18 12 18a9 9 0 0 0 3-.5"/>',
    flip: '<path d="M3 8.5A4.5 4.5 0 0 1 7.5 4H20"/><path d="m16.5 1.5 4 2.5-4 2.5"/><path d="M21 15.5A4.5 4.5 0 0 1 16.5 20H4"/><path d="m7.5 22.5-4-2.5 4-2.5"/>',
  };
  const svg = (name, cls) => '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || '') + '</svg>';

  /* ============================ 数据 ============================ */
  const MODULES = ['马原', '毛中特', '史纲', '思修法治', '时政当代'];
  const X4DATA = (window.SHIBA_X4 && window.SHIBA_X4.papers) || [];
  const CARDS = (window.SHIBA_X4 && window.SHIBA_X4.cards) || [];
  const APPENDIX = (window.SHIBA_X4 && window.SHIBA_X4.appendix) || { questions: [] };
  const X8DATA = window.SHIBA_PAPERS || [];

  const ALL4 = [];   // 肖四选择题
  const ALL8 = [];   // 肖八选择题
  const AP = [];     // 附录二加练
  const QMAP = {};
  const PAPERS4 = [];
  const PAPERS8 = [];

  function addQ(bucket, p, q, type) {
    const it = {
      id: p.id + '-' + q.no, paper: p.id, pno: p.no, book: p.book, type: type,
      no: q.no, stem: q.stem || '', options: q.options || {},
      answer: normAns(q.answer), analysis: q.analysis || '',
      module: q.module || '马原', topic: q.topic || '',
    };
    bucket.push(it);
    QMAP[it.id] = it;
    return it;
  }

  function ingest(papers, bucket) {
    papers.forEach((p) => {
      p.book = p.book || 'x4';
      (p.single || []).forEach((q) => addQ(bucket, p, q, 'single'));
      (p.multi || []).forEach((q) => addQ(bucket, p, q, 'multi'));
      (p.essay || []).forEach((q) => {
        p.__essays = p.__essays || [];
        p.__essays.push({
          id: p.id + '-e' + q.no, paper: p.id, pno: p.no, book: p.book, type: 'essay',
          no: q.no, material: q.material || '', question: q.question || '',
          answer: q.answer || '', module: q.module || '时政当代', topic: q.topic || '分析题',
        });
      });
    });
  }
  ingest(X4DATA, ALL4);
  ingest(X8DATA, ALL8);
  PAPERS4.push(...X4DATA);
  PAPERS8.push(...X8DATA);

  // 附录二：时政补漏加练
  (APPENDIX.questions || []).forEach((q, i) => {
    const it = {
      id: 'ap-' + (q.no != null ? q.no : i + 1), paper: 'ap', pno: 0, book: 'ap', type: q.type || 'single',
      no: q.no != null ? q.no : i + 1, stem: q.stem || '', options: q.options || {},
      answer: normAns(q.answer), analysis: q.analysis || '', module: '时政当代', topic: q.topic || APPENDIX.title || '时政加练',
    };
    AP.push(it);
    QMAP[it.id] = it;
  });

  // 背诵卡（分析题）
  const CARDS_ALL = CARDS.slice().sort((a, b) => a.paper - b.paper || a.no - b.no);

  const ALLQ = ALL4.concat(ALL8);
  const paperOf = (id) => PAPERS4.find((p) => p.id === id) || PAPERS8.find((p) => p.id === id) || null;
  const titleOf = (p) => (p ? (p.book === 'x4' ? '肖四 第' + CN[p.no] + '套' : '肖八 第' + CN[p.no] + '套') : '');

  /* ============================ 状态 ============================ */
  const KEY = 'shiba.v2';
  const DEF = () => ({
    v: 2, rec: {}, wrong: {}, star: {}, read: {}, scores: {},
    settings: { theme: 'auto', font: 'm', autoNext: false },
    last: null, created: Date.now(),
  });
  let DB = loadDB();
  function loadDB() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      const d = DEF();
      return Object.assign(d, raw, { settings: Object.assign(d.settings, raw.settings || {}) });
    } catch (e) { return DEF(); }
  }
  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { }
    }, 120);
  }
  function resetDB() { DB = DEF(); save(); }

  /* ============================ 通用 UI ============================ */
  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 1700);
  }
  function openSheet(html) {
    $('#sheetBody').innerHTML = html;
    $('#mask').classList.add('show');
    $('#sheet').classList.add('show');
  }
  function closeSheet() {
    $('#mask').classList.remove('show');
    $('#sheet').classList.remove('show');
  }
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  function snip(s) {
    const t = String(s || '').trim();
    if (!t) return '';
    if (t.length <= 38) return esc(t);
    const cut = t.slice(0, 38);
    const m = cut.match(/^[\s\S]*[。；，、]/);
    return esc((m ? m[0].replace(/[，、]$/, '') : cut) + '…');
  }

  /* ============================ 主题 ============================ */
  const mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    const t = DB.settings.theme;
    const dark = t === 'dark' || (t === 'auto' && mql && mql.matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const mt = document.querySelector('meta[name="theme-color"]');
    if (mt) mt.setAttribute('content', dark ? '#14161a' : '#17835c');
  }
  function applyFont() {
    const map = { s: '15px', m: '16px', l: '17.5px' };
    document.documentElement.style.setProperty('--fs', map[DB.settings.font] || '16px');
  }
  if (mql && mql.addEventListener) mql.addEventListener('change', () => { if (DB.settings.theme === 'auto') applyTheme(); });

  /* ============================ 路由 ============================ */
  const TABS = [
    { href: '#/', icon: 'home', label: '首页', key: 'home' },
    { href: '#/practice', icon: 'edit', label: '刷题', key: 'practice' },
    { href: '#/cards', icon: 'cards', label: '背诵卡', key: 'cards' },
    { href: '#/appendix', icon: 'book', label: '附录', key: 'appendix' },
    { href: '#/x8', icon: 'grid', label: '肖八', key: 'x8' },
  ];

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const qidx = raw.indexOf('?');
    const path = qidx >= 0 ? raw.slice(0, qidx) : raw;
    const qs = {};
    if (qidx >= 0) {
      raw.slice(qidx + 1).split('&').forEach((kv) => {
        if (!kv) return;
        const i = kv.indexOf('=');
        qs[decodeURIComponent(i >= 0 ? kv.slice(0, i) : kv)] = i >= 0 ? decodeURIComponent(kv.slice(i + 1)) : '';
      });
    }
    return { path: path || '', qs: qs };
  }

  let CUR = { path: '', qs: {} };

  function render(keepScroll) {
    CUR = parseRoute();
    const p = CUR.path;
    let html = '', tabKey = '', title = '肖四背诵', sub = '2027 考研政治 · 终极预测四套卷', back = '';

    if (p === '') { html = viewHome(); tabKey = 'home'; }
    else if (p === 'practice') { html = viewPractice(); tabKey = 'practice'; title = '刷题'; sub = '肖四四套卷 · 单选1分/多选2分'; }
    else if (p === 'quiz') { html = viewQuiz(); tabKey = 'practice'; title = (S && S.title) ? S.title : '刷题'; sub = '答案即时解析'; back = '#/practice'; }
    else if (p === 'cards') { html = viewCards(); tabKey = 'cards'; title = '背诵卡片'; sub = '分析题 34-38 · 先想再翻面'; }
    else if (p === 'appendix') { html = viewAppendix(); tabKey = 'appendix'; title = '附录'; sub = '背诵提纲 + 时政补漏加练'; }
    else if (p === 'x8') { html = viewX8(); tabKey = 'x8'; title = '肖八练习库'; sub = '八套卷 · 套卷 / 分类 / 错题'; }
    else if (p === 'modules') { html = viewModules(CUR.qs.book); tabKey = CUR.qs.book === 'x8' ? 'x8' : 'practice'; title = '分类刷题'; sub = '按模块 / 考点集中练'; back = CUR.qs.book === 'x8' ? '#/x8' : '#/practice'; }
    else if (p === 'module') { html = viewModule(CUR.qs.m, CUR.qs.book); tabKey = CUR.qs.book === 'x8' ? 'x8' : 'practice'; title = CUR.qs.m || '模块'; sub = '考点分组练习'; back = '#/modules?book=' + (CUR.qs.book || 'x4'); }
    else if (p === 'wrong') { html = viewWrong(); tabKey = 'home'; title = '错题本'; sub = '反复错的题优先'; back = '#/'; }
    else if (p === 'stats') { html = viewStats(); tabKey = 'home'; title = '学习统计'; sub = '进度、得分与正确率'; back = '#/'; }
    else if (p === 'settings') { html = viewSettings(); tabKey = 'home'; title = '设置'; sub = ''; back = '#/'; }
    else if (p === 'search') { html = viewSearch(); tabKey = 'home'; title = '搜索'; sub = '题干 / 选项 / 解析'; back = '#/'; }
    else { html = '<div class="empty"><b>页面不存在</b></div>'; }

    $('#view').innerHTML = html;
    $('#view').className = 'wrap page' + (p === 'quiz' ? ' has-qbar' : '');
    const inExam = p === 'quiz' && S && S.mode === 'exam' && !S.examSubmitted;
    $('#pageTitle').textContent = inExam ? '模拟考试' : title;
    if (inExam) $('#pageSub').innerHTML = '不计对错 · 剩余 <span class="timer" id="examTimer">--:--</span>';
    else $('#pageSub').textContent = sub;

    const bb = $('#btnBack');
    if (back) { bb.hidden = false; bb.dataset.href = back; } else { bb.hidden = true; }
    $('#btnSearch').style.display = p === 'search' ? 'none' : '';

    renderTabs(tabKey);
    document.title = title + ' · 肖四背诵';
    if (!keepScroll) window.scrollTo(0, 0);
    if (p === 'quiz') afterQuizRender();
    if (p === 'search') setTimeout(() => { const i = $('#q'); if (i) i.focus(); }, 60);
  }

  function renderTabs(active) {
    $('#tabbar').innerHTML = TABS.map((t) =>
      '<a href="' + t.href + '" class="' + (t.key === active ? 'on' : '') + '">' + svg(t.icon) + '<span>' + t.label + '</span></a>'
    ).join('');
  }

  /* ============================ 计分 ============================ */
  function scoreOf(ids, sel) {
    let score = 0, max = 0, right = 0, answered = 0, singleOk = 0, singleN = 0, multiOk = 0, multiN = 0;
    ids.forEach((id) => {
      const q = QMAP[id]; if (!q) return;
      const pts = q.type === 'multi' ? 2 : 1;
      max += pts;
      if (q.type === 'multi') multiN++; else singleN++;
      const c = sel[id];
      if (!c) return;
      answered++;
      if (normAns(c) === normAns(q.answer)) {
        score += pts; right++;
        if (q.type === 'multi') multiOk++; else singleOk++;
      }
    });
    return { score: score, max: max, right: right, answered: answered, singleOk: singleOk, singleN: singleN, multiOk: multiOk, multiN: multiN };
  }

  /* ============================ 首页 ============================ */
  function viewHome() {
    const q4 = ALL4.length, e4 = PAPERS4.reduce((n, p) => n + (p.__essays || []).length, 0);
    const answered = ALL4.filter((q) => DB.rec[q.id]).length;
    const okN = ALL4.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;
    const wrongN = Object.keys(DB.wrong).filter((k) => QMAP[k] && !DB.wrong[k].cleared && QMAP[k].book === 'x4').length;
    const readN = CARDS_ALL.filter((c) => DB.read[c.id]).length;
    const scores = PAPERS4.map((p) => (DB.scores[p.id] || {}).best || 0);
    const bestScore = scores.length ? Math.max.apply(null, scores) : 0;

    const resume = DB.last && DB.last.idx != null ? DB.last : null;

    return '' +
      '<section class="hero">' +
        '<h2>肖四 <em>背诵</em>，考前最后一遍</h2>' +
        '<p>选择题 ' + q4 + ' 道 · 分析题 ' + e4 + ' 道 · 背诵卡 ' + CARDS_ALL.length + ' 张</p>' +
        '<div class="stat-grid">' +
          stat(answered + '<i style="font-style:normal;font-size:12px;color:var(--text-3)">/' + q4 + '</i>', '已刷题') +
          stat((bestScore ? bestScore : '—') + '<i style="font-style:normal;font-size:12px;color:var(--text-3)">/50</i>', '最高分') +
          stat(String(wrongN), '错题') +
          stat(String(readN) + '<i style="font-style:normal;font-size:12px;color:var(--text-3)">/' + CARDS_ALL.length + '</i>', '背完') +
        '</div>' +
        (resume ? '<button class="btn btn-primary btn-block" style="margin-top:14px" data-act="resume">继续上次：' + esc(resume.title || '') + ' · ' + (resume.idx + 1) + '/' + resume.total + '</button>' : '') +
      '</section>' +

      '<div class="sec-title">四套卷<span class="line"></span></div>' +
      '<div class="list">' + PAPERS4.map((p) => paperCard(p)).join('') + '</div>' +

      '<div class="sec-title">重点模块<span class="line"></span></div>' +
      '<div class="mode-list">' +
        mode('cards', '背诵卡片', '20 道分析题，答案可显示/隐藏', '#/cards', 'warn') +
        mode('book', '附录加练', '时政补漏加练包 + 背诵提纲', '#/appendix', 'blue') +
        mode('grid', '分类刷题', '按马原/毛中特/史纲…集中练', '#/modules?book=x4', 'violet') +
        mode('clock', '模拟考试', '一套 33 题，交卷出分', '#/practice?tab=exam', 'bad') +
      '</div>' +

      '<div class="sec-title">快捷<span class="line"></span></div>' +
      '<div class="list">' +
        rowItem('flag', '错题本', wrongN ? wrongN + ' 道待巩固' : '暂时没有错题', '#/wrong') +
        rowItem('chart', '学习统计', '各套得分、模块正确率', '#/stats') +
        rowItem('grid', '肖八练习库', '8 套卷 · 只保留套卷/分类/错题', '#/x8') +
      '</div>' +

      '<p class="tiny muted" style="text-align:center;margin:26px 0 6px">数据来源：2027 肖秀荣《终极预测4套卷》+ 附录</p>' +
      '<p class="tiny muted" style="text-align:center;margin:0 0 20px">纯本地运行 · 进度保存在本机浏览器</p>';
  }

  function stat(v, k) { return '<div class="stat"><b>' + v + '</b><span>' + k + '</span></div>'; }

  function paperCard(p) {
    const qs = ALL4.filter((q) => q.paper === p.id);
    const done = qs.filter((q) => DB.rec[q.id]).length;
    const sc = DB.scores[p.id] || {};
    const max = qs.reduce((n, q) => n + (q.type === 'multi' ? 2 : 1), 0);
    return '<a class="item" href="#/quiz?scope=x4:paper:' + p.no + '">' +
      '<div class="row between"><div class="t">肖四 第' + CN[p.no] + '套</div>' +
        '<span class="tiny ' + (sc.best ? 'score-chip' : 'muted') + '">' + (sc.best ? '最高 ' + sc.best + '/' + max : '未做') + '</span></div>' +
      '<div class="d" style="margin:6px 0 8px">' + qs.length + ' 道选择题 · 满分 ' + max + ' 分 · 已做 ' + done + '/' + qs.length + '</div>' +
      '<div class="bar"><i style="width:' + pct(done, qs.length) + '%"></i></div></a>';
  }

  function mode(icon, title, desc, href, color) {
    return '<a class="mode" href="' + href + '">' +
      '<span class="mode-ico ' + (color || '') + '">' + svg(icon) + '</span>' +
      '<span class="mode-tx"><b>' + title + '</b><span>' + desc + '</span></span>' +
      '<span class="mode-arrow">' + svg('right') + '</span></a>';
  }
  function rowItem(icon, title, desc, href) {
    return '<a class="mode" href="' + href + '">' +
      '<span class="mode-ico" style="background:var(--card-2);color:var(--text-2)">' + svg(icon) + '</span>' +
      '<span class="mode-tx"><b>' + title + '</b><span>' + desc + '</span></span>' +
      '<span class="mode-arrow">' + svg('right') + '</span></a>';
  }

  /* ============================ 刷题入口（肖四） ============================ */
  function viewPractice() {
    const tab = CUR.qs.tab;
    const papers = PAPERS4.map((p) => paperCard(p)).join('');
    return '<div class="chip-row" style="margin-bottom:12px">' +
        '<a class="chip ' + (tab !== 'exam' ? 'on' : '') + '" href="#/practice">按套卷刷</a>' +
        '<a class="chip ' + (tab === 'exam' ? 'on' : '') + '" href="#/practice?tab=exam">模拟考试</a>' +
      '</div>' +
      (tab === 'exam' ? examEntry() : '') +
      '<div class="sec-title" style="margin-top:6px">四套卷<span class="line"></span></div>' +
      '<div class="list">' + papers + '</div>' +
      '<div class="sec-title">专项<span class="line"></span></div>' +
      '<div class="list">' +
        linkItem('全部单选题', ALL4.filter((q) => q.type === 'single').length + ' 道 · 每题 1 分', '#/quiz?scope=x4:type:single') +
        linkItem('全部多选题', ALL4.filter((q) => q.type === 'multi').length + ' 道 · 每题 2 分，错选多选不得分', '#/quiz?scope=x4:type:multi') +
        linkItem('分类刷题', '按模块 / 考点集中攻克', '#/modules?book=x4') +
        linkItem('随机 20 题', '打乱顺序检验水平', '#/quiz?scope=x4:random:20') +
        linkItem('错题重做', Object.keys(DB.wrong).filter((k) => QMAP[k] && !DB.wrong[k].cleared).length + ' 道错题', '#/quiz?scope=all:wrong') +
        linkItem('我的收藏', Object.keys(DB.star).filter((k) => QMAP[k]).length + ' 道', '#/quiz?scope=all:star') +
      '</div><div style="height:26px"></div>';
  }

  function linkItem(title, desc, href) {
    return '<a class="item" href="' + href + '"><div class="t">' + title + '</div><div class="d">' + desc + '</div></a>';
  }

  function examEntry() {
    return '<div class="card pad" style="margin-bottom:6px">' +
      '<div class="row" style="gap:8px;margin-bottom:6px"><b>限时模拟</b><span class="badge badge-m">33 题 · 50 分</span></div>' +
      '<p class="small muted" style="margin:0 0 12px">60 分钟，33 题（16 单选 + 17 多选），交卷统一评分：单选 1 分，多选 2 分且必须全对。</p>' +
      '<div class="row wrap-gap">' +
        PAPERS4.map((p) => '<button class="btn btn-sm" data-act="exam" data-p="' + p.no + '">第' + CN[p.no] + '套</button>').join('') +
      '</div></div>';
  }

  /* ============================ 答题会话 ============================ */
  const SKEY = 'shiba.session.v2';
  let S = null;
  let tick = null;

  function poolOf(book) {
    if (book === 'x8') return ALL8;
    if (book === 'x4') return ALL4;
    if (book === 'ap') return AP;
    return ALL4.concat(ALL8);
  }

  function scopeIds(scope) {
    const parts = String(scope || '').split(':');
    let book = 'x4', kind, val;
    if (parts[0] === 'x4' || parts[0] === 'x8' || parts[0] === 'ap' || parts[0] === 'all') {
      book = parts[0]; kind = parts[1]; val = parts[2];
    } else { kind = parts[0]; val = parts[1]; }

    if (kind === 'paper') {
      const p = Number(val);
      return poolOf(book).filter((q) => q.pno === p && q.paper !== 'ap');
    }
    if (kind === 'type') return poolOf(book).filter((q) => q.type === val);
    if (kind === 'module') return poolOf(book).filter((q) => q.module === val);
    if (kind === 'topic') return poolOf(book).filter((q) => q.topic === val);
    if (kind === 'wrong') return poolOf(book).filter((q) => DB.wrong[q.id] && !DB.wrong[q.id].cleared);
    if (kind === 'star') return poolOf(book).filter((q) => DB.star[q.id]);
    if (kind === 'one') return [QMAP[val]].filter(Boolean);
    if (kind === 'all') return poolOf(book);
    if (kind === 'random') {
      const n = Number(val) || 20;
      const pool = poolOf(book).slice();
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
      return pool.slice(0, n);
    }
    return [];
  }

  function scopeTitle(scope) {
    const parts = String(scope || '').split(':');
    let book = 'x4', kind, val;
    if (parts[0] === 'x4' || parts[0] === 'x8' || parts[0] === 'ap' || parts[0] === 'all') {
      book = parts[0]; kind = parts[1]; val = parts[2];
    } else { kind = parts[0]; val = parts[1]; }
    const pre = book === 'x8' ? '肖八 ' : book === 'ap' ? '' : book === 'all' ? '' : '肖四 ';
    if (kind === 'all' && book === 'ap') return '时政补漏加练';
    if (kind === 'paper') return pre + '第' + CN[Number(val)] + '套';
    if (kind === 'type') return pre + (val === 'single' ? '单选题专场' : '多选题专场');
    if (kind === 'module') return pre + val + ' 专项';
    if (kind === 'topic') return val;
    if (kind === 'wrong') return pre + '错题重做';
    if (kind === 'star') return pre + '我的收藏';
    if (kind === 'all') return pre + '全部';
    if (kind === 'random') return pre + '随机 ' + val + ' 题';
    if (kind === 'one') return '单题回顾';
    return '练习';
  }

  function buildSession(scope, opts) {
    opts = opts || {};
    const isExam = String(scope).indexOf('exam:') === 0;
    let ids = opts.ids || scopeIds(isExam ? 'x4:paper:' + scope.split(':')[1] : scope).map((q) => q.id);
    if (!ids.length) { toast('这个范围暂时没有题目'); return null; }
    const title = isExam ? '肖四 第' + CN[Number(scope.split(':')[1])] + '套 · 模拟考' : (opts.title || scopeTitle(scope));
    return {
      scope: isExam ? 'x4:paper:' + scope.split(':')[1] : scope,
      exam: isExam,
      ids: ids, i: opts.i || 0,
      mode: opts.mode || (isExam ? 'exam' : 'practice'),
      title: title,
      sel: {}, graded: {}, start: Date.now(),
      limit: opts.limit || (isExam ? 3600 : 0),
      end: 0, examSubmitted: false,
    };
  }

  function startQuiz(scope, opts) {
    const s = buildSession(scope, opts);
    if (!s) return;
    S = s;
    if (S.limit) S.end = Date.now() + S.limit * 1000;
    persistSession();
    if (location.hash === '#/quiz') render(); else location.hash = '#/quiz';
  }

  function persistSession() {
    if (!S) { sessionStorage.removeItem(SKEY); return; }
    try {
      sessionStorage.setItem(SKEY, JSON.stringify({
        scope: S.scope, exam: S.exam, ids: S.ids, i: S.i, mode: S.mode, title: S.title,
        sel: S.sel, graded: S.graded, start: S.start, limit: S.limit, end: S.end, examSubmitted: S.examSubmitted,
      }));
    } catch (e) { }
  }
  function restoreSession() {
    try {
      const raw = sessionStorage.getItem(SKEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || !s.ids || !s.ids.length) return null;
      return s;
    } catch (e) { return null; }
  }

  function grade(q, choice) {
    const ok = normAns(choice) === normAns(q.answer);
    DB.rec[q.id] = { c: choice, ok: ok, ts: Date.now() };
    if (!ok) {
      const w = DB.wrong[q.id] || { n: 0, ts: 0 };
      w.n = (w.n || 0) + 1; w.ts = Date.now(); w.cleared = false;
      DB.wrong[q.id] = w;
    }
    save();
    return ok;
  }

  /* ============================ 答题页 ============================ */
  function viewQuiz() {
    if (!S) { const s = restoreSession(); if (s) S = s; }
    if (CUR.qs.scope && (!S || S.scope !== CUR.qs.scope)) {
      const fresh = buildSession(CUR.qs.scope);
      S = fresh || null;
      if (S && S.limit) S.end = Date.now() + S.limit * 1000;
      persistSession();
    }
    if (!S) {
      return '<div class="empty">' + svg('edit') + '<b>还没有开始练习</b><p>先选一个范围吧</p>' +
        '<a class="btn btn-primary" href="#/practice" style="margin-top:14px">去刷题</a></div>';
    }
    if (S.examSubmitted) return viewQuizResult();

    const total = S.ids.length;
    const q = QMAP[S.ids[S.i]];
    if (!q) { S = null; return '<div class="empty"><b>题目数据缺失</b></div>'; }

    const isExam = S.mode === 'exam';
    const sel = S.sel[q.id] || '';
    const graded = !!S.graded[q.id] || S.mode === 'review';
    const choiceForShow = S.mode === 'review' ? (S.sel[q.id] || '') : sel;
    const ok = graded && normAns(choiceForShow) === normAns(q.answer);
    const multi = q.type === 'multi';
    const ans = normAns(q.answer);
    const rec = DB.rec[q.id];
    const pts = multi ? 2 : 1;

    const optsHtml = 'ABCD'.split('').filter((k) => q.options[k] != null).map((k) => {
      let cls = 'opt';
      const chosen = choiceForShow.indexOf(k) >= 0;
      if (graded) {
        if (ans.indexOf(k) >= 0) cls += ' right';
        else if (chosen) cls += ' wrong';
        else cls += ' dim';
      } else if (chosen) cls += ' sel';
      let mark = '';
      if (graded) {
        if (ans.indexOf(k) >= 0 && chosen) mark = '正确答案';
        else if (ans.indexOf(k) >= 0) mark = '应选';
        else if (chosen) mark = '错选';
      }
      return '<button class="' + cls + '" data-act="pick" data-k="' + k + '"' + (graded ? ' disabled' : '') + '>' +
        '<span class="k">' + k + '</span><span class="v">' + esc(q.options[k]) + '</span>' +
        (mark ? '<span class="mark">' + mark + '</span>' : '') + '</button>';
    }).join('');

    const doneCount = S.ids.filter((id) => S.graded[id]).length;
    const star = !!DB.star[q.id];

    let body = '';
    if (graded) {
      body = '<div class="answer-box">' +
        '<div class="res ' + (ok ? 'ok' : 'bad') + '">' + svg(ok ? 'check' : 'x') +
          '<span>' + (ok ? '答对了' : '答错了') + '</span>' +
          '<span class="k--big">' + (ok ? '+' + pts + ' 分' : '0 分') + '</span>' +
          '<span class="k--big" style="opacity:.75">正确答案 ' + esc(q.answer || '—') + '</span>' +
          '<span class="grow"></span>' +
          '<button class="btn btn-sm" data-act="star" data-id="' + q.id + '" style="border:0;background:transparent;padding:4px 6px' + (star ? ';color:var(--warn)' : '') + '">' + svg('star') + '</button>' +
        '</div>' +
        '<div class="analysis"><span class="lbl">解析</span>' + esc(q.analysis || '（本题暂无解析）') + '</div>' +
      '</div>';
    } else if (isExam) {
      body = '<div class="multi-hint">模拟考试中：不显示对错，交卷后统一评分。' + (multi ? '多选题需选全才给 2 分。' : '每题 1 分。') + '</div>';
    } else if (multi) {
      body = '<div class="multi-hint">多选题：选好后点“确定”核对。计分 2 分，错选、多选、少选均不得分。</div>' +
        '<button class="btn btn-primary btn-block" style="margin-top:10px" data-act="submit" ' + (sel ? '' : 'disabled') + '>确定（已选 ' + sel.length + ' 项）</button>';
    }

    return '' +
      '<div class="qprogress"><i style="width:' + pct(S.i + 1, total) + '%"></i></div>' +
      '<div class="card pad" style="margin-top:6px">' +
        '<div class="qhead">' +
          '<span class="qno">第 ' + q.no + ' 题</span>' +
          '<span class="badge ' + (multi ? 'badge-multi' : 'badge-single') + '">' + (multi ? '多选 2分' : '单选 1分') + '</span>' +
          '<span class="badge badge-m" data-mod="' + esc(q.module) + '">' + esc(q.module) + '</span>' +
          (q.book === 'ap' ? '<span class="badge badge-essay">附录</span>' : '') +
          '<span class="grow"></span>' +
          (rec ? '<span class="tiny muted">上次' + (rec.ok ? '正确' : '错误') + '</span>' : '') +
        '</div>' +
        '<div class="qstem">' + esc(q.stem) + '</div>' +
        '<div class="opts">' + optsHtml + '</div>' +
        body +
        (q.topic && q.book !== 'ap' ? '<div class="row" style="margin-top:14px"><span class="tiny muted">考点：' + esc(q.topic) + '</span></div>' : '') +
        (graded && !isExam ? '<div class="row" style="margin-top:12px;gap:8px">' +
          '<button class="btn btn-sm" data-act="redo">重做本题</button>' +
          '<button class="btn btn-sm" data-act="goto-module" data-m="' + esc(q.module) + '" data-b="' + q.book + '">同类题</button>' +
        '</div>' : '') +
      '</div>' +

      '<div class="qbar"><div class="qbar-in">' +
        '<button class="btn" data-act="prev" ' + (S.i === 0 ? 'disabled' : '') + '>上一题</button>' +
        '<button class="pos" data-act="card" style="border:0;background:transparent">' + (S.i + 1) + '/' + total + (isExam ? '' : ' · 已答' + doneCount) + '</button>' +
        (S.i >= total - 1
          ? (isExam ? '<button class="btn btn-primary" data-act="finish">交卷</button>' : '<button class="btn btn-primary" data-act="next">完成</button>')
          : '<button class="btn btn-primary" data-act="next">下一题</button>') +
      '</div></div>' +
      (isExam ? '<div style="height:6px"></div>' : '');
  }

  function afterQuizRender() {
    clearInterval(tick);
    if (!S || S.mode !== 'exam' || S.examSubmitted) return;
    const el = $('#examTimer');
    if (!el) return;
    const upd = () => {
      const left = Math.max(0, Math.floor((S.end - Date.now()) / 1000));
      el.textContent = Math.floor(left / 60) + ':' + pad2(left % 60);
      el.classList.toggle('warn', left < 300);
      if (left <= 0) { clearInterval(tick); submitExam(); }
    };
    upd();
    tick = setInterval(upd, 1000);
  }

  function submitExam() {
    if (!S || S.examSubmitted) return;
    S.ids.forEach((id) => {
      const q = QMAP[id];
      if (!q) return;
      const c = S.sel[id] || '';
      if (c) grade(q, c);
    });
    S.examSubmitted = true;
    saveScore();
    S.mode = 'review';
    persistSession();
    render();
  }

  function saveScore() {
    if (!S) return;
    const scope = S.scope || '';
    const parts = scope.split(':');
    const isPaper = parts[1] === 'paper';
    if (!isPaper) return;
    const pno = Number(parts[2]);
    const paper = PAPERS4.find((p) => p.no === pno) || PAPERS8.find((p) => p.no === pno);
    if (!paper) return;
    const r = scoreOf(S.ids, S.sel);
    const cur = DB.scores[paper.id] || {};
    DB.scores[paper.id] = {
      last: r.score, max: r.max,
      best: Math.max(cur.best || 0, r.score),
      ts: Date.now(),
    };
    save();
  }

  function viewQuizResult() {
    const r = scoreOf(S.ids, S.sel);
    const used = Math.round((Date.now() - S.start) / 1000);
    return '<div class="card pad" style="text-align:center">' +
      '<div class="tiny muted" style="letter-spacing:2px">得分</div>' +
      '<div style="font-size:46px;font-weight:800;letter-spacing:-2px;color:var(--brand)">' + r.score +
        '<span style="font-size:18px;color:var(--text-3);font-weight:600"> / ' + r.max + '</span></div>' +
      '<div class="row" style="justify-content:center;gap:16px;margin-top:10px">' +
        '<span class="tiny muted">单选 ' + r.singleOk + '/' + r.singleN + '（1分/题）</span>' +
        '<span class="tiny muted">多选 ' + r.multiOk + '/' + r.multiN + '（2分/题）</span>' +
        '<span class="tiny muted">用时 ' + Math.floor(used / 60) + '分' + (used % 60) + '秒</span>' +
      '</div></div>' +
      '<div class="sec-title">逐题回顾<span class="line"></span></div>' +
      '<div class="list">' + S.ids.map((id, i) => {
        const q = QMAP[id]; if (!q) return '';
        const c = S.sel[id] || '未答';
        const ok = !!S.sel[id] && normAns(c) === normAns(q.answer);
        return '<button class="item" data-act="jump" data-i="' + i + '" style="text-align:left">' +
          '<div class="row between"><span class="t" style="margin:0">第 ' + q.no + ' 题' + (q.type === 'multi' ? '（多选）' : '') + '</span>' +
          '<span class="badge ' + (ok ? 'badge-m' : 'badge-essay') + '">' + (ok ? '+' + (q.type === 'multi' ? 2 : 1) + '分' : '0分') + '</span></div>' +
          '<div class="d" style="margin-top:4px">你的选择 ' + esc(c) + ' · 正确答案 ' + esc(q.answer) + '</div></button>';
      }).join('') + '</div>' +
      '<div class="row" style="margin-top:16px;gap:10px">' +
        '<button class="btn btn-block" data-act="restart">再来一遍</button>' +
        '<a class="btn btn-primary btn-block" href="#/practice">返回</a>' +
      '</div>';
  }

  function pickOption(k) {
    if (!S) return;
    const q = QMAP[S.ids[S.i]];
    if (!q || S.graded[q.id] || S.mode === 'review') return;
    if (q.type === 'single') {
      S.sel[q.id] = k;
      if (S.mode !== 'exam') { S.graded[q.id] = true; grade(q, k); }
      persistSession();
      render(true);
      if (S.mode !== 'exam') {
        revealAnswer();
        if (DB.settings.autoNext) {
          setTimeout(() => {
            if (!S) return;
            if (S.i < S.ids.length - 1 && normAns(k) === normAns(q.answer)) nextQ();
          }, 900);
        }
      }
    } else {
      const cur = S.sel[q.id] || '';
      const has = cur.indexOf(k) >= 0;
      S.sel[q.id] = has ? cur.replace(k, '') : (cur + k).split('').sort().join('');
      persistSession();
      render(true);
    }
  }

  function revealAnswer() {
    const ab = $('.answer-box');
    if (ab && ab.scrollIntoView) {
      const r = ab.getBoundingClientRect();
      if (r.bottom > window.innerHeight - 40 || r.top < 60) ab.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function submitMulti() {
    if (!S) return;
    const q = QMAP[S.ids[S.i]];
    if (!q) return;
    const c = S.sel[q.id] || '';
    if (!c) return;
    S.graded[q.id] = true;
    if (S.mode !== 'exam') grade(q, c);
    persistSession();
    render(true);
    if (S.mode !== 'exam') revealAnswer();
  }

  function nextQ() { if (!S) return; if (S.i < S.ids.length - 1) { S.i++; persistSession(); render(); } else finishPractice(); }
  function prevQ() { if (!S) return; if (S.i > 0) { S.i--; persistSession(); render(); } }

  function finishPractice() {
    if (!S) return;
    const r = scoreOf(S.ids, S.sel);
    const used = Math.round((Date.now() - S.start) / 1000);
    saveScore();
    const isPaper = (S.scope || '').split(':')[1] === 'paper';
    openSheet(
      '<h3>本轮完成</h3><div class="desc">' + esc(S.title) + '</div>' +
      '<div style="text-align:center;padding:6px 0 12px">' +
        '<div style="font-size:40px;font-weight:800;letter-spacing:-1.5px;color:var(--brand)">' + r.score +
          '<span style="font-size:16px;color:var(--text-3);font-weight:600"> / ' + r.max + ' 分</span></div>' +
        '<div class="tiny muted">已答 ' + r.answered + '/' + S.ids.length + ' · 答对 ' + r.right + ' 题 · ' + Math.floor(used / 60) + '分' + (used % 60) + '秒</div>' +
      '</div>' +
      '<div class="pad" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center">' +
        '<div class="stat"><b>' + r.singleOk + '/' + r.singleN + '</b><span>单选</span></div>' +
        '<div class="stat"><b>' + r.multiOk + '/' + r.multiN + '</b><span>多选</span></div>' +
        '<div class="stat"><b>' + (r.answered - r.right) + '</b><span>错题</span></div>' +
      '</div>' +
      '<div class="pad"><button class="btn btn-primary btn-block" data-act="closeThen" data-href="#/practice">好的</button>' +
      '<a class="btn btn-block" style="margin-top:8px" href="#/stats">看统计</a></div>'
    );
    if (isPaper) toast('得分已记录');
    S = null; persistSession();
  }

  /* ============================ 背诵卡片 ============================ */
  let cardIdx = 0;
  let cardOpen = {};

  function viewCards() {
    if (!CARDS_ALL.length) return '<div class="empty">' + svg('cards') + '<b>背诵卡数据准备中</b></div>';
    const m = CUR.qs.m || '全部';
    const list = m === '全部' ? CARDS_ALL : CARDS_ALL.filter((c) => c.module === m);
    if (!list.length) return '<div class="empty"><b>该模块暂无卡片</b></div>';
    cardIdx = Math.max(0, Math.min(cardIdx, list.length - 1));
    const c = list[cardIdx];
    const open = !!cardOpen[c.id];
    const read = !!DB.read[c.id];
    const doneN = CARDS_ALL.filter((x) => DB.read[x.id]).length;

    const chips = ['全部'].concat(MODULES).map((x) =>
      '<a class="chip ' + (x === m ? 'on' : '') + '" href="#/cards' + (x === '全部' ? '' : '?m=' + encodeURIComponent(x)) + '">' + x + '</a>').join('');

    const pointsHtml = (c.points || []).map((p, i) =>
      '<div class="kp-point"><div class="kp-t"><i>' + (i + 1) + '</i>' + esc(p.title) + '</div>' +
      '<div class="kp-b">' + esc(p.body) + '</div></div>').join('');

    return '<div class="row between" style="margin-bottom:10px">' +
        '<span class="tiny muted">已背 ' + doneN + '/' + CARDS_ALL.length + '</span>' +
        '<span class="tiny muted">第 ' + (cardIdx + 1) + ' / ' + list.length + ' 张</span></div>' +
      '<div class="chip-row" style="margin-bottom:12px">' + chips + '</div>' +

      '<div class="card pad" style="position:relative">' +
        '<div class="row" style="gap:8px;margin-bottom:10px">' +
          '<span class="badge badge-essay">肖四 第' + CN[c.paper] + '套 · 第' + c.no + '题</span>' +
          '<span class="badge badge-m" data-mod="' + esc(c.module) + '">' + esc(c.module) + '</span>' +
          '<span class="grow"></span>' +
          '<button class="btn btn-sm" data-act="cardRead" data-id="' + esc(c.id) + '" style="border:0;background:transparent;color:' + (read ? 'var(--brand)' : 'var(--text-3)') + '">' + (read ? '已背 ✓' : '标记已背') + '</button>' +
        '</div>' +
        '<div class="card-q">' + esc(c.question) + '</div>' +
        (c.material ? '<details class="fold" style="margin-top:12px"><summary>材料原文</summary><div class="body">' + esc(c.material) + '</div></details>' : '') +
        (open
          ? '<div class="card-answer">' +
              '<div class="card-ans-head">' + svg('bulb') + '背诵提纲</div>' +
              (pointsHtml || '<div class="tiny muted">暂无提纲</div>') +
              (c.answer ? '<details class="fold" style="margin-top:12px"><summary>参考答案全文</summary><div class="body">' + esc(c.answer) + '</div></details>' : '') +
            '</div>' +
            '<button class="btn btn-block" style="margin-top:14px" data-act="cardToggle" data-id="' + esc(c.id) + '">' + svg('eyeoff') + '隐藏答案</button>'
          : '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="cardToggle" data-id="' + esc(c.id) + '">' + svg('eye') + '显示答案</button>' +
            '<p class="tiny muted" style="text-align:center;margin:8px 0 0">先在心里过一遍要点，再翻开对照</p>') +
      '</div>' +

      '<div class="row" style="margin-top:14px;gap:10px">' +
        '<button class="btn btn-block" data-act="cardPrev" ' + (cardIdx === 0 ? 'disabled' : '') + '>上一张</button>' +
        '<button class="btn btn-primary btn-block" data-act="cardNext" ' + (cardIdx >= list.length - 1 ? 'disabled' : '') + '>下一张</button>' +
      '</div>' +
      '<p class="tiny muted" style="text-align:center;margin-top:14px">共 ' + CARDS_ALL.length + ' 张 · 4 套 × 5 道分析题</p>';
  }

  /* ============================ 附录 ============================ */
  function viewAppendix() {
    const apN = AP.length;
    const apDone = AP.filter((q) => DB.rec[q.id]).length;
    const apOk = AP.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;
    return '<div class="card pad" style="margin-bottom:12px">' +
        '<div class="row" style="gap:8px"><b>附录</b><span class="badge badge-essay">官方补充</span></div>' +
        '<p class="small muted" style="margin:8px 0 0">附录一为 20 道分析题的背诵提纲（已做成背诵卡），附录二是时政补漏加练包（' + apN + ' 道加练题）。</p></div>' +

      '<div class="mode-list">' +
        '<a class="mode" href="#/cards"><span class="mode-ico warn">' + svg('cards') + '</span>' +
          '<span class="mode-tx"><b>附录一 · 背诵提纲</b><span>20 张背诵卡，按卷/题号排列</span></span>' +
          '<span class="mode-arrow">' + svg('right') + '</span></a>' +
        '<a class="mode" href="#/quiz?scope=ap:all"><span class="mode-ico blue">' + svg('book') + '</span>' +
          '<span class="mode-tx"><b>附录二 · 时政补漏加练</b><span>' + apN + ' 道 · 已练 ' + apDone + (apDone ? ' · 正确率 ' + pct(apOk, apDone) + '%' : '') + '</span></span>' +
          '<span class="mode-arrow">' + svg('right') + '</span></a>' +
      '</div>' +

      (AP.length ? '<div class="sec-title">加练题目录<span class="line"></span></div><div class="list">' +
        AP.map((q) => '<a class="item" href="#/quiz?scope=one:' + q.id + '">' +
          '<div class="row between"><div class="t" style="font-size:14px">第 ' + q.no + ' 题</div>' +
          '<span class="tiny ' + (DB.rec[q.id] ? (DB.rec[q.id].ok ? 'muted' : 'muted') : 'muted') + '">' + (DB.rec[q.id] ? (DB.rec[q.id].ok ? '已对' : '已错') : '未做') + '</span></div>' +
          '<div class="snip">' + esc(q.stem) + '</div></a>').join('') + '</div>' : '') +
      '<div style="height:24px"></div>';
  }

  /* ============================ 肖八（弱化） ============================ */
  function viewX8() {
    const done = ALL8.filter((q) => DB.rec[q.id]).length;
    const ok = ALL8.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;
    return '<div class="card pad" style="margin-bottom:12px">' +
        '<div class="row" style="gap:8px"><b>肖八练习库</b><span class="badge badge-m">辅助</span></div>' +
        '<p class="small muted" style="margin:8px 0 0">肖八只保留选择题练习：套卷刷题、分类刷题、错题刷题。已练 ' + done + '/' + ALL8.length +
          (done ? ' · 正确率 ' + pct(ok, done) + '%' : '') + '</p></div>' +
      '<div class="mode-list">' +
        '<a class="mode" href="#/x8?tab=paper"><span class="mode-ico">' + svg('edit') + '</span>' +
          '<span class="mode-tx"><b>套卷刷题</b><span>8 套 × 33 道选择题</span></span><span class="mode-arrow">' + svg('right') + '</span></a>' +
        '<a class="mode" href="#/modules?book=x8"><span class="mode-ico blue">' + svg('grid') + '</span>' +
          '<span class="mode-tx"><b>分类刷题</b><span>按马原/毛中特/史纲…集中练</span></span><span class="mode-arrow">' + svg('right') + '</span></a>' +
        '<a class="mode" href="#/quiz?scope=x8:wrong"><span class="mode-ico warn">' + svg('flag') + '</span>' +
          '<span class="mode-tx"><b>错题刷题</b><span>' + Object.keys(DB.wrong).filter((k) => QMAP[k] && QMAP[k].book === 'x8' && !DB.wrong[k].cleared).length + ' 道肖八错题</span></span><span class="mode-arrow">' + svg('right') + '</span></a>' +
      '</div>' +
      '<div class="sec-title">八套卷<span class="line"></span></div>' +
      '<div class="list">' + PAPERS8.map((p) => {
        const qs = ALL8.filter((q) => q.paper === p.id);
        const d = qs.filter((q) => DB.rec[q.id]).length;
        const max = qs.reduce((n, q) => n + (q.type === 'multi' ? 2 : 1), 0);
        const sc = DB.scores[p.id] || {};
        return '<a class="item" href="#/quiz?scope=x8:paper:' + p.no + '">' +
          '<div class="row between"><div class="t">肖八 第' + CN[p.no] + '套</div>' +
          '<span class="tiny muted">' + (sc.best ? '最高 ' + sc.best + '/' + max : d + '/' + qs.length) + '</span></div>' +
          '<div class="d" style="margin-top:6px">33 道选择题 · 已做 ' + d + '/' + qs.length + '</div></a>';
      }).join('') + '</div><div style="height:24px"></div>';
  }

  /* ============================ 分类 ============================ */
  function viewModules(book) {
    book = book === 'x8' ? 'x8' : 'x4';
    const pool = poolOf(book);
    const label = book === 'x8' ? '肖八' : '肖四';
    const cards = MODULES.map((m) => {
      const qs = pool.filter((q) => q.module === m);
      if (!qs.length) return '';
      const done = qs.filter((q) => DB.rec[q.id]).length;
      const ok = qs.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;
      return '<a class="item" href="#/module?m=' + encodeURIComponent(m) + '&book=' + book + '">' +
        '<div class="row between"><div class="t">' + m + '</div><span class="badge badge-m" data-mod="' + m + '">' + qs.length + ' 题</span></div>' +
        '<div class="d" style="margin:6px 0 8px">正确率 ' + (done ? pct(ok, done) + '%' : '—') + ' · 已练 ' + done + '/' + qs.length + '</div>' +
        '<div class="bar"><i style="width:' + pct(done, qs.length) + '%"></i></div></a>';
    }).join('');

    return '<div class="row between" style="margin-bottom:12px">' +
        '<span class="badge badge-m" style="background:var(--card-2);color:var(--text-2)">' + label + ' · ' + pool.length + ' 题</span>' +
        '<a class="btn btn-sm btn-primary" href="#/quiz?scope=' + book + ':all">全部刷一遍</a></div>' +
      '<p class="tiny muted" style="margin:0 2px 12px">按模块分组，点进去再按考点细分。</p>' +
      '<div class="list">' + (cards || '<div class="empty">暂无</div>') + '</div><div style="height:24px"></div>';
  }

  function viewModule(m, book) {
    book = book === 'x8' ? 'x8' : 'x4';
    if (!m) return '<div class="empty"><b>未选择模块</b></div>';
    const qs = poolOf(book).filter((q) => q.module === m);
    const groups = {};
    qs.forEach((q) => {
      const key = q.topic || '未分类考点';
      (groups[key] = groups[key] || []).push(q);
    });
    const rows = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length).map((k) => {
      const g = groups[k];
      const done = g.filter((q) => DB.rec[q.id]).length;
      const ok = g.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;
      return '<a class="item" href="#/quiz?scope=' + book + ':topic:' + encodeURIComponent(k) + '">' +
        '<div class="row between"><div class="t">' + esc(k) + '</div><span class="tiny muted">' + g.length + ' 题</span></div>' +
        '<div class="d" style="margin-top:4px">' + (done ? '已练 ' + done + ' · 正确率 ' + pct(ok, done) + '%' : '未开始') + '</div></a>';
    }).join('');

    return '<div class="row between" style="margin-bottom:12px">' +
        '<span class="badge badge-m" data-mod="' + esc(m) + '">' + m + ' · ' + qs.length + ' 题</span>' +
        '<a class="btn btn-sm btn-primary" href="#/quiz?scope=' + book + ':module:' + encodeURIComponent(m) + '">全部刷一遍</a></div>' +
      '<p class="tiny muted" style="margin:0 2px 12px">按考点分组，点进去只练这一考点。</p>' +
      '<div class="list">' + (rows || '<div class="empty">暂无</div>') + '</div><div style="height:24px"></div>';
  }

  /* ============================ 错题 / 统计 ============================ */
  function viewWrong() {
    const ids = Object.keys(DB.wrong).filter((k) => QMAP[k] && !DB.wrong[k].cleared);
    if (!ids.length) return '<div class="empty">' + svg('check') + '<b>错题本是空的</b><p>做错的题会自动收进来</p>' +
      '<a class="btn btn-primary" href="#/practice" style="margin-top:14px">去刷题</a></div>';
    ids.sort((a, b) => DB.wrong[b].ts - DB.wrong[a].ts);
    const x4n = ids.filter((k) => QMAP[k].book === 'x4').length;
    const x8n = ids.filter((k) => QMAP[k].book === 'x8').length;
    return '<div class="row between" style="margin-bottom:12px"><span class="small muted">共 ' + ids.length + ' 道（肖四 ' + x4n + ' · 肖八 ' + x8n + '）</span>' +
      '<a class="btn btn-sm btn-primary" href="#/quiz?scope=all:wrong">全部重做</a></div>' +
      '<div class="list">' + ids.map((id) => {
        const q = QMAP[id];
        return '<div class="item" style="cursor:default">' +
          '<div class="row" style="gap:8px"><span class="badge ' + (q.type === 'multi' ? 'badge-multi' : 'badge-single') + '">' + (q.type === 'multi' ? '多选' : '单选') + '</span>' +
          '<span class="tiny muted">' + (q.book === 'x8' ? '肖八' : q.book === 'ap' ? '附录' : '肖四') + (q.pno ? ' 第' + CN[q.pno] + '套' : '') + ' · 第' + q.no + '题 · 错 ' + (DB.wrong[id].n || 1) + ' 次</span>' +
          '<span class="grow"></span>' +
          '<button class="btn btn-sm" data-act="unwrong" data-id="' + id + '">移出</button></div>' +
          '<div class="snip" style="margin-top:6px">' + esc(q.stem) + '</div>' +
          '<div class="row" style="margin-top:8px;gap:8px"><a class="btn btn-sm" href="#/quiz?scope=one:' + id + '">看解析</a>' +
          '<span class="tiny muted">正确答案 ' + esc(q.answer) + '</span></div></div>';
      }).join('') + '</div><div style="height:24px"></div>';
  }

  function viewStats() {
    const answered = ALL4.filter((q) => DB.rec[q.id]).length;
    const okAll = ALL4.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;
    const acc = answered ? pct(okAll, answered) : 0;
    const wrongN = Object.keys(DB.wrong).filter((k) => QMAP[k] && !DB.wrong[k].cleared).length;
    const readN = CARDS_ALL.filter((c) => DB.read[c.id]).length;

    const paperBars = PAPERS4.map((p) => {
      const qs = ALL4.filter((q) => q.paper === p.id);
      const done = qs.filter((q) => DB.rec[q.id]).length;
      const max = qs.reduce((n, q) => n + (q.type === 'multi' ? 2 : 1), 0);
      const sc = DB.scores[p.id] || {};
      return '<div class="bar-row"><div class="top"><b>第' + CN[p.no] + '套</b>' +
        '<span class="muted">' + (sc.best ? '最高 ' + sc.best + '/' + max : '—') + ' · 已做 ' + done + '/' + qs.length + '</span></div>' +
        '<div class="bar"><i style="width:' + pct(done, qs.length) + '%"></i></div></div>';
    }).join('');

    const modBars = MODULES.map((m) => {
      const qs = ALL4.filter((q) => q.module === m);
      if (!qs.length) return '';
      const done = qs.filter((q) => DB.rec[q.id]).length;
      const ok = qs.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;
      return '<div class="bar-row"><div class="top"><b>' + m + '</b><span class="muted">' + done + '/' + qs.length + (done ? ' · ' + pct(ok, done) + '%' : '') + '</span></div>' +
        '<div class="bar"><i style="width:' + pct(done, qs.length) + '%"></i></div></div>';
    }).join('');

    const apDone = AP.filter((q) => DB.rec[q.id]).length;
    const apOk = AP.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;
    const x8done = ALL8.filter((q) => DB.rec[q.id]).length;
    const x8ok = ALL8.filter((q) => DB.rec[q.id] && DB.rec[q.id].ok).length;

    return '<div class="card pad"><div class="donut">' + donut(acc) +
        '<div class="nums">' +
          '<span class="muted">肖四选择 <i>' + answered + '</i> / ' + ALL4.length + '</span>' +
          '<span class="muted">答对 <i>' + okAll + '</i> 道</span>' +
          '<span class="muted">错题 <i>' + wrongN + '</i> 道</span>' +
          '<span class="muted">背诵卡 <i>' + readN + '</i> / ' + CARDS_ALL.length + '</span>' +
        '</div></div></div>' +
      '<div class="sec-title">肖四各套<span class="line"></span></div><div class="card pad"><div class="bars">' + paperBars + '</div></div>' +
      '<div class="sec-title">肖四模块<span class="line"></span></div><div class="card pad"><div class="bars">' + modBars + '</div></div>' +
      '<div class="sec-title">其他<span class="line"></span></div><div class="card pad"><div class="bars">' +
        '<div class="bar-row"><div class="top"><b>附录加练</b><span class="muted">' + apDone + '/' + AP.length + (apDone ? ' · ' + pct(apOk, apDone) + '%' : '') + '</span></div>' +
        '<div class="bar"><i style="width:' + pct(apDone, AP.length) + '%"></i></div></div>' +
        '<div class="bar-row"><div class="top"><b>肖八练习</b><span class="muted">' + x8done + '/' + ALL8.length + (x8done ? ' · ' + pct(x8ok, x8done) + '%' : '') + '</span></div>' +
        '<div class="bar"><i style="width:' + pct(x8done, ALL8.length) + '%"></i></div></div>' +
      '</div></div>' +
      '<div class="sec-title">数据<span class="line"></span></div>' +
      '<div class="card"><button class="setting" data-act="export" style="width:100%;background:transparent;border:0;border-bottom:1px solid var(--line-2);text-align:left"><span class="tx"><b>导出进度</b><span>保存成 JSON 备份</span></span>' + svg('right') + '</button>' +
      '<button class="setting" data-act="import" style="width:100%;background:transparent;border:0;text-align:left"><span class="tx"><b>导入进度</b><span>从备份恢复</span></span>' + svg('right') + '</button></div>' +
      '<div style="height:24px"></div>';
  }

  function donut(p) {
    const r = 26, c = 2 * Math.PI * r;
    const off = c * (1 - p / 100);
    return '<svg width="68" height="68" viewBox="0 0 68 68">' +
      '<circle cx="34" cy="34" r="' + r + '" fill="none" stroke="var(--line)" stroke-width="7"/>' +
      '<circle cx="34" cy="34" r="' + r + '" fill="none" stroke="var(--brand)" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '" transform="rotate(-90 34 34)"/>' +
      '<text x="34" y="39" text-anchor="middle" font-size="15" font-weight="800" fill="var(--text)">' + p + '%</text></svg>';
  }

  /* ============================ 搜索 ============================ */
  function viewSearch() {
    const kw = (CUR.qs.q || '').trim();
    let res = [];
    if (kw) {
      const low = kw.toLowerCase();
      ALLQ.concat(AP).forEach((q) => {
        const hay = (q.stem + ' ' + Object.values(q.options).join(' ') + ' ' + q.analysis + ' ' + q.topic).toLowerCase();
        if (hay.indexOf(low) >= 0) res.push({ q: q, kind: 'q' });
      });
      CARDS_ALL.forEach((c) => {
        const hay = (c.question + ' ' + (c.points || []).map((p) => p.title + p.body).join(' ') + ' ' + (c.answer || '')).toLowerCase();
        if (hay.indexOf(low) >= 0) res.push({ q: c, kind: 'card' });
      });
    }
    return '<form class="search-box" data-act="search">' + svg('search') +
        '<input id="q" name="q" placeholder="输入关键词，如“矛盾”“新质生产力”" value="' + esc(kw) + '"></form>' +
      (kw ? '<p class="tiny muted" style="margin:12px 2px">找到 ' + res.length + ' 条结果</p>' : '<p class="tiny muted" style="margin:12px 2px">支持题干、选项、解析、背诵卡全文搜索</p>') +
      '<div class="list">' + res.slice(0, 100).map((r) => {
        if (r.kind === 'card') {
          return '<a class="item" href="#/cards"><div class="d"><span class="badge badge-essay">背诵卡</span>第' + CN[r.q.paper] + '套 第' + r.q.no + '题</div>' +
            '<div class="snip">' + esc(r.q.question) + '</div></a>';
        }
        const q = r.q;
        return '<a class="item" href="#/quiz?scope=one:' + q.id + '"><div class="d">' +
            '<span class="badge ' + (q.type === 'multi' ? 'badge-multi' : 'badge-single') + '">' + (q.type === 'multi' ? '多选' : '单选') + '</span>' +
            (q.book === 'ap' ? '附录' : q.book === 'x8' ? '肖八' : '肖四') + (q.pno ? ' 第' + CN[q.pno] + '套' : '') + ' 第' + q.no + '题</div>' +
            '<div class="snip">' + esc(q.stem) + '</div></a>';
      }).join('') + '</div><div style="height:24px"></div>';
  }

  /* ============================ 设置 ============================ */
  function viewSettings() {
    const s = DB.settings;
    const seg = (key, opts) => '<div class="seg">' + opts.map((o) =>
      '<button data-act="set" data-k="' + key + '" data-v="' + o.v + '" class="' + (s[key] === o.v ? 'on' : '') + '">' + o.t + '</button>').join('') + '</div>';

    return '<div class="card">' +
      '<div class="setting"><span class="tx"><b>主题</b><span>深色模式更省电</span></span>' + seg('theme', [{ v: 'auto', t: '自动' }, { v: 'light', t: '浅色' }, { v: 'dark', t: '深色' }]) + '</div>' +
      '<div class="setting"><span class="tx"><b>字号</b><span>题干预览字号</span></span>' + seg('font', [{ v: 's', t: '小' }, { v: 'm', t: '标准' }, { v: 'l', t: '大' }]) + '</div>' +
      '<div class="setting"><span class="tx"><b>答对自动下一题</b><span>单选题答对后自动跳转</span></span>' +
        '<button class="switch ' + (s.autoNext ? 'on' : '') + '" data-act="toggle" data-k="autoNext"></button></div>' +
    '</div>' +
    '<div class="sec-title">数据管理<span class="line"></span></div>' +
    '<div class="card">' +
      '<button class="setting" data-act="export" style="width:100%;background:transparent;border:0;border-bottom:1px solid var(--line-2);text-align:left"><span class="tx"><b>导出进度</b><span>下载 JSON 备份文件</span></span>' + svg('right') + '</button>' +
      '<button class="setting" data-act="import" style="width:100%;background:transparent;border:0;border-bottom:1px solid var(--line-2);text-align:left"><span class="tx"><b>导入进度</b><span>从备份恢复</span></span>' + svg('right') + '</button>' +
      '<button class="setting" data-act="reset" style="width:100%;background:transparent;border:0;text-align:left"><span class="tx"><b style="color:var(--bad)">清空所有记录</b><span>做题记录、错题、背诵标记都会删除</span></span>' + svg('trash') + '</button>' +
    '</div>' +
    '<div class="sec-title">关于<span class="line"></span></div>' +
    '<div class="card pad small muted" style="line-height:1.9">' +
      '<b style="color:var(--text)">肖四背诵 v2.0</b><br>' +
      '题库：2027 肖秀荣《终极预测4套卷》+ 附录（背诵提纲 / 时政补漏加练）<br>' +
      '肖四 ' + ALL4.length + ' 道选择 · ' + CARDS_ALL.length + ' 张背诵卡 · 附录 ' + AP.length + ' 道加练<br>' +
      '肖八 ' + ALL8.length + ' 道选择题（练习库）<br>' +
      '<span class="tiny">仅供个人学习使用，题目与解析版权归原作者所有。</span>' +
    '</div><div style="height:24px"></div>';
  }

  /* ============================ 事件 ============================ */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    if (el.tagName === 'FORM') return;
    const act = el.dataset.act;

    if (act === 'pick') { e.preventDefault(); pickOption(el.dataset.k); return; }
    if (act === 'submit') { e.preventDefault(); submitMulti(); return; }
    if (act === 'next') { e.preventDefault(); nextQ(); return; }
    if (act === 'prev') { e.preventDefault(); prevQ(); return; }
    if (act === 'card') { e.preventDefault(); openCardSheet(); return; }
    if (act === 'redo') { e.preventDefault(); const q = QMAP[S.ids[S.i]]; delete S.graded[q.id]; delete S.sel[q.id]; persistSession(); render(); return; }
    if (act === 'star') {
      e.preventDefault();
      const id = el.dataset.id;
      if (DB.star[id]) { delete DB.star[id]; toast('已取消收藏'); } else { DB.star[id] = 1; toast('已收藏'); }
      save(); render(true); return;
    }
    if (act === 'goto-module') {
      e.preventDefault();
      location.hash = '#/module?m=' + encodeURIComponent(el.dataset.m) + '&book=' + (el.dataset.b === 'x8' ? 'x8' : 'x4');
      return;
    }
    if (act === 'resume') { e.preventDefault(); if (DB.last) startQuiz(DB.last.scope, { mode: 'practice', title: DB.last.title, i: DB.last.idx || 0 }); return; }
    if (act === 'exam') { e.preventDefault(); startQuiz('exam:' + el.dataset.p, {}); return; }
    if (act === 'finish') { e.preventDefault(); submitExam(); return; }
    if (act === 'jump') { e.preventDefault(); S.i = Number(el.dataset.i); persistSession(); closeSheet(); render(); return; }
    if (act === 'restart') { e.preventDefault(); const sc = S.scope, ti = S.title, ex = S.exam; S = null; startQuiz(ex ? 'exam:' + sc.split(':')[2] : sc, { mode: ex ? 'exam' : 'practice', title: ti }); return; }
    if (act === 'closeSheet') { e.preventDefault(); closeSheet(); return; }
    if (act === 'closeThen') { e.preventDefault(); closeSheet(); if (el.dataset.href) location.hash = el.dataset.href; return; }
    if (act === 'unwrong') { e.preventDefault(); DB.wrong[el.dataset.id].cleared = true; save(); render(); toast('已移出错题本'); return; }
    if (act === 'cardToggle') {
      e.preventDefault();
      const id = el.dataset.id;
      cardOpen[id] = !cardOpen[id];
      if (cardOpen[id]) { DB.read[id] = DB.read[id] || 0; save(); }
      render(true);
      return;
    }
    if (act === 'cardRead') {
      e.preventDefault();
      const id = el.dataset.id;
      if (DB.read[id]) delete DB.read[id]; else DB.read[id] = 1;
      save(); render(true); return;
    }
    if (act === 'cardPrev') { e.preventDefault(); if (cardIdx > 0) { cardIdx--; render(); } return; }
    if (act === 'cardNext') { e.preventDefault(); cardIdx++; render(); return; }
    if (act === 'set') {
      e.preventDefault();
      const k = el.dataset.k, v = el.dataset.v;
      DB.settings[k] = v; save();
      if (k === 'theme') applyTheme();
      if (k === 'font') applyFont();
      render(); return;
    }
    if (act === 'toggle') { e.preventDefault(); const k = el.dataset.k; DB.settings[k] = !DB.settings[k]; save(); render(); return; }
    if (act === 'export') {
      e.preventDefault();
      const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'shiba-x4-progress-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
      toast('已导出');
      return;
    }
    if (act === 'import') {
      e.preventDefault();
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = '.json,application/json';
      inp.onchange = () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        const fr = new FileReader();
        fr.onload = () => {
          try {
            const d = JSON.parse(String(fr.result));
            if (!d || typeof d !== 'object') throw new Error('bad');
            DB = Object.assign(DEF(), d, { settings: Object.assign(DEF().settings, d.settings || {}) });
            save(); applyTheme(); applyFont(); render(); toast('导入成功');
          } catch (err) { toast('文件格式不对'); }
        };
        fr.readAsText(f);
      };
      inp.click();
      return;
    }
    if (act === 'reset') { e.preventDefault(); confirmReset(); return; }
    if (act === 'menu') { e.preventDefault(); openMenu(); return; }
    if (act === 'search') { e.preventDefault(); openSearch(); return; }
  });

  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (!f.dataset || !f.dataset.act) return;
    e.preventDefault();
    const q = (f.querySelector('input[name=q]') || {}).value || '';
    if (f.dataset.act === 'search') location.hash = '#/search?q=' + encodeURIComponent(q);
  });

  document.addEventListener('keydown', (e) => {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (CUR.path === 'cards') {
      if (e.key === 'ArrowRight') cardIdx++;
      else if (e.key === 'ArrowLeft') cardIdx = Math.max(0, cardIdx - 1);
      else if (e.key === ' ' || e.key === 'Enter') { const c = CARDS_ALL[cardIdx]; if (c) { cardOpen[c.id] = !cardOpen[c.id]; } }
      else return;
      e.preventDefault(); render(); return;
    }
    if (!S || CUR.path !== 'quiz' || S.examSubmitted) return;
    const q = QMAP[S.ids[S.i]];
    if (!q) return;
    if (e.key === 'ArrowRight') nextQ();
    else if (e.key === 'ArrowLeft') prevQ();
    else if (/^[a-dA-D]$/.test(e.key)) pickOption(e.key.toUpperCase());
    else if (e.key === 'Enter' && q.type === 'multi') submitMulti();
  });

  window.addEventListener('scroll', () => {
    const tb = $('#topbar');
    if (tb) tb.classList.toggle('scrolled', window.scrollY > 4);
  }, { passive: true });

  window.addEventListener('hashchange', () => { closeSheet(); render(); });

  function openCardSheet() {
    if (!S) return;
    const cells = S.ids.map((id, i) => {
      const graded = !!S.graded[id];
      const ok = graded && normAns(S.sel[id]) === normAns(QMAP[id] && QMAP[id].answer);
      const style = i === S.i ? 'outline:2px solid var(--brand);outline-offset:1px' : '';
      return '<button data-act="jump" data-i="' + i + '" style="width:38px;height:38px;border-radius:10px;border:1px solid ' + (graded && !ok ? 'var(--bad)' : 'var(--line)') + ';background:' + (graded ? (ok ? 'var(--brand-soft)' : 'var(--bad-soft)') : 'var(--card)') + ';font-size:12.5px;font-weight:700;' + style + '">' + (i + 1) + '</button>';
    }).join('');
    openSheet('<h3>答题卡</h3><div class="desc">已答 ' + S.ids.filter((id) => S.graded[id]).length + '/' + S.ids.length + '</div>' +
      '<div class="pad" style="display:flex;flex-wrap:wrap;gap:7px">' + cells + '</div>');
  }

  function openMenu() {
    const items = [
      ['flag', '错题本', '#/wrong'],
      ['chart', '学习统计', '#/stats'],
      ['search', '搜索', '#/search'],
      ['cards', '背诵卡', '#/cards'],
      ['gear', '设置', '#/settings'],
    ];
    openSheet('<h3>更多</h3><div class="desc">肖四背诵 · 2027 考研政治</div><div class="opt-list">' +
      items.map((i) => '<button class="opt-item" data-act="closeThen" data-href="' + i[2] + '" style="border:0;background:transparent;width:100%;text-align:left;color:var(--text)">' + svg(i[0]) + i[1] + '</button>').join('') +
      '</div><div style="height:8px"></div>');
  }

  function openSearch() { location.hash = '#/search'; }

  function confirmReset() {
    openSheet('<h3>清空所有记录？</h3><div class="desc">做题记录、错题、背诵标记、得分都会被删除，无法恢复。</div>' +
      '<div class="pad"><button class="btn btn-block" data-act="closeSheet">取消</button>' +
      '<button class="btn btn-primary btn-block" style="margin-top:8px;background:var(--bad);border-color:var(--bad)" data-act="doReset">确认清空</button></div>');
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-act="doReset"]')) { resetDB(); closeSheet(); toast('已清空'); render(); }
    if (e.target.id === 'mask') closeSheet();
  });

  /* 记录最近一次练习 */
  const origRender = render;
  render = function (keepScroll) {
    origRender(keepScroll);
    if (S && CUR.path === 'quiz' && !S.examSubmitted) {
      DB.last = { scope: S.scope, title: S.title, idx: S.i, total: S.ids.length, ts: Date.now() };
      save();
    }
  };

  /* ============================ 启动 ============================ */
  $('#btnBack').innerHTML = svg('back');
  $('#btnSearch').innerHTML = svg('search');
  $('#btnMenu').innerHTML = svg('menu');
  $('#btnBack').addEventListener('click', () => { location.hash = $('#btnBack').dataset.href || '#/'; });
  $('#btnSearch').addEventListener('click', openSearch);
  $('#btnMenu').addEventListener('click', openMenu);
  $('#mask').addEventListener('click', closeSheet);

  applyTheme();
  applyFont();
  if (!location.hash) location.hash = '#/';
  render();

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => { }); });
  }
})();