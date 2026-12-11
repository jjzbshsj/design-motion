/* ==========================================================================
   扩展元素包 — 补充动效组件（30 个）
   结构与 data.js 一致，加载后自动合并
   ========================================================================== */

window.MORE_ELEMENTS = [
  /* ------------------------------ 按钮 ------------------------------ */
  {
    id: 'btn-liquid',
    prompt: '设计一个液体填充按钮：透明底、天蓝色 2px 描边与文字，悬停时蓝色液面从底部上涨并覆盖整个按钮，上边缘呈圆弧，文字反白。',
    name: '液体填充按钮',
    author: 'cssbuttons-io',
    cat: '按钮',
    tags: ['悬停', '液体', '微交互'],
    views: 21400, likes: 673, date: '2026-11-21',
    html: `<button class="btn-liquid"><span>Hover me</span></button>`,
    css: `.btn-liquid {
  position: relative;
  padding: 14px 34px;
  border: 2px solid #0ea5e9;
  border-radius: 10px;
  background: transparent;
  color: #0ea5e9;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  overflow: hidden;
  transition: color .3s;
}

.btn-liquid::before {
  content: "";
  position: absolute;
  left: -20%;
  bottom: 0;
  width: 140%;
  height: 0;
  background: #0ea5e9;
  border-radius: 45% 45% 0 0;
  transition: height .45s cubic-bezier(.2, .8, .3, 1);
}

.btn-liquid:hover { color: #fff; }
.btn-liquid:hover::before { height: 180%; }

.btn-liquid span {
  position: relative;
  z-index: 1;
}`
  },
  {
    id: 'btn-shine',
    prompt: '设计一个扫光按钮：黑色圆角矩形、白色文字，悬停时一道斜向白色高光从左到右扫过整个按钮。',
    name: '扫光按钮',
    author: 'vinodjangid07',
    cat: '按钮',
    tags: ['悬停', '扫光', '阴影'],
    views: 18700, likes: 542, date: '2026-10-19',
    html: `<button class="btn-shine">Shine</button>`,
    css: `.btn-shine {
  position: relative;
  padding: 14px 38px;
  border: 0;
  border-radius: 8px;
  background: #111;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: .3px;
  cursor: pointer;
  overflow: hidden;
}

.btn-shine::after {
  content: "";
  position: absolute;
  top: 0;
  left: -80%;
  width: 50%;
  height: 100%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, .5), transparent);
  transform: skewX(-20deg);
  transition: left .6s ease;
}

.btn-shine:hover::after { left: 130%; }`
  },
  {
    id: 'btn-glow-border',
    prompt: '设计一个流光描边按钮：深黑底、浅色文字，外圈有一圈紫青粉锥形渐变在持续旋转，形成流动的发光边框。',
    name: '流光描边按钮',
    author: 'NlghtM4re',
    cat: '按钮',
    tags: ['霓虹', '渐变', '动画'],
    views: 9800, likes: 311, date: '2026-11-09',
    html: `<button class="btn-glow">流光边框</button>`,
    css: `.btn-glow {
  position: relative;
  padding: 14px 34px;
  border: 0;
  border-radius: 10px;
  background: #0b0b10;
  color: #e6e8ee;
  font-size: 14.5px;
  font-weight: 600;
  cursor: pointer;
  z-index: 0;
}

.btn-glow::before {
  content: "";
  position: absolute;
  inset: -2px;
  border-radius: 12px;
  background: linear-gradient(90deg, #22d3ee, #8b5cf6, #ec4899, #22d3ee);
  background-size: 300% 100%;
  animation: flow 3s linear infinite;
  z-index: -1;
}

.btn-glow::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: #0b0b10;
  z-index: -1;
}

@keyframes flow {
  to { background-position: 300% 0; }
}`
  },
  {
    id: 'btn-ripple',
    prompt: '设计一个波纹扩散按钮：靛蓝胶囊按钮，两个同色描边圆环从按钮边缘向外扩散并淡出，形成持续的雷达波纹。',
    name: '波纹扩散按钮',
    author: 'GreyD097',
    cat: '按钮',
    tags: ['脉冲', '动画', '阴影'],
    views: 12600, likes: 398, date: '2026-09-27',
    html: `<button class="btn-ripple">Ripple</button>`,
    css: `.btn-ripple {
  position: relative;
  padding: 14px 36px;
  border: 0;
  border-radius: 999px;
  background: #6366f1;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.btn-ripple::before,
.btn-ripple::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 2px solid #6366f1;
  border-radius: 999px;
  animation: ripple 2.4s ease-out infinite;
}

.btn-ripple::after { animation-delay: 1.2s; }

@keyframes ripple {
  0%   { transform: scale(1);   opacity: .7; }
  100% { transform: scale(1.7); opacity: 0; }
}`
  },
  {
    id: 'btn-icon-expand',
    prompt: '设计一个图标展开按钮：胶囊形白底按钮，左侧圆形紫色图标，悬停时右侧文字从 0 宽度展开并淡入，形成图标+文字的组合。',
    name: '图标展开按钮',
    author: 'adamgiebl',
    cat: '按钮',
    tags: ['图标', '悬停', '微交互'],
    views: 7300, likes: 214, date: '2026-08-25',
    html: `<button class="btn-iconx">
  <span class="dot">+</span>
  <span class="txt">Add item</span>
</button>`,
    css: `.btn-iconx {
  display: inline-flex;
  align-items: center;
  gap: 0;
  padding: 10px;
  border: 1px solid #e5e7eb;
  border-radius: 999px;
  background: #fff;
  color: #111;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  transition: gap .3s ease;
}

.btn-iconx .dot {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #8b5cf6;
  color: #fff;
  font-size: 15px;
  line-height: 1;
}

.btn-iconx .txt {
  max-width: 0;
  overflow: hidden;
  white-space: nowrap;
  opacity: 0;
  transition: max-width .35s ease, opacity .3s ease, margin .3s ease;
}

.btn-iconx:hover { gap: 8px; }
.btn-iconx:hover .txt { max-width: 100px; opacity: 1; }`
  },
  {
    id: 'btn-arrow-swap',
    prompt: '设计一个双箭头切换按钮：深色按钮右侧有一个箭头，悬停时原箭头右移淡出，第二个箭头从右侧滑入接替。',
    name: '双箭头切换按钮',
    author: 'satyamchaudharydev',
    cat: '按钮',
    tags: ['图标', '悬停', '动画'],
    views: 5400, likes: 162, date: '2026-07-18',
    html: `<button class="btn-swap">
  <span>Continue</span>
  <span class="ar">→</span>
  <span class="ar">→</span>
</button>`,
    css: `.btn-swap {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 30px;
  border: 0;
  border-radius: 10px;
  background: #111;
  color: #fff;
  font-size: 14.5px;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
}

.btn-swap .ar {
  display: inline-block;
  transition: transform .35s ease, opacity .3s ease;
}

.btn-swap .ar:nth-of-type(2) {
  position: absolute;
  right: 26px;
  transform: translateX(26px);
  opacity: 0;
}

.btn-swap:hover .ar:first-of-type {
  transform: translateX(26px);
  opacity: 0;
}

.btn-swap:hover .ar:nth-of-type(2) {
  transform: translateX(0);
  opacity: 1;
}`
  },
  {
    id: 'btn-text-stroke',
    prompt: '设计一个描边文字按钮：无背景，文字使用 1.5px 描边、内部透明；悬停时描边文字逐渐填充为实心黑色。',
    name: '描边文字按钮',
    author: 'JkHuger',
    cat: '按钮',
    tags: ['文字', '悬停', '简约'],
    views: 16200, likes: 487, date: '2026-06-30',
    html: `<button class="btn-stroke">OUTLINE</button>`,
    css: `.btn-stroke {
  padding: 6px 4px;
  border: 0;
  background: none;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 2px;
  color: transparent;
  -webkit-text-stroke: 1.5px #111;
  cursor: pointer;
  transition: color .35s ease;
}

.btn-stroke:hover { color: #111; }`
  },
  {
    id: 'btn-flip',
    prompt: '设计一个 3D 翻转按钮：正面黑色、背面紫色，悬停时整块沿 X 轴翻转 90 度，切换显示背面文字。',
    name: '3D 翻转按钮',
    author: 'TCdesign-dev',
    cat: '按钮',
    tags: ['3D', '翻转', '悬停'],
    views: 6900, likes: 208, date: '2026-05-16',
    html: `<button class="flip-btn">
  <span class="inner">
    <span class="face front">确认</span>
    <span class="face back">完成</span>
  </span>
</button>`,
    css: `.flip-btn {
  border: 0;
  background: none;
  padding: 0;
  cursor: pointer;
  perspective: 600px;
}

.flip-btn .inner {
  position: relative;
  display: grid;
  place-items: center;
  width: 150px;
  height: 46px;
  transform-style: preserve-3d;
  transition: transform .5s cubic-bezier(.2, .8, .3, 1);
}

.flip-btn .face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  backface-visibility: hidden;
}

.flip-btn .front { background: #111; color: #fff; }
.flip-btn .back { background: #8b5cf6; color: #fff; transform: rotateX(90deg); }

.flip-btn:hover .inner { transform: rotateX(-90deg); }`
  },

  /* ------------------------------ 加载器 ------------------------------ */
  {
    id: 'ld-square-orbit',
    prompt: '设计一个方块轨道加载动画：三个彩色圆角方块呈三角分布，整体匀速旋转，形成环绕效果。',
    name: '方块轨道加载',
    author: 'alexruix',
    cat: '加载器',
    tags: ['加载', '动画', '3D'],
    views: 8100, likes: 246, date: '2026-11-15',
    html: `<div class="ld-orbit">
  <span></span><span></span><span></span>
</div>`,
    css: `.ld-orbit {
  position: relative;
  width: 60px;
  height: 60px;
  animation: spin 2s linear infinite;
}

.ld-orbit span {
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 3px;
  background: #8b5cf6;
}

.ld-orbit span:nth-child(1) { top: 0; left: 23px; }
.ld-orbit span:nth-child(2) { bottom: 4px; left: 4px; background: #ec4899; }
.ld-orbit span:nth-child(3) { bottom: 4px; right: 4px; background: #f59e0b; }

@keyframes spin {
  to { transform: rotate(360deg); }
}`
  },
  {
    id: 'ld-equalizer',
    prompt: '设计一个音波均衡器加载动画：五根青色圆角竖条以不同相位上下伸缩，像音频频谱一样跳动。',
    name: '音波均衡器加载',
    author: 'barisdogansutcu',
    cat: '加载器',
    tags: ['加载', '动画', '弹性'],
    views: 5900, likes: 178, date: '2026-10-05',
    html: `<div class="ld-eq">
  <span></span><span></span><span></span><span></span><span></span>
</div>`,
    css: `.ld-eq {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 40px;
}

.ld-eq span {
  width: 6px;
  height: 10px;
  border-radius: 3px;
  background: #22d3ee;
  animation: eq .9s ease-in-out infinite;
}

.ld-eq span:nth-child(2) { animation-delay: .12s; }
.ld-eq span:nth-child(3) { animation-delay: .24s; }
.ld-eq span:nth-child(4) { animation-delay: .36s; }
.ld-eq span:nth-child(5) { animation-delay: .48s; }

@keyframes eq {
  0%, 100% { height: 10px; opacity: .6; }
  50%      { height: 36px; opacity: 1; }
}`
  },
  {
    id: 'ld-dots-ring',
    prompt: '设计一个圆点环加载动画：八个小圆点均匀分布在圆周上，依次点亮并淡出，形成旋转的光点环。',
    name: '圆点环加载',
    author: 'mrhyddenn',
    cat: '加载器',
    tags: ['加载', '动画', '霓虹'],
    views: 4400, likes: 131, date: '2026-08-19',
    html: `<div class="ld-dots">
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
</div>`,
    css: `.ld-dots {
  position: relative;
  width: 54px;
  height: 54px;
}

.ld-dots i {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 7px;
  height: 7px;
  margin: -3.5px 0 0 -3.5px;
  border-radius: 50%;
  background: #8b5cf6;
  opacity: .2;
  animation: dotfade 1.2s linear infinite;
}

.ld-dots i:nth-child(1) { transform: rotate(0deg)   translateY(-22px); animation-delay: 0s; }
.ld-dots i:nth-child(2) { transform: rotate(45deg)  translateY(-22px); animation-delay: .15s; }
.ld-dots i:nth-child(3) { transform: rotate(90deg)  translateY(-22px); animation-delay: .3s; }
.ld-dots i:nth-child(4) { transform: rotate(135deg) translateY(-22px); animation-delay: .45s; }
.ld-dots i:nth-child(5) { transform: rotate(180deg) translateY(-22px); animation-delay: .6s; }
.ld-dots i:nth-child(6) { transform: rotate(225deg) translateY(-22px); animation-delay: .75s; }
.ld-dots i:nth-child(7) { transform: rotate(270deg) translateY(-22px); animation-delay: .9s; }
.ld-dots i:nth-child(8) { transform: rotate(315deg) translateY(-22px); animation-delay: 1.05s; }

@keyframes dotfade {
  0%, 100% { opacity: .15; }
  20%      { opacity: 1; }
}`
  },
  {
    id: 'ld-bar',
    prompt: '设计一个不确定进度条：浅灰圆角轨道，一段紫粉渐变的进度块循环从左滑到右，两端渐隐。',
    name: '不确定进度条',
    author: 'Uncannypotato69',
    cat: '加载器',
    tags: ['加载', '渐变', '动画'],
    views: 10300, likes: 302, date: '2026-09-14',
    html: `<div class="ld-bar"></div>`,
    css: `.ld-bar {
  position: relative;
  width: 220px;
  height: 6px;
  border-radius: 99px;
  background: #e5e7eb;
  overflow: hidden;
}

.ld-bar::after {
  content: "";
  position: absolute;
  top: 0;
  left: -40%;
  width: 40%;
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #8b5cf6, #ec4899);
  animation: slide 1.3s ease-in-out infinite;
}

@keyframes slide {
  to { left: 100%; }
}`
  },
  {
    id: 'ld-droplet',
    prompt: '设计一个水滴加载动画：天蓝色水滴形（三角圆角）在竖直方向上下浮动，并周期性在圆与水滴之间变形。',
    name: '水滴加载',
    author: 'Yaya12085',
    cat: '加载器',
    tags: ['加载', '动画', '液体'],
    views: 3600, likes: 104, date: '2026-07-22',
    html: `<div class="ld-drop"></div>`,
    css: `.ld-drop {
  width: 28px;
  height: 28px;
  background: #38bdf8;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
  animation: drop 1.4s ease-in-out infinite;
}

@keyframes drop {
  0%, 100% { transform: rotate(-45deg) translate(0, 0) scale(1); border-radius: 50% 50% 50% 0; }
  50%      { transform: rotate(-45deg) translate(0, -10px) scale(.85); border-radius: 50%; }
}`
  },
  {
    id: 'ld-grid-pulse',
    prompt: '设计一个网格脉冲加载动画：3×3 的紫色小方块按对角线顺序依次放大并提高不透明度，形成波浪脉冲。',
    name: '网格脉冲加载',
    author: 'cohencoo',
    cat: '加载器',
    tags: ['加载', '动画', '网格'],
    views: 2800, likes: 86, date: '2026-06-11',
    html: `<div class="ld-grid">
  <span></span><span></span><span></span>
  <span></span><span></span><span></span>
  <span></span><span></span><span></span>
</div>`,
    css: `.ld-grid {
  display: grid;
  grid-template-columns: repeat(3, 12px);
  gap: 6px;
}

.ld-grid span {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  background: #8b5cf6;
  animation: gp 1.4s ease-in-out infinite;
}

.ld-grid span:nth-child(1) { animation-delay: 0s; }
.ld-grid span:nth-child(2) { animation-delay: .1s; }
.ld-grid span:nth-child(3) { animation-delay: .2s; }
.ld-grid span:nth-child(4) { animation-delay: .1s; }
.ld-grid span:nth-child(5) { animation-delay: .2s; }
.ld-grid span:nth-child(6) { animation-delay: .3s; }
.ld-grid span:nth-child(7) { animation-delay: .2s; }
.ld-grid span:nth-child(8) { animation-delay: .3s; }
.ld-grid span:nth-child(9) { animation-delay: .4s; }

@keyframes gp {
  0%, 100% { opacity: .2; transform: scale(.7); }
  50%      { opacity: 1;  transform: scale(1); }
}`
  },
  {
    id: 'ld-shimmer-text',
    prompt: '设计一个文字微光加载效果：深灰到黑色的渐变文字，一道高光以 200% 背景宽度循环扫过，形成微光流动。',
    name: '文字微光加载',
    author: 'gharsh11032000',
    cat: '加载器',
    tags: ['加载', '文字', '扫光'],
    views: 5100, likes: 152, date: '2026-05-09',
    html: `<div class="ld-text">Loading…</div>`,
    css: `.ld-text {
  font-size: 19px;
  font-weight: 800;
  letter-spacing: .04em;
  background: linear-gradient(90deg, #9ca3af 25%, #111 50%, #9ca3af 75%);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shine 1.8s linear infinite;
}

@keyframes shine {
  to { background-position: -200% 0; }
}`
  },

  /* ------------------------------ 复选框 / 开关 ------------------------------ */
  {
    id: 'cb-star',
    prompt: '设计一个星星复选框：灰色星形图标，选中后变成金黄色并放大旋转 72 度，旁边保留文字标签。',
    name: '星星勾选',
    author: 'themrsami',
    cat: '复选框',
    tags: ['表单', '微交互', '弹性'],
    views: 6400, likes: 198, date: '2026-10-28',
    html: `<label class="cb-star">
  <input type="checkbox" checked>
  <span class="star"></span>
  加入收藏
</label>`,
    css: `.cb-star {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #111;
  font-size: 14px;
  cursor: pointer;
  user-select: none;
}

.cb-star input { display: none; }

.cb-star .star::before {
  content: "★";
  display: block;
  font-size: 22px;
  line-height: 1;
  color: #d1d5db;
  transition: color .2s ease, transform .35s cubic-bezier(.2, .9, .3, 1.4);
}

.cb-star input:checked + .star::before {
  color: #f59e0b;
  transform: scale(1.15) rotate(72deg);
}`
  },
  {
    id: 'cb-strike',
    prompt: '设计一个勾选划线复选框：勾选后方块填充黑色并显示白色对勾，同时右侧文字变灰并被一条横线从左到右划掉。',
    name: '勾选划线',
    author: 'varoonrao',
    cat: '复选框',
    tags: ['表单', '微交互', '文字'],
    views: 4900, likes: 143, date: '2026-09-06',
    html: `<label class="cb-strike">
  <input type="checkbox" checked>
  <span class="box"></span>
  <span class="txt">完成今日任务</span>
</label>`,
    css: `.cb-strike {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #111;
  font-size: 14px;
  cursor: pointer;
  user-select: none;
}

.cb-strike input { display: none; }

.cb-strike .box {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 2px solid #d1d5db;
  border-radius: 5px;
  transition: background .2s, border-color .2s;
}

.cb-strike .box::after {
  content: "";
  width: 9px;
  height: 5px;
  border-left: 2px solid #fff;
  border-bottom: 2px solid #fff;
  transform: rotate(-45deg) scale(0);
  transition: transform .2s ease;
  margin-top: -2px;
}

.cb-strike .txt {
  position: relative;
  transition: color .25s;
}

.cb-strike .txt::after {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 0;
  height: 1.5px;
  background: #111;
  transition: width .3s ease;
}

.cb-strike input:checked + .box { background: #111; border-color: #111; }
.cb-strike input:checked + .box::after { transform: rotate(-45deg) scale(1); }
.cb-strike input:checked ~ .txt { color: #9ca3af; }
.cb-strike input:checked ~ .txt::after { width: 100%; }`
  },
  {
    id: 'tg-sunmoon',
    prompt: '设计一个日月切换开关：深蓝夜空轨道配黄色太阳滑块，右侧有月亮符号；开启后轨道变天蓝、滑块变白色并发光。',
    name: '日月切换开关',
    author: 'xbeat_5120',
    cat: '开关',
    tags: ['暗色', '动画', '微交互'],
    views: 11800, likes: 356, date: '2026-11-03',
    html: `<label class="tg-sun">
  <input type="checkbox">
  <span class="rail">
    <span class="knob"></span>
  </span>
</label>`,
    css: `.tg-sun {
  position: relative;
  display: inline-block;
  width: 64px;
  height: 32px;
  cursor: pointer;
}

.tg-sun input { display: none; }

.tg-sun .rail {
  position: absolute;
  inset: 0;
  border-radius: 99px;
  background: #1e293b;
  transition: background .4s ease;
}

.tg-sun .rail::before {
  content: "☾";
  position: absolute;
  right: 8px;
  top: 6px;
  font-size: 13px;
  line-height: 1;
  color: #cbd5e1;
  transition: opacity .3s;
}

.tg-sun .knob {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fbbf24;
  box-shadow: 0 0 10px rgba(251, 191, 36, .85);
  transition: transform .4s cubic-bezier(.3, .9, .3, 1.3), background .4s;
}

.tg-sun input:checked + .rail { background: #38bdf8; }
.tg-sun input:checked + .rail::before { opacity: 0; }

.tg-sun input:checked + .rail .knob {
  transform: translateX(32px);
  background: #fff;
  box-shadow: 0 0 14px rgba(255, 255, 255, .95);
}`
  },
  {
    id: 'tg-3d',
    prompt: '设计一个立体开关：轨道内嵌阴影模拟凹陷，白色圆形滑块带投影；开启后轨道变紫、滑块右移，保持厚度感。',
    name: '立体凹陷开关',
    author: '0xnihilism',
    cat: '开关',
    tags: ['3D', '阴影', '表单'],
    views: 3900, likes: 118, date: '2026-08-02',
    html: `<label class="tg-3d">
  <input type="checkbox" checked>
  <span class="rail"><span class="knob"></span></span>
</label>`,
    css: `.tg-3d { display: inline-block; cursor: pointer; }
.tg-3d input { display: none; }

.tg-3d .rail {
  display: block;
  width: 54px;
  height: 28px;
  border-radius: 99px;
  background: #e5e7eb;
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, .18);
  transition: background .3s;
}

.tg-3d .knob {
  display: block;
  width: 24px;
  height: 24px;
  margin: 2px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .3);
  transition: transform .3s cubic-bezier(.3, .9, .3, 1.2);
}

.tg-3d input:checked + .rail { background: #8b5cf6; }
.tg-3d input:checked + .rail .knob { transform: translateX(26px); }`
  },
  {
    id: 'tg-icon-check',
    prompt: '设计一个图标切换开关：红色轨道内白色方块显示叉号，开启后轨道变绿、方块滑到右侧并变成对勾。',
    name: '对勾叉号开关',
    author: 'PriyanshuGupta28',
    cat: '开关',
    tags: ['图标', '表单', '微交互'],
    views: 8200, likes: 267, date: '2026-06-21',
    html: `<label class="tg-ic">
  <input type="checkbox" checked>
  <span class="rail"></span>
  <span>启用</span>
</label>`,
    css: `.tg-ic {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #111;
  font-size: 13px;
  cursor: pointer;
  user-select: none;
}

.tg-ic input { display: none; }

.tg-ic .rail {
  position: relative;
  width: 50px;
  height: 28px;
  border-radius: 8px;
  background: #ef4444;
  transition: background .3s;
}

.tg-ic .rail::after {
  content: "✕";
  position: absolute;
  left: 4px;
  top: 4px;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  background: #fff;
  color: #ef4444;
  font-size: 11px;
  font-weight: 700;
  transition: left .3s cubic-bezier(.3, .9, .3, 1.2), color .3s;
}

.tg-ic input:checked + .rail { background: #10b981; }

.tg-ic input:checked + .rail::after {
  content: "✓";
  left: 26px;
  color: #10b981;
}`
  },

  /* ------------------------------ 输入框 ------------------------------ */
  {
    id: 'in-expand',
    prompt: '设计一个聚焦展开的搜索输入框：默认 190px 胶囊形，聚焦时平滑展开到 280px，描边变紫并出现光环。',
    name: '聚焦展开输入框',
    author: 'dovatgabriel',
    cat: '输入框',
    tags: ['表单', '动画', '微交互'],
    views: 7600, likes: 231, date: '2026-10-22',
    html: `<div class="in-expand">
  <input type="text" placeholder="搜索…">
</div>`,
    css: `.in-expand {
  width: 190px;
  transition: width .35s cubic-bezier(.2, .8, .3, 1);
}

.in-expand:focus-within { width: 280px; }

.in-expand input {
  width: 100%;
  height: 42px;
  padding: 0 16px;
  border: 1.5px solid #e5e7eb;
  border-radius: 99px;
  background: #fff;
  font-size: 13.5px;
  outline: none;
  transition: border-color .2s, box-shadow .2s;
}

.in-expand input:focus {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, .14);
}`
  },
  {
    id: 'in-icon-label',
    prompt: '设计一个带图标的输入框：左侧灰色图标、右侧占位文字，聚焦时描边变紫、图标同步变紫并出现柔和光环。',
    name: '图标标签输入框',
    author: 'FColombati',
    cat: '输入框',
    tags: ['表单', '图标', '简约'],
    views: 6100, likes: 189, date: '2026-09-19',
    html: `<div class="in-icon">
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>
  </svg>
  <input type="text" placeholder="用户名">
</div>`,
    css: `.in-icon {
  position: relative;
  width: 260px;
}

.in-icon svg {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  transition: color .2s;
}

.in-icon input {
  width: 100%;
  height: 44px;
  padding: 0 14px 0 38px;
  border: 1.5px solid #e5e7eb;
  border-radius: 10px;
  background: #fff;
  font-size: 13.5px;
  outline: none;
  transition: border-color .2s, box-shadow .2s;
}

.in-icon input:focus {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, .14);
}

.in-icon:focus-within svg { color: #8b5cf6; }`
  },
  {
    id: 'in-inset',
    prompt: '设计一个新拟态输入框：浅灰底、内阴影形成凹陷感，聚焦时出现紫色描边并加深内阴影。',
    name: '新拟态输入框',
    author: 'cohencoo',
    cat: '输入框',
    tags: ['表单', '阴影', '简约'],
    views: 4300, likes: 127, date: '2026-07-27',
    html: `<div class="in-inset">
  <input type="text" placeholder="输入内容…">
</div>`,
    css: `.in-inset input {
  width: 260px;
  height: 44px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #f3f4f6;
  box-shadow: inset 2px 2px 5px #d1d5db, inset -2px -2px 5px #ffffff;
  font-size: 13.5px;
  outline: none;
  transition: box-shadow .2s;
}

.in-inset input:focus {
  box-shadow: inset 2px 2px 5px #c7cbd1, inset -2px -2px 5px #ffffff, 0 0 0 2px #8b5cf6;
}`
  },
  {
    id: 'in-pill-button',
    prompt: '设计一个胶囊搜索框带按钮：白底圆角容器，输入框与黑色圆角按钮同排，聚焦时容器描边变紫。',
    name: '胶囊搜索按钮',
    author: 'Mike11jr',
    cat: '输入框',
    tags: ['表单', '简约', '按钮'],
    views: 9100, likes: 274, date: '2026-05-30',
    html: `<div class="in-pill">
  <input type="text" placeholder="搜索组件…">
  <button>搜索</button>
</div>`,
    css: `.in-pill {
  display: flex;
  align-items: center;
  width: 300px;
  padding: 4px;
  border: 1px solid #e5e7eb;
  border-radius: 99px;
  background: #fff;
  transition: border-color .2s, box-shadow .2s;
}

.in-pill:focus-within {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, .14);
}

.in-pill input {
  flex: 1;
  height: 34px;
  padding: 0 12px;
  border: 0;
  background: none;
  font-size: 13px;
  outline: none;
}

.in-pill button {
  height: 34px;
  padding: 0 16px;
  border: 0;
  border-radius: 99px;
  background: #111;
  color: #fff;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}`
  },

  /* ------------------------------ 卡片 ------------------------------ */
  {
    id: 'card-tilt',
    prompt: '设计一个 3D 倾斜卡片：白底圆角卡片，悬停时沿 X 轴前倾 8 度、Y 轴侧转 10 度并上移，投影偏向左下，形成立体感。',
    name: '3D 倾斜卡片',
    author: 'e-coders',
    cat: '卡片',
    tags: ['3D', '悬停', '阴影'],
    views: 13900, likes: 421, date: '2026-11-11',
    html: `<div class="card-tilt">
  <h4>3D Card</h4>
  <p>悬停查看透视倾斜效果。</p>
</div>`,
    css: `.card-tilt {
  width: 220px;
  padding: 22px;
  border: 1px solid #eceef3;
  border-radius: 14px;
  background: #fff;
  transition: transform .35s cubic-bezier(.2, .8, .3, 1), box-shadow .35s;
}

.card-tilt h4 { margin: 0 0 6px; font-size: 15px; color: #111; }
.card-tilt p { margin: 0; font-size: 12.5px; color: #6b7280; line-height: 1.6; }

.card-tilt:hover {
  transform: rotateX(8deg) rotateY(-10deg) translateY(-6px);
  box-shadow: -12px 18px 34px -18px rgba(0, 0, 0, .45);
}`
  },
  {
    id: 'card-flip',
    prompt: '设计一个翻转卡片：正面黑底白字，悬停时沿 Y 轴翻转 180 度显示背面的紫粉渐变内容，两面都保持圆角。',
    name: '双面翻转卡片',
    author: 'dexter-st',
    cat: '卡片',
    tags: ['翻转', '3D', '悬停'],
    views: 8700, likes: 263, date: '2026-10-14',
    html: `<div class="card-flip">
  <div class="inner">
    <div class="face front">正面<br><small>悬停翻转</small></div>
    <div class="face back">背面<br><small>渐变内容</small></div>
  </div>
</div>`,
    css: `.card-flip {
  width: 220px;
  height: 150px;
  perspective: 800px;
  cursor: pointer;
}

.card-flip .inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform .6s cubic-bezier(.2, .8, .3, 1);
}

.card-flip:hover .inner { transform: rotateY(180deg); }

.card-flip .face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 16px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  text-align: center;
  line-height: 1.5;
  backface-visibility: hidden;
}

.card-flip .face small { font-size: 11px; font-weight: 500; opacity: .75; }
.card-flip .front { background: #111; color: #fff; }
.card-flip .back {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: #fff;
  transform: rotateY(180deg);
}`
  },
  {
    id: 'card-draw',
    prompt: '设计一个描边绘制卡片：默认只有浅灰细边，悬停时左上与右下两组边框线分别扩展，最终连成一个完整的紫色描边。',
    name: '描边绘制卡片',
    author: 'necatimertmetin',
    cat: '卡片',
    tags: ['边框', '悬停', '微交互'],
    views: 5200, likes: 156, date: '2026-08-13',
    html: `<div class="card-draw">
  <h4>Draw Border</h4>
  <p>悬停查看描边绘制动画。</p>
</div>`,
    css: `.card-draw {
  position: relative;
  width: 220px;
  padding: 22px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  background: #fff;
  transition: border-color .3s;
}

.card-draw::before,
.card-draw::after {
  content: "";
  position: absolute;
  width: 0;
  height: 0;
  transition: width .3s ease, height .3s ease;
}

.card-draw::before {
  top: -2px;
  left: -2px;
  border-top: 2px solid #8b5cf6;
  border-left: 2px solid #8b5cf6;
  border-top-left-radius: 12px;
}

.card-draw::after {
  right: -2px;
  bottom: -2px;
  border-bottom: 2px solid #8b5cf6;
  border-right: 2px solid #8b5cf6;
  border-bottom-right-radius: 12px;
}

.card-draw:hover { border-color: transparent; }
.card-draw:hover::before,
.card-draw:hover::after {
  width: calc(100% + 4px);
  height: calc(100% + 4px);
}

.card-draw h4 { margin: 0 0 6px; font-size: 15px; color: #111; }
.card-draw p { margin: 0; font-size: 12.5px; color: #6b7280; line-height: 1.6; }`
  },
  {
    id: 'card-spotlight',
    prompt: '设计一个光斑卡片：深黑底、白色文字，悬停时一层紫色径向光斑从左上角淡入，形成聚光灯效果。',
    name: '光斑聚光卡片',
    author: 'GreyD097',
    cat: '卡片',
    tags: ['暗色', '悬停', '渐变'],
    views: 6400, likes: 187, date: '2026-07-05',
    html: `<div class="card-spot">
  <h4>Spotlight</h4>
  <p>悬停查看光斑效果。</p>
</div>`,
    css: `.card-spot {
  position: relative;
  width: 220px;
  padding: 22px;
  border: 1px solid #262626;
  border-radius: 14px;
  background: #111;
  overflow: hidden;
}

.card-spot::before {
  content: "";
  position: absolute;
  top: -40%;
  left: -20%;
  width: 140%;
  height: 140%;
  background: radial-gradient(circle at 30% 20%, rgba(139, 92, 246, .55), transparent 55%);
  opacity: 0;
  transition: opacity .4s ease;
}

.card-spot:hover::before { opacity: 1; }

.card-spot h4 {
  position: relative;
  margin: 0 0 6px;
  color: #f4f4f5;
  font-size: 15px;
}

.card-spot p {
  position: relative;
  margin: 0;
  color: #9ca3af;
  font-size: 12.5px;
  line-height: 1.6;
}`
  },

  /* ------------------------------ 单选框 / 提示框 ------------------------------ */
  {
    id: 'radio-segment',
    prompt: '设计一个分段单选控件：浅灰胶囊容器内三个选项，选中项变为白色胶囊并带轻微投影，其余保持灰色文字。',
    name: '分段单选控件',
    author: 'andrew-demchenk0',
    cat: '单选框',
    tags: ['表单', '分段', '微交互'],
    views: 9200, likes: 287, date: '2026-11-06',
    html: `<div class="seg-radio">
  <label><input type="radio" name="seg" checked><span>日</span></label>
  <label><input type="radio" name="seg"><span>周</span></label>
  <label><input type="radio" name="seg"><span>月</span></label>
</div>`,
    css: `.seg-radio {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: #f3f4f6;
}

.seg-radio label { position: relative; cursor: pointer; }
.seg-radio input { display: none; }

.seg-radio span {
  display: block;
  padding: 8px 18px;
  border-radius: 7px;
  color: #6b7280;
  font-size: 13px;
  font-weight: 600;
  transition: background .25s, color .25s, box-shadow .25s;
}

.seg-radio input:checked + span {
  background: #fff;
  color: #111;
  box-shadow: 0 2px 6px rgba(0, 0, 0, .12);
}`
  },
  {
    id: 'tooltip-left',
    prompt: '设计一个左侧提示气泡：深色胶囊触发元素，悬停时在左侧淡入紫色气泡并向右位移 4px，箭头指向触发元素。',
    name: '左侧提示气泡',
    author: 'adamgiebl',
    cat: '提示框',
    tags: ['提示', '悬停', '微交互'],
    views: 4100, likes: 121, date: '2026-06-08',
    html: `<div class="tip-left" data-tip="左侧提示文字">悬停我</div>`,
    css: `.tip-left {
  position: relative;
  padding: 10px 16px;
  border-radius: 8px;
  background: #111;
  color: #fff;
  font-size: 13px;
  cursor: default;
}

.tip-left::after {
  content: attr(data-tip);
  position: absolute;
  right: calc(100% + 10px);
  top: 50%;
  transform: translateY(-50%) translateX(4px);
  padding: 7px 11px;
  border-radius: 7px;
  background: #8b5cf6;
  color: #fff;
  font-size: 12px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .2s, transform .25s;
}

.tip-left:hover::after {
  opacity: 1;
  transform: translateY(-50%) translateX(0);
}`
  }
];
