<script setup>
// 关于页交互区块（移植自 vue-portfolio 的 AboutPage）：
// 介绍卡 + 教育背景 + 我能做什么贴纸抖动 + 技术栈物理药丸
import StackPhysics from './StackPhysics.vue'

// ---- 数据（来自 vue-portfolio src/data）----
const education = [
  {
    logo: '学',
    name: '格林菲尔德大学',
    major: '计算机科学与技术（占位内容，待替换）',
    gradient: 'linear-gradient(135deg, #185a9d, #43cea2)',
  },
]

const whatIDo = [
  '0到1产品构建',
  '全栈开发',
  '前端架构',
  '后端开发',
  'AI 应用开发',
  '移动端开发',
  '性能优化',
  '数据库设计',
  'DevOps 与部署',
  '团队协作管理',
]

const stackPills = [
  { slug: 'vue', label: 'Vue', color: '#42b883' },
  { slug: 'typescript', label: 'TypeScript', color: '#3178c6' },
  { slug: 'javascript', label: 'JavaScript', color: '#f7df1e', dark: true },
  { slug: 'nodedotjs', label: 'Node.js', color: '#5fa04e' },
  { slug: 'vite', label: 'Vite', color: '#646cff' },
  { slug: 'pinia', label: 'Pinia', color: '#f7d336', dark: true },
  { slug: 'python', label: 'Python', color: '#3776ab' },
  { slug: 'docker', label: 'Docker', color: '#2496ed' },
  { slug: 'mysql', label: 'MySQL', color: '#4479a1' },
  { slug: 'redis', label: 'Redis', color: '#ff4438' },
  { slug: 'git', label: 'Git', color: '#f05032' },
  { slug: 'linux', label: 'Linux', color: '#fcc624', dark: true },
]

// ---- v-reveal: fade-in-on-scroll（局部指令，用 data 属性避免重渲染抹掉状态）----
const vReveal = {
  mounted(el) {
    el.dataset.reveal = 'pending'
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = 'visible'
            io.disconnect()
          }
        }
      },
      { threshold: 0.08 },
    )
    io.observe(el)
  },
}

// chip 随机贴纸抖动量（按索引确定，保证布局稳定）
function chipJitter(i) {
  const h1 = Math.sin(i * 127.1 + 1.3) * 43758.5453
  const h2 = Math.sin(i * 269.5 + 2.7) * 12345.6789
  const h3 = Math.sin(i * 419.2 + 4.1) * 9876.54321
  const r1 = h1 - Math.floor(h1)
  const r2 = h2 - Math.floor(h2)
  const r3 = h3 - Math.floor(h3)
  return {
    '--jr': `${((r1 - 0.5) * 5).toFixed(2)}deg`,
    '--jx': `${((r2 - 0.5) * 6).toFixed(1)}px`,
    '--jy': `${((r3 - 0.5) * 5).toFixed(1)}px`,
    '--dur': `${(3.5 + r1 * 2.5).toFixed(2)}s`,
    '--del': `${(-r2 * 3).toFixed(2)}s`,
  }
}
</script>

<template>
  <div class="vx-about">
    <!-- 介绍卡片 -->
    <section class="intro-outer">
      <div class="container-narrow" v-reveal>
        <div class="intro-card">
          <h2 class="intro-title">你好！我是<span class="name-underline">柳晓黑胡椒</span>。</h2>
          <p class="para">
            一名喜欢把想法变成实用、精工软件的全栈工程师。我关注产品的整体 ——
            从产品思考、系统设计，到动手写代码。
          </p>
          <p class="para">
            这些年我做过 Web 平台、后端服务、数据工具和移动应用。领域在变，但方法始终不变：找到真实的问题，把它简化，然后持续构建直到可用。
          </p>
          <p class="para">
            我热爱创造。我的目标是用能真正跑起来的产品，让日常生活更轻松一点 —— 同时在路上不断学习。
          </p>
        </div>
      </div>
    </section>

    <!-- 教育背景 -->
    <section id="education" class="block">
      <div class="container-narrow" v-reveal>
        <h3 class="section-label">教育背景</h3>
        <div class="soft-panel">
          <div v-for="item in education" :key="item.name" class="exp-row">
            <span class="avatar edu" :style="{ background: item.gradient }">{{ item.logo }}</span>
            <div class="row-main">
              <div class="row-name">{{ item.name }}</div>
              <div class="row-meta">{{ item.major }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 我能做什么 -->
    <section id="what-i-do" class="block">
      <div class="container-narrow" v-reveal>
        <h3 class="section-label">我能做什么</h3>
        <div class="soft-panel wi-panel">
          <span
            v-for="(item, i) in whatIDo"
            :key="item"
            class="wchip"
            :class="i % 2 === 0 ? 'solid' : 'outline'"
            :style="chipJitter(i)"
          >{{ item }}</span>
        </div>
      </div>
    </section>

    <!-- 技术栈：物理下落 -->
    <section id="tech-stack" class="block">
      <div class="container-narrow" v-reveal>
        <h3 class="section-label">技术栈</h3>
        <StackPhysics :pills="stackPills" />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 映射 vue-portfolio 的 CSS 变量到主题 token（自动适配深浅主题） */
.vx-about {
  --bg-soft: hsl(var(--muted));
  --card: hsl(var(--card));
  --text: hsl(var(--foreground));
  --text-muted: hsl(var(--muted-foreground));
  --border: hsl(var(--border));
  --border-soft: hsl(var(--border));
  --chip-solid: hsl(var(--secondary));
  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.04), 0 12px 32px rgba(0, 0, 0, 0.06);
  --shadow-float: 0 18px 40px rgba(0, 0, 0, 0.16);
}

