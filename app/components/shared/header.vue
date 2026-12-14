<!-- app/components/shared/header.vue -->
<template>
  <header class="jb-header-shell mb-4" dir="rtl">
    <!-- دسکتاپ -->
    <div class="hidden md:block">
      <div class="container jb-header-main">
        <SharedLogo width="120px" height="74px" />

        <div class="jb-header-search">
          <HeaderSearch />
        </div>

        <div class="jb-header-actions">
          <HeaderBtnProfile />

          <button
            type="button"
            class="jb-header-control"
            aria-label="سبد خرید"
            @click="openCartSidebar"
          >
            <span class="jb-header-action-label">سبد خرید</span>
            <span v-if="cartItemsCount > 0" class="jb-header-count">
              {{ cartItemsCount }}
            </span>
            <img src="/icons/bag.svg" alt="" class="jb-header-control-icon" />
          </button>
        </div>
      </div>

      <div class="jb-header-nav">
        <div class="container jb-header-nav-inner">
          <HeaderMenu class="min-w-0 flex-1" />
        </div>
      </div>
    </div>

    <!-- موبایل -->
    <div class="md:hidden">
      <div class="container jb-header-mobile">
        <button
          type="button"
          class="jb-header-control justify-self-start"
          aria-label="باز کردن منو"
          :aria-expanded="isMenuOpen"
          @click="toggleMenu"
        >
          <IconMenu class="h-6 w-6" />
        </button>

        <SharedLogo class="jb-header-mobile-logo" width="80px" height="54px" />

        <div class="jb-header-actions justify-self-end">
          <HeaderBtnProfile />

          <button
            type="button"
            class="jb-header-control"
            aria-label="سبد خرید"
            @click="openCartSidebar"
          >
            <img src="/icons/bag.svg" alt="" class="jb-header-control-icon" />
            <span v-if="cartItemsCount > 0" class="jb-header-count">
              {{ cartItemsCount }}
            </span>
          </button>
        </div>
      </div>

      <div class="container jb-header-mobile-search !pb-4">
        <HeaderSearch />
      </div>

      <transition name="slide">
        <div
          v-if="isMenuOpen"
          class="fixed inset-0 z-[10000] bg-black/60"
          @click="toggleMenu"
        >
          <div
            class="jb-header-drawer fixed right-0 top-0 flex h-full w-[88vw] max-w-[380px] flex-col"
            @click.stop
          >
            <div
              class="jb-header-drawer-top flex shrink-0 items-center justify-between px-4 py-3"
            >
              <SharedLogo width="70px" height="47px" />

              <button
                type="button"
                class="jb-header-control"
                aria-label="بستن منو"
                @click="toggleMenu"
              >
                <IconClose class="h-5 w-5" />
              </button>
            </div>

            <div class="jb-header-drawer-search shrink-0 px-4 py-3">
              <HeaderSearch />
            </div>

            <div
              class="min-h-0 flex-1 overflow-y-auto overscroll-contain jb-scroll"
            >
              <div v-show="activeTab === 'menu'" class="p-4">
                <HeaderMenu :menuToggleFunction="toggleMenu" />
              </div>
            </div>

            <div class="jb-header-drawer-footer shrink-0 px-4 py-3">
              <p class="mb-2 text-xs font-bold">ما را دنبال کنید</p>

              <div class="jb-header-socials flex-wrap">
                <a
                  v-for="item in socialLinks"
                  :key="item.label"
                  :href="item.href"
                  target="_blank"
                  rel="noopener"
                  :title="item.label"
                  class="jb-header-social"
                >
                  <img :src="item.icon" :alt="item.label" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { useApi } from "@/composables/api/useApi";
import { storeToRefs } from "pinia";
import { useSettingStore } from "~/store/settings";
import { useCategoryStore } from "~/store/menu.js";

const categoryStore = useCategoryStore();
const settingStore = useSettingStore();
const { getBase } = useApi();

const isMenuOpen = ref(false);
const activeTab = ref("menu");

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const openCartSidebar = () => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("open-cart-sidebar"));
};

/* ---------------- سبد خرید ---------------- */
const cartItemsCount = ref(0);

const readCartCount = () => {
  if (typeof window === "undefined") return 0;
  try {
    const summary = JSON.parse(localStorage.getItem("cart-summary") || "{}");
    if (typeof summary.totalQuantity === "number") return summary.totalQuantity;
    const guestCart = JSON.parse(localStorage.getItem("guest-cart") || "{}");
    const items = guestCart.items || [];
    return items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  } catch {
    return 0;
  }
};

const syncCartCount = () => {
  cartItemsCount.value = readCartCount();
};

onMounted(() => {
  syncCartCount();
  window.addEventListener("storage", syncCartCount);
  window.addEventListener("cart-updated", syncCartCount);
});

onBeforeUnmount(() => {
  window.removeEventListener("storage", syncCartCount);
  window.removeEventListener("cart-updated", syncCartCount);
});

/* ---------------- دریافت تنظیمات ---------------- */
const { data: baseData } = await useAsyncData(
  "headerBaseData",
  async () => {
    try {
      return await getBase();
    } catch (error) {
      console.error("❌ Failed to fetch base data:", error);
      return { data: { settings: [] } };
    }
  },
  { lazy: true, server: false },
);

