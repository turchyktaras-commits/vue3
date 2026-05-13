<template>
  <div>
    <div class="page-header">
      <h1>Мій профіль</h1>
      <p>Ваші персональні дані та налаштування акаунту</p>
    </div>

    <div class="card" style="margin-bottom:1.5rem;">
      <div class="profile-top">
        <div class="avatar">{{ avatarLetter }}</div>
        <div>
          <div class="profile-name">{{ user?.name }}</div>
          <div class="profile-email">{{ user?.email }}</div>
          <div class="profile-joined">Зареєстровано: <span>{{ user?.createdAt }}</span></div>
        </div>
        <div style="margin-left:auto;">
          <div class="status-row">
            <span class="status-dot"></span>
            <span class="badge badge-active">Активний</span>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card"><div class="stat-num">{{ totalCount }}</div><div class="stat-label">Будильників</div></div>
        <div class="stat-card"><div class="stat-num">{{ activeCount }}</div><div class="stat-label">Активних</div></div>
        <div class="stat-card"><div class="stat-num">✓</div><div class="stat-label">Акаунт</div></div>
      </div>
    </div>

    <div class="card" style="margin-bottom:1.5rem;">
      <p class="section-title">Особисті дані</p>
      <table class="profile-table">
        <tr><td>Повне ім'я</td><td>{{ user?.name }}</td></tr>
        <tr><td>Електронна пошта</td><td>{{ user?.email }}</td></tr>
        <tr><td>Стать</td><td>{{ formatGender(user?.gender) }}</td></tr>
        <tr><td>Дата народження</td><td>{{ formatDate(user?.dob) }}</td></tr>
        <tr><td>Вік</td><td>{{ calcAge(user?.dob) }} років</td></tr>
        <tr><td>Дата реєстрації</td><td>{{ user?.createdAt }}</td></tr>
      </table>
    </div>

    <div class="card" style="margin-bottom:1.5rem;">
      <p class="section-title">Налаштування</p>
      <table class="profile-table">
        <tr><td>Мова інтерфейсу</td><td>Українська</td></tr>
        <tr><td>Часовий пояс</td><td>Europe/Kyiv (UTC+3)</td></tr>
        <tr><td>Формат часу</td><td>24-годинний</td></tr>
        <tr><td>Сповіщення</td><td><span class="badge badge-active">Увімкнено</span></td></tr>
      </table>
      <div class="edit-btn-row">
        <button class="btn btn-primary" @click="openModal">✏️ Редагувати профіль</button>
      </div>
    </div>

    <div class="card" style="border-color:rgba(248,113,113,.3);">
      <p class="section-title" style="color:var(--danger);">Небезпечна зона</p>
      <p style="font-size:.9rem;color:var(--text2);margin-bottom:1rem;">Видалення акаунту незворотнє. Всі будильники будуть втрачені.</p>
      <button class="btn btn-danger btn-sm" @click="handleDelete">Видалити акаунт</button>
    </div>

    <!-- Edit Modal -->
    <div class="edit-overlay" :class="{ show: modalOpen }" @click.self="closeModal">
      <div class="edit-modal">
        <div class="modal-header">
          <span class="modal-title">✏️ Редагувати профіль</span>
          <button class="modal-close" @click="closeModal">✕</button>
        </div>
        <div v-if="editError" class="alert alert-error">{{ editError }}</div>
        <form @submit.prevent="handleSave">
          <div class="form-group">
            <label>Повне ім'я</label>
            <input type="text" v-model="editForm.name" required />
          </div>
          <div class="form-group">
            <label>Електронна пошта</label>
            <input type="email" v-model="editForm.email" required />
          </div>
          <div class="form-group">
            <label>Стать</label>
            <div class="radio-group">
              <label class="radio-label"><input type="radio" v-model="editForm.gender" value="male" /> Чоловік</label>
              <label class="radio-label"><input type="radio" v-model="editForm.gender" value="female" /> Жінка</label>
              <label class="radio-label"><input type="radio" v-model="editForm.gender" value="other" /> Інше</label>
            </div>
          </div>
          <div class="form-group">
            <label>Дата народження</label>
            <input type="date" v-model="editForm.dob" required />
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeModal">Скасувати</button>
            <button type="submit" class="btn btn-primary" :disabled="saving">
              {{ saving ? 'Збереження...' : 'Зберегти зміни' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Toast -->
    <div class="toast" :class="{ show: toastVisible }">{{ toastMsg }}</div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useAlarmsStore } from '../stores/alarms'

const router      = useRouter()
const auth        = useAuthStore()
const alarmsStore = useAlarmsStore()

const user        = computed(() => auth.user)
const totalCount  = computed(() => alarmsStore.totalCount)
const activeCount = computed(() => alarmsStore.activeCount)
const avatarLetter = computed(() => user.value?.name?.charAt(0).toUpperCase() || '?')

const modalOpen = ref(false)
const editError = ref('')
const saving    = ref(false)
const toastVisible = ref(false)
const toastMsg  = ref('')

const editForm = reactive({ name: '', email: '', gender: 'male', dob: '' })

onMounted(() => alarmsStore.fetchAll())

function openModal() {
  editForm.name   = user.value.name
  editForm.email  = user.value.email
  editForm.gender = user.value.gender
  editForm.dob    = user.value.dob
  editError.value = ''
  modalOpen.value = true
}
function closeModal() { modalOpen.value = false }

async function handleSave() {
  editError.value = ''
  saving.value = true
  try {
    await auth.updateProfile({ ...editForm })
    closeModal()
    showToast('Профіль збережено ✓')
  } catch (e) {
    editError.value = e.response?.data?.error || 'Помилка збереження'
  } finally {
    saving.value = false
  }
}

async function handleDelete() {
  if (!confirm('Видалити акаунт? Цю дію не можна скасувати.')) return
  await auth.deleteAccount()
  router.push('/login')
}

function showToast(msg) {
  toastMsg.value     = msg
  toastVisible.value = true
  setTimeout(() => { toastVisible.value = false }, 2500)
}

const MONTHS = ['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня']
function formatGender(g) { return { male:'Чоловік', female:'Жінка', other:'Інше' }[g] || g }
function formatDate(dob) {
  if (!dob) return '—'
  const [y,m,d] = dob.split('-')
  return `${parseInt(d)} ${MONTHS[parseInt(m)-1]} ${y}`
}
function calcAge(dob) {
  if (!dob) return '—'
  const birth = new Date(dob), now = new Date()
  let age = now.getFullYear() - birth.getFullYear()
  const md = now.getMonth() - birth.getMonth()
  if (md < 0 || (md === 0 && now.getDate() < birth.getDate())) age--
  return age
}
</script>

<style scoped>
.profile-top { display:flex; align-items:center; gap:1.5rem; margin-bottom:2rem; flex-wrap:wrap; }
.avatar { width:80px; height:80px; border-radius:50%; background:linear-gradient(135deg,var(--accent),#a78bfa); display:flex; align-items:center; justify-content:center; font-size:2rem; font-weight:700; color:#fff; flex-shrink:0; }
.profile-name { font-size:1.5rem; font-weight:700; letter-spacing:-.02em; }
.profile-email { color:var(--text2); font-size:.9rem; margin-top:4px; }
.profile-joined { color:var(--text3); font-size:.8rem; margin-top:2px; }
.stats-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; margin-bottom:2rem; }
.stat-card { background:var(--card2); border:1px solid var(--border); border-radius:var(--radius-sm); padding:1rem; text-align:center; }
.stat-num { font-size:2rem; font-weight:700; font-family:'Space Mono',monospace; color:var(--accent2); }
.stat-label { font-size:.8rem; color:var(--text3); margin-top:4px; }
.section-title { font-size:.8rem; font-weight:600; color:var(--text2); text-transform:uppercase; letter-spacing:.08em; margin-bottom:.75rem; }
.status-row { display:flex; align-items:center; gap:8px; }
.status-dot { width:8px; height:8px; border-radius:50%; background:var(--success); box-shadow:0 0 6px var(--success); }
.edit-btn-row { display:flex; justify-content:flex-end; gap:.75rem; margin-top:1.5rem; }
.edit-overlay { display:none; position:fixed; inset:0; background:rgba(0,0,0,.75); z-index:999; align-items:center; justify-content:center; backdrop-filter:blur(4px); padding:1rem; }
.edit-overlay.show { display:flex; }
.edit-modal { background:var(--card); border:1px solid var(--border); border-radius:var(--radius); padding:2rem; width:100%; max-width:460px; animation:pop-in .25s cubic-bezier(.34,1.56,.64,1); }
@keyframes pop-in { from{transform:scale(.9);opacity:0} to{transform:scale(1);opacity:1} }
.modal-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:1.5rem; }
.modal-title { font-size:1.1rem; font-weight:700; }
.modal-close { background:none; border:none; color:var(--text3); font-size:1.25rem; cursor:pointer; padding:4px; border-radius:6px; line-height:1; }
.modal-close:hover { color:var(--text); background:var(--bg3); }
.modal-footer { display:flex; gap:.75rem; justify-content:flex-end; margin-top:1.5rem; }
.toast { position:fixed; bottom:2rem; left:50%; transform:translateX(-50%); background:var(--success); color:#fff; padding:10px 24px; border-radius:8px; font-size:.9rem; font-weight:600; z-index:9999; opacity:0; transition:opacity .3s; white-space:nowrap; pointer-events:none; }
.toast.show { opacity:1; }
@media(max-width:600px){ .stats-grid{gap:.5rem;} .stat-num{font-size:1.5rem;} }
</style>
