/* ==========================================================================
   Uiverse 复刻版 — 元素数据集
   每个元素包含：id / 名称 / 作者 / 分类 / 标签 / 浏览量 / 点赞 / 日期 / HTML / CSS
   ========================================================================== */

window.CATEGORIES = [
  { name: '按钮', icon: 'button', desc: '可点击的按钮与操作控件' },
  { name: '加载器', icon: 'loader', desc: '加载中、等待与骨架屏' },
  { name: '复选框', icon: 'check', desc: '多选与勾选控件' },
  { name: '开关', icon: 'toggle', desc: '开 / 关状态切换' },
  { name: '输入框', icon: 'input', desc: '文本输入与表单字段' },
  { name: '卡片', icon: 'card', desc: '内容容器与信息卡' },
  { name: '单选框', icon: 'radio', desc: '互斥选项选择' },
  { name: '提示框', icon: 'tooltip', desc: '悬浮提示与气泡' },
  { name: '表单', icon: 'form', desc: '登录与提交表单' },
  { name: '图案', icon: 'pattern', desc: '背景图案与纹理' },
  { name: '通知', icon: 'bell', desc: '提示与通知消息' }
];

window.ELEMENTS = [
  /* ------------------------------ 按钮 ------------------------------ */
  {
    id: 'neon-glow-button',
    prompt: '设计一个深色背景下的霓虹发光按钮：黑色圆角矩形、白色粗体文字，默认带一层紫色外发光；悬停时按钮上移 2px，紫色光晕扩散为 40px 与 80px 两层；按下时轻微缩放。',
    name: '霓虹发光按钮',
    author: 'Mike11jr',
    cat: '按钮',
    tags: ['霓虹', '悬停', '阴影'],
    views: 15200, likes: 451, date: '2026-10-02',
    html: `<button class="btn-neon">点击我</button>`,
    css: `.btn-neon {
  position: relative;
  padding: 14px 36px;
  border: 0;
  border-radius: 12px;
  background: #101014;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: .5px;
  cursor: pointer;
  box-shadow: 0 0 6px #8b5cf6, 0 0 18px rgba(139, 92, 246, .55);
  transition: transform .25s ease, box-shadow .25s ease;
}

.btn-neon:hover {
  transform: translateY(-2px);
  box-shadow:
    0 0 10px #8b5cf6,
    0 0 40px #8b5cf6,
    0 0 80px rgba(139, 92, 246, .5);
}

.btn-neon:active {
  transform: translateY(0) scale(.98);
}`
  },
  {
    id: 'gradient-flow-button',
    prompt: '设计一个胶囊形渐变按钮，背景为紫、粉、橙三段线性渐变并以 300% 宽度缓慢循环流动；文字白色加粗，悬停时整体放大 4%。',
    name: '渐变流光按钮',
    author: 'Wendell47',
    cat: '按钮',
    tags: ['渐变', '动画', '悬停'],
    views: 28400, likes: 1120, date: '2026-09-18',
    html: `<button class="btn-flow">开始探索</button>`,
    css: `.btn-flow {
  padding: 14px 38px;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(90deg, #8b5cf6, #ec4899, #f59e0b, #8b5cf6);
  background-size: 300% 100%;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: .4px;
  cursor: pointer;
  animation: flow 6s linear infinite;
  transition: transform .2s ease;
}

.btn-flow:hover {
  transform: scale(1.04);
}

@keyframes flow {
  to { background-position: 300% 0; }
}`
  },
  {
    id: '3d-press-button',
    prompt: '设计一个 3D 按压按钮：靛蓝色圆角矩形配 6px 深色底部投影模拟厚度；按下时按钮下沉 6px、投影归零，形成物理按压手感。',
    name: '3D 按压按钮',
    author: 'Uncannypotato69',
    cat: '按钮',
    tags: ['3D', '微交互', '阴影'],
    views: 13100, likes: 355, date: '2026-08-21',
    html: `<button class="btn-3d">按下去</button>`,
    css: `.btn-3d {
  padding: 14px 34px;
  border: 0;
  border-radius: 12px;
  background: #6366f1;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 0 #4338ca;
  transition: transform .12s ease, box-shadow .12s ease;
}

.btn-3d:hover {
  background: #6d70f5;
}

.btn-3d:active {
  transform: translateY(6px);
  box-shadow: 0 0 0 #4338ca;
}`
  },
  {
    id: 'outline-fill-button',
    prompt: '设计一个描边填充按钮：2px 黑色描边、透明背景；悬停时黑色色块从底部向上滑入铺满，文字同步反白，过渡约 0.35 秒。',
    name: '描边填充按钮',
    author: 'dexter-st',
    cat: '按钮',
    tags: ['悬停', '简约', '微交互'],
    views: 8600, likes: 274, date: '2026-07-30',
    html: `<button class="btn-outline"><span>悬停填充</span></button>`,
    css: `.btn-outline {
  position: relative;
  padding: 14px 34px;
  border: 2px solid #111;
  border-radius: 10px;
  background: transparent;
  color: #111;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  transition: color .3s ease;
}

.btn-outline::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #111;
  transform: translateY(101%);
  transition: transform .35s cubic-bezier(.2, .8, .3, 1);
}

.btn-outline:hover { color: #fff; }
.btn-outline:hover::before { transform: translateY(0); }

.btn-outline span {
  position: relative;
  z-index: 1;
}`
  },
  {
    id: 'glass-button',
    prompt: '设计一个玻璃拟态按钮：置于紫粉渐变背景之上，按钮为半透明白、1px 白色描边、10px 背景模糊；悬停时背景更亮并放大 5%。',
    name: '玻璃拟态按钮',
    author: 'necatimertmetin',
    cat: '按钮',
    tags: ['玻璃拟态', '渐变', '悬停'],
    views: 6400, likes: 620, date: '2026-09-05',
    html: `<div class="glass-wrap">
  <button class="btn-glass">Glass</button>
</div>`,
    css: `.glass-wrap {
  padding: 46px;
  border-radius: 22px;
  background: linear-gradient(135deg, #6366f1, #ec4899);
  box-shadow: 0 20px 40px -20px rgba(99, 102, 241, .9);
}

.btn-glass {
  padding: 14px 34px;
  border: 1px solid rgba(255, 255, 255, .55);
  border-radius: 14px;
  background: rgba(255, 255, 255, .18);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background .25s, transform .25s;
}

.btn-glass:hover {
  background: rgba(255, 255, 255, .34);
  transform: scale(1.05);
}`
  },
  {
    id: 'arrow-slide-button',
    prompt: '设计一个带箭头的次要按钮：浅灰描边、白底；悬停时描边与文字变为紫色，箭头右移 6px，并出现柔和的紫色投影。',
    name: '图标滑动按钮',
    author: 'satyamchaudharydev',
    cat: '按钮',
    tags: ['悬停', '图标', '微交互'],
    views: 24000, likes: 921, date: '2026-06-14',
    html: `<button class="btn-slide">
  查看详情
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
       stroke-linejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
</button>`,
    css: `.btn-slide {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 26px;
  border: 1px solid #e5e7eb;
  border-radius: 11px;
  background: #fff;
  color: #111;
  font-size: 14.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all .3s ease;
}

.btn-slide svg {
  transition: transform .3s cubic-bezier(.2, .8, .3, 1);
}

.btn-slide:hover {
  border-color: #8b5cf6;
  color: #7c3aed;
  box-shadow: 0 10px 24px -12px rgba(139, 92, 246, .9);
}

.btn-slide:hover svg {
  transform: translateX(6px);
}`
  },
  {
    id: 'minimal-underline-button',
    prompt: '设计一个极简文字按钮：无边框无背景；悬停时紫色下划线从左向右展开，移出时从右向左收起。',
    name: '极简下划线按钮',
    author: 'JkHuger',
    cat: '按钮',
    tags: ['简约', '悬停', '微交互'],
    views: 45000, likes: 1300, date: '2026-05-08',
    html: `<button class="btn-link">阅读全文</button>`,
    css: `.btn-link {
  position: relative;
  padding: 6px 2px;
  border: 0;
  background: none;
  color: #111;
  font-size: 17px;
  font-weight: 600;
  cursor: pointer;
}

.btn-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  background: #8b5cf6;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform .35s cubic-bezier(.2, .8, .3, 1);
}

.btn-link:hover { color: #7c3aed; }

.btn-link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}`
  },
  {
    id: 'split-color-button',
    prompt: '设计一个斜切双色按钮：黑色底、白色文字；悬停时橙色色块以 -22 度斜角从左侧滑入铺满，文字变为黑色。',
    name: '斜切双色按钮',
    author: 'JkHuger',
    cat: '按钮',
    tags: ['悬停', '3D', '微交互'],
    views: 25000, likes: 1100, date: '2026-04-22',
    html: `<button class="btn-split"><span>立即购买</span></button>`,
    css: `.btn-split {
  position: relative;
  padding: 14px 38px;
  border: 0;
  border-radius: 8px;
  background: #111;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  overflow: hidden;
}

.btn-split::after {
  content: "";
  position: absolute;
  top: 0;
  left: -160%;
  width: 130%;
  height: 100%;
  background: #f59e0b;
  transform: skewX(-22deg);
  transition: left .4s cubic-bezier(.2, .8, .3, 1);
}

.btn-split:hover::after { left: 0; }

.btn-split span {
  position: relative;
  z-index: 1;
  transition: color .3s;
}

.btn-split:hover span { color: #111; }`
  },
  {
    id: 'pulse-ring-button',
    prompt: '设计一个带脉冲光环的绿色圆形按钮：按钮本体保持不变，两个同色描边圆环从中心向外扩散并淡出，间隔 1 秒循环。',
    name: '脉冲光环按钮',
    author: 'GreyD097',
    cat: '按钮',
    tags: ['脉冲', '动画', '阴影'],
    views: 9800, likes: 233, date: '2026-03-16',
    html: `<button class="btn-pulse">在线</button>`,
    css: `.btn-pulse {
  position: relative;
  padding: 14px 36px;
  border: 0;
  border-radius: 999px;
  background: #10b981;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.btn-pulse::before,
.btn-pulse::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 2px solid #10b981;
  border-radius: 999px;
  animation: pulse 2s ease-out infinite;
}

.btn-pulse::after { animation-delay: 1s; }

@keyframes pulse {
  0%   { transform: scale(1);   opacity: .85; }
  100% { transform: scale(1.6); opacity: 0; }
}`
  },
  {
    id: 'offset-shadow-button',
    prompt: '设计一个硬阴影按钮：白底黑字、2px 黑边、6px 位移的实心黑色投影；悬停时整体向右下移动 3px、投影缩短，按下时完全贴合。',
    name: '硬阴影偏移按钮',
    author: 'vinodjangid07',
    cat: '按钮',
    tags: ['阴影', '3D', '微交互'],
    views: 7100, likes: 186, date: '2026-02-09',
    html: `<button class="btn-offset">New</button>`,
    css: `.btn-offset {
  padding: 14px 34px;
  border: 2px solid #111;
  border-radius: 0;
  background: #fff;
  color: #111;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: .5px;
  cursor: pointer;
  box-shadow: 6px 6px 0 #111;
  transition: transform .15s ease, box-shadow .15s ease;
}

.btn-offset:hover {
  transform: translate(3px, 3px);
  box-shadow: 3px 3px 0 #111;
}

.btn-offset:active {
  transform: translate(6px, 6px);
  box-shadow: 0 0 0 #111;
}`
  },

  /* ------------------------------ 加载器 ------------------------------ */
  {
    id: 'dots-bounce',
    prompt: '设计一个三点跳动加载动画：三个紫色圆点依次上下跳动并降低透明度，每个间隔 0.2 秒循环。',
    name: '三点跳动加载',
    author: 'Yaya12085',
    cat: '加载器',
    tags: ['加载', '动画', '简约'],
    views: 11200, likes: 302, date: '2026-11-14',
    html: `<div class="dots">
  <span></span>
  <span></span>
  <span></span>
</div>`,
    css: `.dots {
  display: flex;
  gap: 9px;
}

.dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #8b5cf6;
  animation: bounce .6s ease-in-out infinite alternate;
}

.dots span:nth-child(2) { animation-delay: .2s; }
.dots span:nth-child(3) { animation-delay: .4s; }

@keyframes bounce {
  to {
    transform: translateY(-13px);
    opacity: .35;
  }
}`
  },
  {
    id: 'ring-spin',
    prompt: '设计一个环形加载指示器：4px 浅灰圆环，顶部一段为紫色，整体匀速旋转，0.8 秒一圈。',
    name: '环形旋转加载',
    author: 'barisdogansutcu',
    cat: '加载器',
    tags: ['加载', '动画', '简约'],
    views: 18900, likes: 540, date: '2026-10-26',
    html: `<div class="ring"></div>`,
    css: `.ring {
  width: 48px;
  height: 48px;
  border: 4px solid #e5e7eb;
  border-top-color: #8b5cf6;
  border-radius: 50%;
  animation: spin .8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}`
  },
  {
    id: 'dual-ring',
    prompt: '设计一个双环对转加载动画：外环紫色、内环粉色，内环尺寸缩进 8px，两环以不同速度反向旋转。',
    name: '双环对转加载',
    author: 'TCdesign-dev',
    cat: '加载器',
    tags: ['加载', '动画', '渐变'],
    views: 4300, likes: 128, date: '2026-09-29',
    html: `<div class="dual">
  <i></i>
  <i></i>
</div>`,
    css: `.dual {
  position: relative;
  width: 56px;
  height: 56px;
}

.dual i {
  position: absolute;
  inset: 0;
  border: 3px solid transparent;
  border-radius: 50%;
}

.dual i:nth-child(1) {
  border-top-color: #8b5cf6;
  animation: spin 1s linear infinite;
}

.dual i:nth-child(2) {
  inset: 8px;
  border-bottom-color: #ec4899;
  animation: spin 1.4s linear infinite reverse;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}`
  },
  {
    id: 'bar-pulse',
    prompt: '设计一个五条柱状加载动画：紫色渐变竖条依次缩放，形成波浪式脉冲，循环 1 秒。',
    name: '条形脉冲加载',
    author: 'vishnupprajapat',
    cat: '加载器',
    tags: ['加载', '动画', '弹性'],
    views: 6700, likes: 211, date: '2026-08-12',
    html: `<div class="bars">
  <span></span>
  <span></span>
  <span></span>
  <span></span>
  <span></span>
</div>`,
    css: `.bars {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 42px;
}

.bars span {
  width: 8px;
  height: 100%;
  border-radius: 4px;
  background: linear-gradient(180deg, #8b5cf6, #6366f1);
  animation: bar 1s ease-in-out infinite;
}

.bars span:nth-child(1) { animation-delay: 0s; }
.bars span:nth-child(2) { animation-delay: .12s; }
.bars span:nth-child(3) { animation-delay: .24s; }
.bars span:nth-child(4) { animation-delay: .36s; }
.bars span:nth-child(5) { animation-delay: .48s; }

@keyframes bar {
  0%, 100% { transform: scaleY(.3); opacity: .5; }
  50%      { transform: scaleY(1);  opacity: 1; }
}`
  },
  {
    id: 'square-flip',
    prompt: '设计一个方块翻转加载动画：三个彩色圆角方块依次旋转 180 度并缩小、变为圆形，再复位。',
    name: '方块翻转加载',
    author: 'alexruix',
    cat: '加载器',
    tags: ['加载', '动画', '3D'],
    views: 5400, likes: 164, date: '2026-07-19',
    html: `<div class="squares">
  <span></span>
  <span></span>
  <span></span>
</div>`,
    css: `.squares {
  display: flex;
  gap: 10px;
}

.squares span {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background: #f59e0b;
  animation: flip 1.2s ease-in-out infinite;
}

.squares span:nth-child(2) {
  background: #ec4899;
  animation-delay: .15s;
}

.squares span:nth-child(3) {
  background: #8b5cf6;
  animation-delay: .3s;
}

@keyframes flip {
  0%, 100% { transform: rotate(0) scale(1); }
  50%      { transform: rotate(180deg) scale(.7); border-radius: 50%; }
}`
  },
  {
    id: 'orbit-dot',
    prompt: '设计一个轨道粒子加载动画：虚线圆环整体旋转，环上有一个粉色发光圆点绕行，中心为深色实心圆。',
    name: '轨道粒子加载',
    author: 'alexmaracinaru',
    cat: '加载器',
    tags: ['加载', '动画', '霓虹'],
    views: 3800, likes: 97, date: '2026-06-02',
    html: `<div class="orbit">
  <i></i>
</div>`,
    css: `.orbit {
  position: relative;
  width: 58px;
  height: 58px;
  border: 2px dashed #d1d5db;
  border-radius: 50%;
  animation: spin 1.8s linear infinite;
}

.orbit::after {
  content: "";
  position: absolute;
  inset: 21px;
  border-radius: 50%;
  background: #111;
}

.orbit i {
  position: absolute;
  top: -5px;
  left: 50%;
  width: 10px;
  height: 10px;
  margin-left: -5px;
  border-radius: 50%;
  background: #ec4899;
  box-shadow: 0 0 14px #ec4899;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}`
  },
  {
    id: 'conic-ring',
    prompt: '设计一个渐变圆环加载器：使用锥形渐变（紫、粉、橙）配合径向遮罩挖空中心，整体匀速旋转。',
    name: '渐变圆环加载',
    author: 'NlghtM4re',
    cat: '加载器',
    tags: ['加载', '渐变', '动画'],
    views: 4900, likes: 143, date: '2026-05-25',
    html: `<div class="conic"></div>`,
    css: `.conic {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  background: conic-gradient(#8b5cf6, #ec4899, #f59e0b, #8b5cf6);
  -webkit-mask: radial-gradient(farthest-side, transparent 70%, #000 71%);
  mask: radial-gradient(farthest-side, transparent 70%, #000 71%);
  animation: spin 1.2s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}`
  },
  {
    id: 'skeleton-card',
    prompt: '设计一个骨架屏卡片：左侧圆形头像占位、右侧三行不等宽文本条，使用 1.4 秒的浅灰高光扫过动画。',
    name: '骨架屏占位',
    author: 'mrhyddenn',
    cat: '加载器',
    tags: ['骨架屏', '加载', '简约'],
    views: 9200, likes: 267, date: '2026-04-11',
    html: `<div class="sk">
  <div class="sk-av"></div>
  <div class="sk-lines">
    <div class="sk-l l1"></div>
    <div class="sk-l l2"></div>
    <div class="sk-l l3"></div>
  </div>
</div>`,
    css: `.sk {
  display: flex;
  gap: 13px;
  width: 280px;
  padding: 18px;
  border: 1px solid #eee;
  border-radius: 14px;
  background: #fff;
}

.sk-av {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  border-radius: 50%;
  background: linear-gradient(90deg, #eee 25%, #f7f7f7 37%, #eee 63%);
  background-size: 400% 100%;
  animation: shimmer 1.4s infinite;
}

.sk-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding-top: 4px;
}

.sk-l {
  height: 10px;
  border-radius: 5px;
  background: linear-gradient(90deg, #eee 25%, #f7f7f7 37%, #eee 63%);
  background-size: 400% 100%;
  animation: shimmer 1.4s infinite;
}

.l1 { width: 55%; }
.l2 { width: 100%; }
.l3 { width: 75%; }

@keyframes shimmer {
  0%   { background-position: 100% 0; }
  100% { background-position: 0 0; }
}`
  },

  /* ------------------------------ 复选框 ------------------------------ */
  {
    id: 'check-slide',
    prompt: '设计一个复选框：22px 圆角方框，选中后填充紫色并弹出白色对勾，对勾带轻微回弹。',
    name: '勾选滑动复选框',
    author: 'varoonrao',
    cat: '复选框',
    tags: ['表单', '微交互', '简约'],
    views: 8700, likes: 245, date: '2026-11-02',
    html: `<label class="cb">
  <input type="checkbox" checked>
  <span class="box"></span>
  接收通知
</label>`,
    css: `.cb {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #111;
  font-size: 15px;
  cursor: pointer;
  user-select: none;
}

.cb input { display: none; }

.cb .box {
  position: relative;
  width: 22px;
  height: 22px;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  transition: background .22s, border-color .22s;
}

.cb .box::after {
  content: "";
  position: absolute;
  left: 6px;
  top: 1px;
  width: 6px;
  height: 11px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
  transition: transform .2s cubic-bezier(.2, .9, .3, 1.4);
}

.cb input:checked + .box {
  background: #8b5cf6;
  border-color: #8b5cf6;
}

.cb input:checked + .box::after {
  transform: rotate(45deg) scale(1);
}`
  },
  {
    id: 'check-circle',
    prompt: '设计一个圆形复选框：灰色圆环，选中后边框变绿并出现绿色实心圆点，外圈带浅绿光晕。',
    name: '圆形勾选复选框',
    author: 'themrsami',
    cat: '复选框',
    tags: ['表单', '简约', '微交互'],
    views: 5600, likes: 178, date: '2026-09-12',
    html: `<label class="cb-round">
  <input type="checkbox" checked>
  <span class="dot"></span>
  我已阅读并同意
</label>`,
    css: `.cb-round {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #111;
  font-size: 15px;
  cursor: pointer;
  user-select: none;
}

.cb-round input { display: none; }

.cb-round .dot {
  position: relative;
  width: 22px;
  height: 22px;
  border: 2px solid #d1d5db;
  border-radius: 50%;
  transition: all .2s;
}

.cb-round .dot::after {
  content: "";
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  background: #10b981;
  transform: scale(0);
  transition: transform .2s cubic-bezier(.2, .9, .3, 1.4);
}

.cb-round input:checked + .dot {
  border-color: #10b981;
  box-shadow: 0 0 0 4px rgba(16, 185, 129, .14);
}

.cb-round input:checked + .dot::after {
  transform: scale(1);
}`
  },
  {
    id: 'check-neon',
    prompt: '设计一个暗色霓虹复选框：深色背景、灰色边框，选中后填充荧光绿并发出绿色光晕，对勾为深色。',
    theme: 'dark',
    name: '霓虹勾选复选框',
    author: 'dexter-st',
    cat: '复选框',
    tags: ['霓虹', '暗色', '表单'],
    views: 2100, likes: 64, date: '2026-08-04',
    html: `<label class="cb-neon">
  <input type="checkbox" checked>
  <span class="box"></span>
  <span class="txt">启用霓虹模式</span>
</label>`,
    css: `.cb-neon {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 10px 14px;
  border-radius: 10px;
  background: #0d0d12;
  color: #c9d1d9;
  font-size: 14px;
  cursor: pointer;
  user-select: none;
}

.cb-neon input { display: none; }

.cb-neon .box {
  position: relative;
  width: 20px;
  height: 20px;
  border: 2px solid #3a3a4a;
  border-radius: 5px;
  transition: all .2s;
}

.cb-neon .box::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 1px;
  width: 6px;
  height: 10px;
  border: solid #0d0d12;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
  transition: transform .2s;
}

.cb-neon input:checked + .box {
  background: #a3ff12;
  border-color: #a3ff12;
  box-shadow: 0 0 12px rgba(163, 255, 18, .8);
}

.cb-neon input:checked + .box::after {
  transform: rotate(45deg) scale(1);
}

.cb-neon input:checked ~ .txt { color: #a3ff12; }`
  },
  {
    id: 'check-fill',
    prompt: '设计一个方块复选框：2px 黑色边框，悬停时黑色从底部填充 70%，选中后完全填满并显示白色对勾。',
    name: '方块填充复选框',
    author: 'xbeat_5120',
    cat: '复选框',
    tags: ['表单', '悬停', '微交互'],
    views: 3300, likes: 102, date: '2026-07-07',
    html: `<label class="cb-fill">
  <input type="checkbox">
  <span class="box"></span>
  订阅每周更新
</label>`,
    css: `.cb-fill {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #111;
  font-size: 15px;
  cursor: pointer;
  user-select: none;
}

.cb-fill input { display: none; }

.cb-fill .box {
  position: relative;
  width: 24px;
  height: 24px;
  border: 2px solid #111;
  overflow: hidden;
  transition: border-color .2s;
}

.cb-fill .box::before {
  content: "";
  position: absolute;
  inset: 0;
  background: #111;
  transform: translateY(100%);
  transition: transform .25s cubic-bezier(.2, .8, .3, 1);
}

.cb-fill .box::after {
  content: "";
  position: absolute;
  left: 7px;
  top: 2px;
  width: 6px;
  height: 12px;
  border: solid #fff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
  transition: transform .2s .1s;
}

.cb-fill:hover .box::before { transform: translateY(70%); }

.cb-fill input:checked + .box::before { transform: translateY(0); }
.cb-fill input:checked + .box::after { transform: rotate(45deg) scale(1); }`
  },

  /* ------------------------------ 开关 ------------------------------ */
  {
    id: 'toggle-day-night',
    prompt: '设计一个日/夜切换开关：74x38 的胶囊轨道，深蓝渐变表示夜晚，滑块为白色圆形；开启后轨道变为天蓝到靛蓝渐变，滑块右移并发出暖黄色光。',
    name: '日 / 夜切换开关',
    author: 'cssbuttons-io',
    cat: '开关',
    tags: ['暗色', '动画', '微交互'],
    views: 31800, likes: 986, date: '2026-10-18',
    html: `<label class="switch">
  <input type="checkbox">
  <span class="track">
    <span class="thumb"></span>
  </span>
</label>`,
    css: `.switch {
  display: inline-block;
  cursor: pointer;
}

.switch input { display: none; }

.switch .track {
  position: relative;
  display: block;
  width: 74px;
  height: 38px;
  border-radius: 99px;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  box-shadow: inset 0 2px 6px rgba(0, 0, 0, .5);
  transition: background .4s;
}

.switch .thumb {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f8fafc;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .35);
  transition: transform .4s cubic-bezier(.3, .9, .3, 1.2), background .4s;
}

.switch input:checked + .track {
  background: linear-gradient(135deg, #38bdf8, #818cf8);
}

.switch input:checked + .track .thumb {
  transform: translateX(36px);
  background: #fffbeb;
  box-shadow: 0 0 16px rgba(253, 224, 71, .9);
}`
  },
  {
    id: 'toggle-slide',
    prompt: '设计一个标准滑动开关：48x26 灰色轨道，白色圆形滑块；开启后轨道变紫、滑块右移 22px。',
    name: '滑动开关',
    author: 'andrew-demchenk0',
    cat: '开关',
    tags: ['表单', '简约', '微交互'],
    views: 12800, likes: 412, date: '2026-09-22',
    html: `<label class="tg">
  <input type="checkbox" checked>
  <span class="tg-track"></span>
  自动保存
</label>`,
    css: `.tg {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #111;
  font-size: 14.5px;
  cursor: pointer;
  user-select: none;
}

.tg input { display: none; }

.tg-track {
  position: relative;
  width: 48px;
  height: 26px;
  border-radius: 99px;
  background: #d1d5db;
  transition: background .25s;
}

.tg-track::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, .25);
  transition: transform .25s cubic-bezier(.3, .9, .3, 1.2);
}

.tg input:checked + .tg-track {
  background: #8b5cf6;
}

.tg input:checked + .tg-track::after {
  transform: translateX(22px);
}`
  },
  {
    id: 'toggle-neon',
    prompt: '设计一个霓虹开关：深色方形轨道配 2px 边框，滑块为灰色方块；开启后边框与滑块变为青色并发出辉光，右侧 POWER 文字同步点亮。',
    theme: 'dark',
    name: '霓虹开关',
    author: 'chase2k25',
    cat: '开关',
    tags: ['霓虹', '暗色', '动画'],
    views: 6700, likes: 233, date: '2026-08-27',
    html: `<label class="tg-neon">
  <input type="checkbox" checked>
  <span class="rail"></span>
  <span class="label">POWER</span>
</label>`,
    css: `.tg-neon {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  cursor: pointer;
  user-select: none;
}

.tg-neon input { display: none; }

.tg-neon .rail {
  position: relative;
  width: 60px;
  height: 30px;
  border: 2px solid #2a2a38;
  border-radius: 6px;
  background: #0b0b10;
  transition: all .3s;
}

.tg-neon .rail::after {
  content: "";
  position: absolute;
  top: 4px;
  left: 4px;
  width: 18px;
  height: 18px;
  border-radius: 3px;
  background: #3f3f52;
  transition: all .3s cubic-bezier(.3, .9, .3, 1.3);
}

.tg-neon input:checked + .rail {
  border-color: #22d3ee;
  box-shadow: 0 0 14px rgba(34, 211, 238, .55), inset 0 0 10px rgba(34, 211, 238, .3);
}

.tg-neon input:checked + .rail::after {
  transform: translateX(30px);
  background: #22d3ee;
  box-shadow: 0 0 14px #22d3ee;
}

.tg-neon .label {
  color: #4b5563;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  transition: color .3s, text-shadow .3s;
}

.tg-neon input:checked ~ .label {
  color: #22d3ee;
  text-shadow: 0 0 10px rgba(34, 211, 238, .8);
}`
  },
  {
    id: 'toggle-square',
    prompt: '设计一个方块变形开关：白底黑边矩形，滑块为黑色方块；开启后轨道变黄、滑块右移并由方形变为圆形。',
    name: '方块变形开关',
    author: '0xnihilism',
    cat: '开关',
    tags: ['3D', '微交互', '简约'],
    views: 4100, likes: 119, date: '2026-07-03',
    html: `<label class="tg-sq">
  <input type="checkbox">
  <span class="sq-track"><span class="sq-knob"></span></span>
</label>`,
    css: `.tg-sq { display: inline-block; cursor: pointer; }
.tg-sq input { display: none; }

.sq-track {
  position: relative;
  display: block;
  width: 52px;
  height: 28px;
  border: 2px solid #111;
  background: #fff;
  transition: background .25s;
}

.sq-knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  background: #111;
  transition: all .3s cubic-bezier(.3, .9, .3, 1.3);
}

.tg-sq input:checked + .sq-track { background: #fbbf24; }

.tg-sq input:checked + .sq-track .sq-knob {
  transform: translateX(24px);
  border-radius: 50%;
}`
  },
  {
    id: 'toggle-bounce',
    prompt: '设计一个弹性开关：浅灰胶囊轨道，白色滑块；开启后轨道变黑、滑块变黄并右移，使用带回弹的贝塞尔曲线。',
    name: '弹性开关',
    author: 'PriyanshuGupta28',
    cat: '开关',
    tags: ['弹性', '动画', '表单'],
    views: 8900, likes: 288, date: '2026-06-19',
    html: `<label class="tg-b">
  <input type="checkbox" checked>
  <span class="b-track"><span class="b-knob"></span></span>
  深色模式
</label>`,
    css: `.tg-b {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #111;
  font-size: 14.5px;
  cursor: pointer;
  user-select: none;
}

.tg-b input { display: none; }

.b-track {
  position: relative;
  width: 56px;
  height: 30px;
  border-radius: 99px;
  background: #e5e7eb;
  transition: background .3s;
}

.b-knob {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, .2);
  transition: transform .45s cubic-bezier(.34, 1.8, .5, 1);
}

.tg-b input:checked + .b-track { background: #111; }
.tg-b input:checked + .b-track .b-knob {
  transform: translateX(26px);
  background: #fbbf24;
}`
  },

  /* ------------------------------ 输入框 ------------------------------ */
  {
    id: 'input-float-label',
    prompt: '设计一个浮动标签输入框：标签初始位于输入框内，聚焦或有内容时上浮缩小并变紫，输入框出现紫色聚焦光环。',
    name: '浮动标签输入框',
    author: 'dovatgabriel',
    cat: '输入框',
    tags: ['表单', '浮动标签', '简约'],
    views: 14600, likes: 468, date: '2026-10-30',
    html: `<div class="field">
  <input id="float-name" type="text" placeholder=" ">
  <label for="float-name">用户名</label>
</div>`,
    css: `.field {
  position: relative;
  width: 280px;
}

.field input {
  width: 100%;
  padding: 20px 14px 8px;
  border: 1.5px solid #d1d5db;
  border-radius: 10px;
  background: #fff;
  color: #111;
  font-size: 14px;
  outline: none;
  transition: border-color .2s, box-shadow .2s;
}

.field label {
  position: absolute;
  left: 14px;
  top: 15px;
  color: #9ca3af;
  font-size: 14px;
  pointer-events: none;
  transition: all .18s ease;
}

.field input:focus {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, .16);
}

.field input:focus + label,
.field input:not(:placeholder-shown) + label {
  top: 6px;
  font-size: 11px;
  color: #7c3aed;
  font-weight: 600;
}`
  },
  {
    id: 'input-neon-focus',
    prompt: '设计一个暗色输入框：深黑背景、深灰边框；聚焦时边框变青色，并出现内外两层青色辉光。',
    theme: 'dark',
    name: '霓虹聚焦输入框',
    author: 'e-coders',
    cat: '输入框',
    tags: ['霓虹', '暗色', '表单'],
    views: 7700, likes: 254, date: '2026-09-08',
    html: `<div class="nf">
  <input type="text" placeholder="输入关键词...">
</div>`,
    css: `.nf { width: 280px; }

.nf input {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid #2a2a38;
  border-radius: 8px;
  background: #0b0b10;
  color: #e6e8ee;
  font-size: 14px;
  outline: none;
  transition: border-color .3s, box-shadow .3s;
}

.nf input::placeholder { color: #4b5563; }

.nf input:focus {
  border-color: #22d3ee;
  box-shadow: 0 0 0 3px rgba(34, 211, 238, .18), 0 0 20px rgba(34, 211, 238, .35);
}`
  },
  {
    id: 'input-search-icon',
    prompt: '设计一个胶囊搜索框：左侧放大镜图标，聚焦时描边变紫并出现光环，图标同步变紫。',
    name: '图标搜索框',
    author: 'adamgiebl',
    cat: '输入框',
    tags: ['表单', '图标', '简约'],
    views: 19500, likes: 602, date: '2026-08-08',
    html: `<div class="search">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="2" stroke-linecap="round">
    <circle cx="11" cy="11" r="7"/>
    <path d="M20 20l-3.5-3.5"/>
  </svg>
  <input type="text" placeholder="搜索组件...">
</div>`,
    css: `.search {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 300px;
  padding: 0 14px;
  border: 1.5px solid #e5e7eb;
  border-radius: 99px;
  background: #fff;
  color: #9ca3af;
  transition: border-color .2s, box-shadow .2s;
}

.search:focus-within {
  border-color: #8b5cf6;
  box-shadow: 0 0 0 4px rgba(139, 92, 246, .14);
  color: #7c3aed;
}

.search input {
  flex: 1;
  height: 44px;
  border: 0;
  background: transparent;
  color: #111;
  font-size: 14px;
  outline: none;
}

.search input::placeholder { color: #9ca3af; }`
  },
  {
    id: 'input-underline',
    prompt: '设计一个下划线输入框：无边框，仅底部 1.5px 灰线；聚焦时紫粉渐变下划线从左向右展开。',
    name: '下划线动画输入框',
    author: 'andrew-demchenk0',
    cat: '输入框',
    tags: ['表单', '动画', '简约'],
    views: 6100, likes: 187, date: '2026-07-11',
    html: `<div class="ul">
  <input type="email" placeholder="you@example.com">
  <span class="bar"></span>
</div>`,
    css: `.ul {
  position: relative;
  width: 280px;
}

.ul input {
  width: 100%;
  padding: 12px 2px;
  border: 0;
  border-bottom: 1.5px solid #d1d5db;
  background: transparent;
  color: #111;
  font-size: 15px;
  outline: none;
}

.ul input::placeholder { color: #9ca3af; }

.ul .bar {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, #8b5cf6, #ec4899);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .3s cubic-bezier(.2, .8, .3, 1);
}

.ul input:focus ~ .bar { transform: scaleX(1); }`
  },
  {
    id: 'input-gradient-border',
    prompt: '设计一个渐变描边输入框：外层 2px 紫粉橙渐变，内层白底；聚焦时外圈出现粉色辉光。',
    name: '渐变边框输入框',
    author: 'gharsh11032000',
    cat: '输入框',
    tags: ['渐变', '表单', '边框'],
    views: 5400, likes: 171, date: '2026-06-06',
    html: `<div class="gb">
  <input type="text" placeholder="渐变边框">
</div>`,
    css: `.gb {
  width: 280px;
  padding: 2px;
  border-radius: 11px;
  background: linear-gradient(120deg, #8b5cf6, #ec4899, #f59e0b);
}

.gb input {
  width: 100%;
  padding: 13px 15px;
  border: 0;
  border-radius: 9px;
  background: #fff;
  color: #111;
  font-size: 14px;
  outline: none;
}

.gb input::placeholder { color: #9ca3af; }

.gb:focus-within {
  box-shadow: 0 0 24px -4px rgba(236, 72, 153, .55);
}`
  },

  /* ------------------------------ 卡片 ------------------------------ */
  {
    id: 'card-hover-lift',
    prompt: '设计一个内容卡片：白底、1px 浅灰边框、16px 圆角，顶部为渐变封面区；悬停时整体上移 8px 并出现大范围柔和阴影。',
    name: '悬停上浮卡片',
    author: 'FColombati',
    cat: '卡片',
    tags: ['悬停', '阴影', '简约'],
    views: 16800, likes: 512, date: '2026-10-08',
    html: `<article class="mini-card">
  <div class="mini-cover">✦</div>
  <h4>极简卡片</h4>
  <p>悬停查看上浮与阴影过渡效果。</p>
  <span class="mini-link">了解更多 →</span>
</article>`,
    css: `.mini-card {
  width: 250px;
  padding: 20px;
  border: 1px solid #eceef3;
  border-radius: 16px;
  background: #fff;
  transition: transform .28s cubic-bezier(.2, .8, .3, 1), box-shadow .28s;
}

.mini-cover {
  display: grid;
  place-items: center;
  height: 96px;
  margin-bottom: 14px;
  border-radius: 12px;
  background: linear-gradient(135deg, #ede9fe, #fce7f3);
  color: #8b5cf6;
  font-size: 26px;
}

.mini-card h4 {
  margin: 0 0 6px;
  color: #111;
  font-size: 16px;
  font-weight: 700;
}

.mini-card p {
  margin: 0 0 12px;
  color: #6b7280;
  font-size: 13px;
  line-height: 1.55;
}

.mini-link {
  color: #7c3aed;
  font-size: 13px;
  font-weight: 600;
}

.mini-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 24px 44px -22px rgba(16, 24, 40, .4);
  border-color: #ddd6fe;
}`
  },
  {
    id: 'card-glass',
    prompt: '设计一个玻璃拟态卡片：在带紫粉光斑的深色背景上，放置半透明白色卡片、1px 白色描边、14px 背景模糊；悬停时上移并提高不透明度。',
    name: '玻璃拟态卡片',
    author: 'cohencoo',
    cat: '卡片',
    tags: ['玻璃拟态', '渐变', '悬停'],
    views: 12400, likes: 433, date: '2026-09-01',
    html: `<div class="glass-bg">
  <div class="glass-card">
    <h4>Glass Card</h4>
    <p>半透明背景 + 背景模糊。</p>
  </div>
</div>`,
    css: `.glass-bg {
  padding: 40px;
  border-radius: 24px;
  background:
    radial-gradient(300px 200px at 20% 20%, #a78bfa, transparent 60%),
    radial-gradient(300px 200px at 80% 80%, #f472b6, transparent 60%),
    #1e1b4b;
}

.glass-card {
  width: 230px;
  padding: 22px;
  border: 1px solid rgba(255, 255, 255, .35);
  border-radius: 18px;
  background: rgba(255, 255, 255, .16);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 18px 40px -18px rgba(0, 0, 0, .6);
  transition: transform .3s, background .3s;
}

.glass-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, .24);
}

.glass-card h4 {
  margin: 0 0 8px;
  color: #fff;
  font-size: 16px;
}

.glass-card p {
  margin: 0;
  color: rgba(255, 255, 255, .82);
  font-size: 13px;
  line-height: 1.6;
}`
  },
  {
    id: 'card-gradient-border',
    prompt: '设计一个渐变边框卡片：外层紫粉橙渐变、内层白色，形成 2px 渐变描边；悬停时上浮并出现紫色投影。',
    name: '渐变边框卡片',
    author: 'andrew-demchenk0',
    cat: '卡片',
    tags: ['渐变', '边框', '悬停'],
    views: 7300, likes: 219, date: '2026-07-24',
    html: `<div class="grad-card">
  <h4>渐变边框</h4>
  <p>使用 padding + 背景裁剪实现的渐变描边。</p>
  <button class="grad-btn">查看</button>
</div>`,
    css: `.grad-card {
  width: 250px;
  padding: 2px;
  border-radius: 16px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899, #f59e0b);
  transition: transform .25s, box-shadow .25s;
}

.grad-card > * { position: relative; }

.grad-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 24px;
  background-clip: padding-box;
}

.grad-card::before {
  content: "";
  position: absolute;
  inset: 2px;
  border-radius: 14px;
  background: #fff;
}

.grad-card h4, .grad-card p, .grad-card .grad-btn { position: relative; z-index: 1; }
.grad-card h4 { margin: 0; color: #111; font-size: 16px; }
.grad-card p { margin: 0 0 6px; color: #6b7280; font-size: 13px; line-height: 1.55; }

.grad-btn {
  position: relative;
  z-index: 1;
  padding: 8px 16px;
  border: 0;
  border-radius: 8px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: #fff;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.grad-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 22px 44px -24px rgba(139, 92, 246, .9);
}`
  },
  {
    id: 'card-neon',
    prompt: '设计一个暗色霓虹卡片：深黑底、深灰边框，含青色描边的小标签；悬停时边框变青、整体放大并出现青色辉光。',
    theme: 'dark',
    name: '霓虹边框卡片',
    author: 'GreyD097',
    cat: '卡片',
    tags: ['霓虹', '暗色', '边框'],
    views: 5100, likes: 158, date: '2026-06-28',
    html: `<div class="neon-card">
  <span class="neon-tag">NEW</span>
  <h4>霓虹边框</h4>
  <p>悬停时边框发光并轻微放大。</p>
</div>`,
    css: `.neon-card {
  position: relative;
  width: 250px;
  padding: 22px;
  border: 1px solid #2a2a3a;
  border-radius: 14px;
  background: #0c0c12;
  transition: all .3s ease;
}

.neon-card h4 {
  margin: 0 0 8px;
  color: #e6e8ee;
  font-size: 16px;
}

.neon-card p {
  margin: 0;
  color: #8b93a7;
  font-size: 13px;
  line-height: 1.6;
}

.neon-tag {
  display: inline-block;
  margin-bottom: 10px;
  padding: 3px 8px;
  border: 1px solid #22d3ee;
  border-radius: 4px;
  color: #22d3ee;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.neon-card:hover {
  transform: translateY(-4px) scale(1.02);
  border-color: #22d3ee;
  box-shadow: 0 0 0 1px #22d3ee, 0 0 26px rgba(34, 211, 238, .45);
}`
  },

  /* ------------------------------ 单选框 ------------------------------ */
  {
    id: 'radio-custom',
    prompt: '设计一组自定义单选框：20px 圆环，选中时边框变紫并在内部弹出紫色圆点，带轻微回弹。',
    name: '自定义单选组',
    author: 'satyamchaudharydev',
    cat: '单选框',
    tags: ['表单', '简约', '微交互'],
    views: 10200, likes: 331, date: '2026-11-08',
    html: `<div class="rg">
  <label class="rg-item">
    <input type="radio" name="plan" checked>
    <span class="rg-dot"></span>
    免费版
  </label>
  <label class="rg-item">
    <input type="radio" name="plan">
    <span class="rg-dot"></span>
    专业版
  </label>
  <label class="rg-item">
    <input type="radio" name="plan">
    <span class="rg-dot"></span>
    企业版
  </label>
</div>`,
    css: `.rg {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rg-item {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #111;
  font-size: 14.5px;
  cursor: pointer;
  user-select: none;
}

.rg-item input { display: none; }

.rg-dot {
  position: relative;
  width: 20px;
  height: 20px;
  border: 2px solid #d1d5db;
  border-radius: 50%;
  transition: border-color .2s;
}

.rg-dot::after {
  content: "";
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: #8b5cf6;
  transform: scale(0);
  transition: transform .2s cubic-bezier(.2, .9, .3, 1.5);
}

.rg-item input:checked + .rg-dot {
  border-color: #8b5cf6;
}

.rg-item input:checked + .rg-dot::after {
  transform: scale(1);
}

.rg-item:hover .rg-dot { border-color: #a78bfa; }`
  },
  {
    id: 'radio-card',
    prompt: '设计一组卡片式单选：白底、1.5px 浅灰边框、12px 圆角，包含名称与价格；选中时边框变紫、背景变淡紫并出现紫色光环。',
    name: '卡片式单选',
    author: 'e-coders',
    cat: '单选框',
    tags: ['表单', '卡片', '边框'],
    views: 4700, likes: 142, date: '2026-08-16',
    html: `<div class="rc">
  <label class="rc-item">
    <input type="radio" name="size" checked>
    <span class="rc-body">
      <strong>标准版</strong>
      <small>¥ 39 / 月</small>
    </span>
  </label>
  <label class="rc-item">
    <input type="radio" name="size">
    <span class="rc-body">
      <strong>专业版</strong>
      <small>¥ 99 / 月</small>
    </span>
  </label>
</div>`,
    css: `.rc {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 240px;
}

.rc-item input { display: none; }

.rc-body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 13px 16px;
  border: 1.5px solid #e5e7eb;
  border-radius: 12px;
  background: #fff;
  cursor: pointer;
  transition: all .2s;
}

.rc-body strong { color: #111; font-size: 14px; }
.rc-body small { color: #6b7280; font-size: 12.5px; }

.rc-item input:checked + .rc-body {
  border-color: #8b5cf6;
  background: #faf5ff;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, .14);
}

.rc-item input:checked + .rc-body strong { color: #7c3aed; }`
  },
  {
    id: 'radio-neon',
    prompt: '设计一组暗色霓虹单选：深黑面板，圆环选中后变荧光绿并发光，文字同步变绿。',
    theme: 'dark',
    name: '霓虹单选',
    author: 'dexter-st',
    cat: '单选框',
    tags: ['霓虹', '暗色', '表单'],
    views: 2600, likes: 79, date: '2026-07-15',
    html: `<div class="rn">
  <label class="rn-item">
    <input type="radio" name="mode" checked>
    <span class="rn-dot"></span>
    经典模式
  </label>
  <label class="rn-item">
    <input type="radio" name="mode">
    <span class="rn-dot"></span>
    霓虹模式
  </label>
</div>`,
    css: `.rn {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 22px;
  border-radius: 12px;
  background: #0b0b10;
}

.rn-item {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #9ca3af;
  font-size: 14px;
  cursor: pointer;
  user-select: none;
  transition: color .2s;
}

.rn-item input { display: none; }

.rn-dot {
  position: relative;
  width: 18px;
  height: 18px;
  border: 2px solid #374151;
  border-radius: 50%;
  transition: all .2s;
}

.rn-dot::after {
  content: "";
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: #a3ff12;
  transform: scale(0);
  transition: transform .2s;
}

.rn-item input:checked + .rn-dot {
  border-color: #a3ff12;
  box-shadow: 0 0 10px rgba(163, 255, 18, .7);
}

.rn-item input:checked + .rn-dot::after { transform: scale(1); }

.rn-item input:checked ~ * { color: #a3ff12; }
.rn-item:has(input:checked) { color: #a3ff12; }`
  },

  /* ------------------------------ 提示框 ------------------------------ */
  {
    id: 'tooltip-top',
    prompt: '设计一个纯 CSS 悬浮提示：鼠标悬停时，元素上方淡入深色气泡与三角箭头，并向上位移 4px。',
    name: '上方提示气泡',
    author: 'varoonrao',
    cat: '提示框',
    tags: ['悬停', '提示', '简约'],
    views: 6900, likes: 204, date: '2026-10-12',
    html: `<div class="tip" data-tip="这是一个纯 CSS 提示框">
  悬停查看提示
</div>`,
    css: `.tip {
  position: relative;
  padding: 10px 18px;
  border-radius: 8px;
  background: #f3f4f6;
  color: #111;
  font-size: 14px;
  cursor: default;
}

.tip::after {
  content: attr(data-tip);
  position: absolute;
  left: 50%;
  bottom: calc(100% + 10px);
  transform: translateX(-50%) translateY(4px);
  padding: 7px 11px;
  border-radius: 7px;
  background: #111;
  color: #fff;
  font-size: 12px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .2s, transform .2s;
}

.tip::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: calc(100% + 4px);
  transform: translateX(-50%);
  border: 6px solid transparent;
  border-top-color: #111;
  opacity: 0;
  transition: opacity .2s;
}

.tip:hover::after {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.tip:hover::before { opacity: 1; }`
  },
  {
    id: 'tooltip-color',
    prompt: '设计一个渐变提示气泡：悬停按钮时，上方弹出紫粉渐变气泡，带阴影并从 0.92 倍放大到 1 倍。',
    name: '彩色渐变提示',
    author: 'FColombati',
    cat: '提示框',
    tags: ['悬停', '提示', '渐变'],
    views: 3200, likes: 96, date: '2026-08-30',
    html: `<div class="ctip">
  <span class="ctip-trigger">订阅 Pro</span>
  <span class="ctip-bubble">解锁全部 4000+ 组件 ✦</span>
</div>`,
    css: `.ctip {
  position: relative;
  display: inline-block;
}

.ctip-trigger {
  padding: 10px 20px;
  border-radius: 10px;
  background: #111;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.ctip-bubble {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 12px);
  transform: translateX(-50%) scale(.92);
  padding: 9px 14px;
  border-radius: 10px;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: #fff;
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  box-shadow: 0 12px 28px -12px rgba(236, 72, 153, .9);
  transition: opacity .2s, transform .25s cubic-bezier(.2, .9, .3, 1.3);
}

.ctip:hover .ctip-bubble {
  opacity: 1;
  transform: translateX(-50%) scale(1);
}`
  }
];
