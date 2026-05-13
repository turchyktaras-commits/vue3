<template>
  <div>
    <AlarmClock @tick="onTick" />
    <AlarmForm />
    <AlarmList />
    <RingModal
      :visible="ringVisible"
      :alarm="ringingAlarm"
      @dismiss="handleDismiss"
      @snooze="handleSnooze"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAlarmsStore } from '../stores/alarms'
import AlarmClock from '../components/AlarmClock.vue'
import AlarmForm  from '../components/AlarmForm.vue'
import AlarmList  from '../components/AlarmList.vue'
import RingModal  from '../components/RingModal.vue'

const alarmsStore = useAlarmsStore()

const ringVisible  = ref(false)
const ringingAlarm = ref(null)
const snoozeTarget = ref(null)

onMounted(() => alarmsStore.fetchAll())

function onTick({ now, hh, mm, ss }) {
  if (ss !== '00') return
  const hhmm   = `${hh}:${mm}`
  const dayIdx = now.getDay()

  // Check snooze
  if (snoozeTarget.value && snoozeTarget.value.hh === hh && snoozeTarget.value.mm === mm) {
    const alarm = alarmsStore.alarms.find(a => a.id === snoozeTarget.value.alarmId)
    if (alarm) ring(alarm)
    snoozeTarget.value = null
    return
  }

  alarmsStore.alarms.forEach(alarm => {
    if (alarm.enabled && alarm.time === hhmm && alarm.days.includes(dayIdx)) {
      ring(alarm)
    }
  })
}

function ring(alarm) {
  ringingAlarm.value = alarm
  ringVisible.value  = true
  if (Notification.permission === 'granted') {
    new Notification(`⏰ WakeUp: ${alarm.name}`, { body: `Час: ${alarm.time}` })
  }
}

function handleDismiss() {
  ringVisible.value  = false
  ringingAlarm.value = null
  snoozeTarget.value = null
}

function handleSnooze() {
  ringVisible.value = false
  const snoozed = new Date(Date.now() + 5 * 60 * 1000)
  const hh = String(snoozed.getHours()).padStart(2, '0')
  const mm = String(snoozed.getMinutes()).padStart(2, '0')
  if (ringingAlarm.value) {
    snoozeTarget.value = { hh, mm, alarmId: ringingAlarm.value.id }
  }
  ringingAlarm.value = null
}
</script>
