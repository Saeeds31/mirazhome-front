<template>
  <div class="jb-product-title-block">
    <!-- ردیف بالا: عنوان + دکمه شیر -->
    <div class="jb-title-row">
      <h1 class="jb-title">{{ title }}</h1>

      <button
        class="jb-share-btn"
        @click="shareContent"
        aria-label="اشتراک‌گذاری"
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
            stroke-width="2"
            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
          />
        </svg>
      </button>
    </div>

    <!-- قیمت‌ها -->
    <div class="jb-price-row">
      <div class="jb-price-current">
        {{ Number(price).toLocaleString("fa") }}
        <span class="jb-price-unit">تومان</span>
      </div>

      <div v-if="oldPrice && oldPrice != price" class="jb-price-old">
        {{ Number(oldPrice).toLocaleString("fa") }} تومان
      </div>

      <!-- بج تخفیف -->
      <div v-if="oldPrice && oldPrice != price" class="jb-price-discount">
        <span>{{ discountPercent }}٪</span>
        <span class="jb-discount-label">تخفیف</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { toast } from "vue3-toastify";

const props = defineProps({
  title: String,
  price: Number,
  oldPrice: Number,
});

const discountPercent = computed(() => {
  if (!props.oldPrice || props.oldPrice === props.price) return 0;
  return Math.round(((props.oldPrice - props.price) / props.oldPrice) * 100);
});

const shareContent = async () => {
  const shareData = {
    title: props.title,
    text: `مشاهده محصول: ${props.title}`,
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (err) {}
  } else {
    toast.error("مرورگر شما از اشتراک‌گذاری پشتیبانی نمی‌کند.");
  }
};
</script>

<style scoped>
.jb-product-title-block {
  --title-ink: var(--brand-navy, #060129);
  --title-line: var(--jb-border-subtle, #e4e4e8);
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.jb-title-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.jb-title {
  flex: 1;
  min-width: 0;
  margin: 0;
  color: var(--title-ink);
  font-size: clamp(1.25rem, 0.8rem + 1vw, 1.75rem);
  font-weight: 550;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.jb-share-btn {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid var(--jb-pink-200);
  border-radius: 12px;
  /* background: #fff; */
  color: var(--title-ink);
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease;
}

@media (hover: hover) {
  .jb-share-btn:hover {
    background: var(--jb-pink-100, #f1f1f3);
    border-color: var(--title-ink);
  }
}

.jb-share-btn:focus-visible {
  outline: 2px solid var(--title-ink);
  outline-offset: 2px;
}

.jb-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  padding: 13px 14px;
  border: 1.5px solid var(--title-line);
  border-radius: 12px;
  color: var(--title-ink);
}

.jb-price-current {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  white-space: nowrap;
  font-size: clamp(1.4rem, 0.8rem + 1vw, 1.85rem);
  font-weight: 600;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}

.jb-price-unit,
.jb-price-old {
  font-size: 0.8rem;
  font-weight: 600;
}

.jb-price-old {
  white-space: nowrap;
  text-decoration: line-through;
  text-decoration-color: var(--jb-text-muted, #696973);
}

.jb-price-discount {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 999px;
  background: var(--title-ink);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
}

.jb-discount-label {
  font-weight: 600;
}
</style>
