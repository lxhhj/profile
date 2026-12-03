<script setup>
// About 页顶部：倾斜宝丽来卡片扇形排列 + 轻浮动动画（移植自 vue-portfolio）
const props = defineProps({
  items: { type: Array, required: true }, // [{ emoji, label, gradient }]
})

const rotations = [-10, -6, -2, 3, 7, 11]

// v-reveal: fade-in-on-scroll（局部指令，驱动 data-reveal 状态）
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
</script>

<template>
  <div class="strip" v-reveal>
    <figure
      v-for="(item, i) in props.items.slice(0, 6)"
      :key="item.title || item.label"
      class="polaroid"
      :style="{ '--r': rotations[i % rotations.length] + 'deg', '--d': i * 0.45 + 's' }"
    >
      <div class="cover" :style="{ background: item.gradient }">
        <span class="emoji">{{ item.emoji }}</span>
      </div>
      <figcaption>{{ item.title || item.label }}</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.strip {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 0 16px;
}

.polaroid {
  margin: 0;
  background: var(--card);
  border: 1px solid var(--border-soft);
  padding: 8px 8px 10px;
  border-radius: 12px;
  box-shadow: var(--shadow-float);
  transform: rotate(var(--r));
  animation: bob 4s ease-in-out infinite alternate;
  animation-delay: var(--d);
  flex-shrink: 0;
}

/* 悬停：朝卡片自身倾斜方向抖动一下 */
.polaroid:hover {
  animation: wobble 0.55s ease-in-out;
}

@keyframes wobble {
  0% {
    transform: rotate(var(--r));
  }
  30% {
    transform: rotate(calc(var(--r) + 5deg)) scale(1.04);
  }
  60% {
    transform: rotate(calc(var(--r) - 3deg)) scale(1.02);
  }
  100% {
    transform: rotate(var(--r)) scale(1);
  }
}

.cover {
  width: 124px;
  height: 156px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.emoji {
  font-size: 42px;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.25));
}

figcaption {
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  color: var(--text);
  letter-spacing: -0.1px;
}

@keyframes bob {
  from {
    translate: 0 -5px;
  }
  to {
    translate: 0 6px;
  }
}

@media (max-width: 640px) {
  .strip {
    gap: 10px;
  }
  .polaroid:nth-child(n + 5) {
    display: none;
  }
  .cover {
    width: 96px;
    height: 124px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .polaroid {
    animation: none;
  }
}
</style>
