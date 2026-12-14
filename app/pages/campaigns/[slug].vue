<template>
  <main class="jb-campaign-page">
    <div class="container mx-auto px-4 md:px-8 lg:px-12 xl:px-28">
      <SharedBreadCrumb
        :items="[
          { label: 'کمپین‌ها', href: '/campaigns' },
          { label: campaign?.title ?? 'کمپین', href: '' },
        ]"
      />

      <!-- حالت بارگذاری -->
      <div v-if="pending" class="flex justify-center py-20">
        <div class="jb-loader" />
      </div>

      <!-- خطا / پیدا نشد -->
      <div
        v-else-if="!campaign"
        class="text-center py-20 text-jb-text-soft"
      >
        <p class="text-xl font-bold mb-2">کمپین یافت نشد 😔</p>
        <p class="text-sm">ممکن است این کمپین به پایان رسیده باشد.</p>
      </div>

      <!-- محتوا -->
      <template v-else>
        <!-- هدر کمپین -->
        <header class="jb-campaign-header">
          <h1 class="jb-campaign-title">{{ campaign.title }}</h1>

          <div
            v-if="campaign.description"
            class="jb-campaign-desc"
            v-html="campaign.description"
          />

          <div class="jb-campaign-meta">
            <span v-if="campaign.end_at" class="jb-meta-pill">
              ⏳ تا {{ formatDate(campaign.end_at) }}
            </span>
            <span class="jb-meta-pill jb-meta-pill--count">
              {{ campaign.total_products }} محصول
            </span>
          </div>
        </header>

        <!-- گروه‌بندی‌ها — هر گروه یک اسلایدر -->
        <section
          v-for="group in campaign.groups"
          :key="group.key"
          class="jb-group"
        >
          <div class="jb-group-header">
            <h2 class="jb-group-title">{{ group.title }}</h2>
            <span class="jb-group-count">{{ group.count }} محصول</span>
          </div>

          <Swiper
            dir="rtl"
            :modules="[Navigation]"
            :slides-per-view="1.2"
            :space-between="12"
            :breakpoints="{
              480:  { slidesPerView: 1.2, spaceBetween: 16 },
              640:  { slidesPerView: 2.2, spaceBetween: 20 },
              768:  { slidesPerView: 2.4, spaceBetween: 24 },
              1024: { slidesPerView: 3.2, spaceBetween: 28 },
            }"
            :navigation="{
              nextEl: `.jb-next-${group.key}`,
              prevEl: `.jb-prev-${group.key}`,
            }"
            class="jb-group-swiper"
          >
            <SwiperSlide v-for="item in group.products" :key="item.id">
              <SharedProductCard :product="item" />
            </SwiperSlide>
          </Swiper>

          <!-- دکمه‌های ناوبری زیر اسلایدر -->
          <div class="jb-group-nav">
            <div :class="`jb-prev-${group.key} custom-nav-btn`">
              <img src="/icons/arrow.svg" alt="قبلی" />
            </div>
            <div :class="`jb-next-${group.key} custom-nav-btn`">
              <img src="/icons/arrow.svg" class="rotate-180" alt="بعدی" />
            </div>
          </div>
        </section>
      </template>
    </div>
  </main>
</template>

<script setup>
import { useApi } from "@/composables/api/useApi";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const { getCampaignBySlug } = useApi();
const route = useRoute();
const slug = route.params.slug;

const { data, pending, error } = await useAsyncData(
  `campaign-${slug}`,
  () => getCampaignBySlug(slug),
  { watch: [() => route.params.slug] }
);

const campaign = computed(() => data.value?.data ?? null);

function formatDate(d) {
  if (!d) return '';
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(d));
  } catch {
    return d;
  }
}

useSeoMeta({
  title: () =>
    campaign.value
      ? `${campaign.value.title} | سیسمونی جاوید`
      : 'کمپین | سیسمونی جاوید',
  description: () =>
    campaign.value?.description
      ? campaign.value.description.replace(/<[^>]+>/g, '').slice(0, 160)
      : 'کمپین‌های تخفیف ویژه سیسمونی جاوید',
});
</script>

