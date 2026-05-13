import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authApi } from '../api'

export const useAuthStore = defineStore('auth', () => {
  const user  = ref(null)
  const token = ref(localStorage.getItem('wakeup_token') || null)
  const loading = ref(false)

  async function fetchMe() {
    if (!token.value) return
    try {
      const { data } = await authApi.me()
      user.value = data.user
    } catch {
      logout()
    }
  }

  async function login(credentials) {
    const { data } = await authApi.login(credentials)
    token.value = data.token
    user.value  = data.user
    localStorage.setItem('wakeup_token', data.token)
  }

  async function register(payload) {
    const { data } = await authApi.register(payload)
    token.value = data.token
    user.value  = data.user
    localStorage.setItem('wakeup_token', data.token)
  }

  async function updateProfile(payload) {
    const { data } = await authApi.update(payload)
    user.value = data.user
    return data.user
  }

  async function deleteAccount() {
    await authApi.delete()
    logout()
  }

  function logout() {
    token.value = null
    user.value  = null
    localStorage.removeItem('wakeup_token')
  }

  const isAuthenticated = () => !!token.value

  return { user, token, loading, fetchMe, login, register, updateProfile, deleteAccount, logout, isAuthenticated }
})
