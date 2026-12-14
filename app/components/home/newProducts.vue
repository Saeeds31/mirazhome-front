<!-- app/components/home/newProducts.vue -->
<template>
  <section class="w-full pb-8">
    <!-- دیباگ: تعداد دسته‌های دریافتی -->
    <div
      v-if="!categoriesWithProducts.length"
      class="mx-auto px-4 py-10 text-center jb-text-muted"
    >
      <p>محصولی برای نمایش وجود ندارد</p>
    </div>

    <!-- هر دسته‌بندی = یک سکشن با اسلایدر مستقل -->
    <div
      v-for="(category, idx) in categoriesWithProducts"
      :key="category.id"
      class="mx-auto px-4 md:px-8 lg:px-12 xl:px-28 mb-14 last:mb-8"
    >
      <!-- ===== هدر سکشن: تیتر — خط — دکمه ===== -->
      <div class="jb-section-head">
        <h2
          class="text-sm md:text-2xl lg:text-3xl font-bold jb-text text-right"
        >
          محصولات
          <span class="jb-text-pink">{{ category.title }}</span>
        </h2>

        <!-- خط جداکننده، بین تیتر و دکمه -->
        <span class="jb-head-rule" aria-hidden="true"></span>

        <NuxtLink
          :to="`/products?category_ids=${category.id}`"
          class="jb-btn-linear jb-section-head-action"
        >
          <span>مشاهده همه</span>
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.5"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </NuxtLink>
      </div>

      <!-- ===== اسلایدر محصولات این دسته ===== -->
      <div class="relative mt-6">
        <Swiper
          :id="`cat-swiper-${category.id}-${idx}`"
          :modules="[Navigation, Pagination]"
          :slides-per-view="1.15"
          :space-between="12"
          :breakpoints="{
            480: { slidesPerView: 1.3, spaceBetween: 14 },
            640: { slidesPerView: 2.2, spaceBetween: 16 },
            768: { slidesPerView: 2.6, spaceBetween: 18 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
            1280: { slidesPerView: 4, spaceBetween: 22 },
          }"
          :navigation="{
            nextEl: `.hero-next-${category.id}-${idx}`,
            prevEl: `.hero-prev-${category.id}-${idx}`,
          }"
          :pagination="{ clickable: true, dynamicBullets: true }"
          class="jb-cat-swiper"
          dir="rtl"
        >
          <SwiperSlide v-for="item in category.products" :key="item.id">
            <shared-product-card
              :product="item"
              :saveLoc="true"
              :activeTab="category.id"
            />
          </SwiperSlide>
        </Swiper>

        <!-- دکمه‌های ناوبری اسلایدر -->
        <div class="flex items-center justify-center gap-2 mt-5">
          <div
            :class="`hero-prev-${category.id}-${idx}`"
            class="jb-swiper-nav-btn"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.5"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
          <div
            :class="`hero-next-${category.id}-${idx}`"
            class="jb-swiper-nav-btn"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.5"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const props = defineProps({
  selectedCategoryList: { type: Array, default: () => [] },
});

/* ============================================================
   تشخیص ساختار داده:
   ۱. هر آیتم می‌تونه {id, title, list: [...] } باشه
   ۲. یا {id, title, products: [...] } باشه
   ۳. یا {id, title, items: [...] } باشه
   هر کدوم که بود، محصولاتش رو استخراج می‌کنیم.
============================================================ */
const extractProducts = (cat) => {
  if (!cat) return [];
  if (Array.isArray(cat.list) && cat.list.length) return cat.list;
  if (Array.isArray(cat.products) && cat.products.length) return cat.products;
  if (Array.isArray(cat.items) && cat.items.length) return cat.items;
  if (Array.isArray(cat.data) && cat.data.length) return cat.data;
  return [];
};

const categoriesWithProducts = computed(() => {
  if (!Array.isArray(props.selectedCategoryList)) return [];

  return props.selectedCategoryList
    .map((cat) => ({
      id: cat.id ?? cat.category_id ?? cat.title,
      title: cat.title ?? cat.name ?? "دسته‌بندی",
      products: extractProducts(cat),
    }))
    .filter((cat) => cat.products.length > 0);
});
</script>

<style scoped>
/* =========================================================
   هدر سکشن: تیتر — خط جداکننده — دکمه
   ========================================================= */
.jb-section-head {
  display: flex;
  /* flex-wrap: wrap; */
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-block-start: 5rem;
}

/* خط کشیده‌شده بین تیتر و دکمه (دسکتاپ: افقی/عمودی‌نما، موبایل: افقی تمام‌عرض) */
.jb-head-rule {
  flex: 1 1 24px;
  min-inline-size: 24px;
  block-size: 1px;
  border-radius: 999px;
  background-color: var(--border-light, #dcdfd7);
}

/* ===== دکمه‌های ناوبری اسلایدر (سرمه‌ای یکدست) ===== */
.jb-swiper-nav-btn {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: var(--bg-secondary, #060129);
  color: #ffffff;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: var(--shadow, 0px 4px 12px 0px rgba(6, 1, 41, 0.06));
  border: 1px solid var(--bg-secondary, #060129);
}

.jb-swiper-nav-btn:hover:not(.swiper-button-disabled) {
  background-color: var(--bg-secondary-fade, #0e054a);
  border-color: var(--bg-secondary-fade, #0e054a);
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover, 0px 8px 24px 0px rgba(6, 1, 41, 0.12));
}

/* حالت غیرفعال ناوبری */
:deep(.swiper-button-disabled) {
  background-color: var(--border-light, #dcdfd7) !important;
  border-color: var(--border-light, #dcdfd7) !important;
  color: var(--text-muted, #6b7280) !important;
  opacity: 0.6 !important;
  cursor: not-allowed;
  box-shadow: none !important;
  transform: none !important;
}

/* ===== بولت‌های Pagination ===== */
:deep(.jb-cat-swiper .swiper-pagination) {
  position: static;
  margin-top: 14px;
}

:deep(.jb-cat-swiper .swiper-pagination-bullet) {
  width: 8px;
  height: 8px;
  background-color: var(--border-light, #dcdfd7);
  opacity: 1;
  transition: all 0.3s ease;
}

:deep(.jb-cat-swiper .swiper-pagination-bullet-active) {
  width: 22px;
  height: 8px;
  border-radius: 999px;
  background-color: var(--bg-secondary, #060129);
  opacity: 1;
}

/* ===== موبایل: هدر عمودی می‌شود و خط افقی می‌ماند ===== */
/* @media (max-width: 639px) {
  .jb-section-head {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .jb-head-rule {
    flex: none;
    inline-size: 100%;
  }

  .jb-section-head-action {
    align-self: flex-start;
  }
} */

@media (max-width: 640px) {
  .jb-btn-linear {
    padding: 8px 8px !important;
    font-size: 0.72rem !important;
  }

  .jb-swiper-nav-btn {
    width: 34px;
    height: 34px;
    border-radius: 6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-swiper-nav-btn {
    transition: none;
  }

  .jb-swiper-nav-btn:hover:not(.swiper-button-disabled) {
    transform: none;
  }
}
</style>
