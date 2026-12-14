<template>
  <nuxt-link to="/">
    <figure class="pt-2 md:pt-6" :style="{ width: width, height: height }">
      <img src="~/assets/images/logo_miraz.png" alt="" />
    </figure>
  </nuxt-link>
</template>

<script setup>
defineProps({
  width: {
    type: String,
    default: "150px",
  },
  height: {
    type: String,
    default: "150px",
  },
});
</script>
<style scoped>
@media (max-width: 767px) {
  .jb-header-mobile-logo :deep(figure) {
    padding-top: 17px;
  }
}
</style>
