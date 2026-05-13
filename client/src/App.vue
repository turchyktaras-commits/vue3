<template>
  <div>
    <AppHeader v-if="showHeader" />
    <MobileNav v-if="showHeader" />
    <main class="main-content">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from './stores/auth'
import AppHeader from './components/AppHeader.vue'
import MobileNav from './components/MobileNav.vue'
import AppFooter from './components/AppFooter.vue'

const route = useRoute()
const auth  = useAuthStore()

const showHeader = computed(() => true)

onMounted(async () => {
  await auth.fetchMe()
})
</script>

<style>
.main-content {
  flex: 1;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  padding: 2.5rem 2rem;
}
body { display: flex; flex-direction: column; min-height: 100vh; }
</style>
