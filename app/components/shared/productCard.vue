<template>
  <nuxt-link
    @click="saveLocation()"
    :to="`/product/${product.slug ?? product.id}`"
    class="jb-product-card group"
  >
    <!-- :class="{ 'is-unavailable': product.status === 'unpublished' }" -->
    <!-- ===== تصویر تمام‌عرض ===== -->
    <div class="jb-product-image-wrap">
      <img
        v-if="imageSrc"
        :src="imageSrc"
        :alt="product.title ?? 'محصول'"
        class="jb-product-img"
        loading="lazy"
      />
      <div v-else class="jb-product-img jb-product-img-placeholder">
        <svg
          class="w-10 h-10"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.2"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>

      <!-- تخفیف: پیل ساده، فقط درصد -->
      <span
        v-if="hasDiscount"
        class="jb-discount-badge"
        aria-label="دارای تخفیف"
      >
        {{ discountPercent }}٪
      </span>

      <!-- علاقه‌مندی: شبح مینیمال -->
      <button
        @click.stop.prevent="toggleFavorite"
        class="jb-fav-btn"
        :class="{ 'is-active': isFavoriteComputed }"
        aria-label="افزودن به علاقه‌مندی‌ها"
      >
        <svg
          v-if="isFavoriteComputed"
          viewBox="0 0 24 24"
          fill="currentColor"
          class="w-[18px] h-[18px]"
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
        <svg
          v-else
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          class="w-[18px] h-[18px]"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      </button>

      <!-- ناموجود -->
      <div v-if="product.status === 'unpublished'" class="jb-unavailable-badge">
        <span>ناموجود</span>
      </div>
    </div>

    <!-- ===== بدنه ===== -->
    <div class="jb-product-body">
      <h2 class="jb-product-title">
        {{ product?.title ?? "محصول" }}
      </h2>

      <div class="jb-product-footer">
        <div class="jb-product-pricing">
          <template v-if="product.status !== 'unpublished'">
            <span v-if="hasDiscount" class="jb-price-old">
              {{ Number(product?.price || 0).toLocaleString("fa") }}
            </span>
            <div class="jb-price-final">
              <span class="jb-price-amount">
                {{ Number(product?.final_price || 0).toLocaleString("fa") }}
              </span>
              <span class="jb-price-unit">تومان</span>
            </div>
          </template>
          <template v-else>
            <span class="jb-price-unavailable">ناموجود</span>
          </template>
        </div>

        <button
          class="jb-product-btn"
          :class="{ 'is-unavailable': product.status === 'unpublished' }"
        >
          <span>{{
            product.status === "unpublished" ? "اطلاع از موجودی" : "مشاهده"
          }}</span>
          <svg
            class="jb-btn-arrow"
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
        </button>
      </div>
    </div>
  </nuxt-link>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useWishlist } from "@/composables/useWishlist";

const { $getImageUrl } = useNuxtApp();
const { isInWishlist, toggleWishlist, fetchWishlist } = useWishlist();

const props = defineProps({
  product: { type: Object, required: true },
  isFavorite: { type: Boolean, default: false },
  saveLoc: { type: Boolean, default: false },
  activeTab: { type: String, default: "1" },
});

const emit = defineEmits(["favorite-removed"]);

const isFavoriteComputed = computed(() => {
  if (props.isFavorite) return true;
  return isInWishlist(props.product.id);
});

const toggleFavorite = async () => {
  const token = localStorage.getItem("auth-token");
  if (!token) return;
  const wasAdded = await toggleWishlist(props.product.id);
  if (!wasAdded) emit("favorite-removed", props.product.id);
};

function saveLocation() {
  if (props.saveLoc) {
    localStorage.setItem("activeTab", props.activeTab);
    localStorage.setItem("lastPosition", window.scrollY);
  }
}

const imageSrc = computed(() => {
  const img = props.product?.main_image;
  if (!img) return "";
  if (img.startsWith("http://") || img.startsWith("https://")) return img;
  return $getImageUrl(img);
});

const hasDiscount = computed(() => {
  const p = props.product;
  return (
    p?.price &&
    p?.final_price &&
    Number(p.price) > Number(p.final_price) &&
    p.status !== "unpublished"
  );
});

const discountPercent = computed(() => {
  if (!hasDiscount.value) return 0;
  const p = Number(props.product.price);
  const f = Number(props.product.final_price);
  return Math.round(((p - f) / p) * 100);
});

onMounted(() => {
  fetchWishlist();
});
</script>

<style scoped>
/* =========================================================
   کارت محصول - مینیمال ادیتوریال
   ========================================================= */
