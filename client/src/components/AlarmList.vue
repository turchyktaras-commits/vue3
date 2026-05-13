<template>
  <div>
    <div class="alarms-header">
      <h2>Мої будильники</h2>
      <span class="alarm-count">{{ countLabel }}</span>
    </div>

    <div v-if="loading" style="text-align:center;padding:2rem;color:var(--text3);">Завантаження...</div>

    <div v-else-if="!alarms.length" class="empty-state">
      <div class="empty-icon">⏰</div>
      <div class="empty-text">Будильників ще немає<br>Додайте перший вище</div>
    </div>

    <div v-else class="alarm-list">
      <AlarmItem
        v-for="alarm in alarms"
        :key="alarm.id"
        :alarm="alarm"
        @toggle="handleToggle"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAlarmsStore } from '../stores/alarms'
import AlarmItem from './AlarmItem.vue'

const alarmsStore = useAlarmsStore()
const alarms  = computed(() => alarmsStore.sorted)
const loading = computed(() => alarmsStore.loading)

const countLabel = computed(() => {
  const n = alarms.value.length
  const word = n === 1 ? 'будильник' : n < 5 ? 'будильники' : 'будильників'
  return `${n} ${word}`
})

async function handleToggle(id) {
  await alarmsStore.toggleAlarm(id)
}
async function handleDelete(id) {
  await alarmsStore.removeAlarm(id)
}
</script>

<style scoped>
.alarms-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
.alarms-header h2 { font-size: 1rem; font-weight: 600; }
.alarm-count { font-size: .8rem; color: var(--text3); }
.alarm-list { display: flex; flex-direction: column; gap: 10px; }
.empty-state { text-align: center; padding: 3rem 1rem; color: var(--text3); }
.empty-icon { font-size: 3rem; margin-bottom: 1rem; opacity: .5; }
.empty-text { font-size: .95rem; }
</style>
