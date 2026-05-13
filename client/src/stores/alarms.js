import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { alarmsApi } from '../api'

export const useAlarmsStore = defineStore('alarms', () => {
  const alarms  = ref([])
  const loading = ref(false)

  const sorted = computed(() =>
    [...alarms.value].sort((a, b) => a.time.localeCompare(b.time))
  )
  const totalCount  = computed(() => alarms.value.length)
  const activeCount = computed(() => alarms.value.filter(a => a.enabled).length)

  async function fetchAll() {
    loading.value = true
    try {
      const { data } = await alarmsApi.getAll()
      alarms.value = data.alarms
    } finally {
      loading.value = false
    }
  }

  async function addAlarm(payload) {
    const { data } = await alarmsApi.create(payload)
    alarms.value.push(data.alarm)
    return data.alarm
  }

  async function toggleAlarm(id) {
    const { data } = await alarmsApi.toggle(id)
    const idx = alarms.value.findIndex(a => a.id === id)
    if (idx !== -1) alarms.value[idx] = data.alarm
  }

  async function removeAlarm(id) {
    await alarmsApi.remove(id)
    alarms.value = alarms.value.filter(a => a.id !== id)
  }

  return { alarms, sorted, loading, totalCount, activeCount, fetchAll, addAlarm, toggleAlarm, removeAlarm }
})