.jb-product-card {
  --ink: #1c1c1a;
  --ink-soft: #6f6f68;
  --line: #ecebe6;
  --surface: #f7f6f2;

  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 360px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  position: relative;
  text-decoration: none;
  color: inherit;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.jb-product-card:hover {
  border-color: #dedcd3;
  box-shadow: 0 10px 30px -18px rgba(28, 28, 26, 0.35);
}

/* =========================================================
   تصویر - تمام‌عرض، بدون قاب
   ========================================================= */
.jb-product-image-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
  background: var(--surface);
  overflow: hidden;
}

.jb-product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.jb-product-card:hover .jb-product-img {
  transform: scale(1.035);
}

.jb-product-img-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #c3c1b7;
}

/* =========================================================
   تخفیف - پیل ساده
   ========================================================= */
.jb-discount-badge {
  position: absolute;
  top: 10px;
  inset-inline-end: 10px;
  padding: 3px 8px;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  color: var(--ink);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.2px;
  line-height: 1.4;
  box-shadow: 0 1px 2px rgba(28, 28, 26, 0.06);
  z-index: 3;
}

/* =========================================================
   علاقه‌مندی - شبح بدون قاب
   ========================================================= */
.jb-fav-btn {
  position: absolute;
  top: 8px;
  inset-inline-start: 8px;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
  opacity: 0.55;
  transition:
    opacity 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
  z-index: 3;
}

.jb-product-card:hover .jb-fav-btn {
  opacity: 1;
}

.jb-fav-btn:hover {
  transform: scale(1.08);
}

.jb-fav-btn.is-active {
  opacity: 1;
  color: #d64545;
}

/* =========================================================
   ناموجود
   ========================================================= */
.jb-unavailable-badge {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  /* background: rgba(255, 255, 255, 0.6); */
  /* backdrop-filter: blur(1.5px); */
  /* -webkit-backdrop-filter: blur(1.5px); */
  z-index: 2;
}

.jb-unavailable-badge span {
  padding: 5px 16px;
  border-radius: 999px;
  border: 1px solid rgba(28, 28, 26, 0.15);
  background: rgba(255, 255, 255, 0.9);
  color: var(--ink);
  font-size: 0.75rem;
  font-weight: 600;
}

/* =========================================================
   بدنه
   ========================================================= */
.jb-product-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px 14px 14px;
  flex: 1;
}

.jb-product-title {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 500;
  line-height: 1.75;
  color: var(--ink);
  text-align: start;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.95em;
  transition: color 0.2s ease;
}

.jb-product-card:hover .jb-product-title {
  color: #000;
}

/* =========================================================
   قیمت + دکمه
   ========================================================= */
.jb-product-footer {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: auto;
}

.jb-product-pricing {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.jb-price-final {
  display: flex;
  align-items: baseline;
  gap: 5px;
}

.jb-price-amount {
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.2;
  letter-spacing: -0.2px;
}

.jb-price-unit {
  font-size: 0.68rem;
  font-weight: 400;
  color: var(--ink-soft);
}

.jb-price-old {
  font-size: 0.74rem;
  color: #a8a69d;
  text-decoration: line-through;
  text-decoration-thickness: 1px;
  font-weight: 400;
}

.jb-price-unavailable {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--ink-soft);
}

/* دکمه تمام‌عرض شبح */
.jb-product-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 12px 14px;
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: 10px;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.jb-btn-arrow {
  width: 14px;
  height: 14px;
  transition: transform 0.2s ease;
}

.jb-product-btn:hover {
  background: var(--ink);
  border-color: var(--ink);
  color: #fff;
}

.jb-product-btn:hover .jb-btn-arrow {
  transform: translateX(-3px);
}

.jb-product-btn:active {
  transform: scale(0.99);
}

/* =========================================================
   ریسپانسیو
   ========================================================= */
@media (max-width: 992px) {
  .jb-product-card {
    min-height: 340px;
  }
}

@media (max-width: 768px) {
  .jb-product-card {
    min-height: 320px;
    border-radius: 14px;
  }

  .jb-product-body {
    padding: 12px;
    gap: 10px;
  }

  .jb-product-title {
    font-size: 0.8rem;
  }

  .jb-price-amount {
    font-size: 0.95rem;
  }

  .jb-product-btn {
    padding: 8px 12px;
    font-size: 0.74rem;
  }
}

@media (max-width: 480px) {
  .jb-product-card {
    min-height: 300px;
  }

  .jb-price-amount {
    font-size: 0.88rem;
  }

  .jb-product-btn {
    font-size: 0.7rem;
  }
}
</style>
