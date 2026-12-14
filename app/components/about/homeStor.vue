<!-- app/components/sections/home/AboutStoreSection.vue -->
<template>
  <section class="jb-about-section">
    <div class="container mx-auto">
      <div class="jb-about-card">
        <!-- کیکر بالای کارت -->
        <div class="jb-about-badge">
          <span class="jb-about-badge-tick" aria-hidden="true"></span>
          <span class="jb-about-badge-text">درباره میراز هوم</span>
        </div>

        <!-- تایتل -->
        <h1 class="jb-about-title">
          <span class="jb-about-title-soft">میراز هوم،</span>
          <span class="jb-about-title-strong">همراه آشپزخانه‌ی شما</span>
        </h1>

        <!-- متن -->
        <p class="jb-about-desc">
          {{ aboutData.description }}
        </p>

        <!-- دکمه -->
        <NuxtLink :to="aboutData.ctaLink" class="jb-about-cta">
          <span>{{ aboutData.ctaText }}</span>
          <svg
            class="jb-about-cta-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// ⛳️ بعداً فقط این data میاد از API / store
const aboutData = {
  title: "میراز هوم، همراه آشپزخانه‌ی شما",
  description: `در میراز هوم، هر ابزاری که برای آشپزخانه‌ی شما لازم است، با دقت و وسواس انتخاب شده؛
  از قابلمه‌ها و ماهیتابه‌های باکیفیت گرفته تا ظروف سرو، لوازم پخت‌وپز و اکسسوری‌های کاربردی.
  هدف ما این است که تجربه‌ی خرید لوازم آشپزخانه را برای شما ساده، دلنشین و به‌یادماندنی کنیم.`,
  ctaText: "بیشتر بدانید",
  ctaLink: "/about-us",
};
</script>

<style scoped>
/* =========================================================
   سکشن درباره فروشگاه — مینیمال ادیتوریال (تک‌ستون)
   ========================================================= */

.jb-about-section {
  padding: 72px 0;
  background-color: var(--jb-bg, #f4f6f0);
}

/* ===== کارت ===== */
.jb-about-card {
  position: relative;
  /* max-width: 860px; */
  margin: 0 auto;
  padding: 40px 36px 24px;
  background: #ffffff;
  border: 1px solid var(--jb-border-subtle, #dcdcde);
  border-radius: 14px;
  box-shadow: none;
  text-align: center;
  /* ریزجزئیات: خط مویی بسیار محو در بالای کارت */
  background-image: linear-gradient(
    to bottom,
    rgba(6, 1, 41, 0.035),
    rgba(6, 1, 41, 0) 96px
  );
}

/* ===== کیکر بالای کارت ===== */
.jb-about-badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 20px;
}

.jb-about-badge-tick {
  display: block;
  width: 20px;
  height: 1px;
  background: var(--jb-text, #1c1c1a);
  opacity: 0.22;
  transform: translateY(0.5px);
}

.jb-about-badge-text {
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  line-height: 1;
  color: var(--jb-text-muted, #696973);
}

/* ===== تایتل ===== */
.jb-about-title {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 6px;
  margin: 0 0 18px;
  font-size: 1.32rem;
  line-height: 1.85;
  letter-spacing: 0;
  color: var(--jb-text, #1c1c1a);
  text-wrap: balance;
}

.jb-about-title-soft {
  font-weight: 500;
}

.jb-about-title-strong {
  font-weight: 700;
  color: var(--brand-navy, #060129);
}

/* ===== متن ===== */
.jb-about-desc {
  max-width: 54ch;
  margin: 0 auto 34px;
  padding: 0;
  font-size: 0.93rem;
  font-weight: 400;
  line-height: 2.2;
  letter-spacing: 0;
  color: var(--jb-text-soft, #474751);
  text-align: center;
  text-wrap: pretty;
  white-space: pre-line;
}

/* ===== دکمه اقدام (CTA) — سرمه‌ای مثل دکمه‌های اصلی ===== */
.jb-about-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 28px;
  border: 1px solid var(--brand-navy, #060129);
  border-radius: 8px;
  background-color: var(--brand-navy, #060129);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(6, 1, 41, 0.14);
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    transform 0.22s ease;
}

.jb-about-cta:hover {
  background-color: var(--bg-secondary-fade, #100b33);
  border-color: var(--bg-secondary-fade, #100b33);
  color: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(6, 1, 41, 0.2);
}

.jb-about-cta:active {
  transform: translateY(0);
  box-shadow: 0 3px 10px rgba(6, 1, 41, 0.16);
}

.jb-about-cta:focus-visible {
  outline: 2px solid var(--brand-navy, #060129);
  outline-offset: 3px;
}

.jb-about-cta-icon {
  width: 16px;
  height: 16px;
  flex: none;
  transition: transform 0.22s ease;
}

.jb-about-cta:hover .jb-about-cta-icon {
  transform: translateX(-3px);
}

/* =========================================================
   ریسپانسیو
   ========================================================= */
@media (max-width: 768px) {
  .jb-about-section {
    padding: 56px 0;
  }

  .jb-about-card {
    padding: 46px 26px 42px;
    border-radius: 12px;
  }

  .jb-about-badge {
    margin-bottom: 16px;
  }

  .jb-about-title {
    font-size: 1.1rem;
    gap: 5px;
    margin-bottom: 14px;
  }

  .jb-about-desc {
    font-size: 0.88rem;
    line-height: 2.1;
    margin-bottom: 28px;
  }

  .jb-about-cta {
    font-size: 0.87rem;
    padding: 10px 24px;
  }
}

@media (max-width: 480px) {
  .jb-about-card {
    padding: 38px 20px 34px;
  }

  .jb-about-badge-tick {
    width: 16px;
  }

  .jb-about-title {
    font-size: 1.02rem;
    line-height: 1.8;
  }

  .jb-about-desc {
    font-size: 0.84rem;
    line-height: 2.05;
    margin-bottom: 24px;
  }

  .jb-about-cta {
    font-size: 0.85rem;
    padding: 10px 22px;
  }
}

@media (min-width: 1024px) {
  .jb-about-title {
    font-size: 1.55rem;
  }

  .jb-about-desc {
    font-size: 0.98rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-about-cta,
  .jb-about-cta-icon {
    transition: none;
  }
}
</style>
