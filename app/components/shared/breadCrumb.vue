<template>
  <nav class="jb-breadcrumb" aria-label="مسیر صفحه">
    <!-- صفحه اصلی -->
    <NuxtLink to="/" class="jb-breadcrumb-home">
      <span class="jb-breadcrumb-home-icon">
        <svg
          class="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.2"
            d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10"
          />
        </svg>
      </span>
      <span>صفحه اصلی</span>
    </NuxtLink>

    <!-- جداکننده -->
    <span v-if="items.length > 0" class="jb-breadcrumb-sep">
      <svg
        class="w-3 h-3"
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
    </span>

    <!-- آیتم‌ها -->
    <template v-for="(item, index) in items" :key="index">
      <NuxtLink
        v-if="index !== items.length - 1"
        :to="item.href"
        class="jb-breadcrumb-link"
      >
        {{ item.label }}
      </NuxtLink>

      <span v-if="index !== items.length - 1" class="jb-breadcrumb-sep">
        <svg
          class="w-3 h-3"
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
      </span>

      <!-- آخرین آیتم -->
      <span v-else class="jb-breadcrumb-current">
        <span class="jb-breadcrumb-current-dot"></span>
        {{ item.label }}
      </span>
    </template>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [{ label: "درباره ما", href: "/about" }],
  },
});
</script>

<style scoped>
/* =========================================================
   Breadcrumb — پالت میراز هوم
   ========================================================= */

.jb-breadcrumb {
  display: flex;
  width: 100%;
  box-sizing: border-box;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  flex-wrap: wrap;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 700;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
  border-color: var(--jb-pink-200);
}

/* ===== آیتم خانه ===== */
.jb-breadcrumb-home {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 8px;
  border-radius: 5px;
  color: var(--jb-text-muted);
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
  text-decoration: none;
  font-weight: 700;
}

.jb-breadcrumb-home:hover {
  background: var(--jb-bg);
  color: var(--brand-navy);
}

.jb-breadcrumb-home-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

/* ===== جداکننده ===== */
.jb-breadcrumb-sep {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--brand-navy);
  opacity: 0.8;
}

/* ===== لینک‌های میانی ===== */
.jb-breadcrumb-link {
  padding: 5px 8px;
  border-radius: 5px;
  color: var(--jb-text-muted);
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
  text-decoration: none;
  font-weight: 700;
}

.jb-breadcrumb-link:hover {
  background: var(--jb-bg);
  color: var(--brand-navy);
}

/* ===== آیتم فعال (آخرین) ===== */
.jb-breadcrumb-current {
  display: inline-flex;
  align-items: center;
  color: var(--brand-navy);
  font-weight: 600;
}

/* ===== ریسپانسیو ===== */
@media (min-width: 640px) {
  .jb-breadcrumb {
    font-size: 0.85rem;
    gap: 4px;
  }
}

@media (min-width: 1024px) {
  .jb-breadcrumb {
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .jb-breadcrumb {
    gap: 6px;
    font-size: 0.72rem;
  }

  .jb-breadcrumb-home span:not(.jb-breadcrumb-home-icon) {
    display: none;
  }

  .jb-breadcrumb-current-dot {
    display: none;
  }
}
</style>
