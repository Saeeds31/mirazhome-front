<template>
  <aside class="jb-panel-sidebar">
    <!-- ===== بخش پروفایل ===== -->
    <div class="jb-profile-card">
      <div class="jb-profile-avatar">
        <svg
          class="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.2"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      </div>

      <p class="jb-profile-name">
        {{ userProfile?.full_name || "کاربر" }}
      </p>
      <p class="jb-profile-mobile" dir="ltr">
        {{ formatMobile(userProfile?.mobile) }}
      </p>
    </div>

    <!-- خط بریده‌بریده -->
    <div class="jb-sidebar-divider"></div>

    <!-- ===== منوها ===== -->
    <ul class="jb-panel-menu">
      <li v-for="(item, index) in menu" :key="index">
        <NuxtLink
          :to="item.to"
          class="jb-panel-menu-item"
          :class="{ 'is-active': route.path === item.to }"
          @click="handleMenuClick(item.to)"
        >
          <span class="jb-panel-menu-icon">
            <component :is="item.icon" class="w-4 h-4" />
          </span>
          <span class="jb-panel-menu-label">{{ item.label }}</span>

          <svg
            v-if="route.path === item.to"
            class="jb-panel-menu-arrow"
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
      </li>

      <!-- دکمه خروج -->
      <li class="jb-panel-logout-li">
        <button
          type="button"
          data-button-plain
          class="jb-panel-logout-btn"
          @click="logout"
        >
          <span class="jb-panel-menu-icon jb-panel-logout-icon">
            <svg
              class="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.2"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </span>
          <span>خروج از حساب</span>
        </button>
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { useRoute, useRouter } from "vue-router";
import { nextTick, ref, watch, computed } from "vue";
import { User, MapPin, ShoppingBag, Heart, Wallet } from "lucide-vue-next";

const route = useRoute();
const router = useRouter();

const pendingScroll = ref(false);

const userProfile = computed(() => {
  if (process.client) {
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        return JSON.parse(userData);
      } catch (error) {
        console.error("❌ Failed to parse user data from localStorage:", error);
        return null;
      }
    }
  }
  return null;
});

const menu = [
  { label: "حساب کاربری", to: "/panel", icon: User },
  { label: "کیف پول", to: "/panel/wallet", icon: Wallet },
  { label: "لیست آدرس‌ها", to: "/panel/addresses", icon: MapPin },
  { label: "پیگیری سفارشات", to: "/panel/orders", icon: ShoppingBag },
  { label: "لیست علاقه‌مندی‌ها", to: "/panel/favorites", icon: Heart },
];

const formatMobile = (mobile) => {
  if (!mobile) return "---";
  const mobileStr = mobile.toString();
  if (mobileStr.length >= 10) {
    return `${mobileStr.slice(0, 4)}***${mobileStr.slice(-3)}`;
  }
  return mobile;
};

const handleMenuClick = (to) => {
  if (process.client && window.innerWidth < 768) {
    if (route.path === to) {
      scrollDown();
      return;
    }
    pendingScroll.value = true;
  }
};

const scrollDown = () => {
  window.scrollBy({
    top: 150,
    behavior: "smooth",
  });
};

watch(
  () => route.path,
  async () => {
    if (!pendingScroll.value) return;
    if (!process.client || window.innerWidth >= 768) {
      pendingScroll.value = false;
      return;
    }

    await nextTick();

    setTimeout(() => {
      scrollDown();
      pendingScroll.value = false;
    }, 300);
  },
);

const logout = () => {
  router.push("/");
};
</script>

<style scoped>
.jb-panel-sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: clamp(14px, 2vw, 20px);
  border: 1px solid var(--border-light);
  border-radius: 12px;
  background: var(--accent-fade);
  color: var(--text);
  box-shadow: var(--jb-shadow-sm, var(--shadow));
}

.jb-profile-card {
  display: grid;
  justify-items: center;
  gap: 6px;
  min-width: 0;
  padding-block: 6px 2px;
  text-align: center;
}

.jb-profile-avatar {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  margin-block-end: 4px;
  border: 1px solid var(--border-light);
  border-radius: 50%;
  background: rgb(6 1 41 / 5%);
  color: var(--bg-secondary);
}

.jb-profile-avatar svg {
  width: 26px;
  height: 26px;
}

.jb-profile-name {
  max-width: 100%;
  margin: 0;
  color: var(--text-strong);
  font-size: 1rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.jb-profile-mobile {
  margin: 0;
  padding: 3px 9px;
  border: 1px solid var(--border-light);
  border-radius: 6px;
  color: var(--text-muted);
  font-size: 0.78rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.jb-sidebar-divider {
  border-block-start: 1px solid var(--border-light);
}

.jb-panel-menu {
  display: grid;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.jb-panel-menu-item,
.jb-panel-logout-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 46px;
  padding: 7px 10px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 700;
  text-align: start;
  text-decoration: none;
  transition:
    background-color 160ms ease,
    border-color 160ms ease;
}

.jb-panel-menu-icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  background: rgb(6 1 41 / 5%);
  color: inherit;
}

.jb-panel-menu-label {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.jb-panel-menu-arrow {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
}

.jb-panel-menu-item.is-active {
  border-color: var(--bg-secondary);
  background: var(--bg-secondary);
  color: var(--text-primery);
}

.jb-panel-menu-item.is-active .jb-panel-menu-icon {
  background: rgb(255 255 255 / 14%);
}

.jb-panel-logout-li {
  margin-block-start: 8px;
  padding-block-start: 10px;
  border-block-start: 1px solid var(--border-light);
}

.jb-panel-logout-btn {
  color: var(--red);
  cursor: pointer;
}

.jb-panel-logout-icon {
  background: rgb(179 38 30 / 8%);
}

@media (hover: hover) {
  .jb-panel-menu-item:not(.is-active):hover {
    border-color: var(--border-light);
    background: var(--jb-pink-100);
  }

  .jb-panel-menu-item.is-active:hover {
    border-color: var(--bg-secondary-fade);
    background: var(--bg-secondary-fade);
  }

  .jb-panel-logout-btn:hover {
    border-color: rgb(179 38 30 / 22%);
    background: rgb(179 38 30 / 6%);
  }
}

.jb-panel-menu-item:focus-visible,
.jb-panel-logout-btn:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.jb-panel-menu-item.is-active:focus-visible {
  outline-color: var(--bg-secondary);
}

@media (prefers-reduced-motion: reduce) {
  .jb-panel-menu-item,
  .jb-panel-logout-btn {
    transition: none;
  }
}
</style>
