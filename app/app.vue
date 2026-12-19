<template>
  <NuxtLayout>
    <NuxtPage :key="route.fullPath" />
  </NuxtLayout>

  <!-- پاپ‌آپ خوش‌آمدگویی سراسری -->
  <AboutWelcomeModal />
</template>

<script setup>
const route = useRoute();
</script>