<style scoped>
/* ===== ریشه صفحه — جلوگیری از اسکرول افقی ===== */
.jb-campaign-page {
  padding-bottom: 80px;
  background: linear-gradient(135deg, #fff8fb 0%, #fff0f5 50%, #ffeaf2 100%);
  background-attachment: fixed;
  min-height: 100vh;
  overflow-x: hidden;
  max-width: 100vw;
}

/* ===== هدر کمپین ===== */
.jb-campaign-header {
  margin: 1.5rem 0 2rem;
  padding: 1.75rem 1.5rem;
  background: #fff;
  border-radius: 2rem;
  border: 1px solid var(--jb-pink-200);
  box-shadow: 0 12px 28px -12px rgba(236, 47, 102, 0.25);
}

.jb-campaign-title {
  font-size: 1.9rem;
  font-weight: 800;
  color: var(--jb-pink-800);
  margin-bottom: 0.75rem;
  line-height: 1.35;
}

.jb-campaign-desc {
  color: var(--jb-text-soft);
  line-height: 1.9;
  font-size: 1rem;
}

.jb-campaign-desc :deep(h1),
.jb-campaign-desc :deep(h2) {
  color: var(--jb-pink-800);
  font-weight: 700;
  margin: 0.75rem 0 0.5rem;
}

.jb-campaign-desc :deep(strong) {
  color: var(--jb-pink-600);
}

.jb-campaign-meta {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.jb-meta-pill {
  background: var(--jb-pink-50);
  color: var(--jb-pink-800);
  border: 1px solid var(--jb-pink-200);
  border-radius: 40px;
  padding: 0.3rem 1rem;
  font-size: 0.85rem;
  font-weight: 500;
}

.jb-meta-pill--count {
  background: var(--jb-pink-500);
  color: #fff;
  border-color: var(--jb-pink-500);
}

/* ===== گروه‌ها ===== */
.jb-group {
  margin-bottom: 2.5rem;
  overflow: hidden; /* جلوگیری از بیرون‌زدگی سایه‌ها */
  width: 100%;
}

.jb-group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 0 0.25rem;
}

.jb-group-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--jb-pink-800);
  position: relative;
  padding-right: 0.9rem;
}

.jb-group-title::before {
  content: '';
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 5px;
  height: 1.4rem;
  border-radius: 4px;
  background: linear-gradient(180deg, var(--jb-pink-500), var(--jb-fuchsia));
}

.jb-group-count {
  background: var(--jb-pink-50);
  color: var(--jb-pink-700);
  border: 1px solid var(--jb-pink-200);
  border-radius: 40px;
  padding: 0.25rem 0.9rem;
  font-size: 0.8rem;
  font-weight: 500;
  white-space: nowrap;
}

/* ===== اسلایدر گروه ===== */
.jb-group-swiper {
  overflow: hidden;      /* مهم: Swiper خودش مدیریت می‌کند */
  padding: 4px 0;
  width: 100%;
}

.jb-group-swiper :deep(.swiper-wrapper) {
  align-items: stretch;
}

.jb-group-swiper :deep(.swiper-slide) {
  height: auto;
  min-width: 0;
}

.jb-group-swiper :deep(.swiper-slide > *) {
  min-width: 0;
  max-width: 100%;
}

/* جلوگیری از بیرون‌زدگی تصاویر کارت */
.jb-group-swiper :deep(img) {
  max-width: 100%;
  height: auto;
}

/* ===== ناوبری ===== */
.jb-group-nav {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 0.75rem;
}

.jb-group-nav .custom-nav-btn {
  background: linear-gradient(135deg, var(--jb-pink-500), var(--jb-fuchsia));
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 6px 18px rgba(214, 51, 132, 0.35);
  border: 2px solid rgba(255, 255, 255, 0.6);
  flex-shrink: 0;
}

.jb-group-nav .custom-nav-btn:hover {
  background: linear-gradient(135deg, var(--jb-pink-600), var(--jb-pink-800));
  transform: translateY(-2px);
}

.jb-group-nav .custom-nav-btn img {
  width: 16px;
  height: 16px;
  filter: brightness(0) invert(1);
}

.jb-group-nav .custom-nav-btn.swiper-button-disabled {
  background: rgba(255, 255, 255, 0.9);
  border: 2px solid var(--jb-pink-300);
  opacity: 0.6;
  cursor: not-allowed;
  box-shadow: 0 4px 12px rgba(214, 51, 132, 0.15);
}

.jb-group-nav .custom-nav-btn.swiper-button-disabled img {
  filter: none;
  opacity: 0.6;
}

/* ===== لودر ===== */
.jb-loader {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 4px solid var(--jb-pink-100);
  border-top-color: var(--jb-pink-500);
  animation: jb-spin 0.8s linear infinite;
}

@keyframes jb-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>