/* ---------------- شبکه‌های اجتماعی ---------------- */
const fallbackSocials = [
  { key: "instagram", label: "اینستاگرام", icon: "/icons/instagram.svg" },
  { key: "telegram", label: "تلگرام", icon: "/icons/telegram.svg" },
  { key: "whatsapp", label: "واتساپ", icon: "/icons/whatsapp.svg" },
];

function extractHandle(url) {
  if (!url) return "";
  try {
    const u = new URL(url);
    return u.pathname.replace(/\/+$/, "").replace(/^\//, "") || u.hostname;
  } catch {
    return url;
  }
}

const socialLinks = computed(() => {
  const socials = baseData.value?.data?.settings?.site?.social || {};
  const map = [
    { key: "instagram", label: "اینستاگرام", icon: "/icons/instagram.svg" },
    { key: "telegram", label: "تلگرام", icon: "/icons/telegram.svg" },
    { key: "whatsapp", label: "واتساپ", icon: "/icons/whatsapp.svg" },
    { key: "youtube", label: "یوتیوب", icon: "/icons/youtube.svg" },
    { key: "rubika", label: "روبیکا", icon: "/icons/rubika.png" },
  ];

  const dynamicItems = map
    .filter((item) => socials[item.key])
    .map((item) => ({
      label: item.label,
      href: socials[item.key],
      icon: item.icon,
    }));

  return dynamicItems.length ? dynamicItems : fallbackSocials;
});

/* ---------------- دسته‌بندی‌ها ---------------- */
const categories = ref([]);
const loadingCategories = ref(false);

const fetchCategories = async () => {
  loadingCategories.value = true;
  try {
    const res = await categoryStore.fetchFilters();
    const list = res?.data?.categories || [];
    categories.value = [{ id: 0, title: "همه دسته‌ها" }, ...list];
  } catch {
    categories.value = [{ id: 0, title: "همه دسته‌ها" }];
  } finally {
    loadingCategories.value = false;
  }
};

watch(activeTab, (tab) => {
  if (tab === "categories" && categories.value.length === 0) {
    fetchCategories();
  }
});

watch(isMenuOpen, (open) => {
  if (!open) activeTab.value = "menu";
});
</script>
<style scoped>
.jb-header-shell {
  --header-bg: var(--jb-bg);
  --header-navy: #060129;
  --header-navy-hover: #0e054a;
  --header-border: #8c8d8b;
  --header-text: #060129;
  --header-muted: #6b7280;
  --header-control-height: 42px;

  background: var(--header-bg);
  color: var(--header-text);
  border-bottom: 1px solid var(--header-border);
}

.jb-header-main {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  column-gap: clamp(12px, 2vw, 24px);
  padding-block: 10px;
}

.jb-header-search {
  width: 100%;
  min-width: 0;
  max-width: 580px;
  justify-self: start; /* در RTL، سمت لوگو */
}

.jb-header-nav {
  background: var(--header-bg);
  border-top: none;
  padding-bottom: 10px;
}

.jb-header-nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 48px;
  padding-block: 4px;
}

.jb-header-mobile {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  padding-block: 6px;
}

.jb-header-actions,
.jb-header-socials {
  display: flex;
  align-items: center;
  gap: 8px;
}

.jb-header-socials {
  flex-shrink: 0;
}

.jb-header-control {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 8px;
  min-width: 42px;
  height: var(--header-control-height, 42px);
  padding-inline: 14px;
  border: 1px solid var(--header-navy);
  border-radius: 8px;
  background-color: var(--header-navy);
  color: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
}

.jb-header-control:hover {
  background-color: var(--header-navy-hover);
  border-color: var(--header-navy-hover);
  transform: translateY(-1px);
}

.jb-header-control-icon {
  width: 20px;
  height: 20px;
  filter: brightness(0) invert(1);
}

/* دکمه یوزر / پروفایل: پس‌زمینه شفاف و کادر سرمه‌ای برند */
.jb-header-shell :deep(.jb-header-profile-trigger) {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 8px;
  min-width: 42px;
  height: 42px;
  padding-inline: 12px;
  border: 1.5px solid var(--header-navy) !important;
  border-radius: 8px;
  background: transparent !important;
  background-color: transparent !important;
  color: var(--header-navy) !important;
  cursor: pointer;
  transition: all 0.2s ease;
}

.jb-header-shell :deep(.jb-header-profile-trigger:hover) {
  background-color: #dcdfd7 !important;
  border-color: var(--header-navy) !important;
}

.jb-header-shell :deep(.jb-header-profile-icon) {
  width: 20px;
  height: 20px;
  filter: none;
}

.jb-header-social {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  border: 1px solid var(--header-navy);
  border-radius: 8px;
  background: transparent;
  transition: all 0.2s ease;
}

.jb-header-social:hover {
  background: var(--header-border);
  border-color: var(--header-navy);
  transform: translateY(-1px);
}

.jb-header-social img {
  display: block;
  width: 18px;
  height: 18px;
  object-fit: contain;
}

