<!-- app/components/home/Categories/Card.vue -->
<template>
  <NuxtLink
    :to="
      Number(item.id) === 0
        ? '/products'
        : `/products/${encodeURIComponent(item.slug)}`
    "
    class="jb-cat-card group"
  >
    <!-- مدیا -->
    <div class="jb-cat-media">
      <img
        v-if="imageSrc"
        :src="imageSrc"
        :alt="item.title"
        class="jb-cat-img"
        loading="lazy"
      />
      <div v-else :class="['jb-cat-gradient', item.gradient]"></div>
    </div>

    <!-- بدنه: عنوان + فلش -->
    <div class="jb-cat-body">
      <h3 class="jb-cat-title">{{ item.title }}</h3>
      <span class="jb-cat-arrow" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </span>
    </div>
  </NuxtLink>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  item: { type: Object, required: true },
});

const { $getImageUrl } = useNuxtApp();

const imageSrc = computed(() => {
  const img = props.item?.image;
  if (!img) return "";
  if (img.startsWith("http://") || img.startsWith("https://")) return img;
  return $getImageUrl(img);
});
</script>

<style scoped>
/* =========================================================
   کارت دسته‌بندی — مینیمال ادیتوریال
   ========================================================= */
.jb-cat-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--jb-border-subtle, #dcdcde);
  background: #fff;
  text-decoration: none;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    transform 0.25s ease;
}

.jb-cat-card:hover {
  border-color: var(--jb-text-soft, #c9c8c2);
  box-shadow: 0 14px 34px -22px rgba(28, 28, 26, 0.45);
}

/* ===== مدیا ===== */
.jb-cat-media {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: var(--jb-bg, #f4f6f0);
}

.jb-cat-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.jb-cat-card:hover .jb-cat-img {
  transform: scale(1.04);
}

.jb-cat-gradient {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.jb-cat-card:hover .jb-cat-gradient {
  transform: scale(1.04);
}

/* ===== بدنه ===== */
.jb-cat-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 13px 14px;
  border-top: 1px solid var(--jb-border-subtle, #dcdcde);
  background: #fff;
}

.jb-cat-title {
  margin: 0;
  color: var(--jb-text, #1c1c1a);
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.6;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
}

/* ===== فلش ===== */
.jb-cat-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  flex: 0 0 auto;
  border-radius: 50%;
  border: 1px solid var(--jb-border-subtle, #dcdcde);
  color: var(--jb-text-soft, #8f8e87);
  background: transparent;
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    transform 0.25s ease;
}

.jb-cat-arrow svg {
  width: 13px;
  height: 13px;
}

.jb-cat-card:hover .jb-cat-arrow {
  background: var(--brand-navy, #060129);
  border-color: var(--brand-navy, #060129);
  color: #fff;
  transform: translateX(-2px);
}

/* ===== ریسپانسیو ===== */
@media (max-width: 768px) {
  .jb-cat-card {
    border-radius: 12px;
  }

  .jb-cat-body {
    padding: 11px 12px;
    gap: 8px;
  }

  .jb-cat-title {
    font-size: 0.82rem;
  }

  .jb-cat-arrow {
    width: 24px;
    height: 24px;
  }
}

@media (max-width: 480px) {
  .jb-cat-card {
    border-radius: 10px;
  }

  .jb-cat-body {
    padding: 9px 10px;
  }

  .jb-cat-title {
    font-size: 0.76rem;
  }

  .jb-cat-arrow {
    width: 22px;
    height: 22px;
  }
}
</style>
