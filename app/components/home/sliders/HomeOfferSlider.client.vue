<!-- app/components/home/sliders/HomeOfferSlider.client.vue -->
<template>
  <div class="relative w-full h-full mb-4 newProductHome">
    <!-- هدر: فقط دکمه‌های ناوبری (در حالت externalNav مخفی می‌شود) -->
    <div v-if="!externalNav" class="flex items-center gap-2 justify-end mb-4">
      <div class="hero-nav flex gap-1.5">
        <div :class="[`${navPrefix}-prev`, 'custom-nav-btn']">
          <img src="/icons/arrow.svg" alt="قبلی" />
        </div>
        <div :class="[`${navPrefix}-next`, 'custom-nav-btn']">
          <img src="/icons/arrow.svg" class="rotate-180" alt="بعدی" />
        </div>
      </div>
    </div>

    <Swiper
      dir="rtl"
      :modules="[Navigation, Pagination]"
      :slides-per-view="1.2"
      :space-between="12"
      :breakpoints="{
        480: { slidesPerView: 1.2, spaceBetween: 16 },
        640: { slidesPerView: 2.2, spaceBetween: 20 },
        768: { slidesPerView: 2.4, spaceBetween: 24 },
        1024: { slidesPerView: 3.2, spaceBetween: 28 },
        1280: { slidesPerView: 4.2, spaceBetween: 32 },
      }"
      :navigation="navigation"
      class="hero-swiper"
    >
      <SwiperSlide v-for="item in products" :key="item.id">
        <SharedProductCard :product="item" />
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const props = defineProps({
  products: {
    type: Array,
    default: () => [],
  },
  /* پیشوند کلاس‌های ناوبری؛ پیش‌فرض همان hero-prev / hero-next قبلی */
  navPrefix: {
    type: String,
    default: "hero",
  },
  /* اگر true باشد، ردیف ناوبری داخلی رندر نمی‌شود و دکمه‌ها در والد قرار می‌گیرند */
  externalNav: {
    type: Boolean,
    default: false,
  },
});

const navigation = computed(() => ({
  nextEl: `.${props.navPrefix}-next`,
  prevEl: `.${props.navPrefix}-prev`,
}));
</script>

<style scoped>
/* دکمه‌های ناوبری مینیمال */
.newProductHome .custom-nav-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: transparent;
  border: 1px solid var(--border-light, #dcdfd7);
  box-shadow: none;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.newProductHome .custom-nav-btn:hover:not(.swiper-button-disabled) {
  background: var(--bg-primary, #f4f6f0);
  border-color: var(--bg-secondary, #060129);
}

.newProductHome .custom-nav-btn img {
  width: 14px;
  height: 14px;
  filter: brightness(0) saturate(100%) invert(5%) sepia(55%) saturate(2365%)
    hue-rotate(230deg) brightness(48%) contrast(117%);
}

.newProductHome .custom-nav-btn.swiper-button-disabled {
  background: transparent;
  border-color: var(--border-light, #dcdfd7);
  box-shadow: none;
  opacity: 0.45;
  cursor: not-allowed;
}

.newProductHome .custom-nav-btn.swiper-button-disabled img {
  opacity: 0.55;
}
</style>
