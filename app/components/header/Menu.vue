<!-- app/components/shared/HeaderMenu.vue -->
<template>
  <nav class="w-full">
    <!-- ===== دسکتاپ ===== -->
    <ul class="hidden md:flex md:justify-start items-center gap-1 justify-end">
      <li
        v-for="item in menuItems"
        :key="item.id"
        class="relative"
        @mouseenter="openDesktopMenu(item.id)"
        @mouseleave="closeDesktopMenu"
      >
        <NuxtLink
          :to="item.link || '#'"
          class="jb-nav-link jb-header-menu-link inline-flex items-center gap-1"
          :class="{ active: isActive(item.link) }"
        >
          {{ item.title }}
          <svg
            v-if="item.children?.length"
            class="w-3 h-3 opacity-70"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.5"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </NuxtLink>

        <!-- زیرمنو دسکتاپ -->
        <div
          v-if="item.children?.length"
          class="absolute -right-24 top-full z-[1500] pt-2 transition-[opacity,transform] duration-150 motion-reduce:transition-none"
          :class="[
            activeDesktopSub === item.id
              ? 'visible translate-y-0 opacity-100'
              : 'invisible translate-y-1 opacity-0 pointer-events-none',
          ]"
        >
          <ul class="jb-menu-subpanel jb-menu-subpanel--desktop">
            <li v-for="sub in item.children" :key="sub.id">
              <NuxtLink
                :to="sub.link || '#'"
                class="jb-menu-sublink"
                :class="{ 'is-active': isActive(sub.link) }"
                @click="onSubItemClick"
              >
                {{ sub.title }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </li>
    </ul>

    <!-- ===== موبایل ===== -->
    <ul class="md:hidden flex flex-col gap-1">
      <li v-for="item in menuItems" :key="item.id">
        <div class="flex flex-col">
          <div class="flex items-center justify-between">
            <NuxtLink
              :to="item.link || '#'"
              class="flex-1 py-3 text-base font-bold rounded-lg px-2 transition-colors"
              :class="
                isActive(item.link)
                  ? 'text-[#060129] bg-[#dcdfd7]'
                  : 'text-[#060129] hover:bg-[#dcdfd7]/50'
              "
              @click="!item.children?.length && props.menuToggleFunction()"
            >
              {{ item.title }}
            </NuxtLink>

            <button
              v-if="item.children?.length"
              @click="toggleMobileSubmenu(item.id)"
              class="jb-icon-btn p-2 mr-1"
              :aria-expanded="activeMobileSub === item.id"
            >
              <svg
                class="w-4 h-4 text-[#060129] transition-transform"
                :class="{ 'rotate-180': activeMobileSub === item.id }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>

          <!-- زیرمنو موبایل -->
          <ul
            v-if="item.children?.length"
            v-show="activeMobileSub === item.id"
            class="jb-menu-subpanel jb-menu-subpanel--mobile"
          >
            <li v-for="sub in item.children" :key="sub.id">
              <NuxtLink
                :to="sub.link || '#'"
                class="jb-menu-sublink"
                :class="{ 'is-active': isActive(sub.link) }"
                @click="onMobileSubClick"
              >
                {{ sub.title }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute } from "vue-router";
import { useApi } from "@/composables/api/useApi";

const props = defineProps({
  menuToggleFunction: {
    type: Function,
    default: () => {},
  },
});

const route = useRoute();
const activeMobileSub = ref(null);
const activeDesktopSub = ref(null);

const { getBase } = useApi();

const { data: baseResponse } = await useAsyncData(
  "layout-base-data",
  () => getBase(),
  { server: true, lazy: true },
);

const resolveLink = (item) => {
  if (item?.link) return item.link;
  const title = (item?.title || "").trim();
  if (title === "درباره ما") return "/about-us";
  if (title === "تماس با ما") return "/contact-us";
  if (item?.id) return `/products?category_ids=${item.id}`;
  return "#";
};

const normalizeMenus = (rawMenus) => {
  if (!Array.isArray(rawMenus)) return [];
  return rawMenus.map((m) => ({
    id: m.id ?? m.title,
    title: m.title ?? "",
    link: resolveLink(m),
    children: Array.isArray(m.children)
      ? m.children.map((c) => ({
          id: c.id ?? c.title,
          title: c.title ?? "",
          link: resolveLink(c),
        }))
      : [],
  }));
};

const menuItems = computed(() => {
  const data = baseResponse.value?.data ?? baseResponse.value ?? {};
  const items = normalizeMenus(data.menus ?? []);

  const fixedItems = [
    {
      id: "static-about-us",
      title: "درباره ما",
      link: "/about-us",
      children: [],
    },
    {
      id: "static-contact-us",
      title: "تماس با ما",
      link: "/contact-us",
      children: [],
    },
  ];

  const otherItems = items.filter(
    (item) =>
      !fixedItems.some(
        (fixed) =>
          item.link === fixed.link || item.title.trim() === fixed.title,
      ),
  );

  return [...otherItems, ...fixedItems];
});

const isActive = (link) => {
  if (!link || link === "#") return false;
  return route.fullPath === link;
};

/* مدیریت باز و بسته شدن زیرمنوی دسکتاپ */
const openDesktopMenu = (id) => {
  activeDesktopSub.value = id;
};

const closeDesktopMenu = () => {
  activeDesktopSub.value = null;
};

const onSubItemClick = () => {
  // بستن فوری زیرمنو در دسکتاپ پس از کلیک
  activeDesktopSub.value = null;
};

const onMobileSubClick = () => {
  // بستن دراور موبایل پس از کلیک روی آیتم
  props.menuToggleFunction();
};

watch(
  () => route.fullPath,
  () => {
    activeMobileSub.value = null;
    activeDesktopSub.value = null;
  },
);

const toggleMobileSubmenu = (id) => {
  activeMobileSub.value = activeMobileSub.value === id ? null : id;
};
</script>

<style scoped>
.jb-menu-subpanel {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 6px;
  list-style: none;
  border: 1px solid #dcdfd7;
  border-radius: 8px;
  background: #ffffff;
}

.jb-menu-subpanel--desktop {
  width: 200px;
  box-shadow: 0 10px 24px rgba(6, 1, 41, 0.08);
}

.jb-menu-subpanel--mobile {
  margin-block-start: 4px;
  margin-inline-start: 12px;
  background: #f4f6f0;
  border: 1px solid #dcdfd7;
}

.jb-menu-sublink {
  display: block;
  padding: 9px 12px;
  border-radius: 6px;
  color: #060129;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.6;
  overflow-wrap: anywhere;
  text-decoration: none;
  transition:
    background-color 150ms ease,
    color 150ms ease;
}

.jb-menu-sublink:hover,
.jb-menu-sublink:focus-visible,
.jb-menu-sublink.is-active {
  background: #dcdfd7;
  color: #060129;
}
</style>
