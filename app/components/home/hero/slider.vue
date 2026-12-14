<template>
  <div
    class="w-full h-[420px] md:h-[450px] overflow-hidden rounded-3xl jb-shadow"
  >
    <Swiper
      :modules="[Autoplay, Pagination, Navigation]"
      :slides-per-view="1"
      :loop="false"
      :autoplay="{ delay: 3500, disableOnInteraction: false }"
      :pagination="true"
      :navigation="{
        nextEl: '.hero-next',
        prevEl: '.hero-prev',
      }"
      class="hero-swiper"
      dir="rtl"
    >
      <SwiperSlide
        v-for="slide in slides"
        :key="slide.id"
        class="w-full h-full"
      >
        <nuxt-link
          :to="slide.link"
          class="relative w-full h-full rounded-3xl px-8 py-9 flex justify-between overflow-hidden bg-[var(--bg-primary,#f4f6f0)]"
        >
          <div :class="slide.type" class="absolute inset-0 flex z-0">
            <img
              :src="$getImageUrl(slide.image)"
              class="h-full w-full object-cover"
            />
          </div>
        </nuxt-link>
      </SwiperSlide>

      <!-- دکمه بعدی (چپ) -->
      <div class="hero-next custom-nav-btn">
        <img src="/icons/arrow.svg" class="rotate-180" />
      </div>

      <!-- دکمه قبلی (راست) -->
      <div class="hero-prev custom-nav-btn">
        <img src="/icons/arrow.svg" />
      </div>
    </Swiper>
  </div>
</template>

<script setup lang="ts">
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const { $getImageUrl } = useNuxtApp();

defineProps<{ slides: any[] }>();
</script>

<style scoped>
/* ===== Swiper هیرو ===== */
:deep(.hero-swiper) {
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
}

/* ===== نقطه‌های Pagination مینیمال ===== */
:deep(.swiper-pagination) {
  bottom: 14px !important;
}

:deep(.swiper-pagination-bullet) {
  width: 8px;
  height: 8px;
  background: var(--border-light, #dcdfd7);
  opacity: 0.8;
  border-radius: 50%;
  transition: all 0.3s ease;
  box-shadow: none;
}

:deep(.swiper-pagination-bullet-active) {
  width: 22px;
  height: 8px;
  background: var(--bg-secondary, #060129);
  border-radius: 999px;
  opacity: 1;
}

/* ===== دکمه‌های ناوبری هیرو (مینیمال، نیمه‌شفاف و ظریف) ===== */
:deep(.custom-nav-btn) {
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  z-index: 20;
  position: absolute;
  transition: all 0.2s ease;
  border: 1px solid var(--border-light, #dcdfd7);
  box-shadow: 0 2px 8px rgba(6, 1, 41, 0.08);
}

:deep(.custom-nav-btn:hover:not(.swiper-button-disabled)) {
  background: #ffffff;
  border-color: var(--bg-secondary, #060129);
  transform: translateY(-50%) scale(1.04);
}

:deep(.custom-nav-btn img) {
  width: 14px;
  height: 14px;
  filter: brightness(0) saturate(100%) invert(5%) sepia(55%) saturate(2365%)
    hue-rotate(230deg) brightness(48%) contrast(117%);
}

:deep(.hero-prev) {
  right: 14px !important;
}

:deep(.hero-next) {
  left: 14px !important;
}

/* ===== حالت غیرفعال (Disabled) ===== */
:deep(.custom-nav-btn.swiper-button-disabled) {
  background: rgba(255, 255, 255, 0.4) !important;
  border-color: var(--border-light, #dcdfd7) !important;
  opacity: 0.4;
  cursor: not-allowed;
  box-shadow: none !important;
  transform: translateY(-50%) scale(1);
}

:deep(.custom-nav-btn.swiper-button-disabled img) {
  opacity: 0.35;
}
</style>

<style>
/* ===== حفظ کامل ریسپانسیو اسلایدهای دسکتاپ و موبایل ===== */
.swiper-slide:has(.mobile) {
  display: none;
}

@media (max-width: 580px) {
  .swiper-slide:has(.desktop) {
    display: none;
  }
  .swiper-slide:has(.mobile) {
    display: block;
  }
}
</style>
