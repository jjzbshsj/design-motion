/* ==========================================================================
   Uiverse 复刻版 — 应用逻辑
   原生 JS，无任何框架依赖
   ========================================================================== */
(function () {
  'use strict';

  /* ----------------------------- 工具函数 ----------------------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const LS = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    }
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* 代码高亮用：保留引号，避免字符串规则失效 */
  function escCode(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fmt(n) {
    n = Number(n) || 0;
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace('.0', '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'K';
    return String(n);
  }

  function dateText(d) {
    const p = String(d).split('-');
    if (p.length !== 3) return d;
    return `${p[0]} 年 ${Number(p[1])} 月 ${Number(p[2])} 日`;
  }

  function initialOf(name) {
    return String(name || '?').trim().charAt(0).toUpperCase();
  }

  function hashColor(name) {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
    return h;
  }

  function avatarStyle(name) {
    const h = hashColor(String(name));
    return `background:linear-gradient(135deg,hsl(${h} 72% 58%),hsl(${(h + 48) % 360} 78% 55%))`;
  }

  /* ------------------------------ 图标 ------------------------------ */
  const ICONS = {
    eye: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    heart: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 5.6a5.2 5.2 0 00-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 10-7.4 7.4L12 21.4l8.8-8.4a5.2 5.2 0 000-7.4z"/></svg>',
    code: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/></svg>',
    copy: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>',
    download: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></svg>',
    share: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.7l6.8-4.4M8.6 13.3l6.8 4.4"/></svg>',
    check: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    arrowLeft: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    arrowRight: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    search: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    grid: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    list: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    refresh: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 11-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
    external: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><path d="M15 3h6v6M10 14L21 3"/></svg>',
    filter: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg>',
    spark: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></svg>',
    expand: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H4v5M15 20h5v-5M20 9V4h-5M4 15v5h5"/></svg>',
    plus: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    button: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="2.5" y="8" width="19" height="8" rx="4"/><path d="M8 12h3"/></svg>',
    loader: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a9 9 0 109 9"/><path d="M12 3v3" opacity=".4"/></svg>',
    checkbox: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 12.4l2.6 2.6L16.4 9"/></svg>',
    toggle: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="7" width="19" height="10" rx="5"/><circle cx="16" cy="12" r="2.8"/></svg>',
    input: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="2.5" y="6.5" width="19" height="11" rx="3"/><path d="M6.5 10v4"/></svg>',
    card: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M3 14h18"/></svg>',
    radio: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.4" fill="currentColor" stroke="none"/></svg>',
    form: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    bell: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>',
    pattern: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    tooltip: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5.5h16v9.5H11l-3.6 3.6V15H4z"/></svg>',
    close: '<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  function icon(name, size) {
    const s = size || 16;
    return (ICONS[name] || '').replace(/\{s\}/g, s);
  }

  /* ------------------------------ 状态 ------------------------------ */
  const state = {
    q: '',
    cat: '全部',
    tags: new Set(),
    sort: 'popular',
    page: 1,
    per: 12,
    compact: LS.get('uv.compact', false),
    motion: 'all',
    themeFilter: 'all',
    likes: LS.get('uv.likes', {}),
    favs: LS.get('uv.favs', {}),
    views: LS.get('uv.views', {}),
    user: LS.get('uv.user', [])
  };

  if (window.MORE_ELEMENTS && window.MORE_ELEMENTS.length) {
    window.ELEMENTS = window.ELEMENTS.concat(window.MORE_ELEMENTS);
  }
  if (window.REMOTE_ELEMENTS && window.REMOTE_ELEMENTS.length) {
    window.ELEMENTS = window.ELEMENTS.concat(window.REMOTE_ELEMENTS);
  }

  const allElements = () => window.ELEMENTS.concat(state.user || []);
  const byId = (id) => allElements().find((e) => e.id === id);

  function likeCount(el) {
    return (Number(el.likes) || 0) + (state.favs[el.id] ? 1 : 0);
  }
  function viewCount(el) {
    return (Number(el.views) || 0) + (state.views[el.id] || 0);
  }

  function catCount(cat) {
    return allElements().filter((e) => cat === '全部' || e.cat === cat).length;
  }

  function tagCounts() {
    const map = new Map();
    allElements().forEach((e) => (e.tags || []).forEach((t) => map.set(t, (map.get(t) || 0) + 1)));
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }

  /* --------------------------- 预览文档构建 --------------------------- */
  const PREVIEW_FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif';

  function buildDoc(el, opts) {
    const o = opts || {};
    const scale = o.scale || 1;
    return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">' +
      '<style>' +
      '*,*::before,*::after{box-sizing:border-box}' +
      'html,body{height:100%}' +
      'body{margin:0;display:grid;place-items:center;overflow:hidden;padding:' + (o.pad == null ? 24 : o.pad) + 'px;' +
      'background:transparent;font-family:' + PREVIEW_FONT + ';color:#111}' +
      '.uv-stage{display:flex;align-items:center;justify-content:center;transform:scale(' + scale + ');transform-origin:center center}' +
      (el.css || '') +
      '</style></head><body><div class="uv-stage">' + (el.html || '') + '</div>' +
      '<script>window.addEventListener("load",function(){' +
      'var s=document.querySelector(".uv-stage");if(!s)return;' +
      'var r=s.firstElementChild;if(!r)return;' +
      'var b=r.getBoundingClientRect();' +
      'if(b.width<4||b.height<4){' +
      'r.style.minWidth="120px";r.style.minHeight="80px";' +
      'if(getComputedStyle(r).position==="static")r.style.position="relative";' +
      '}' +
      '});<\/script></body></html>';
  }

  function fullDoc(el) {
    return '<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n<meta charset="UTF-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<title>' + esc(el.name) + '</title>\n<style>\n' + (el.css || '') +
      '\n</style>\n</head>\n<body>\n' + (el.html || '') + '\n</body>\n</html>\n';
  }

  /* --------------------------- 代码高亮 --------------------------- */
  function highlightHtml(code) {
    const escaped = escCode(code);
    const re = /(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?)([\w-]+)|([\w-]+)(?==)|("[^"]*")/g;
    return escaped.replace(re, function (m, comment, open, tag, attr, str) {
      if (comment) return '<span class="tk-com">' + comment + '</span>';
      if (open) return '<span class="tk-punc">' + open + '</span><span class="tk-tag">' + tag + '</span>';
      if (tag) return '<span class="tk-tag">' + tag + '</span>';
      if (attr) return '<span class="tk-attr">' + attr + '</span>';
      if (str) return '<span class="tk-str">' + str + '</span>';
      return m;
    });
  }

  function highlightCss(code) {
    const escaped = escCode(code);
    const re = /(\/\*[\s\S]*?\*\/)|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b)|(\.[\w-]+)|([\w-]+)(?=\s*:)|(-?\d*\.?\d+(?:px|rem|em|%|s|ms|deg|vh|vw|fr|ch)?)|("[^"]*")/g;
    return escaped.replace(re, function (m, comment, at, hex, cls, prop, num, str) {
      if (comment) return '<span class="tk-com">' + comment + '</span>';
      if (at) return '<span class="tk-at">' + at + '</span>';
      if (hex) return '<span class="tk-val">' + hex + '</span>';
      if (cls) return '<span class="tk-sel">' + cls + '</span>';
      if (prop) return '<span class="tk-prop">' + prop + '</span>';
      if (num) return '<span class="tk-num">' + num + '</span>';
      if (str) return '<span class="tk-str">' + str + '</span>';
      return m;
    });
  }

  function codeHTML(code, lang) {
    const lines = String(code == null ? '' : code).split('\n');
    return lines.map(function (line, i) {
      const hl = lang === 'css' ? highlightCss(line) : (lang === 'html' ? highlightHtml(line) : esc(line));
      return '<div class="code-line"><span class="line-no">' + (i + 1) + '</span><span class="line-code">' + (hl || ' ') + '</span></div>';
    }).join('');
  }

  /* ------------------------------ Toast ------------------------------ */
  function toast(msg, ok) {
    const wrap = $('#toastWrap');
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = (ok === false ? '' : '<span class="tick">' + icon('check', 12) + '</span>') +
      '<span>' + esc(msg) + '</span>';
    wrap.appendChild(t);
    setTimeout(function () {
      t.classList.add('out');
      setTimeout(function () { t.remove(); }, 240);
    }, 2200);
  }

  function copyText(text, msg) {
    const done = function () { toast(msg || '已复制到剪贴板'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else { fallback(); }
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('复制失败，请手动选择', false); }
      ta.remove();
    }
  }

  function downloadElement(el) {
    const blob = new Blob([fullDoc(el)], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = el.id + '.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast('已下载 ' + el.id + '.html');
  }

  /* --------------------------- AI 提示词 --------------------------- */
  function promptOf(el) {
    const brief = el.prompt || ('实现一个「' + el.name + '」，风格关键词：' + (el.tags || []).join('、') + '。');
    return '你是一名资深前端工程师。请用纯 HTML + CSS（不使用 JavaScript）实现以下 UI 元素：\n\n' +
      '【元素】' + el.name + '\n' +
      '【分类】' + el.cat + '\n' +
      '【风格标签】' + (el.tags || []).join('、') + '\n\n' +
      '【设计要求】\n' + brief + '\n\n' +
      '【技术要求】\n' +
      '1. 结构简洁语义化，类名统一加前缀，避免全局样式污染；\n' +
      '2. 交互优先使用 :hover、:active、:focus-visible；\n' +
      '3. 过渡与动画时长控制在 0.2–0.4 秒，缓动自然；\n' +
      '4. 同时适配浅色与深色背景，颜色用 CSS 变量管理；\n' +
      '5. 保证键盘可访问，提供清晰的聚焦态。';
  }

  function openPromptModal(el) {
    const text = promptOf(el);
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-label="AI 提示词">' +
        '<div class="modal-head">' +
          '<div>' +
            '<h3>与你的 AI 代理一起使用</h3>' +
            '<p>复制提示词并粘贴到你的编码代理中，即可生成同样的效果。</p>' +
          '</div>' +
          '<button class="icon-btn" data-modal-close aria-label="关闭">' + icon('close', 16) + '</button>' +
        '</div>' +
        '<div class="modal-el">' +
          '<span class="modal-el-name">' + esc(el.name) + '</span>' +
          '<span class="modal-el-meta">' + esc(el.cat) + ' · ' + esc(el.author) + '</span>' +
        '</div>' +
        '<pre class="prompt-preview">' + esc(text) + '</pre>' +
        '<div class="modal-actions">' +
          '<button class="btn btn-ghost" data-download-prompt>' + icon('download', 14) + ' 下载 .md</button>' +
          '<button class="btn btn-primary" data-copy-prompt>' + icon('spark', 14) + ' 复制提示词</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    requestAnimationFrame(function () { overlay.classList.add('show'); });

    function close() {
      overlay.classList.remove('show');
      setTimeout(function () { overlay.remove(); }, 180);
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });
    overlay.querySelector('[data-modal-close]').addEventListener('click', close);
    overlay.querySelector('[data-copy-prompt]').addEventListener('click', function () {
      copyText(text, '提示词已复制，粘贴给你的 AI 代理即可');
    });
    overlay.querySelector('[data-download-prompt]').addEventListener('click', function () {
      const md = '# ' + el.name + '\n\n> ' + el.cat + ' · ' + (el.tags || []).join(' / ') + ' · by ' + el.author + '\n\n```text\n' + text + '\n```\n';
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = el.id + '-prompt.md';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      toast('提示词已下载');
    });
  }

  /* ---------------------------- 卡片渲染 ---------------------------- */
  function cardHTML(el) {
    const liked = !!state.favs[el.id];
    const skin = el.theme === 'dark' ? 'dark' : 'light';
    return '<article class="card" data-id="' + esc(el.id) + '" data-skin="' + skin + '">' +
      '<div class="card-canvas" data-preview>' +
        '<div class="ph"><span class="spinner"></span></div>' +
        '<button class="card-expand" data-act="open" data-id="' + esc(el.id) + '" title="查看详情">' + icon('expand', 13) + '</button>' +
        '<button class="card-code" data-act="open" data-id="' + esc(el.id) + '">' + icon('code', 12) + ' 获取代码</button>' +
      '</div>' +
      '<div class="card-foot">' +
        '<a class="card-author" href="#/u/' + encodeURIComponent(el.author) + '" title="' + esc(el.name) + '">' + esc(el.author) + '</a>' +
        '<div class="card-stats">' +
          '<span class="stat" title="浏览量">' + icon('eye', 12) + fmt(viewCount(el)) + '</span>' +
          '<button class="card-heart' + (liked ? ' on' : '') + '" data-act="fav" data-id="' + esc(el.id) + '" title="收藏">' +
            icon('heart', 12) + '<span>' + fmt(likeCount(el)) + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /* --------------------------- 预览 iframe 挂载 --------------------------- */
  const previewObserver = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        previewObserver.unobserve(entry.target);
        mountPreview(entry.target);
      }
    });
  }, { rootMargin: '320px 0px' }) : null;

  function mountPreview(node) {
    if (!node || node.dataset.mounted === '1') return;
    const card = node.closest('.card');
    const el = card ? byId(card.dataset.id) : null;
    if (!el) return;
    node.dataset.mounted = '1';
    const frame = document.createElement('iframe');
    frame.setAttribute('title', el.name + ' 预览');
    frame.setAttribute('loading', 'lazy');
    frame.setAttribute('sandbox', 'allow-scripts');
    const w = node.clientWidth || 280;
    const scale = Math.min(0.9, Math.max(0.45, (w - 32) / 316));
    frame.srcdoc = buildDoc(el, { pad: 14, scale: scale });
    const ph = node.querySelector('.ph');
    if (ph) ph.remove();
    node.insertBefore(frame, node.firstChild);
  }

  function hydratePreviews(root) {
    $$('[data-preview]', root).forEach(function (node) {
      if (node.dataset.mounted === '1') return;
      if (previewObserver) previewObserver.observe(node);
      else mountPreview(node);
    });
  }

  /* ------------------------------ 路由 ------------------------------ */
  const app = $('#app');
  let currentRoute = '';

  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const idx = raw.indexOf('?');
    const path = idx === -1 ? raw : raw.slice(0, idx);
    const qs = idx === -1 ? '' : raw.slice(idx + 1);
    return { path: path || '/', params: new URLSearchParams(qs) };
  }

  function setUrl(path, params) {
    let url = '#' + path;
    const usp = params instanceof URLSearchParams ? params : new URLSearchParams(params || {});
    const qs = usp.toString();
    if (qs) url += '?' + qs;
    history.replaceState(null, '', url);
  }

  function updateActiveNav(route) {
    $$('.nav-link[data-nav]').forEach(function (a) {
      a.classList.toggle('active', a.dataset.nav === route);
    });
  }

  function setTitle(t) {
    document.title = t ? t + ' — Uiverse' : 'Uiverse — 开源 UI 元素库';
  }

  function router() {
    const { path, params } = parseHash();
    const parts = path.split('/').filter(Boolean);
    currentRoute = path;
    const cd = $('#catDrop');
    if (cd) cd.classList.remove('open');
    const nav = $('#mainNav');
    if (nav) nav.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (parts.length === 0 || parts[0] === 'elements') {
      renderBrowse(params);
      updateActiveNav('elements');
      setTitle('浏览全部元素');
    } else if (parts[0] === 'element' && parts[1]) {
      renderDetail(decodeURIComponent(parts[1]));
      updateActiveNav('elements');
    } else if (parts[0] === 'u' && parts[1]) {
      renderProfile(decodeURIComponent(parts[1]));
      updateActiveNav('');
      setTitle('作者 ' + decodeURIComponent(parts[1]));
    } else if (parts[0] === 'favorites') {
      renderFavorites();
      updateActiveNav('favorites');
      setTitle('我的收藏');
    } else if (parts[0] === 'submit') {
      renderSubmit();
      updateActiveNav('submit');
      setTitle('提交元素');
    } else if (parts[0] === 'about') {
      renderAbout();
      updateActiveNav('about');
      setTitle('关于');
    } else {
      renderNotFound();
      updateActiveNav('');
      setTitle('页面不存在');
    }
    updateHeader();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ---------------------------- 浏览页 ---------------------------- */
  function readBrowseState(params) {
    state.q = params.get('q') || '';
    state.cat = params.get('cat') || '全部';
    const tags = params.get('tags');
    state.tags = new Set(tags ? tags.split(',').filter(Boolean) : []);
    state.sort = params.get('sort') || 'random';
    state.motion = params.get('motion') || 'all';
    state.themeFilter = params.get('theme') || 'all';
    state.page = Math.max(1, parseInt(params.get('page'), 10) || 1);
  }

  function motionOf(el) {
    const css = el.css || '';
    if (/@keyframes/.test(css) || /(^|[^-\w])animation\s*:/.test(css)) return 'animation';
    if (/:hover/.test(css) || /transition\s*:/.test(css)) return 'interaction';
    return 'static';
  }

  let randomRank = null;
  function rankOf(el) {
    if (!randomRank) randomRank = new Map();
    if (!randomRank.has(el.id)) randomRank.set(el.id, Math.random());
    return randomRank.get(el.id);
  }

  function renderBrowse(params) {
    readBrowseState(params);

    app.innerHTML =
      '<div class="shell">' +
        '<aside class="cat-rail" id="catRail">' + railHTML() + '</aside>' +
        '<div class="main-col">' +
          '<div class="filter-bar">' +
            '<a class="crumb" href="#/elements">首页</a>' +
            '<div class="quick-tags" id="quickTags">' + quickTagsHTML() + '</div>' +
            '<div class="fb-spacer"></div>' +
            '<div class="select-wrap"><select class="select" id="catSel" aria-label="分类">' + catOptionsHTML() + '</select></div>' +
            '<div class="select-wrap"><select class="select" id="motionSel" aria-label="动效">' + motionOptionsHTML() + '</select></div>' +
            '<div class="select-wrap"><select class="select" id="sortSel" aria-label="排序">' + sortOptionsHTML() + '</select></div>' +
            '<div class="select-wrap"><select class="select" id="themeSel" aria-label="主题">' + themeOptionsHTML() + '</select></div>' +
            '<div class="search-box">' +
              '<span class="search-ic">' + icon('search', 14) + '</span>' +
              '<input class="search-input" id="searchInput" type="search" placeholder="搜索标签、用户名、元素…" value="' + esc(state.q) + '" autocomplete="off">' +
              '<button class="search-clear' + (state.q ? ' show' : '') + '" id="searchClear" title="清除">' + icon('close', 10) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="active-filters" id="activeFilters"></div>' +
          '<div class="grid" id="grid"></div>' +
          '<div class="load-more-wrap" id="loadMoreWrap"></div>' +
        '</div>' +
      '</div>';

    bindBrowse();
    refreshBrowse();
  }

  function railHTML() {
    const items = [{ name: '全部', icon: 'grid' }].concat(
      window.CATEGORIES.map(function (c) { return { name: c.name, icon: c.icon }; })
    );
    return '<div class="rail-head">UI 组件 <span class="rail-badge">新版</span></div>' +
      '<nav class="rail-nav">' +
        items.map(function (it) {
          return '<button class="rail-item' + (state.cat === it.name ? ' active' : '') + '" data-rail-cat="' + esc(it.name) + '">' +
            icon(it.icon, 15) + '<span>' + esc(it.name) + '</span></button>';
        }).join('') +
      '</nav>' +
      '<div class="rail-sep"></div>' +
      '<nav class="rail-nav">' +
        '<a class="rail-item" href="#/favorites">' + icon('heart', 15) + '<span>我的收藏</span></a>' +
        '<a class="rail-item" href="#/submit">' + icon('plus', 15) + '<span>提交元素</span></a>' +
      '</nav>';
  }

  function quickTagsHTML() {
    const tags = ['动画', '悬停', '渐变', '霓虹', '3D'];
    return tags.map(function (t) {
      return '<button class="qtag' + (state.tags.has(t) ? ' active' : '') + '" data-quick-tag="' + esc(t) + '">#' + esc(t) + '</button>';
    }).join('');
  }

  function catOptionsHTML() {
    let html = '<option value="全部"' + (state.cat === '全部' ? ' selected' : '') + '>全部分类</option>';
    window.CATEGORIES.forEach(function (c) {
      html += '<option value="' + esc(c.name) + '"' + (state.cat === c.name ? ' selected' : '') + '>' + esc(c.name) + '</option>';
    });
    return html;
  }

  function motionOptionsHTML() {
    const opts = [['all', '全部动效'], ['animation', '有动画'], ['interaction', '有交互'], ['static', '静态']];
    return opts.map(function (o) {
      return '<option value="' + o[0] + '"' + (state.motion === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('');
  }

  function sortOptionsHTML() {
    const opts = [['random', '排序：随机化'], ['popular', '排序：最受欢迎'], ['newest', '排序：最新发布'], ['likes', '排序：最多收藏'], ['views', '排序：最多浏览']];
    return opts.map(function (o) {
      return '<option value="' + o[0] + '"' + (state.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('');
  }

  function themeOptionsHTML() {
    const opts = [['all', '任意主题'], ['light', '浅色组件'], ['dark', '深色组件']];
    return opts.map(function (o) {
      return '<option value="' + o[0] + '"' + (state.themeFilter === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
    }).join('');
  }

  function filtered() {
    let list = allElements();
    const q = state.q.trim().toLowerCase();
    if (q) {
      list = list.filter(function (e) {
        return (e.name + ' ' + e.author + ' ' + e.cat + ' ' + (e.tags || []).join(' ')).toLowerCase().indexOf(q) !== -1;
      });
    }
    if (state.cat && state.cat !== '全部') {
      list = list.filter(function (e) { return e.cat === state.cat; });
    }
    if (state.tags.size) {
      list = list.filter(function (e) {
        return Array.from(state.tags).every(function (t) { return (e.tags || []).indexOf(t) !== -1; });
      });
    }
    if (state.motion !== 'all') {
      list = list.filter(function (e) { return motionOf(e) === state.motion; });
    }
    if (state.themeFilter !== 'all') {
      list = list.filter(function (e) { return (e.theme === 'dark' ? 'dark' : 'light') === state.themeFilter; });
    }
    const sorted = list.slice();
    switch (state.sort) {
      case 'newest': sorted.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }); break;
      case 'likes': sorted.sort(function (a, b) { return likeCount(b) - likeCount(a); }); break;
      case 'views': sorted.sort(function (a, b) { return viewCount(b) - viewCount(a); }); break;
      case 'popular': sorted.sort(function (a, b) { return likeCount(b) - likeCount(a); }); break;
      default: sorted.sort(function (a, b) { return rankOf(a) - rankOf(b); });
    }
    return sorted;
  }

  function syncBrowseUrl() {
    const params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.cat !== '全部') params.set('cat', state.cat);
    if (state.tags.size) params.set('tags', Array.from(state.tags).join(','));
    if (state.sort !== 'random') params.set('sort', state.sort);
    if (state.motion !== 'all') params.set('motion', state.motion);
    if (state.themeFilter !== 'all') params.set('theme', state.themeFilter);
    if (state.page > 1) params.set('page', state.page);
    setUrl('/elements', params);
  }

  function refreshBrowse() {
    const list = filtered();
    const pages = Math.max(1, Math.ceil(list.length / state.per));
    if (state.page > pages) state.page = pages;
    renderActiveFilters();
    renderGrid(list);
    updateRail();
    syncBrowseUrl();
  }

  function updateRail() {
    $$('#catRail .rail-item[data-rail-cat]').forEach(function (b) {
      b.classList.toggle('active', b.dataset.railCat === state.cat);
    });
    $$('.qtag').forEach(function (b) {
      b.classList.toggle('active', state.tags.has(b.dataset.quickTag));
    });
  }

  function renderActiveFilters() {
    const box = $('#activeFilters');
    if (!box) return;
    const pills = [];
    if (state.q) pills.push(pill('搜索：' + state.q, 'clearq'));
    if (state.cat !== '全部') pills.push(pill('分类：' + state.cat, 'clearcat'));
    state.tags.forEach(function (t) { pills.push(pill('#' + t, 'removetag', t)); });
    if (state.motion !== 'all') {
      const map = { animation: '有动画', interaction: '有交互', static: '静态' };
      pills.push(pill('动效：' + map[state.motion], 'clearmotion'));
    }
    if (state.themeFilter !== 'all') pills.push(pill('主题：' + (state.themeFilter === 'dark' ? '深色' : '浅色'), 'cleartheme'));
    box.innerHTML = pills.join('');
    box.style.display = pills.length ? 'flex' : 'none';
  }

  function pill(label, action, tag) {
    return '<span class="filter-pill">' + esc(label) +
      '<button data-act="' + action + '"' + (tag ? ' data-tag="' + esc(tag) + '"' : '') + ' title="移除">' + icon('close', 9) + '</button></span>';
  }

  function renderGrid(list) {
    const grid = $('#grid');
    if (!grid) return;

    if (!list.length) {
      grid.innerHTML = '<div class="empty">' +
        '<span class="ic">' + icon('search', 22) + '</span>' +
        '<h3>没有找到匹配的元素</h3>' +
        '<p>尝试更换关键词，或清除分类、动效与标签筛选后重新浏览。</p>' +
        '<button class="btn btn-primary btn-sm" data-act="resetall">重置全部筛选</button>' +
        '</div>';
      const wrap = $('#loadMoreWrap');
      if (wrap) wrap.innerHTML = '';
      return;
    }

    const totalPages = Math.max(1, Math.ceil(list.length / state.per));
    const start = (state.page - 1) * state.per;
    const shown = list.slice(start, start + state.per);
    grid.innerHTML = shown.map(cardHTML).join('');
    hydratePreviews(grid);

    const wrap = $('#loadMoreWrap');
    if (wrap) {
      wrap.innerHTML =
        '<div class="pager">' +
          '<button class="pager-btn" data-act="prevpage"' + (state.page <= 1 ? ' disabled' : '') + '>' +
            icon('arrowLeft', 16) + ' 上一页' +
          '</button>' +
          '<button class="pager-btn" data-act="nextpage"' + (state.page >= totalPages ? ' disabled' : '') + '>' +
            '下一页 ' + icon('arrowRight', 16) +
          '</button>' +
        '</div>' +
        '<div class="pager-info">第 ' + state.page + ' / ' + totalPages + ' 页 · 共 ' + list.length + ' 个元素</div>';
    }
  }

  function scrollToGrid() {
    const grid = $('#grid');
    if (!grid) return;
    const top = grid.getBoundingClientRect().top + window.scrollY - 116;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  function bindBrowse() {
    const input = $('#searchInput');
    let timer = null;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      const v = input.value;
      const clear = $('#searchClear');
      if (clear) clear.classList.toggle('show', !!v);
      timer = setTimeout(function () {
        state.q = v;
        state.page = 1;
        refreshBrowse();
      }, 180);
    });

    $('#searchClear').addEventListener('click', function () {
      input.value = '';
      state.q = '';
      state.page = 1;
      this.classList.remove('show');
      refreshBrowse();
      input.focus();
    });

    $('#sortSel').addEventListener('change', function (e) {
      state.sort = e.target.value;
      state.page = 1;
      refreshBrowse();
    });

    $('#motionSel').addEventListener('change', function (e) {
      state.motion = e.target.value;
      state.page = 1;
      refreshBrowse();
    });

    $('#themeSel').addEventListener('change', function (e) {
      state.themeFilter = e.target.value;
      state.page = 1;
      refreshBrowse();
    });

    $('#catSel').addEventListener('change', function (e) {
      state.cat = e.target.value;
      state.page = 1;
      refreshBrowse();
    });

    $('#catRail').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-rail-cat]');
      if (!btn) return;
      state.cat = btn.dataset.railCat;
      state.page = 1;
      const sel = $('#catSel');
      if (sel) sel.value = state.cat;
      refreshBrowse();
    });

    $('#quickTags').addEventListener('click', function (e) {
      const btn = e.target.closest('[data-quick-tag]');
      if (!btn) return;
      const t = btn.dataset.quickTag;
      if (state.tags.has(t)) state.tags.delete(t);
      else state.tags.add(t);
      state.page = 1;
      refreshBrowse();
    });

  }

  /* ---------------------------- 详情页 ---------------------------- */
  let codeTab = 'html';

  function renderDetail(id) {
    const el = byId(id);
    if (!el) { renderNotFound(); return; }

    state.views[id] = (state.views[id] || 0) + 1;
    LS.set('uv.views', state.views);
    codeTab = 'html';
    setTitle(el.name);

    const related = allElements()
      .filter(function (e) { return e.cat === el.cat && e.id !== el.id; })
      .sort(function (a, b) { return likeCount(b) - likeCount(a); })
      .slice(0, 4);

    const faved = !!state.favs[el.id];

    app.innerHTML =
      '<div class="detail"><div class="container">' +
        '<nav class="crumbs">' +
          '<a href="#/">首页</a><span class="sep">/</span>' +
          '<a href="#/elements?cat=' + encodeURIComponent(el.cat) + '">' + esc(el.cat) + '</a><span class="sep">/</span>' +
          '<span>' + esc(el.name) + '</span>' +
        '</nav>' +
        '<div class="detail-head">' +
          '<div class="detail-title-wrap">' +
            '<h1 class="detail-title">' + esc(el.name) + '</h1>' +
            '<div class="detail-sub">' +
              '<a class="author-link" href="#/u/' + encodeURIComponent(el.author) + '">' +
                '<span class="avatar md" style="' + avatarStyle(el.author) + '">' + esc(initialOf(el.author)) + '</span>' +
                esc(el.author) +
              '</a>' +
              '<span class="stat">' + icon('eye', 14) + fmt(viewCount(el)) + ' 次浏览</span>' +
              '<span class="stat">' + icon('heart', 14) + fmt(likeCount(el)) + ' 次收藏</span>' +
              '<span class="stat">发布于 ' + dateText(el.date) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="detail-actions">' +
            '<button class="btn btn-ghost" data-act="fav" data-id="' + esc(el.id) + '">' +
              '<span style="display:flex;color:' + (faved ? '#ec4899' : 'currentColor') + '">' + icon('heart', 16) + '</span>' +
              '<span data-fav-label>' + (faved ? '已收藏' : '收藏') + '</span>' +
            '</button>' +
            '<button class="btn btn-ghost" data-act="share" data-id="' + esc(el.id) + '">' + icon('share', 15) + ' 分享</button>' +
            '<button class="btn btn-primary" data-act="copyall" data-id="' + esc(el.id) + '">' + icon('copy', 15) + ' 复制代码</button>' +
          '</div>' +
        '</div>' +

        '<div class="detail-layout">' +
          '<section class="preview-panel">' +
            '<div class="preview-toolbar">' +
              '<span class="label">实时预览</span>' +
              '<span class="grow"></span>' +
              '<button class="pv-btn active" data-pv="light">浅色</button>' +
              '<button class="pv-btn" data-pv="dark">深色</button>' +
              '<button class="pv-btn" data-pv="checker">棋盘格</button>' +
              '<button class="pv-btn" data-pv="reload" title="重新加载">' + icon('refresh', 13) + '</button>' +
            '</div>' +
            '<div class="preview-stage" id="previewStage"></div>' +
            '<div class="preview-foot">' +
              '<span>纯 CSS 实现 · 无 JavaScript 依赖</span>' +
              '<div class="pf-actions">' +
                '<button class="btn btn-ghost btn-sm prompt-btn" data-act="prompt" data-id="' + esc(el.id) + '">' + icon('spark', 13) + ' 复制提示词</button>' +
                '<button class="btn btn-ghost btn-sm" data-act="download" data-id="' + esc(el.id) + '">' + icon('download', 14) + ' 下载 HTML</button>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<section class="code-panel">' +
            '<div class="code-head">' +
              '<button class="tab active" data-tab="html">HTML</button>' +
              '<button class="tab" data-tab="css">CSS</button>' +
              '<button class="tab" data-tab="full">完整代码</button>' +
              '<span class="grow"></span>' +
              '<button class="icon-btn" data-act="copycode" data-id="' + esc(el.id) + '" title="复制当前标签代码">' + icon('copy', 16) + '</button>' +
              '<button class="icon-btn" data-act="download" data-id="' + esc(el.id) + '" title="下载 HTML 文件">' + icon('download', 16) + '</button>' +
            '</div>' +
            '<div class="code-body" id="codeBody">' + codeBodyHTML(el, 'html') + '</div>' +
            '<div class="code-actions">' +
              '<button class="btn btn-ghost btn-sm" data-act="copycode" data-id="' + esc(el.id) + '">' + icon('copy', 14) + ' 复制</button>' +
              '<button class="btn btn-ghost btn-sm" data-act="download" data-id="' + esc(el.id) + '">' + icon('download', 14) + ' 下载</button>' +
              '<span class="meta" id="codeMeta"></span>' +
            '</div>' +
          '</section>' +
        '</div>' +

        '<div class="detail-layout" style="margin-top:22px">' +
          '<div class="meta-block" style="margin-top:0">' +
            '<h3>标签</h3>' +
            '<div class="tag-list">' +
              (el.tags || []).map(function (t) {
                return '<a class="tag" href="#/elements?tags=' + encodeURIComponent(t) + '">#' + esc(t) + '</a>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="meta-block" style="margin-top:0">' +
            '<h3>信息</h3>' +
            '<div class="info-list">' +
              '<div class="info-item"><div class="k">分类</div><div class="v">' + esc(el.cat) + '</div></div>' +
              '<div class="info-item"><div class="k">作者</div><div class="v"><a href="#/u/' + encodeURIComponent(el.author) + '">' + esc(el.author) + '</a></div></div>' +
              '<div class="info-item"><div class="k">发布日期</div><div class="v">' + dateText(el.date) + '</div></div>' +
              '<div class="info-item"><div class="k">许可证</div><div class="v">MIT · 免费商用</div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        (related.length ? '<section class="section">' +
          '<div class="section-head">' +
            '<h2>同类元素</h2>' +
            '<a href="#/elements?cat=' + encodeURIComponent(el.cat) + '">查看全部 ' + esc(el.cat) + ' →</a>' +
          '</div>' +
          '<div class="grid">' + related.map(cardHTML).join('') + '</div>' +
        '</section>' : '') +
      '</div></div>';

    mountDetailPreview(el, 'light');
    bindDetail(el);
    hydratePreviews(app);
  }

  function codeBodyHTML(el, tab) {
    if (tab === 'html') return codeHTML(el.html, 'html');
    if (tab === 'css') return codeHTML(el.css, 'css');
    return codeHTML(fullDoc(el), 'html');
  }

  function codeText(el, tab) {
    if (tab === 'html') return el.html;
    if (tab === 'css') return el.css;
    return fullDoc(el);
  }

  function mountDetailPreview(el, mode) {
    const stage = $('#previewStage');
    if (!stage) return;
    stage.classList.toggle('dark', mode === 'dark');
    stage.classList.toggle('checker', mode === 'checker');
    stage.innerHTML = '';
    const frame = document.createElement('iframe');
    frame.setAttribute('title', el.name + ' 预览');
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.srcdoc = buildDoc(el, { dark: mode === 'dark', pad: 28 });
    stage.appendChild(frame);
  }

  function bindDetail(el) {
    const head = $('.detail-actions');
    if (head) {
      // 收藏按钮状态由全局委托处理，这里仅初始化标签
      const label = head.querySelector('[data-fav-label]');
      if (label) label.textContent = state.favs[el.id] ? '已收藏' : '收藏';
    }

    const toolbar = $('.preview-toolbar');
    if (toolbar) {
      toolbar.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-pv]');
        if (!btn) return;
        const mode = btn.dataset.pv;
        if (mode === 'reload') {
          const stage = $('#previewStage');
          const cur = stage.classList.contains('dark') ? 'dark' : (stage.classList.contains('checker') ? 'checker' : 'light');
          mountDetailPreview(el, cur);
          toast('预览已刷新');
          return;
        }
        $$('.pv-btn[data-pv]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        mountDetailPreview(el, mode);
      });
    }

    const codeHead = $('.code-head');
    if (codeHead) {
      codeHead.addEventListener('click', function (e) {
        const tab = e.target.closest('[data-tab]');
        if (!tab) return;
        codeTab = tab.dataset.tab;
        $$('.tab').forEach(function (t) { t.classList.toggle('active', t === tab); });
        const body = $('#codeBody');
        body.innerHTML = codeBodyHTML(el, codeTab);
        body.scrollTop = 0;
        updateCodeMeta(el);
      });
    }
    updateCodeMeta(el);
  }

  function updateCodeMeta(el) {
    const meta = $('#codeMeta');
    if (!meta) return;
    const text = codeText(el, codeTab);
    meta.textContent = text.split('\n').length + ' 行 · ' + (text.length / 1024).toFixed(1) + ' KB';
  }

  /* ---------------------------- 作者页 ---------------------------- */
  function renderProfile(author) {
    const list = allElements().filter(function (e) { return e.author === author; });
    if (!list.length) { renderNotFound(); return; }

    const totalLikes = list.reduce(function (s, e) { return s + likeCount(e); }, 0);
    const totalViews = list.reduce(function (s, e) { return s + viewCount(e); }, 0);
    const joined = list.map(function (e) { return e.date; }).sort()[0];

    app.innerHTML =
      '<div class="page"><div class="container">' +
        '<div class="profile-hero">' +
          '<div class="profile-top">' +
            '<span class="avatar lg" style="' + avatarStyle(author) + '">' + esc(initialOf(author)) + '</span>' +
            '<div>' +
              '<h1 class="profile-name">' + esc(author) + '</h1>' +
              '<div class="profile-meta">' +
                '<span><strong>' + list.length + '</strong> 个元素</span>' +
                '<span><strong>' + fmt(totalLikes) + '</strong> 次收藏</span>' +
                '<span><strong>' + fmt(totalViews) + '</strong> 次浏览</span>' +
                '<span>最早发布 ' + dateText(joined) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="profile-actions">' +
              '<button class="btn btn-ghost" data-act="copyprofile" data-author="' + esc(author) + '">' + icon('share', 15) + ' 复制主页链接</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="section-head" style="margin-bottom:16px">' +
          '<h2 style="font-size:18px">' + esc(author) + ' 的元素</h2>' +
          '<span style="font-size:13px;color:var(--text-3)">共 ' + list.length + ' 个</span>' +
        '</div>' +
        '<div class="grid' + (state.compact ? ' compact' : '') + '">' + list.map(cardHTML).join('') + '</div>' +
      '</div></div>';

    hydratePreviews(app);
  }

  /* ---------------------------- 收藏页 ---------------------------- */
  function renderFavorites() {
    const list = allElements().filter(function (e) { return state.favs[e.id]; });

    app.innerHTML =
      '<div class="page"><div class="container">' +
        '<div class="page-head">' +
          '<span class="eyebrow"><span class="dot"></span>本地保存 · 无需登录</span>' +
          '<h1 class="page-title">我的 <em>收藏</em></h1>' +
          '<p class="page-sub">收藏会保存在当前浏览器中。点击卡片右上角的心形图标即可添加或取消。</p>' +
        '</div>' +
        (list.length
          ? '<div class="section-head" style="margin-bottom:16px"><h2 style="font-size:16px">已收藏 ' + list.length + ' 个元素</h2>' +
            '<button class="btn btn-ghost btn-sm" data-act="clearfavs">清空收藏</button></div>' +
            '<div class="grid' + (state.compact ? ' compact' : '') + '">' + list.map(cardHTML).join('') + '</div>'
          : '<div class="empty">' +
              '<span class="ic">' + icon('heart', 24) + '</span>' +
              '<h3>还没有收藏任何元素</h3>' +
              '<p>浏览元素库，把喜欢的组件收藏起来，方便随时取用代码。</p>' +
              '<a class="btn btn-primary btn-sm" href="#/elements">去浏览元素</a>' +
            '</div>') +
      '</div></div>';

    hydratePreviews(app);
  }

  /* ---------------------------- 提交页 ---------------------------- */
  function renderSubmit() {
    const catOptions = window.CATEGORIES.map(function (c) {
      return '<option value="' + esc(c.name) + '">' + esc(c.name) + '</option>';
    }).join('');

    app.innerHTML =
      '<div class="page"><div class="container">' +
        '<div class="page-head">' +
          '<span class="eyebrow"><span class="dot"></span>社区贡献</span>' +
          '<h1 class="page-title">提交 <em>新元素</em></h1>' +
          '<p class="page-sub">填写 HTML 与 CSS 即可实时预览并加入本地元素库。提交的内容仅保存在当前浏览器，不会上传到服务器。</p>' +
        '</div>' +
        '<div class="form-layout">' +
          '<form class="panel" id="submitForm" novalidate>' +
            '<div class="field-row">' +
              '<div class="field"><label for="f-name">元素名称 <span class="req">*</span></label>' +
                '<input class="input" id="f-name" name="name" placeholder="例如：霓虹发光按钮" maxlength="40"></div>' +
              '<div class="field"><label for="f-author">作者名 <span class="req">*</span></label>' +
                '<input class="input" id="f-author" name="author" placeholder="例如：yourname" maxlength="24"></div>' +
            '</div>' +
            '<div class="field-row">' +
              '<div class="field"><label for="f-cat">分类</label>' +
                '<div class="select-wrap" style="width:100%"><select class="select" id="f-cat" name="cat" style="width:100%">' + catOptions + '</select></div></div>' +
              '<div class="field"><label for="f-tags">标签（逗号分隔）</label>' +
                '<input class="input" id="f-tags" name="tags" placeholder="悬停, 渐变, 微交互"></div>' +
            '</div>' +
            '<div class="field"><label for="f-html">HTML 代码 <span class="req">*</span></label>' +
              '<textarea class="textarea" id="f-html" name="html" spellcheck="false" placeholder="&lt;button class=&quot;my-btn&quot;&gt;点击我&lt;/button&gt;"></textarea>' +
              '<div class="hint-text">支持任意 HTML 标签，不支持 &lt;script&gt;。</div></div>' +
            '<div class="field"><label for="f-css">CSS 代码 <span class="req">*</span></label>' +
              '<textarea class="textarea" id="f-css" name="css" spellcheck="false" placeholder=".my-btn { padding: 12px 24px; border-radius: 10px; }"></textarea></div>' +
            '<div class="form-foot">' +
              '<button class="btn btn-primary" type="submit">' + icon('check', 15) + ' 发布元素</button>' +
              '<button class="btn btn-ghost" type="button" id="fillDemo">填充示例</button>' +
            '</div>' +
          '</form>' +
          '<div class="panel">' +
            '<div class="section-head" style="margin-bottom:12px"><h2 style="font-size:15px">实时预览</h2>' +
              '<span style="font-size:12px;color:var(--text-3)" id="pvStatus">等待输入</span></div>' +
            '<div class="preview-stage" id="submitPreview" style="height:340px;border:1px solid var(--border);border-radius:12px"></div>' +
            '<p class="hint-text">预览每 400 毫秒自动刷新一次。发布后可在元素库与「我的收藏」中找到它。</p>' +
          '</div>' +
        '</div>' +
      '</div></div>';

    bindSubmit();
  }

  function bindSubmit() {
    const form = $('#submitForm');
    const stage = $('#submitPreview');
    const status = $('#pvStatus');
    let timer = null;

    function draft() {
      return {
        name: $('#f-name').value.trim() || '未命名元素',
        author: $('#f-author').value.trim() || '匿名',
        cat: $('#f-cat').value,
        tags: $('#f-tags').value.split(/[,，]/).map(function (s) { return s.trim(); }).filter(Boolean),
        html: $('#f-html').value,
        css: $('#f-css').value
      };
    }

    function updatePreview() {
      const d = draft();
      stage.innerHTML = '';
      if (!d.html && !d.css) { status.textContent = '等待输入'; return; }
      status.textContent = '实时预览中';
      const frame = document.createElement('iframe');
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.srcdoc = buildDoc({ html: d.html, css: d.css }, { pad: 24 });
      stage.appendChild(frame);
    }

    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(updatePreview, 400);
    }

    ['f-html', 'f-css'].forEach(function (id) {
      $('#' + id).addEventListener('input', schedule);
    });

    $('#fillDemo').addEventListener('click', function () {
      $('#f-name').value = '渐变描边按钮';
      $('#f-author').value = '小智';
      $('#f-cat').value = '按钮';
      $('#f-tags').value = '渐变, 悬停, 边框';
      $('#f-html').value = '<button class="demo-btn">Hover me</button>';
      $('#f-css').value = '.demo-btn {\n  padding: 14px 32px;\n  border: 0;\n  border-radius: 10px;\n  background: linear-gradient(135deg, #8b5cf6, #ec4899);\n  color: #fff;\n  font-size: 15px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: transform .25s;\n}\n\n.demo-btn:hover {\n  transform: translateY(-3px);\n}';
      updatePreview();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const d = draft();
      if (!d.name || !d.author) { toast('请填写元素名称与作者名', false); return; }
      if (!d.html.trim() || !d.css.trim()) { toast('HTML 与 CSS 代码不能为空', false); return; }
      if (/<script/i.test(d.html)) { toast('出于安全考虑，暂不支持 script 标签', false); return; }

      const id = 'user-' + Date.now().toString(36);
      const el = {
        id: id,
        name: d.name,
        author: d.author,
        cat: d.cat,
        tags: d.tags.length ? d.tags : ['社区'],
        views: 1,
        likes: 0,
        date: new Date().toISOString().slice(0, 10),
        html: d.html,
        css: d.css,
        userMade: true
      };
      state.user.unshift(el);
      LS.set('uv.user', state.user);
      toast('发布成功，已加入元素库');
      setTimeout(function () { location.hash = '#/element/' + id; }, 400);
    });

    updatePreview();
  }

  /* ---------------------------- 关于页 ---------------------------- */
  function renderAbout() {
    const list = allElements();
    const authors = new Set(list.map(function (e) { return e.author; }));

    app.innerHTML =
      '<div class="page"><div class="container">' +
        '<div class="page-head">' +
          '<span class="eyebrow"><span class="dot"></span>关于本站</span>' +
          '<h1 class="page-title">一个纯粹的 <em>UI 元素库</em></h1>' +
          '<p class="page-sub">本站是对 uiverse.io 的开源复刻实现，用于学习现代 CSS 与前端交互设计。</p>' +
        '</div>' +
        '<div class="stat-grid">' +
          '<div class="stat-card"><div class="n">' + list.length + '</div><div class="l">个 UI 元素</div></div>' +
          '<div class="stat-card"><div class="n">' + window.CATEGORIES.length + '</div><div class="l">个分类</div></div>' +
          '<div class="stat-card"><div class="n">' + authors.size + '</div><div class="l">位贡献者</div></div>' +
          '<div class="stat-card"><div class="n">0</div><div class="l">个第三方依赖</div></div>' +
        '</div>' +
        '<div class="prose">' +
          '<h2>功能一览</h2>' +
          '<ul>' +
            '<li>按分类、标签组合筛选，支持多标签同时生效</li>' +
            '<li>关键词搜索，匹配名称、作者、分类与标签</li>' +
            '<li>按热度、最新、收藏数、浏览量排序</li>' +
            '<li>无限滚动 + 手动加载更多</li>' +
            '<li>元素详情页提供实时预览、明暗背景切换、HTML / CSS / 完整代码切换</li>' +
            '<li>代码高亮、行号、一键复制与下载为可运行的 HTML 文件</li>' +
            '<li>收藏与浏览量保存在浏览器本地，无需登录</li>' +
            '<li>作者主页、标签聚合页、URL 状态同步</li>' +
            '<li>明暗主题、响应式布局、键盘快捷键</li>' +
          '</ul>' +
          '<h2>技术实现</h2>' +
          '<p>整站由原生 HTML、CSS 与 JavaScript 编写，没有使用任何框架或构建工具。每个组件的预览通过 <code>iframe</code> 的 <code>srcdoc</code> 隔离渲染，因此组件样式之间不会互相污染。</p>' +
          '<h2>使用许可</h2>' +
          '<p>所有元素均可免费用于个人与商业项目。转载或二次分发时请保留原作者署名。</p>' +
          '<h2>数据说明</h2>' +
          '<p>本复刻版内置 ' + list.length + ' 个手工编写的组件，用于演示完整的浏览与取码流程；原站 uiverse.io 收录了 4500 余个社区元素。提交的元素仅保存在本地浏览器，不会同步到其他设备。</p>' +
        '</div>' +
      '</div></div>';
  }

  function renderNotFound() {
    app.innerHTML =
      '<div class="page"><div class="container">' +
        '<div class="empty" style="margin-top:40px">' +
          '<span class="ic">' + icon('search', 24) + '</span>' +
          '<h3>页面不存在</h3>' +
          '<p>链接可能已失效，或者该元素已被移除。</p>' +
          '<a class="btn btn-primary btn-sm" href="#/elements">返回元素库</a>' +
        '</div>' +
      '</div></div>';
  }

  /* --------------------------- 头部与主题 --------------------------- */
  function updateHeader() {
    const favCount = Object.keys(state.favs).filter(Boolean).length;
    const badge = $('#favBadge');
    if (badge) {
      badge.textContent = favCount;
      badge.dataset.empty = favCount ? 'false' : 'true';
    }
    const dropCats = $('#dropCats');
    if (dropCats) {
      dropCats.innerHTML = window.CATEGORIES.map(function (c) {
        return '<a class="drop-item" href="#/elements?cat=' + encodeURIComponent(c.name) + '">' +
          esc(c.name) + '<span class="drop-count">' + catCount(c.name) + '</span></a>';
      }).join('');
    }
    const dropAll = $('#dropCountAll');
    if (dropAll) dropAll.textContent = allElements().length;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    LS.set('uv.theme', theme);
  }

  function initTheme() {
    const saved = LS.get('uv.theme', null);
    applyTheme(saved || 'dark');
  }

  /* ---------------------------- 全局事件 ---------------------------- */
  function toggleFav(id) {
    if (state.favs[id]) { delete state.favs[id]; }
    else { state.favs[id] = true; }
    LS.set('uv.favs', state.favs);
    updateHeader();
    return !!state.favs[id];
  }

  function syncFavButtons(id) {
    const on = !!state.favs[id];
    $$('[data-act="fav"][data-id="' + id + '"]').forEach(function (btn) {
      btn.classList.toggle('on', on);
      const label = btn.querySelector('[data-fav-label]');
      if (label) label.textContent = on ? '已收藏' : '收藏';
      const svgWrap = btn.querySelector('span[style]');
      if (svgWrap) svgWrap.style.color = on ? '#ec4899' : 'currentColor';
      if (btn.classList.contains('card-heart')) {
        const el = byId(id);
        const cnt = btn.querySelector('span');
        if (cnt && el) cnt.textContent = fmt(likeCount(el));
      }
    });
  }

  document.addEventListener('click', function (e) {
    const favBtn = e.target.closest('[data-act="fav"]');
    if (favBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = favBtn.dataset.id;
      const on = toggleFav(id);
      syncFavButtons(id);
      toast(on ? '已加入收藏' : '已取消收藏');
      if (currentRoute === '/favorites') router();
      return;
    }

    const openBtn = e.target.closest('[data-act="open"]');
    if (openBtn) {
      e.preventDefault();
      location.hash = '#/element/' + openBtn.dataset.id;
      return;
    }

    const tagBtn = e.target.closest('[data-act="tag"]');
    if (tagBtn) {
      e.preventDefault();
      location.hash = '#/elements?tags=' + encodeURIComponent(tagBtn.dataset.tag);
      return;
    }

    const copyBtn = e.target.closest('[data-act="copycode"]');
    if (copyBtn) {
      const el = byId(copyBtn.dataset.id);
      if (el) copyText(codeText(el, codeTab), '已复制 ' + (codeTab === 'full' ? '完整代码' : codeTab.toUpperCase() + ' 代码'));
      return;
    }

    const copyAll = e.target.closest('[data-act="copyall"]');
    if (copyAll) {
      const el = byId(copyAll.dataset.id);
      if (el) copyText(fullDoc(el), '已复制完整代码');
      return;
    }

    const dlBtn = e.target.closest('[data-act="download"]');
    if (dlBtn) {
      const el = byId(dlBtn.dataset.id);
      if (el) downloadElement(el);
      return;
    }

    const promptBtn = e.target.closest('[data-act="prompt"]');
    if (promptBtn) {
      const el = byId(promptBtn.dataset.id);
      if (el) openPromptModal(el);
      return;
    }

    const shareBtn = e.target.closest('[data-act="share"]');
    if (shareBtn) {
      copyText(location.href, '元素链接已复制');
      return;
    }

    const profileBtn = e.target.closest('[data-act="copyprofile"]');
    if (profileBtn) {
      copyText(location.href, '作者主页链接已复制');
      return;
    }

    const clearTags = e.target.closest('[data-act="cleartags"]');
    if (clearTags) {
      state.tags.clear();
      state.page = 1;
      refreshBrowse();
      return;
    }

    const removeTag = e.target.closest('[data-act="removetag"]');
    if (removeTag) {
      state.tags.delete(removeTag.dataset.tag);
      state.page = 1;
      refreshBrowse();
      return;
    }

    const clearQ = e.target.closest('[data-act="clearq"]');
    if (clearQ) {
      state.q = '';
      const input = $('#searchInput');
      if (input) input.value = '';
      state.page = 1;
      refreshBrowse();
      return;
    }

    const clearCat = e.target.closest('[data-act="clearcat"]');
    if (clearCat) {
      state.cat = '全部';
      state.page = 1;
      const sel = $('#catSel');
      if (sel) sel.value = '全部';
      refreshBrowse();
      return;
    }

    const clearMotion = e.target.closest('[data-act="clearmotion"]');
    if (clearMotion) {
      state.motion = 'all';
      state.page = 1;
      const sel = $('#motionSel');
      if (sel) sel.value = 'all';
      refreshBrowse();
      return;
    }

    const clearTheme = e.target.closest('[data-act="cleartheme"]');
    if (clearTheme) {
      state.themeFilter = 'all';
      state.page = 1;
      const sel = $('#themeSel');
      if (sel) sel.value = 'all';
      refreshBrowse();
      return;
    }

    const resetAll = e.target.closest('[data-act="resetall"]');
    if (resetAll) {
      state.q = '';
      state.cat = '全部';
      state.tags.clear();
      state.sort = 'random';
      state.motion = 'all';
      state.themeFilter = 'all';
      state.page = 1;
      const input = $('#searchInput');
      if (input) input.value = '';
      const sortSel = $('#sortSel');
      if (sortSel) sortSel.value = 'random';
      const catSel = $('#catSel');
      if (catSel) catSel.value = '全部';
      const motionSel = $('#motionSel');
      if (motionSel) motionSel.value = 'all';
      const themeSel = $('#themeSel');
      if (themeSel) themeSel.value = 'all';
      refreshBrowse();
      return;
    }

    const prevPage = e.target.closest('[data-act="prevpage"]');
    if (prevPage) {
      if (state.page > 1) {
        state.page--;
        refreshBrowse();
        scrollToGrid();
      }
      return;
    }

    const nextPage = e.target.closest('[data-act="nextpage"]');
    if (nextPage) {
      const pages = Math.max(1, Math.ceil(filtered().length / state.per));
      if (state.page < pages) {
        state.page++;
        refreshBrowse();
        scrollToGrid();
      }
      return;
    }

    const clearFavs = e.target.closest('[data-act="clearfavs"]');
    if (clearFavs) {
      state.favs = {};
      LS.set('uv.favs', {});
      updateHeader();
      router();
      toast('已清空收藏');
      return;
    }

    // 触屏设备上预览不可交互，点击画布直接进入详情
    const canvas = e.target.closest('.card-canvas');
    if (canvas && window.matchMedia('(hover: none)').matches) {
      const card = canvas.closest('.card');
      if (card) location.hash = '#/element/' + card.dataset.id;
    }
  });

  // 侧栏标签筛选（change 事件）
  document.addEventListener('change', function (e) {
    const cb = e.target.closest('[data-tagfilter]');
    if (!cb) return;
    const tag = cb.dataset.tagfilter;
    if (cb.checked) state.tags.add(tag);
    else state.tags.delete(tag);
    state.page = 1;
    refreshBrowse();
  });

  // 主题切换
  $('#themeToggle').addEventListener('click', function () {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  // 移动端菜单
  const menuBtn = $('#menuBtn');
  menuBtn.addEventListener('click', function () {
    const nav = $('#mainNav');
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  $$('.drop-panel a').forEach(function (link) {
    link.addEventListener('click', function () {
      $('#catDrop').classList.remove('open');
    });
  });

  $$('.main-nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      $('#mainNav').classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // 分类下拉
  const catDrop = $('#catDrop');
  const catBtn = catDrop.querySelector('.nav-drop-btn');
  catBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    const open = catDrop.classList.toggle('open');
    catBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) {
    if (!catDrop.contains(e.target)) catDrop.classList.remove('open');
    if (!e.target.closest('#mainNav') && !e.target.closest('#menuBtn')) {
      $('#mainNav').classList.remove('open');
    }
  });

  // 键盘快捷键
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      const input = $('#searchInput');
      if (input) {
        e.preventDefault();
        input.focus();
      } else {
        location.hash = '#/elements';
      }
    }
    if (e.key === 'Escape') {
      const input = $('#searchInput');
      if (document.activeElement === input) {
        input.value = '';
        state.q = '';
        state.page = 1;
        refreshBrowse();
        input.blur();
      }
    }
  });

  // 回到顶部
  const toTop = $('#toTop');
  window.addEventListener('scroll', function () {
    toTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------ 启动 ------------------------------ */
  window.addEventListener('hashchange', router);
  initTheme();
  updateHeader();
  if (!location.hash) location.hash = '#/elements';
  else router();
})();