:global(.dark) .vx-about {
  --shadow-card: 0 1px 2px rgba(0, 0, 0, 0.4), 0 12px 32px rgba(0, 0, 0, 0.35);
  --shadow-float: 0 18px 40px rgba(0, 0, 0, 0.6);
}

.vx-about section[id] {
  scroll-margin-top: 90px;
}

.intro-outer {
  padding: 10px 0 6px;
}

.intro-card {
  border: 1px solid var(--border);
  border-radius: 24px;
  background: var(--card);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
  padding: 40px 32px;
}

@media (min-width: 640px) {
  .intro-card {
    padding: 48px 44px;
  }
}

.intro-title {
  font-size: 30px;
  font-weight: 500;
  letter-spacing: -0.02em;
  margin-bottom: 24px;
}

.name-underline {
  text-decoration: underline;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 6px;
  text-decoration-color: color-mix(in srgb, var(--text) 45%, transparent);
}

.para {
  font-size: 16.5px;
  line-height: 1.75;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.para:last-child {
  margin-bottom: 0;
}

.para :deep(strong) {
  color: var(--text);
  font-weight: 700;
}

.block {
  padding: 30px 0 6px;
}

.container-narrow {
  width: 100%;
  max-width: 648px;
  margin: 0 auto;
  padding: 0 24px;
}

.section-label {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0 0 12px 4px;
}

.soft-panel {
  background: var(--bg-soft);
  border: 1px solid var(--border-soft);
  border-radius: 24px;
  padding: 12px;
}

.exp-row {
  display: flex;
  align-items: center;
  gap: 14px;
  background: var(--card);
  border-radius: 16px;
  padding: 12px 16px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
}

.avatar {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  flex-shrink: 0;
}

.avatar.edu {
  background: var(--card);
  border: 1px solid var(--border);
  color: var(--text);
}

.row-name {
  font-size: 16.5px;
  font-weight: 700;
  letter-spacing: -0.2px;
  line-height: 1.35;
}

.row-meta {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.4;
}

.dot {
  margin: 0 3px;
}

.wi-panel {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  padding: 22px 18px;
}

.wchip {
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 15px;
  letter-spacing: -0.1px;
  transform: translate(var(--jx), var(--jy)) rotate(var(--jr));
  animation: chip-drift var(--dur) ease-in-out var(--del) infinite alternate;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

/* 悬停：摆正 + 弹簧放大（与原站一致） */
.wchip:hover {
  animation: none;
  transform: translate(var(--jx), var(--jy)) rotate(0deg) scale(1.035);
  position: relative;
  z-index: 2;
}

/* 静止时的缓慢漂移 */
@keyframes chip-drift {
  from {
    transform: translate(var(--jx), var(--jy)) rotate(calc(var(--jr) - 0.45deg));
  }
  to {
    transform: translate(var(--jx), var(--jy)) rotate(calc(var(--jr) + 0.45deg));
  }
}

.wchip.solid {
  background: var(--chip-solid);
}

.wchip.outline {
  background: var(--card);
  border: 1px solid var(--border);
}
</style>

<!-- 滚动渐显：作用于本组件与子组件（宝丽来卡）的 data-reveal 元素 -->
<style>
[data-reveal] {
  transition: opacity 0.6s ease, transform 0.6s ease;
}

[data-reveal='pending'] {
  opacity: 0;
  transform: translateY(16px);
}

@media (prefers-reduced-motion: reduce) {
  [data-reveal='pending'] {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
