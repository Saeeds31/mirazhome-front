<template>
  <div class="jb-favorites-card">
    <!-- ===== هدر ===== -->
    <div class="jb-favorites-header">
      <h3 class="jb-favorites-header-title">
        <span class="jb-favorites-header-icon">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </span>
        علاقه‌مندی‌ها
      </h3>

      <span
        v-if="!isLoading && wishlistItems.length > 0"
        class="jb-favorites-count"
      >
        {{ toPersianNum(wishlistItems.length) }} محصول
      </span>
    </div>

    <!-- خط بریده‌بریده -->
    <div class="jb-divider"></div>

    <!-- ===== لودینگ ===== -->
    <div v-if="isLoading" class="jb-state-block">
      <SharedLoadingSpinner size="lg" />
    </div>

    <!-- ===== خالی ===== -->
    <div
      v-else-if="wishlistItems.length === 0"
      class="jb-state-block jb-state-empty"
    >
      <div class="jb-state-icon">
        <svg
          class="w-10 h-10"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      </div>
      <span class="jb-empty-title"
        >هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید</span
      >
      <span class="jb-empty-desc">
        محصولات مورد علاقه‌تان را با کلیک روی قلب ذخیره کنید
      </span>
      <NuxtLink to="/products" class="jb-empty-cta">
        <span>مشاهده محصولات</span>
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
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </NuxtLink>
    </div>

    <!-- ===== گرید محصولات ===== -->
    <div v-else class="jb-favorites-grid">
      <SharedProductCard
        v-for="item in wishlistItems"
        :key="item.id"
        :product="item.product"
        :is-favorite="true"
        @favorite-removed="handleFavoriteRemoved"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useApi } from "@/composables/api/useApi";
import { useWishlist } from "@/composables/useWishlist";

definePageMeta({
  layout: "panel",
  middleware: "auth",
});

const { wishlistItems, isLoading, fetchWishlist } = useWishlist();

const handleFavoriteRemoved = async (productId) => {
  await fetchWishlist();
};

onMounted(async () => {
  await fetchWishlist();
});

/* تبدیل عدد به فارسی برای شمارنده */
const toPersianNum = (num) => {
  const digits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return num
    .toString()
    .split("")
    .map((d) => digits[d] || d)
    .join("");
};
useSeoMeta({
  title: () => "علاقه مندی پنل کاربری | سیسمونی جاوید",
  description: "لیست علاقه مندی کاربر در پنل اختصاصی",
  robots: "noindex, nofollow",
});

useHead({
  link: [{ rel: "canonical", href: "https://mirazhome.ir/panel/favorities" }],
  // 🔹 جلوگیری از ایندکس شدن با متا تگ اضافی برای اطمینان بیشتر
  meta: [
    { name: "robots", content: "noindex, nofollow, noarchive, nosnippet" },
  ],
});
</script>

<style scoped>
/* علاقه‌مندی‌ها — هماهنگ با کارت سفارش‌های پنل میراز هوم */
.jb-favorites-card {
  --favorites-surface: var(--accent-fade, #ffffff);
  --favorites-bg: var(--jb-bg, #f4f6f0);
  --favorites-ink: var(--brand-navy, #060129);
  --favorites-hover: var(--bg-secondary-fade, #100b33);
  --favorites-on-navy: var(--text-primery, #ffffff);
  --favorites-line: var(--jb-border-subtle, #dcdcde);

  min-width: 0;
  padding: 24px;
  border: 1px solid var(--jb-pink-200);
  border-radius: 12px;
  background: var(--favorites-surface);
  color: var(--jb-text, #060129);
  box-shadow: var(--jb-shadow-sm);
}

.jb-favorites-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 16px;
}

.jb-favorites-header-title {
  display: flex;
  align-items: center;
  gap: 10px;
  min-inline-size: 0;
  margin: 0;
  color: var(--favorites-ink);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.5;
}

.jb-favorites-header-icon {
  display: inline-grid;
  flex: none;
  place-items: center;
  inline-size: 36px;
  block-size: 36px;
  border-radius: 8px;
  background: var(--favorites-ink);
  color: var(--favorites-on-navy);
}

.jb-favorites-count {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border: 1px solid var(--favorites-line);
  border-radius: 6px;
  background: var(--favorites-surface);
  color: var(--favorites-ink);
  font-size: 0.78rem;
  font-weight: 700;
  white-space: nowrap;
}

.jb-state-block {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 12px;
  min-block-size: 176px;
  box-sizing: border-box;
  padding: 24px 12px;
  text-align: center;
  color: var(--jb-text-soft, #474751);
  font-size: 0.875rem;
  font-weight: 600;
}

.jb-state-empty {
  border: 1px solid var(--favorites-line);
  border-radius: 10px;
  background: var(--favorites-bg);
}

.jb-state-icon {
  display: grid;
  place-items: center;
  inline-size: 68px;
  block-size: 68px;
  border: 1px solid var(--favorites-line);
  border-radius: 8px;
  background: var(--favorites-surface);
  color: var(--favorites-ink);
}

.jb-empty-title {
  color: var(--favorites-ink);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.6;
}

.jb-empty-desc {
  max-inline-size: 32ch;
  color: var(--jb-text-muted, #696973);
  font-size: 0.875rem;
  line-height: 1.8;
}

.jb-empty-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-sizing: border-box;
  min-block-size: 44px;
  margin-block-start: 8px;
  padding: 10px 20px;
  border: 1px solid var(--favorites-ink);
  border-radius: 8px;
  background: var(--favorites-ink);
  color: var(--favorites-on-navy);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.jb-empty-cta svg {
  flex: none;
}

.jb-empty-cta:hover {
  background: var(--favorites-hover);
  border-color: var(--favorites-hover);
  color: var(--favorites-on-navy);
}

.jb-empty-cta:focus-visible {
  outline: 2px solid var(--favorites-ink);
  outline-offset: 3px;
}

/* استایل داخلی SharedProductCard از تم سراسری می‌آید. */
.jb-favorites-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

@media (min-width: 1280px) {
  .jb-favorites-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }
}

@media (max-width: 640px) {
  .jb-favorites-card {
    padding: 14px;
  }

  .jb-favorites-header-title {
    font-size: 1rem;
  }
}

@media (max-width: 420px) {
  .jb-favorites-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .jb-empty-cta {
    inline-size: 100%;
    max-inline-size: 20rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-empty-cta {
    transition: none;
  }
}
</style>
