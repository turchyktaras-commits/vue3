<template>
  <div class="auth-wrap">
    <div class="auth-card">
      <div class="brand-bar">
        <div class="logo-icon">⏰</div>
        <span class="brand-name">WakeUp</span>
      </div>
      <div class="card">
        <h1 class="auth-title">Створити акаунт</h1>
        <p class="auth-subtitle">Приєднуйтесь до WakeUp — ніколи не проспите знову</p>

        <div v-if="error"   class="alert alert-error">{{ error }}</div>
        <div v-if="success" class="alert alert-success">{{ success }}</div>

        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label>Повне ім'я</label>
            <input type="text" v-model="form.name" placeholder="Тарас Турчик" required autocomplete="name" />
          </div>
          <div class="form-group">
            <label>Електронна пошта</label>
            <input type="email" v-model="form.email" placeholder="your@email.com" required autocomplete="email" />
          </div>
          <div class="form-group">
            <label>Стать</label>
            <div class="radio-group">
              <label class="radio-label"><input type="radio" v-model="form.gender" value="male" /> Чоловік</label>
              <label class="radio-label"><input type="radio" v-model="form.gender" value="female" /> Жінка</label>
              <label class="radio-label"><input type="radio" v-model="form.gender" value="other" /> Інше</label>
            </div>
          </div>
          <div class="form-group">
            <label>Дата народження</label>
            <input type="date" v-model="form.dob" required />
          </div>
          <div class="form-group">
            <label>Пароль</label>
            <input type="password" v-model="form.password" placeholder="Мінімум 6 символів" required autocomplete="new-password" />
          </div>
          <div class="form-group">
            <label>Підтвердіть пароль</label>
            <input type="password" v-model="form.password2" placeholder="Повторіть пароль" required />
          </div>
          <button type="submit" class="btn btn-primary btn-full" style="margin-top:.5rem;" :disabled="loading">
            {{ loading ? 'Реєстрація...' : 'Зареєструватися →' }}
          </button>
        </form>

        <hr class="divider" />
        <p style="text-align:center;font-size:.9rem;color:var(--text2);">
          Вже є акаунт? <router-link to="/login" class="link">Увійти</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth   = useAuthStore()

const form    = reactive({ name: '', email: '', gender: 'male', dob: '', password: '', password2: '' })
const error   = ref('')
const success = ref('')
const loading = ref(false)

async function handleSubmit() {
  error.value   = ''
  success.value = ''
  if (form.password !== form.password2) { error.value = 'Паролі не співпадають'; return }
  loading.value = true
  try {
    await auth.register({ name: form.name, email: form.email, gender: form.gender, dob: form.dob, password: form.password })
    success.value = 'Акаунт створено! Переходимо...'
    setTimeout(() => router.push('/'), 1200)
  } catch (e) {
    error.value = e.response?.data?.error || 'Помилка реєстрації'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-wrap { min-height: calc(100vh - 128px); display: flex; align-items: center; justify-content: center; padding: 2rem 1rem; }
.auth-card { width: 100%; max-width: 440px; }
.auth-title { font-size: 1.5rem; font-weight: 700; letter-spacing: -.03em; margin-bottom: .4rem; }
.auth-subtitle { color: var(--text2); font-size: .9rem; margin-bottom: 2rem; }
.brand-bar { display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 2rem; }
.brand-bar .logo-icon { width: 44px; height: 44px; font-size: 22px; background: var(--accent); border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.brand-name { font-size: 1.5rem; font-weight: 700; letter-spacing: -.03em; }
</style>
