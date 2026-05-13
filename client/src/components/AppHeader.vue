<template>
  <header>
    <div class="header-inner">
      <router-link to="/" class="logo">
        <div class="logo-icon">⏰</div>WakeUp
      </router-link>

      <nav v-if="isAuthenticated">
        <router-link to="/" :class="{ active: route.path === '/' }">Будильники</router-link>
        <router-link to="/profile" :class="{ active: route.path === '/profile' }">Профіль</router-link>
        <router-link to="/about" :class="{ active: route.path === '/about' }">Про додаток</router-link>
        <button class="btn btn-secondary btn-sm" style="margin-left:4px;" @click="handleLogout">Вийти</button>
      </nav>

      <nav v-else>
        <router-link to="/register" :class="{ active: route.path === '/register' }">Реєстрація</router-link>
        <router-link to="/login" :class="{ active: route.path === '/login' }">Увійти</router-link>
        <router-link to="/about" :class="{ active: route.path === '/about' }">Про додаток</router-link>
      </nav>

      <button class="hamburger" @click="emit('toggleMenu')">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const emit   = defineEmits(['toggleMenu'])
const route  = useRoute()
const router = useRouter()
const auth   = useAuthStore()

const isAuthenticated = computed(() => auth.isAuthenticated())

function handleLogout() {
  auth.logout()
  router.push('/login')
}
</script>
