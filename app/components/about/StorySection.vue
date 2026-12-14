<!-- app/components/about/StorySection.vue -->
<template>
  <section class="jb-about-story">
    <!-- ===== ستون تصویر ===== -->
    <div class="jb-about-story-image">
      <div class="jb-about-story-image-wrap">
        <img
          :src="imageSrc"
          :alt="imageAlt"
          @error="onImageError"
          class="jb-about-story-img"
        />

        <!-- بج تزئینی روی تصویر -->
        <span class="jb-about-story-badge">
          <span class="jb-about-story-badge-icon">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </span>
          <span>با عشق برای آشپزخانه‌ی شما</span>
        </span>
      </div>
    </div>

    <!-- ===== ستون متن ===== -->
    <div class="jb-about-story-content">
      <!-- تیتر -->
      <div class="jb-about-story-title-wrap">
        <span class="jb-about-story-title-icon">
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.2"
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </span>
        <h2 class="jb-about-story-title">
          <span class="jb-about-story-title-strong">داستان ما</span>
        </h2>
      </div>

      <!-- خط تزئینی -->
      <div class="jb-about-story-divider"></div>

      <!-- پاراگراف‌ها -->
      <div class="jb-about-story-paragraphs">
        <p
          v-for="(paragraph, index) in paragraphs"
          :key="index"
          class="jb-about-story-paragraph"
        >
          {{ paragraph }}
        </p>
      </div>

      <!-- هایلایت -->
      <div v-if="highlight" class="jb-about-story-highlight">
        <span class="jb-highlight-quote">❞</span>
        <p>{{ highlight }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  title: { type: String, default: "" },
  paragraphs: { type: Array, default: () => [] },
  highlight: { type: String, default: "" },
  imageSrc: { type: String, required: true },
  imageAlt: { type: String, default: "" },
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
   Story بخش داستان ما - پالت میراز هوم (مینیمال)
   ========================================================= */

.jb-about-story {
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 60px;
  padding: 40px 32px;
  background: var(--accent-fade, #ffffff);
  border: 1.5px solid var(--jb-border);
  border-radius: 14px;
  box-shadow: var(--jb-shadow-md);
  position: relative;
  overflow: hidden;
}

@media (min-width: 1024px) {
  .jb-about-story {
    flex-direction: row;
    align-items: center;
    gap: 48px;
    padding: 56px 48px;
  }
}

/* ===== تصویر ===== */
.jb-about-story-image {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.jb-about-story-image-wrap {
  position: relative;
  width: 100%;
  max-width: 320px;
  padding: 20px;
  border-radius: 12px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border);
  box-shadow: var(--jb-shadow-md);
  animation: jbStoryFloat 4.5s ease-in-out infinite;
}

@keyframes jbStoryFloat {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-8px) rotate(-1.5deg);
  }
}

.jb-about-story-img {
  width: 100%;
  height: auto;
  object-fit: contain;
  mix-blend-mode: multiply;
}

/* بج روی تصویر */
.jb-about-story-badge {
  position: absolute;
  bottom: -10px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 8px;
  box-shadow: var(--jb-shadow-md);
  border: 2px solid var(--accent-fade, #ffffff);
  z-index: 3;
}

.jb-about-story-badge-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
}

/* ===== محتوای متنی ===== */
.jb-about-story-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* تیتر */
.jb-about-story-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.jb-about-story-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  box-shadow: var(--jb-shadow-sm);
  border: 2px solid var(--accent-fade, #ffffff);
  flex-shrink: 0;
}

.jb-about-story-title {
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--brand-navy);
  letter-spacing: -0.5px;
}

.jb-about-story-title-strong {
  color: var(--brand-navy);
}

@media (min-width: 768px) {
  .jb-about-story-title {
    font-size: 1.6rem;
  }
}

/* خط تزئینی */
.jb-about-story-divider {
  width: 80px;
  height: 3px;
  border-radius: 999px;
  background: var(--brand-navy);
  box-shadow: var(--jb-shadow-sm);
  margin-bottom: 8px;
}

/* پاراگراف‌ها */
.jb-about-story-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.jb-about-story-paragraph {
  font-size: 0.92rem;
  line-height: 2.15;
  color: var(--jb-text-soft);
  font-weight: 600;
  text-align: justify;
  padding-right: 16px;
  position: relative;
}

.jb-about-story-paragraph::before {
  content: "";
  position: absolute;
  right: 0;
  top: 0.9em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.1);
}

/* هایلایت */
.jb-about-story-highlight {
  position: relative;
  margin-top: 8px;
  padding: 18px 20px 18px 18px;
  background: var(--jb-bg);
  border-radius: 10px;
  border-right: 4px solid var(--brand-navy);
  box-shadow: var(--jb-shadow-sm);
}

.jb-about-story-highlight p {
  font-size: 0.88rem;
  line-height: 2.1;
  color: var(--brand-navy);
  font-weight: 700;
  font-style: italic;
}

.jb-highlight-quote {
  position: absolute;
  top: -12px;
  right: 16px;
  font-size: 2rem;
  color: var(--brand-navy);
  line-height: 1;
  background: var(--accent-fade, #ffffff);
  padding: 0 6px;
  border-radius: 6px;
  box-shadow: var(--jb-shadow-sm);
}

/* ===== ریسپانسیو ===== */
@media (max-width: 640px) {
  .jb-about-story {
    padding: 24px 18px;
    border-radius: 12px;
    gap: 24px;
    margin-top: 40px;
  }

  .jb-about-story-title {
    font-size: 1.15rem;
  }

  .jb-about-story-title-icon {
    width: 34px;
    height: 34px;
  }

  .jb-about-story-paragraph {
    font-size: 0.85rem;
    line-height: 2;
  }

  .jb-about-story-highlight p {
    font-size: 0.82rem;
  }

  .jb-about-story-image-wrap {
    max-width: 240px;
    padding: 14px;
  }
}
</style>
