<!-- app/components/shared/MobileBottomNav.vue -->
<template>
  <nav dir="rtl" aria-label="ناوبری اصلی موبایل" class="miraz-bottom-nav">
    <div class="miraz-bottom-nav__bar">
      <template v-for="item in items" :key="item.key">
        <!-- سبد خرید: سایدبار سراسری را باز می‌کند -->
        <button
          v-if="item.key === 'cart'"
          type="button"
          class="miraz-bottom-nav__item"
          aria-label="سبد خرید"
          @click="openCart"
        >
          <span class="miraz-bottom-nav__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M6.5 8.5h11l1 11.5h-13z" />
              <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
            </svg>
            <span v-if="cartCount > 0" class="miraz-bottom-nav__badge">
              {{ cartCount > 99 ? "99+" : cartCount }}
            </span>
          </span>
          <span class="miraz-bottom-nav__label">{{ item.label }}</span>
        </button>

        <!-- پنل کاربری: لاگین‌نشده → مودال، لاگین‌شده → /panel -->
        <button
          v-else-if="item.key === 'profile'"
          type="button"
          class="miraz-bottom-nav__item"
          :class="{ 'is-active': isActive(item) }"
          :aria-label="user ? 'پنل کاربری' : 'ورود و عضویت'"
          @click="handleProfileClick"
        >
          <span class="miraz-bottom-nav__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
            >
              <circle cx="12" cy="7.5" r="3.5" />
              <path d="M4.7 21a7.3 7.3 0 0 1 14.6 0" />
            </svg>
          </span>
          <span class="miraz-bottom-nav__label">{{ item.label }}</span>
        </button>

        <!-- خانه / محصولات -->
        <NuxtLink
          v-else
          :to="item.to"
          class="miraz-bottom-nav__item"
          :class="{ 'is-active': isActive(item) }"
          :aria-current="isActive(item) ? 'page' : undefined"
        >
          <span class="miraz-bottom-nav__icon" aria-hidden="true">
            <svg
              v-if="item.key === 'home'"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M3.5 10.7 12 3.8l8.5 6.9v9.1a1.7 1.7 0 0 1-1.7 1.7h-4.4v-6.1H9.6v6.1H5.2a1.7 1.7 0 0 1-1.7-1.7z"
              />
            </svg>

            <svg
              v-else
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            >
              <rect x="4" y="4" width="6" height="6" rx="2" />
              <rect x="14" y="4" width="6" height="6" rx="2" />
              <rect x="4" y="14" width="6" height="6" rx="2" />
              <rect x="14" y="14" width="6" height="6" rx="2" />
            </svg>
          </span>
          <span class="miraz-bottom-nav__label">{{ item.label }}</span>
        </NuxtLink>
      </template>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { storeToRefs } from "pinia";
import { useSettingStore } from "~/store/settings";
import { useAuth } from "~/composables/useAuth";

const route = useRoute();

const settingStore = useSettingStore();
const { user } = storeToRefs(settingStore);

const { loginModal } = useAuth();

/* ---------------- آیتم‌ها ---------------- */
const items = [
  { key: "home", label: "خانه", to: "/", match: ["/"] },
  { key: "products", label: "محصولات", to: "/products", match: ["/products"] },
  { key: "cart", label: "سبد خرید", to: null, match: [] },
  { key: "profile", label: "پنل کاربری", to: "/panel", match: ["/panel"] },
];

function isActive(item) {
  if (!item.match.length) return false;
  return item.match.some((path) =>
    path === "/" ? route.path === "/" : route.path.startsWith(path),
  );
}

/* ---------------- پروفایل ---------------- */
function handleProfileClick() {
  if (user.value) {
    navigateTo("/panel");
    return;
  }

  // عیناً مثل HeaderBtnProfile
  if (import.meta.client) {
    localStorage.setItem("lastPage", route.fullPath);
  }
  loginModal.value = route.fullPath;
}

/* ---------------- سبد خرید ---------------- */
function openCart() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("open-cart-sidebar"));
}

/* ---------------- تعداد سبد (هم‌منبع با هدر) ---------------- */
const cartCount = ref(0);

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
  cartCount.value = readCartCount();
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
</script>

<style scoped>
/* =========================================================
   نوبار پایین موبایل — پالت میراز هوم
   ========================================================= */
.miraz-bottom-nav {
  position: fixed;
  z-index: 40;
  right: max(12px, env(safe-area-inset-right));
  left: max(12px, env(safe-area-inset-left));
  bottom: max(10px, env(safe-area-inset-bottom));
  display: block;
}

.miraz-bottom-nav__bar {
  display: flex;
  align-items: stretch;
  justify-content: space-around;
  gap: 2px;
  min-height: 64px;
  padding: 0 6px;
  background: #ffffff;
  border: 1px solid var(--jb-border, #b4b4b9);
  border-radius: 999px;
  box-shadow:
    0 6px 20px rgba(6, 1, 41, 0.1),
    0 1px 4px rgba(6, 1, 41, 0.05);
}

.miraz-bottom-nav__item {
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 6px 2px;
  border: 0;
  background: transparent;
  color: var(--jb-text-muted, #696973);
  font-family: inherit;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.3;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.miraz-bottom-nav__item:hover {
  color: var(--brand-navy, #060129);
}

.miraz-bottom-nav__item.is-active {
  color: var(--brand-navy, #060129);
  font-weight: 800;
}

.miraz-bottom-nav__item:active {
  transform: scale(0.96);
}

.miraz-bottom-nav__item:focus-visible {
  outline: 2px solid var(--brand-navy, #060129);
  outline-offset: -4px;
  border-radius: 999px;
}

.miraz-bottom-nav__icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}

.miraz-bottom-nav__icon svg {
  display: block;
  width: 23px;
  height: 23px;
}

.miraz-bottom-nav__label {
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* بج تعداد سبد خرید */
.miraz-bottom-nav__badge {
  position: absolute;
  top: -7px;
  right: -9px;
  display: grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border: 2px solid #ffffff;
  border-radius: 999px;
  background: var(--brand-navy, #060129);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
  line-height: 1;
}

/* فقط موبایل/تبلت کوچک — هماهنگ با breakpoint هدر */
@media (min-width: 768px) {
  .miraz-bottom-nav {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .miraz-bottom-nav__item {
    transition: none;
  }
}
</style>
