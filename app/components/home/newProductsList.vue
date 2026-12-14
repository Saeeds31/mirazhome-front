<!-- app/components/home/newProductsList.vue -->
<template>
  <section class="w-full mb-10 md:mb-16 mx-auto px-4 md:px-8 lg:px-12 xl:px-28">
    <div class="mx-auto">
      <div
        class="relative w-full jb-offers-wrapper py-8 md:py-10 overflow-hidden"
      >
        <!-- ===== هدر: تیتر — خط — [مشاهده همه | خط | ناوبری اسلایدر] ===== -->
        <div class="relative z-10 jb-offers-head">
          <h2
            class="jb-offers-title text-lg md:text-2xl font-bold jb-text-pink"
          >
            جدیدترین‌های سیسمونی جاوید
          </h2>

          <span class="jb-head-rule" aria-hidden="true"></span>

          <div class="jb-head-actions">
            <NuxtLink to="/products" class="jb-btn-linear">
              <span>مشاهده همه محصولات</span>
              <svg
                class="w-5 h-5"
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

            <span class="jb-actions-rule" aria-hidden="true"></span>

            <div
              class="jb-nav-group"
              role="group"
              aria-label="ناوبری اسلایدر محصولات"
            >
              <button
                type="button"
                class="jb-nav-btn offer-nav-prev"
                aria-label="قبلی"
              >
                <img src="/icons/arrow.svg" alt="" aria-hidden="true" />
              </button>
              <button
                type="button"
                class="jb-nav-btn offer-nav-next"
                aria-label="بعدی"
              >
                <img
                  src="/icons/arrow.svg"
                  class="jb-flip"
                  alt=""
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        <!-- اسلایدر (دکمه‌های ناوبری‌اش در هدر بالا رندر شده‌اند) -->
        <div class="relative z-10 w-full">
          <ClientOnly>
            <HomeSlidersHomeOfferSlider
              :products="new_products"
              nav-prefix="offer-nav"
              external-nav
            />
          </ClientOnly>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps(["new_products"]);
</script>

<style scoped>
/* =========================================================
   هدر سکشن: تیتر — خط — [ناوبری | خط عمودی | مشاهده همه]
   ========================================================= */
.jb-offers-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
  padding-inline: 16px;
  margin-bottom: 1.5rem;
}

.jb-offers-title {
  margin: 0;
  line-height: 1.6;
}

/* خط کشیده بین تیتر و اکشن‌ها */
.jb-head-rule {
  flex: 1 1 24px;
  min-inline-size: 24px;
  block-size: 1px;
  border-radius: 999px;
  background-color: var(--border-light, #dcdfd7);
}

/* اکشن‌ها: ناوبری | خط عمودی | مشاهده همه */
.jb-head-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 0 0 auto;
}

.jb-nav-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* خط عمودی جداکنندهٔ ناوبری از دکمهٔ مشاهده همه */
.jb-actions-rule {
  inline-size: 1px;
  block-size: 24px;
  border-radius: 999px;
  background-color: var(--border-light, #dcdfd7);
}

/* ===== دکمه‌های ناوبری اسلایدر (هم‌راستا با دکمهٔ CTA) ===== */
.jb-nav-btn {
  inline-size: 32px;
  block-size: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: 6px;
  background: transparent;
  border: 1px solid var(--border-light, #dcdfd7);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.jb-nav-btn:hover:not(.swiper-button-disabled) {
  background-color: var(--bg-primary, #f4f6f0);
  border-color: var(--brand-navy, #060129);
}

.jb-nav-btn img {
  inline-size: 14px;
  block-size: 14px;
  filter: brightness(0) saturate(100%) invert(5%) sepia(55%) saturate(2365%)
    hue-rotate(230deg) brightness(48%) contrast(117%);
}

.jb-nav-btn img.jb-flip {
  transform: rotate(180deg);
}

.jb-nav-btn.swiper-button-disabled {
  background: transparent;
  border-color: var(--border-light, #dcdfd7);
  opacity: 0.45;
  cursor: not-allowed;
}

.jb-nav-btn.swiper-button-disabled img {
  opacity: 0.55;
}

/* ===== پس‌زمینهٔ سکشن (تخت، تمیز و طبق توکن‌های پالت) ===== */
.jb-offers-wrapper {
  background-color: var(--bg-primary, #f4f6f0);
  /* border: 1px solid var(--border-light, #dcdfd7); */
  /* border-radius: 16px; */
  /* box-shadow: 0 4px 20px rgba(6, 1, 41, 0.04); */
}

/* ===== بج وکتور (تخت و بدون گرادینت) ===== */
.jb-vector-badge {
  width: 64px;
  height: 64px;
  border-radius: 10px;
  background-color: var(--bg-primary, #f4f6f0);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(6, 1, 41, 0.06);
  border: 1px solid var(--border-light, #dcdfd7);
  animation: floatBadge 3s ease-in-out infinite;
}

@keyframes floatBadge {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

/* ===== دکمه مشاهده همه محصولات (سورمه‌ای یکدست بدون گرادینت) ===== */
.jb-btn-linear {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 28px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.95rem;
  color: #ffffff;
  background-color: var(--brand-navy, #060129);
  border: 1px solid var(--brand-navy, #060129);
  box-shadow: 0 4px 14px rgba(6, 1, 41, 0.12);
  transition: all 0.25s ease;
  text-decoration: none;
}

.jb-btn-linear:hover {
  background-color: var(--bg-secondary-fade, #0e054a);
  border-color: var(--bg-secondary-fade, #0e054a);
  transform: translateY(-2px);
  box-shadow: 0 6px 18px rgba(6, 1, 41, 0.18);
}

.jb-btn-linear svg {
  transition: transform 0.25s ease;
}

.jb-btn-linear:hover svg {
  transform: translateX(-4px);
}

/* ===== دسکتاپ: فضای بیشتر ===== */
@media (min-width: 768px) {
  .jb-offers-head {
    gap: 12px 20px;
    padding-inline: 24px;
    margin-bottom: 2rem;
  }
}

/* ===== موبایل: تیتر تمام‌عرض، سپس خط، سپس ردیف دکمه‌ها ===== */
@media (max-width: 767px) {
  .jb-offers-head {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .jb-offers-title {
    text-align: right;
  }

  .jb-head-rule {
    flex: none;
    inline-size: 100%;
  }

  .jb-head-actions {
    justify-content: space-between;
  }
}

@media (max-width: 639px) {
  .jb-btn-linear {
    padding: 10px 8px;
    font-size: 0.75rem;
  }

  .jb-nav-btn {
    inline-size: 30px;
    block-size: 30px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-btn-linear:hover,
  .jb-nav-btn {
    transition: none;
  }

  .jb-btn-linear:hover {
    transform: none;
  }
}
</style>
