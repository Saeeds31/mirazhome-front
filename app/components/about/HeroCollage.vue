<!-- app/components/about/HeroCollage.vue -->
<template>
  <section class="jb-about-hero">
    <!-- ستون راست: متن -->
    <div class="jb-about-hero-content">
      <!-- بج کوچک بالا -->
      <span class="jb-about-hero-badge">
        <span class="jb-about-hero-badge-dot"></span>
        از سال ۱۳۹۵ همراه آشپزخانه‌های ایرانی
      </span>

      <!-- تیتر -->
      <h1 class="jb-about-hero-title">
        گرمای خانه،
        <span class="jb-about-hero-title-strong">با میراز هوم</span>
      </h1>

      <!-- خط تزئینی -->
      <div class="jb-about-hero-divider"></div>

      <!-- متن -->
      <p class="jb-about-hero-desc">
        میراز هوم فروشگاه تخصصی لوازم آشپزخانه است؛ مجموعه‌ای منتخب از سرویس‌های
        غذاخوری و ظروف پذیرایی، قابلمه و ماهیتابه، ابزار آشپزی و ظروف نگهداری
        مواد غذایی. هر کالا را با معیار دوام، ایمنی و زیبایی انتخاب می‌کنیم تا
        آشپزخانه‌ی شما هم در استفاده‌ی روزمره بی‌دغدغه باشد و هم در نگاه اول
        دلنشین.
      </p>

      <!-- ویژگی‌ها -->
      <ul class="jb-about-hero-features">
        <li class="jb-feature-item">
          <span class="jb-feature-icon">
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
                d="M5 13l4 4L19 7"
              />
            </svg>
          </span>
          انتخاب دقیق، کیفیت تضمین‌شده
        </li>
        <li class="jb-feature-item">
          <span class="jb-feature-icon">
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
                d="M5 13l4 4L19 7"
              />
            </svg>
          </span>
          تنوع گسترده برای هر سلیقه و فضا
        </li>
        <li class="jb-feature-item">
          <span class="jb-feature-icon">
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
                d="M5 13l4 4L19 7"
              />
            </svg>
          </span>
          ارسال ایمن و ضدضربه به سراسر ایران
        </li>
      </ul>
    </div>

    <!-- ستون چپ: تصویر -->
    <div class="jb-about-hero-image">
      <div class="jb-about-hero-image-wrap">
        <img
          :src="imageSrc"
          :alt="alt"
          @error="onImageError"
          class="jb-about-hero-img"
        />
        <!-- حلقه‌های تزئینی -->
        <span class="jb-about-ring jb-ring-1"></span>
        <span class="jb-about-ring jb-ring-2"></span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  imageSrc: { type: String, required: true },
  alt: { type: String, default: "" },
  fallbackSrc: { type: String, default: "" },
});

const hasError = ref(false);

const onImageError = (e) => {
  if (!hasError.value && props.fallbackSrc) {
    hasError.value = true;
    e.target.src = props.fallbackSrc;
  }
};
</script>

<style scoped>
/* =========================================================
   Hero درباره ما - پالت میراز هوم (مینیمال)
   ========================================================= */

.jb-about-hero {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 24px 32px;
  background: var(--accent-fade, #ffffff);
  border: 1.5px solid var(--jb-border);
  border-radius: 14px;
  box-shadow: var(--jb-shadow-md);
  position: relative;
  overflow: hidden;
}

/* هاله‌های تزئینی پس‌زمینه */
.jb-about-hero::before,
.jb-about-hero::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.jb-about-hero::before {
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, rgba(6, 1, 41, 0.06), transparent 70%);
  top: -120px;
  right: -80px;
}

.jb-about-hero::after {
  width: 220px;
  height: 220px;
  background: radial-gradient(circle, rgba(6, 1, 41, 0.04), transparent 70%);
  bottom: -60px;
  left: -40px;
}

@media (min-width: 1024px) {
  .jb-about-hero {
    flex-direction: row;
    align-items: center;
    gap: 48px;
    padding: 56px 48px;
  }
}

/* ===== محتوای متنی ===== */
.jb-about-hero-content {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* بج بالا */
.jb-about-hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  color: var(--jb-text-soft);
  font-size: 0.78rem;
  font-weight: 600;
  width: fit-content;
}

.jb-about-hero-badge-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 0 0 2px rgba(6, 1, 41, 0.1);
  animation: jbBadgePulse 2s ease-in-out infinite;
}

@keyframes jbBadgePulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}

/* تیتر */
.jb-about-hero-title {
  font-size: 1.8rem;
  font-weight: 600;
  color: var(--brand-navy);
  line-height: 1.4;
  letter-spacing: -0.5px;
}

.jb-about-hero-title-strong {
  display: block;
  color: var(--brand-navy);
}

@media (min-width: 768px) {
  .jb-about-hero-title {
    font-size: 2.2rem;
  }
}

/* خط تزئینی */
.jb-about-hero-divider {
  width: 80px;
  height: 3px;
  border-radius: 999px;
  background: var(--brand-navy);
  box-shadow: var(--jb-shadow-sm);
}

/* متن */
.jb-about-hero-desc {
  font-size: 0.95rem;
  line-height: 2.1;
  color: var(--jb-text-soft);
  font-weight: 600;
  max-width: 520px;
}

/* ویژگی‌ها */
.jb-about-hero-features {
  display: flex;
  flex-direction: column;
  gap: 12px;
  list-style: none;
  padding: 0;
  margin: 4px 0 0;
}

.jb-feature-item {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background: var(--brand-navy);
  color: var(--text-primary, #ffffff);
  box-shadow: var(--jb-shadow-sm);
  border: 1.5px solid var(--accent-fade, #ffffff);
  flex-shrink: 0;
}

/* ===== تصویر ===== */
.jb-about-hero-image {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.jb-about-hero-image-wrap {
  position: relative;
  width: 100%;
  max-width: 340px;
  padding: 24px;
  border-radius: 12px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border);
  box-shadow: var(--jb-shadow-md);
  animation: jbHeroFloat 4s ease-in-out infinite;
}

@keyframes jbHeroFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.jb-about-hero-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  mix-blend-mode: multiply;
  position: relative;
  z-index: 2;
}

/* حلقه‌های تزئینی دور تصویر */
.jb-about-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  border: 1.5px solid;
  pointer-events: none;
  z-index: 1;
}

.jb-ring-1 {
  width: 90%;
  height: 90%;
  transform: translate(-50%, -50%);
  border-color: rgba(6, 1, 41, 0.18);
  animation: jbRingRotate 25s linear infinite;
}

.jb-ring-2 {
  width: 105%;
  height: 105%;
  transform: translate(-50%, -50%);
  border-color: rgba(6, 1, 41, 0.1);
  animation: jbRingRotate 35s linear infinite reverse;
}

@keyframes jbRingRotate {
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

/* ===== ریسپانسیو ===== */
@media (max-width: 640px) {
  .jb-about-hero {
    padding: 24px 18px;
    border-radius: 12px;
    gap: 24px;
  }

  .jb-about-hero-title {
    font-size: 1.4rem;
  }

  .jb-about-hero-desc {
    font-size: 0.85rem;
    line-height: 1.95;
  }

  .jb-about-hero-image-wrap {
    max-width: 260px;
    padding: 16px;
  }
}
</style>
