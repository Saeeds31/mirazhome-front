<template>
  <section v-if="campaign && campaign.products?.length" class="jb-campaign-highlight">
    <!-- پس‌زمینه تزئینی -->
    <div class="jb-campaign-highlight__glow" aria-hidden="true" />

    <div class="jb-campaign-highlight__inner container mx-auto px-4 md:px-8 lg:px-12 xl:px-28">
      <!-- هدر -->
      <div class="jb-campaign-highlight__header">
        <div class="jb-campaign-highlight__title-wrap">
          <h2 class="jb-campaign-highlight__badge">🎉 کمپین ویژه - {{ campaign.title }}</h2>
        </div>

        <NuxtLink
          :to="`/campaigns/${campaign.slug}`"
          class="jb-campaign-highlight__cta"
        >
          مشاهده همه محصولات
          <span class="jb-campaign-highlight__cta-arrow">←</span>
        </NuxtLink>
      </div>

      <!-- اسلایدر محصولات -->
      <div class="jb-campaign-highlight__slider-wrap">
        <Swiper
          dir="rtl"
          :modules="[Navigation]"
          :slides-per-view="1.3"
          :space-between="12"
          :breakpoints="{
            480:  { slidesPerView: 1.5, spaceBetween: 14 },
            640:  { slidesPerView: 2.3, spaceBetween: 18 },
            768:  { slidesPerView: 2.6, spaceBetween: 20 },
            1024: { slidesPerView: 3.5, spaceBetween: 22 },
          }"
          :navigation="{ nextEl: '.jb-camp-next', prevEl: '.jb-camp-prev' }"
          class="jb-campaign-highlight__swiper"
        >
          <SwiperSlide v-for="item in campaign.products" :key="item.id">
            <SharedProductCard :product="item" />
          </SwiperSlide>
        </Swiper>

        <!-- ناوبری -->
        <div class="jb-campaign-highlight__nav">
          <div class="jb-camp-prev custom-nav-btn">
            <img src="/icons/arrow.svg" alt="قبلی" />
          </div>
          <div class="jb-camp-next custom-nav-btn">
            <img src="/icons/arrow.svg" class="rotate-180" alt="بعدی" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

const props = defineProps({
  campaign: {
    type: Object,
    default: null,
  },
});

const plainDescription = computed(() => {
  if (!props.campaign?.description) return '';
  const text = props.campaign.description.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > 140 ? text.slice(0, 140) + '…' : text;
});
</script>

<style scoped>
/* ===== کانتینر اصلی — کاملاً برجسته ===== */
.jb-campaign-highlight {
  position: relative;
  margin: 2.5rem 0;
  padding: 2.5rem 0;
  border-radius: 2.5rem;
  background:
    radial-gradient(1200px 400px at 80% 0%, rgba(255, 77, 128, 0.12), transparent 60%),
    radial-gradient(900px 400px at 0% 100%, rgba(214, 51, 132, 0.10), transparent 60%),
    linear-gradient(135deg, #fff8fb 0%, #fff0f5 50%, #ffeaf2 100%);
  border: 2px solid var(--jb-pink-200);
  box-shadow:
    0 25px 50px -20px rgba(236, 47, 102, 0.35),
    0 10px 24px -12px rgba(157, 24, 66, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  overflow: hidden;
  isolation: isolate;
}

/* هاله تزئینی */
.jb-campaign-highlight__glow {
  position: absolute;
  top: -80px;
  right: -80px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 77, 128, 0.25), transparent 70%);
  filter: blur(20px);
  pointer-events: none;
  z-index: 0;
}

.jb-campaign-highlight__inner {
  position: relative;
  z-index: 1;
}

/* ===== هدر ===== */
.jb-campaign-highlight__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.jb-campaign-highlight__title-wrap {
  flex: 1 1 320px;
  min-width: 0;
}

