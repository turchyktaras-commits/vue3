<template>
  <div class="mobile-nav" :class="{ open: isOpen }">
    <template v-if="isAuthenticated">
      <router-link to="/" @click="close">Будильники</router-link>
      <router-link to="/profile" @click="close">Профіль</router-link>
      <router-link to="/about" @click="close">Про додаток</router-link>
      <a href="#" @click.prevent="handleLogout">Вийти</a>
    </template>
    <template v-else>
      <router-link to="/register" @click="close">Реєстрація</router-link>
      <router-link to="/login" @click="close">Увійти</router-link>
      <router-link to="/about" @click="close">Про додаток</router-link>
    </template>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth   = useAuthStore()
const isOpen = ref(false)

const isAuthenticated = computed(() => auth.isAuthenticated())

function close() { isOpen.value = false }

function handleLogout() {
  auth.logout()
  router.push('/login')
  close()
}

// expose toggle for AppHeader
defineExpose({ toggle: () => { isOpen.value = !isOpen.value } })
</script>
