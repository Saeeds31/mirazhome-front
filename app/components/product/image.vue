<!-- app/components/product/image.vue -->
<script setup>
const { $getImageUrl } = useNuxtApp();

import { ref, onMounted, onUnmounted, watch, computed } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Thumbs, FreeMode, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/free-mode";
import "swiper/css/navigation";

const props = defineProps({
  images: { type: Array, required: true },
  video: { type: String, default: null },
  thumbnails: { type: Array, required: true },
});

const showVideo = ref(false);
const showZoom = ref(false);
const currentZoomIndex = ref(0);
const thumbsSwiper = ref(null);
const mainSwiper = ref(null);

const setThumbsSwiper = (swiper) => {
  thumbsSwiper.value = swiper;
};
const setMainSwiper = (swiper) => {
  mainSwiper.value = swiper;
};

const goNext = () => {
  if (mainSwiper.value) mainSwiper.value.slideNext();
};
const goPrev = () => {
  if (mainSwiper.value) mainSwiper.value.slidePrev();
};

const zoomNext = () => {
  if (currentZoomIndex.value < props.images.length - 1)
    currentZoomIndex.value++;
  else currentZoomIndex.value = 0;
};
const zoomPrev = () => {
  if (currentZoomIndex.value > 0) currentZoomIndex.value--;
  else currentZoomIndex.value = props.images.length - 1;
};

const openZoom = (index) => {
  currentZoomIndex.value = index;
  showZoom.value = true;
  document.body.style.overflow = "hidden";
};
const closeZoom = () => {
  showZoom.value = false;
  document.body.style.overflow = "";
};

const handleKeydown = (e) => {
  if (!showZoom.value) return;
  if (e.key === "Escape") closeZoom();
  else if (e.key === "ArrowRight") {
    e.preventDefault();
    zoomNext();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    zoomPrev();
  }
};

onMounted(() => window.addEventListener("keydown", handleKeydown));
onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  document.body.style.overflow = "";
});

watch(showZoom, (newVal) => {
  if (!newVal) currentZoomIndex.value = 0;
});

/* ============================================================
   🖱️ Hover Zoom - فقط در دسکتاپ
   ============================================================ */
const isDesktop = ref(false);
const hoverActive = ref(false);
const mouseX = ref(0);
const mouseY = ref(0);
const containerWidth = ref(0);
const containerHeight = ref(0);

// بررسی دسکتاپ بودن
const checkDesktop = () => {
  if (typeof window === "undefined") return;
  isDesktop.value =
    window.matchMedia("(pointer: fine)").matches && window.innerWidth >= 1024;
};

onMounted(() => {
  checkDesktop();
  window.addEventListener("resize", checkDesktop);
});
onUnmounted(() => {
  window.removeEventListener("resize", checkDesktop);
});

// ورود موس به تصویر
const handleMouseEnter = (event) => {
  if (!isDesktop.value || showZoom.value) return;
  hoverActive.value = true;
  updateMousePosition(event);
  updateContainerSize(event);
};

// حرکت موس روی تصویر
const handleMouseMove = (event) => {
  if (!isDesktop.value || !hoverActive.value || showZoom.value) return;
  updateMousePosition(event);
};

// خروج موس از تصویر
const handleMouseLeave = () => {
  hoverActive.value = false;
};

// محاسبه موقعیت موس نسبت به کانتینر (درصد)
const updateMousePosition = (event) => {
  const target = event.currentTarget;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  mouseX.value = Math.max(0, Math.min(100, x));
  mouseY.value = Math.max(0, Math.min(100, y));
};

// اندازه کانتینر برای زوم دقیق
const updateContainerSize = (event) => {
  const target = event.currentTarget;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  containerWidth.value = rect.width;
  containerHeight.value = rect.height;
};

// استایل داینامیک برای زوم
const zoomImageStyle = computed(() => {
  if (!hoverActive.value) return {};
  return {
    transform: "scale(2)",
    transformOrigin: `${mouseX.value}% ${mouseY.value}%`,
  };
});

// فقط در دسکتاپ اجازه‌ی زوم می‌دیم
const allowHoverZoom = computed(() => isDesktop.value);
</script>

