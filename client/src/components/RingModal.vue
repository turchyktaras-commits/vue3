<template>
  <div class="ring-overlay" :class="{ show: visible }">
    <div class="ring-modal">
      <div class="ring-icon">🔔</div>
      <div class="ring-time">{{ alarm?.time }}</div>
      <div class="ring-name">{{ alarm?.name }}</div>
      <button class="btn btn-primary btn-full" style="margin-bottom:10px;" @click="emit('dismiss')">Вимкнути</button>
      <button class="btn btn-secondary btn-full" @click="emit('snooze')">Відкласти на 5 хв</button>
    </div>
  </div>
</template>

<script setup>
defineProps({ visible: Boolean, alarm: Object })
const emit = defineEmits(['dismiss', 'snooze'])
</script>

<style scoped>
.ring-overlay { display:none; position:fixed; inset:0; background:rgba(0,0,0,.8); z-index:999; align-items:center; justify-content:center; backdrop-filter:blur(4px); }
.ring-overlay.show { display:flex; }
.ring-modal { background:var(--card); border:1px solid var(--border); border-radius:var(--radius); padding:2.5rem; text-align:center; max-width:360px; width:90%; animation:pop-in .3s cubic-bezier(.34,1.56,.64,1); }
@keyframes pop-in { from{transform:scale(.8);opacity:0} to{transform:scale(1);opacity:1} }
.ring-icon { font-size:3.5rem; animation:shake .5s infinite; margin-bottom:1rem; }
@keyframes shake { 0%,100%{transform:rotate(0)} 25%{transform:rotate(-15deg)} 75%{transform:rotate(15deg)} }
.ring-time { font-family:'Space Mono',monospace; font-size:3rem; font-weight:700; color:var(--warning); margin-bottom:.5rem; }
.ring-name { color:var(--text2); margin-bottom:1.75rem; font-size:1rem; }
</style>
