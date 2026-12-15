<template>
  <section class="w-full px-4 md:px-8 lg:px-12 xl:px-28">
    <HomeTitleSection
      titleBlack="دسته‌بندی‌های"
      titleStrong="ما"
      description="راحتی، تنوع، پوشش زیبا، و تجربه خریدی فراموش‌نشدنی"
    />

    <div class="jb-cat-slider mt-10">
      <Swiper
        :modules="modules"
        :slides-per-view="1.6"
        :space-between="12"
        :breakpoints="breakpoints"
        :navigation="{ prevEl: '.jb-cat-prev', nextEl: '.jb-cat-next' }"
        :pagination="{ clickable: true, dynamicBullets: true }"
        :grab-cursor="true"
        :slides-offset-after="20"
        dir="rtl"
        class="jb-cat-swiper"
      >
        <SwiperSlide
          v-for="(item, index) in mappedCategories"
          :key="item.id ?? index"
        >
          <HomeCategoriesCard :item="item" />
        </SwiperSlide>
      </Swiper>

      <!-- ناوبری: مثل بقیهٔ پروژه، زیر اسلایدر و وسط‌چین -->
      <div class="jb-cat-nav-row">
        <div class="jb-swiper-nav-btn jb-cat-prev" aria-label="دسته‌بندی قبلی">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.5"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
        <div class="jb-swiper-nav-btn jb-cat-next" aria-label="دسته‌بندی بعدی">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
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
  categories: {
    type: Array,
    default: () => [],
  },
});

const modules = [Navigation, Pagination];

/* موبایل ۲ → تبلت ۳ → دسکتاپ ۴ */
const breakpoints = {
  480: { slidesPerView: 2.15, spaceBetween: 12 },
  640: { slidesPerView: 2.3, spaceBetween: 14 },
  768: { slidesPerView: 3.15, spaceBetween: 16 },
  1024: { slidesPerView: 3.4, spaceBetween: 18 },
  1280: { slidesPerView: 4.15, spaceBetween: 20 },
};

/* فقط ۹ دسته اول رو نگه می‌داریم، بدون اضافه کردن «همه محصولات» */
const mappedCategories = computed(() =>
  (props.categories ?? [])
    .filter((item) => typeof item?.slug === "string" && item.slug.trim())
    .slice(0, 9)
    .map(mapCategory),
);

const mapCategory = (item, index) => {
  return {
    id: item.id,
    slug: item.slug.trim(),
    title: item.title ?? "دسته‌بندی",
    description:
      item.meta_description || item.description || "محصولات این دسته را ببینید",
    image: item.main_image || item.icon || "",
    link: item.slug ? `/category/${item.slug}` : `/category/${item.slug}`,
    buttonText: "مشاهده محصولات",
    big: index === 0,
    gradient: gradientByIndex(index),
  };
};

/* پس‌زمینه‌های نرم تم برای حالت بدون تصویر */
const gradientByIndex = (index) => {
  const backgrounds = [
    "bg-[var(--jb-bg)]",
    "bg-[var(--jb-border-subtle)]",
    "bg-[#e8e2d4]",
    "bg-[var(--jb-border)]",
    "bg-[#eef0e8]",
    "bg-[var(--jb-pink-300)]",
  ];
  return backgrounds[index % backgrounds.length];
};
</script>

<style scoped>
/* =========================================================
   اسلایدر دسته‌بندی
   ========================================================= */
.jb-cat-slider {
  position: relative;
}

.jb-cat-swiper {
  padding-block: 6px;
  margin-block: -6px;
  overflow: hidden;
}

/* ===== ردیف ناوبری ===== */
.jb-cat-nav-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
}

/* ===== دکمه‌های ناوبری (هم‌سبک با newProducts) ===== */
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

.jb-swiper-nav-btn svg {
  width: 16px;
  height: 16px;
}

.jb-swiper-nav-btn:hover:not(.swiper-button-disabled) {
  background-color: var(--bg-secondary-fade, #0e054a);
  border-color: var(--bg-secondary-fade, #0e054a);
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover, 0px 8px 24px 0px rgba(6, 1, 41, 0.12));
}

.jb-swiper-nav-btn.swiper-button-disabled {
  background-color: var(--border-light, #dcdfd7);
  border-color: var(--border-light, #dcdfd7);
  color: var(--text-muted, #6b7280);
  opacity: 0.6;
  cursor: not-allowed;
  box-shadow: none;
  transform: none;
}

/* ===== Pagination ===== */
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

/* ===== موبایل ===== */
@media (max-width: 640px) {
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
