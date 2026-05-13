<template>
  <div class="add-card">
    <h2>➕ Новий будильник</h2>
    <div class="add-form-row">
      <div class="form-group" style="margin:0;">
        <label>Час</label>
        <input type="time" v-model="form.time" />
      </div>
      <div class="form-group" style="margin:0;">
        <label>Назва (необов'язково)</label>
        <input type="text" v-model="form.name" placeholder="Прокидання, Робота..." />
      </div>
      <button class="btn btn-primary" @click="handleAdd" :disabled="loading">
        {{ loading ? '...' : 'Додати' }}
      </button>
    </div>
    <div>
      <label style="display:block;margin-top:1rem;margin-bottom:6px;font-size:.85rem;color:var(--text2);">Повторення</label>
      <div class="days-row">
        <button
          v-for="day in days"
          :key="day.d"
          class="day-btn"
          :class="{ active: selectedDays.includes(day.d) }"
          @click="toggleDay(day.d)"
        >{{ day.label }}</button>
      </div>
    </div>
    <p v-if="error" style="color:var(--danger);font-size:.85rem;margin-top:.5rem;">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAlarmsStore } from '../stores/alarms'

const alarmsStore = useAlarmsStore()

const days = [
  { d: 1, label: 'Пн' }, { d: 2, label: 'Вт' }, { d: 3, label: 'Ср' },
  { d: 4, label: 'Чт' }, { d: 5, label: 'Пт' }, { d: 6, label: 'Сб' }, { d: 0, label: 'Нд' }
]

const form = reactive({ time: '07:00', name: '' })
const selectedDays = ref([1, 2, 3, 4, 5])
const loading = ref(false)
const error   = ref('')

function toggleDay(d) {
  const idx = selectedDays.value.indexOf(d)
  if (idx === -1) selectedDays.value.push(d)
  else selectedDays.value.splice(idx, 1)
}

async function handleAdd() {
  error.value = ''
  if (!form.time) { error.value = 'Вкажіть час будильника'; return }
  loading.value = true
  try {
    await alarmsStore.addAlarm({
      time: form.time,
      name: form.name,
      days: selectedDays.value
    })
    form.name = ''
    if (Notification.permission === 'default') Notification.requestPermission()
  } catch (e) {
    error.value = e.response?.data?.error || 'Помилка'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.add-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  margin-bottom: 2rem;
}
.add-card h2 { font-size: 1rem; font-weight: 600; margin-bottom: 1.25rem; }
.add-form-row {
  display: grid;
  grid-template-columns: 1fr 2fr auto;
  gap: 12px;
  align-items: end;
}
.days-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 1rem; }
.day-btn {
  width: 36px; height: 36px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--bg3);
  color: var(--text2);
  font-size: .75rem; font-weight: 600;
  cursor: pointer;
  transition: all .2s;
  display: flex; align-items: center; justify-content: center;
}
.day-btn.active { background: var(--accent); border-color: var(--accent); color: #fff; }
.day-btn:hover:not(.active) { border-color: var(--accent); color: var(--text); }
@media (max-width: 640px) {
  .add-form-row { grid-template-columns: 1fr 1fr; }
  .add-form-row .btn { grid-column: 1 / -1; }
}
@media (max-width: 480px) { .add-form-row { grid-template-columns: 1fr; } }
</style>
