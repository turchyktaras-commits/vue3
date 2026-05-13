<template>
  <div class="alarm-item" :class="{ inactive: !alarm.enabled }">
    <div class="alarm-time-big">{{ alarm.time }}</div>
    <div class="alarm-details">
      <div class="alarm-name">{{ alarm.name }}</div>
      <div class="alarm-days">{{ daysLabel }}</div>
    </div>
    <div
      class="alarm-toggle"
      :class="{ on: alarm.enabled }"
      :title="alarm.enabled ? 'Вимкнути' : 'Увімкнути'"
      @click="emit('toggle', alarm.id)"
    />
    <button class="alarm-del" title="Видалити" @click="emit('delete', alarm.id)">✕</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ alarm: Object })
const emit  = defineEmits(['toggle', 'delete'])

const DAY_NAMES = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']

const daysLabel = computed(() => {
  const d = props.alarm.days
  if (!d || !d.length) return 'Одноразово'
  if (d.length === 7) return 'Щодня'
  const sorted = [...d].sort((a, b) => a - b)
  if (JSON.stringify(sorted) === JSON.stringify([1,2,3,4,5])) return 'Будні'
  if (JSON.stringify(sorted) === JSON.stringify([0,6])) return 'Вихідні'
  return sorted.map(n => DAY_NAMES[n]).join(', ')
})
</script>

<style scoped>
.alarm-item {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: border-color .2s;
}
.alarm-item:hover { border-color: rgba(108,99,255,.4); }
.alarm-item.inactive { opacity: .5; }
.alarm-time-big { font-family: 'Space Mono', monospace; font-size: 1.5rem; font-weight: 700; min-width: 80px; letter-spacing: -.02em; }
.alarm-details { flex: 1; }
.alarm-name { font-weight: 600; font-size: .95rem; margin-bottom: 3px; }
.alarm-days { font-size: .8rem; color: var(--text3); }
.alarm-toggle { width: 44px; height: 24px; border-radius: 12px; background: var(--bg3); border: 1px solid var(--border); cursor: pointer; position: relative; transition: background .2s; flex-shrink: 0; }
.alarm-toggle.on { background: var(--accent); border-color: var(--accent); }
.alarm-toggle::after { content: ''; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: transform .2s; }
.alarm-toggle.on::after { transform: translateX(20px); }
.alarm-del { background: none; border: none; color: var(--text3); cursor: pointer; font-size: 1.1rem; padding: 4px; border-radius: 6px; transition: color .2s; flex-shrink: 0; }
.alarm-del:hover { color: var(--danger); background: rgba(248,113,113,.1); }
</style>