.jb-campaign-highlight__badge {
  display: inline-block;
  background: linear-gradient(135deg, var(--jb-pink-500), var(--jb-fuchsia));
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  padding: 0.35rem 1rem;
  border-radius: 40px;
  box-shadow: 0 6px 16px rgba(236, 47, 102, 0.4);
  margin-bottom: 0.75rem;
  letter-spacing: 0.02em;
}

.jb-campaign-highlight__title {
  font-size: 1.8rem;
  font-weight: 900;
  color: var(--jb-pink-900);
  line-height: 1.3;
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
}

.jb-campaign-highlight__desc {
  font-size: 0.95rem;
  color: var(--jb-text-soft);
  line-height: 1.8;
  max-width: 640px;
}

/* ===== دکمه مشاهده بیشتر ===== */
.jb-campaign-highlight__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: linear-gradient(135deg, var(--jb-pink-600), var(--jb-pink-800));
  color: #fff;
  font-weight: 700;
  font-size: 0.95rem;
  padding: 0.85rem 1.5rem;
  border-radius: 60px;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 10px 24px -6px rgba(201, 31, 82, 0.55);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.jb-campaign-highlight__cta:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px -6px rgba(201, 31, 82, 0.65);
}

.jb-campaign-highlight__cta-arrow {
  font-size: 1.15rem;
  transition: transform 0.2s ease;
}

.jb-campaign-highlight__cta:hover .jb-campaign-highlight__cta-arrow {
  transform: translateX(-4px);
}

/* ===== اسلایدر ===== */
.jb-campaign-highlight__slider-wrap {
  position: relative;
}

.jb-campaign-highlight__swiper {
  overflow: hidden;
  padding: 4px 0;
  width: 100%;
}

.jb-campaign-highlight__swiper :deep(.swiper-wrapper) {
  align-items: stretch;
}

.jb-campaign-highlight__swiper :deep(.swiper-slide) {
  height: auto;
  min-width: 0;
}

.jb-campaign-highlight__swiper :deep(.swiper-slide > *) {
  min-width: 0;
  max-width: 100%;
}

.jb-campaign-highlight__swiper :deep(img) {
  max-width: 100%;
  height: auto;
}

/* ===== ناوبری ===== */
.jb-campaign-highlight__nav {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 1rem;
}

.jb-campaign-highlight__nav .custom-nav-btn {
  background: linear-gradient(135deg, var(--jb-pink-500), var(--jb-fuchsia));
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 6px 18px rgba(214, 51, 132, 0.4);
  border: 2px solid rgba(255, 255, 255, 0.6);
  flex-shrink: 0;
}

.jb-campaign-highlight__nav .custom-nav-btn:hover {
  background: linear-gradient(135deg, var(--jb-pink-600), var(--jb-pink-800));
  transform: translateY(-2px);
}

.jb-campaign-highlight__nav .custom-nav-btn img {
  width: 16px;
  height: 16px;
  filter: brightness(0) invert(1);
}

.jb-campaign-highlight__nav .custom-nav-btn.swiper-button-disabled {
  background: rgba(255, 255, 255, 0.9);
  border: 2px solid var(--jb-pink-300);
  opacity: 0.6;
  cursor: not-allowed;
  box-shadow: 0 4px 12px rgba(214, 51, 132, 0.15);
}

.jb-campaign-highlight__nav .custom-nav-btn.swiper-button-disabled img {
  filter: none;
  opacity: 0.6;
}

/* ===== ریسپانسیو ===== */
@media (max-width: 640px) {
  .jb-campaign-highlight {
    padding: 1.75rem 0;
    border-radius: 2rem;
    margin: 1.75rem 0;
  }

  .jb-campaign-highlight__title {
    font-size: 1.35rem;
  }

  .jb-campaign-highlight__header {
    align-items: flex-start;
  }

  .jb-campaign-highlight__cta {
    padding: 0.75rem 1.25rem;
    font-size: 0.9rem;
  }
}
</style>