.jb-header-action-label,
.jb-header-shell :deep(.jb-header-profile-label) {
  display: none;
  color: inherit;
  font-size: 0.825rem;
  font-weight: 700;
  white-space: nowrap;
}

@media (min-width: 1024px) {
  .jb-header-action-label,
  .jb-header-shell :deep(.jb-header-profile-label) {
    display: inline-block;
  }
}

.jb-header-count {
  position: absolute;
  inset-block-start: -6px;
  inset-inline-end: -6px;
  display: grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding-inline: 4px;
  border: 2px solid #ffffff;
  border-radius: 999px;
  background: #dcdfd7;
  color: var(--header-navy);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
}

/* باکس سرچ: پس‌زمینه شفاف و کادر سرمه‌ای برند */
.jb-header-shell :deep(.jb-header-search-box) {
  background: transparent !important;
  background-color: transparent !important;
  border: 1.5px solid var(--header-navy) !important;
  border-radius: 8px;
  transition:
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.jb-header-shell :deep(.jb-header-search-box:focus-within) {
  border-color: var(--header-navy) !important;
  box-shadow: 0 0 0 2px rgba(6, 1, 41, 0.2) !important;
}

.jb-header-shell :deep(.jb-header-search-input) {
  min-width: 0;
  background: transparent !important;
  color: var(--header-navy);
}

.jb-header-shell :deep(.jb-header-search-input::placeholder) {
  color: var(--header-muted);
}

.jb-header-shell :deep(.jb-header-search-submit) {
  width: 44px;
  flex-shrink: 0;
  background: transparent !important;
  background-color: transparent !important;
  border: none !important;
  box-shadow: none !important;
  cursor: pointer;
}

.jb-header-shell :deep(.jb-header-search-submit svg),
.jb-header-shell :deep(.jb-header-search-submit img) {
  background: transparent !important;
  color: var(--header-navy);
}

.jb-header-shell :deep(.jb-header-menu-link),
.jb-header-shell :deep(.jb-header-menu-toggle) {
  border-radius: 6px;
  background: transparent;
  color: var(--jb-pink-800);
  font-weight: 500;
  transition: all 0.2s ease;
}

.jb-header-shell :deep(.jb-header-menu-link:hover),
.jb-header-shell :deep(.jb-header-menu-toggle:hover),
.jb-header-shell :deep(.jb-header-menu-link.active) {
  /* background: #dcdfd7; */
  font-weight: 600;
  color: var(--header-navy);
}

.jb-header-shell :deep(.jb-header-popup) {
  padding: 6px;
  border: 1px solid var(--header-border);
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 10px 25px rgba(6, 1, 41, 0.08);
}

.jb-header-shell :deep(.jb-header-menu-branch) {
  border-color: var(--header-border);
  border-style: solid;
}

.jb-header-shell :deep(.jb-header-logout) {
  color: #b3261e;
}

.jb-header-shell :deep(.jb-header-logout:hover) {
  background: #fdf2f2;
}

.jb-header-drawer {
  background: var(--header-bg);
  box-shadow: -8px 0 24px rgba(6, 1, 41, 0.12);
  color: var(--header-navy);
}

.jb-header-drawer-top {
  background: var(--header-bg);
  border-bottom: 1px solid var(--header-border);
}

.jb-header-drawer-search {
  border-bottom: 1px solid var(--header-border);
}

.jb-header-drawer-footer {
  border-top: 1px solid var(--header-border);
  color: var(--header-muted);
}

.jb-header-shell :deep(:is(a, button):focus-visible) {
  outline: 2px solid var(--header-navy);
  outline-offset: 2px;
}

.jb-header-shell :deep(.jb-header-search-submit:focus-visible) {
  outline: none;
}
/* ===== موبایل: چیدمان فشرده، همبرگر کنار لوگو ===== */
@media (max-width: 767px) {
  /* لوگو دقیقاً کنار همبرگر (سمت راست در RTL) */
  .jb-header-mobile-logo {
    justify-self: center;
    align-self: center;
    margin-inline: 0;
  }

  .jb-header-actions {
    gap: 6px;
    flex-wrap: nowrap;
    min-width: 0;
  }

  /* دکمههای آیکونی جمعوجورتر */
  .jb-header-control {
    padding-inline: 10px;
  }

  .jb-header-shell :deep(.jb-profile-btn) {
    padding-inline: 10px;
    min-width: 42px;
    justify-content: center;
  }

  .jb-header-mobile-search {
    padding-bottom: 8px;
  }
}
/* ===== انیمیشن باز/بسته شدن منوی موبایل ===== */
.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.25s ease;
}

.slide-enter-active .jb-header-drawer,
.slide-leave-active .jb-header-drawer {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}

.slide-enter-from .jb-header-drawer,
.slide-leave-to .jb-header-drawer {
  transform: translateX(100%);
}

@media (prefers-reduced-motion: reduce) {
  .slide-enter-active,
  .slide-leave-active,
  .slide-enter-active .jb-header-drawer,
  .slide-leave-active .jb-header-drawer {
    transition: none;
  }
}
</style>
