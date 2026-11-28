<script setup>
import AppHeader from './components/AppHeader.vue'
import CookieBanner from './components/CookieBanner.vue'
</script>

<template>
  <AppHeader />
  <main><RouterView /></main>
  <CookieBanner />
</template>
