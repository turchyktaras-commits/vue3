<template>
  <div class="auth-wrap">
    <div class="auth-card">
      <div class="brand-bar">
        <div class="logo-icon">⏰</div>
        <span class="brand-name">WakeUp</span>
      </div>
      <div class="card">
        <h1 class="auth-title">З поверненням!</h1>
        <p class="auth-subtitle">Увійдіть, щоб керувати своїми будильниками</p>

        <div v-if="error" class="alert alert-error">{{ error }}</div>

        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label>Електронна пошта</label>
            <input type="email" v-model="form.email" placeholder="your@email.com" required autocomplete="email" />
          </div>
          <div class="form-group">
            <label>Пароль</label>
            <div class="password-wrap">
              <input :type="showPw ? 'text' : 'password'" v-model="form.password" placeholder="Ваш пароль" required autocomplete="current-password" />
              <button type="button" class="toggle-pw" @click="showPw = !showPw">{{ showPw ? '🙈' : '👁' }}</button>
            </div>
          </div>
          <div class="remember-row">
            <label class="remember-label"><input type="checkbox" checked /> Запам'ятати мене</label>
            <a href="#" class="link">Забули пароль?</a>
          </div>
          <button type="submit" class="btn btn-primary btn-full" :disabled="loading">
            {{ loading ? 'Вхід...' : 'Увійти →' }}
          </button>
        </form>

        <hr class="divider" />
        <p style="text-align:center;font-size:.9rem;color:var(--text2);">
          Немає акаунту? <router-link to="/register" class="link">Зареєструватися</router-link>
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

const form    = reactive({ email: '', password: '' })
const error   = ref('')
const loading = ref(false)
const showPw  = ref(false)

async function handleSubmit() {
  error.value   = ''
  loading.value = true
  try {
    await auth.login({ email: form.email, password: form.password })
    router.push('/')
  } catch (e) {
    error.value = e.response?.data?.error || 'Помилка входу'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-wrap { min-height: calc(100vh - 128px); display: flex; align-items: center; justify-content: center; padding: 2rem 1rem; }
.auth-card { width: 100%; max-width: 420px; }
.auth-title { font-size: 1.5rem; font-weight: 700; letter-spacing: -.03em; margin-bottom: .4rem; }
.auth-subtitle { color: var(--text2); font-size: .9rem; margin-bottom: 2rem; }
.brand-bar { display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 2rem; }
.brand-bar .logo-icon { width: 44px; height: 44px; font-size: 22px; background: var(--accent); border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.brand-name { font-size: 1.5rem; font-weight: 700; letter-spacing: -.03em; }
.password-wrap { position: relative; }
.password-wrap input { padding-right: 44px; }
.toggle-pw { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: var(--text3); font-size: 18px; line-height: 1; padding: 0; }
.remember-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
.remember-label { display: flex; align-items: center; gap: 8px; font-size: .9rem; color: var(--text2); cursor: pointer; }
</style>