<template>
  <div class="jb-product-gallery">
    <!-- thumbnail ها — ستون عمودی سمت راست، خارج از جریان چیدمان -->
    <div class="jb-thumbs">
      <button @click="goNext" class="jb-thumb-nav" aria-label="بعدی">
        <svg
          class="jb-thumb-nav-icon jb-thumb-nav-icon-next"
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
      </button>

      <Swiper
        @swiper="setThumbsSwiper"
        direction="vertical"
        :slides-per-view="'auto'"
        :space-between="8"
        :free-mode="true"
        :watch-slides-progress="true"
        :observer="true"
        :observe-parents="true"
        :resize-observer="true"
        :loop="true"
        :modules="[FreeMode, Thumbs]"
        class="jb-thumbs-swiper"
      >
        <SwiperSlide
          v-for="(thumb, index) in thumbnails"
          :key="index"
          class="jb-thumb-slide"
        >
          <figure class="jb-thumb-figure">
            <img
              :src="$getImageUrl(thumb)"
              alt=""
              class="jb-thumb-img"
              loading="lazy"
            />
          </figure>
        </SwiperSlide>
      </Swiper>

      <button @click="goPrev" class="jb-thumb-nav" aria-label="قبلی">
        <svg
          class="jb-thumb-nav-icon jb-thumb-nav-icon-prev"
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
      </button>
    </div>

    <!-- اسلایدر اصلی -->
    <Swiper
      @swiper="setMainSwiper"
      :modules="[Thumbs]"
      :thumbs="{ swiper: thumbsSwiper }"
      :loop="true"
      class="jb-main-swiper"
    >
      <SwiperSlide v-for="(image, index) in images" :key="index">
        <figure
          class="jb-main-slide"
          :class="{ 'jb-zoom-active': hoverActive && allowHoverZoom }"
          @mouseenter="handleMouseEnter"
          @mousemove="handleMouseMove"
          @mouseleave="handleMouseLeave"
        >
          <img
            :src="$getImageUrl(image)"
            alt="تصویر محصول"
            class="jb-main-img"
            :style="allowHoverZoom ? zoomImageStyle : {}"
            :class="{ 'jb-main-img-zooming': hoverActive && allowHoverZoom }"
            @click="openZoom(index)"
          />

          <!-- آیکون ذره‌بین (فقط دسکتاپ، قبل از هاور) -->
          <span v-if="allowHoverZoom && !hoverActive" class="jb-zoom-hint">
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
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
              />
            </svg>
          </span>

          <!-- دکمه پلی ویدیو -->
          <button
            v-if="index === 0 && video && !hoverActive"
            @click.stop="showVideo = true"
            class="jb-video-play-btn"
            aria-label="پخش ویدیو"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M21.4086 9.35258C23.5305 10.5065 23.5305 13.4935 21.4086 14.6474L8.59662 21.6145C6.53435 22.736 4 21.2763 4 18.9671L4 5.0329C4 2.72368 6.53435 1.26402 8.59661 2.38548L21.4086 9.35258Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </figure>
      </SwiperSlide>
    </Swiper>

    <!-- مودال ویدیو -->
    <div
      v-if="showVideo && video"
      @click.self="showVideo = false"
      class="jb-modal-overlay"
    >
      <div class="jb-modal-content">
        <button
          @click="showVideo = false"
          class="jb-modal-close"
          aria-label="بستن"
        >
          <svg
            class="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.5"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <video
          :src="$getImageUrl(video)"
          controls
          autoplay
          class="jb-modal-video"
        >
          مرورگر شما از ویدیو پشتیبانی نمی‌کند.
        </video>
      </div>
    </div>

    <!-- مودال زوم -->
    <div
      v-if="showZoom"
      @click.self="closeZoom"
      class="jb-modal-overlay jb-zoom-overlay"
    >
      <div class="jb-zoom-inner">
        <button
          @click="closeZoom"
          class="jb-modal-close jb-modal-close-top"
          aria-label="بستن"
        >
          <svg
            class="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <button
          @click.stop="zoomPrev"
          class="jb-zoom-nav jb-zoom-prev"
          aria-label="قبلی"
        >
          <svg
            class="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          @click.stop="zoomNext"
          class="jb-zoom-nav jb-zoom-next"
          aria-label="بعدی"
        >
          <svg
            class="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        <img
          :src="$getImageUrl(images[currentZoomIndex])"
          alt="تصویر زوم شده"
          class="jb-zoom-img"
          @click="closeZoom"
        />

        <div class="jb-zoom-counter">
          {{ currentZoomIndex + 1 }} / {{ images.length }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.jb-product-gallery {
  --gallery-radius: 16px;
  --gallery-control-radius: 12px;
  --gallery-surface: #fff;
  --gallery-ink: var(--brand-navy, #060129);
  --gallery-hover: var(--bg-secondary-fade, #100b33);
  --gallery-white: var(--text-primery, #fff);
  --gallery-line: var(--jb-border-subtle, #dcdcde);
  --gallery-thumb-col: 76px;
  --gallery-gap: 12px;
  padding-top: 18px;
  position: relative;
  display: block;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  /* فضای ستون بندانگشتی‌ها در سمت راست (inline-start در RTL) */
  padding-inline-start: calc(var(--gallery-thumb-col) + var(--gallery-gap));
}

/* قاب ثابت؛ نسبت و ابعاد فایل عکس، اندازهٔ اسلاید را تعیین نمی‌کنند. */
.jb-main-swiper {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  aspect-ratio: 1;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--gallery-radius);
  background: var(--gallery-surface);
}

.jb-main-swiper :deep(.swiper-wrapper) {
  position: absolute;
  inset: 0;
}

.jb-main-slide {
  position: relative;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

.jb-main-img {
  display: block;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  object-fit: cover;
  object-position: center;
  cursor: zoom-in;
}

.jb-zoom-hint,
.jb-video-play-btn {
  position: absolute;
  z-index: 1;
  display: grid;
  place-items: center;
  border-radius: var(--gallery-control-radius);
}

.jb-zoom-hint {
  inset-block-start: 12px;
  inset-inline-end: 12px;
  width: 36px;
  height: 36px;
  border: 1px solid var(--gallery-line);
  background: var(--gallery-surface);
  color: var(--gallery-ink);
  pointer-events: none;
}

.jb-video-play-btn {
  inset-block-end: 12px;
  inset-inline-start: 12px;
  width: 44px;
  height: 44px;
  border: 1px solid transparent;
  background: var(--gallery-ink);
  color: var(--gallery-white);
  cursor: pointer;
}

/* =========================================================
   ستون بندانگشتی‌ها
   absolute → هیچ‌وقت ارتفاع گالری را بزرگ نمی‌کند؛
   ارتفاعش را دقیقاً از تصویر مربعی اصلی می‌گیرد.
   ========================================================= */
.jb-thumbs {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: var(--gallery-thumb-col);
  min-height: 0;
  overflow: hidden;
  padding-top: 18px;
}

.jb-thumbs-swiper {
  flex: 1 1 0%;
  height: 0;
  min-height: 0;
  width: 100%;
  margin: 0;
  overflow: hidden;
}

.jb-thumbs-swiper :deep(.swiper-slide) {
  height: auto;
}

.jb-thumb-figure {
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--gallery-control-radius);
  background: var(--gallery-surface);
  cursor: pointer;
}

.jb-thumb-img {
  display: block;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  object-fit: cover;
}

.jb-thumb-figure::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1px var(--gallery-line);
  pointer-events: none;
  transition: box-shadow 0.2s ease;
}

.jb-thumb-slide.swiper-slide-thumb-active .jb-thumb-figure::after {
  box-shadow: inset 0 0 0 2px var(--gallery-ink);
}

/* =========================================================
   دکمه‌های ناوبری
   ========================================================= */
.jb-thumb-nav,
.jb-modal-close,
.jb-zoom-nav {
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--gallery-control-radius);
  background: var(--gallery-ink);
  color: var(--gallery-white);
  cursor: pointer;
}

.jb-thumb-nav {
  width: 100%;
  height: 28px;
  background: var(--gallery-surface);
  color: var(--gallery-ink);
  border-color: var(--gallery-line);
}

.jb-thumb-nav-icon {
  width: 15px;
  height: 15px;
}

/* بعدی ↓ و قبلی ↑ */
.jb-thumb-nav-icon-next {
  transform: rotate(90deg);
}

.jb-thumb-nav-icon-prev {
  transform: rotate(-90deg);
}

@media (hover: hover) {
  .jb-thumb-nav:hover {
    background: var(--jb-pink-100, #f1f1f3);
    border-color: var(--gallery-ink);
  }

  .jb-video-play-btn:hover,
  .jb-modal-close:hover,
  .jb-zoom-nav:hover {
    background: var(--gallery-hover);
  }
}

.jb-thumb-nav:focus-visible,
.jb-video-play-btn:focus-visible {
  outline: 2px solid var(--gallery-ink);
  outline-offset: 2px;
}

/* =========================================================
   مودال‌ها
   ========================================================= */
.jb-modal-overlay {
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  padding: 12px;
  background: rgba(6, 1, 41, 0.85);
}

.jb-modal-content,
.jb-zoom-inner {
  position: relative;
  display: grid;
  place-items: center;
  width: min(100%, 960px);
  min-width: 0;
}

.jb-modal-video,
.jb-zoom-img {
  display: block;
  width: 100%;
  max-height: 80vh;
  max-height: 80dvh;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--gallery-radius);
  object-fit: contain;
}

.jb-modal-video {
  background: var(--gallery-ink);
}

.jb-zoom-img {
  width: auto;
  height: auto;
  max-width: 100%;
  cursor: zoom-out;
}

.jb-modal-close,
.jb-zoom-nav,
.jb-zoom-counter {
  position: absolute;
  z-index: 1;
}

.jb-modal-close {
  inset-block-start: 8px;
  inset-inline-end: 8px;
}

.jb-zoom-nav {
  top: 50%;
  transform: translateY(-50%);
}

.jb-zoom-prev {
  left: 8px;
}

.jb-zoom-next {
  right: 8px;
}

.jb-zoom-counter {
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--gallery-ink);
  color: var(--gallery-white);
  direction: ltr;
  font-size: 0.8125rem;
  pointer-events: none;
}

.jb-modal-close:focus-visible,
.jb-zoom-nav:focus-visible {
  outline: 2px solid var(--gallery-white);
  outline-offset: 2px;
}

/* =========================================================
   ریسپانسیو
   ========================================================= */
@media (max-width: 640px) {
  .jb-product-gallery {
    --gallery-thumb-col: 56px;
    --gallery-gap: 8px;
    padding-top: 16px;
  }

  .jb-thumbs {
    padding-top: 16px;
    gap: 6px;
  }

  .jb-thumb-nav {
    height: 22px;
  }

  .jb-thumb-nav-icon {
    width: 12px;
    height: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-thumb-figure::after {
    transition: none;
  }
}
</style>
