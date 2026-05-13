<template>
  <div class="clock-card">
    <div class="clock-time">
      <span id="clockHM">{{ hm }}</span>
      <span class="clock-seconds">{{ ss }}</span>
    </div>
    <div class="clock-date">{{ dateStr }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const hm      = ref('00:00')
const ss      = ref('00')
const dateStr = ref('')

const MONTHS   = ['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня']
const WEEKDAYS = ['Неділя','Понеділок','Вівторок','Середа','Четвер','П\'ятниця','Субота']

const emit = defineEmits(['tick'])

let interval = null

function tick() {
  const now = new Date()
  const h = String(now.getHours()).padStart(2, '0')
  const m = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  hm.value = `${h}:${m}`
  ss.value = s
  dateStr.value = `${WEEKDAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`
  emit('tick', { now, hh: h, mm: m, ss: s })
}

onMounted(() => { tick(); interval = setInterval(tick, 1000) })
onUnmounted(() => clearInterval(interval))
</script>

<style scoped>
.clock-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 2rem;
  text-align: center;
  margin-bottom: 2rem;
  position: relative;
  overflow: hidden;
}
.clock-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at top, rgba(108,99,255,.1) 0%, transparent 60%);
  pointer-events: none;
}
.clock-time {
  font-family: 'Space Mono', monospace;
  font-size: clamp(3rem, 10vw, 5.5rem);
  font-weight: 700;
  letter-spacing: -.02em;
  line-height: 1;
  margin-bottom: .5rem;
}
.clock-seconds {
  font-size: .5em;
  color: var(--accent2);
  vertical-align: super;
  margin-left: 4px;
  font-weight: 400;
}
.clock-date { color: var(--text2); font-size: .95rem; }
</style>
