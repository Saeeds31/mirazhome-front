<template>
  <div class="lg:hidden jb-mobile-filter">
    <!-- ===== تب‌های بالا ===== -->
    <div class="jb-mf-tabs">
      <button
        v-for="(tab, index) in tabs"
        :key="index"
        @click="openDrawer(tab.key)"
        class="jb-mf-tab"
      >
        <span class="jb-mf-tab-icon">
          <component :is="tab.icon" class="w-4 h-4" />
        </span>
        <span class="jb-mf-tab-label">{{ tab.label }}</span>
      </button>
    </div>

    <!-- ===== Overlay ===== -->
    <transition name="jb-overlay">
      <div
        v-if="drawerOpen"
        class="jb-mf-overlay"
        @click="drawerOpen = false"
      />
    </transition>

    <!-- ===== Drawer ===== -->
    <transition name="jb-slide">
      <div v-if="drawerOpen" class="jb-mf-drawer">
        <!-- هدر -->
        <div class="jb-mf-drawer-header">
          <div class="jb-mf-drawer-header-title">
            <span class="jb-mf-header-icon">
              <component
                :is="tabs.find((t) => t.key === currentTab)?.icon"
                class="w-4 h-4"
              />
            </span>
            <h3>{{ currentTabLabel }}</h3>
          </div>

          <button
            class="jb-mf-close-btn"
            @click="drawerOpen = false"
            aria-label="بستن"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- خط جداکننده بریده‌بریده -->
        <div class="jb-mf-dashed"></div>

        <!-- محتوا -->
        <div class="jb-mf-drawer-body">
          <!-- دسته بندی -->
          <div v-if="currentTab === 'categories'" class="mb-2">
            <ProductsFilters
              v-model:selectedCategories="localSelectedCategories"
              :categories="categories"
            />
          </div>

          <!-- قیمت -->
          <div v-else-if="currentTab === 'price'">
            <ProductsRangprice
              :mainPriceRange="mainPriceRange"
              v-model:priceRange="localPriceRange"
            />
          </div>

          <!-- فیلتر -->
          <div v-else-if="currentTab === 'filter'" class="flex flex-col gap-5">
            <!-- <ProductsWeight v-model:selectedWeight="localSelectedWeight" /> -->
            <ProductsAvailable v-model:onlyAvailable="localOnlyAvailable" />
            <ProductsSearch v-model="localQuery" @search="onSearch" />
          </div>

          <!-- مرتب سازی -->
          <div v-else-if="currentTab === 'sort'" class="jb-mf-sort-list">
            <button
              v-for="option in sortOptions"
              :key="option.value"
              @click="selectSort(option.value)"
              class="jb-mf-sort-item"
              :class="{ 'is-active': localSortBy === option.value }"
            >
              <div class="jb-mf-sort-item-inner">
                <span class="jb-mf-sort-item-icon">
                  <component :is="option.icon" class="w-4 h-4" />
                </span>
                <span class="jb-mf-sort-item-label">{{ option.label }}</span>
              </div>

              <CheckCircle2
                v-if="localSortBy === option.value"
                class="w-5 h-5 jb-mf-sort-check"
              />
            </button>
          </div>
        </div>

        <!-- فوتر -->
        <div class="jb-mf-drawer-footer">
          <button
            class="jb-btn-linear w-full justify-center"
            @click="applyFilters"
          >
            <Filter class="w-4 h-4" />
            <span>اعمال فیلتر</span>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import {
  X,
  CheckCircle2,
  Filter,
  Layers,
  SlidersHorizontal,
  ArrowUpDown,
  Tag,
  Flame,
  Eye,
  BadgePercent,
} from "lucide-vue-next";

import { ref, computed, watch } from "vue";
import { useCategoryStore } from "~/store/menu.js";

const tabs = [
  { key: "categories", label: "دسته‌بندی", icon: Layers },
  { key: "price", label: "محدوده قیمت", icon: SlidersHorizontal },
  { key: "filter", label: "فیلتر", icon: Filter },
  { key: "sort", label: "مرتب‌سازی", icon: ArrowUpDown },
];

const sortOptions = [
  { label: "جدیدترین", value: "newest", icon: Tag },
  { label: "ارزان‌ترین", value: "cheapest", icon: BadgePercent },
  { label: "گران‌ترین", value: "expensive", icon: Eye },
  { label: "پرفروش‌ترین", value: "best_selling", icon: Flame },
];

const categoryStore = useCategoryStore();
await categoryStore.fetchMenuData();

const filters = computed(() => categoryStore.filters);
const categories = computed(() => filters.value?.data?.categories || []);
const mainPriceRange = computed(() => filters.value?.data?.price || []);

const props = defineProps({
  selectedCategories: { type: Array, default: () => [] },
  selectedWeight: { type: Array, default: () => [] },
  onlyAvailable: { type: Boolean, default: false },
  priceRange: { type: Array, default: () => [0, 2000000] },
  query: { type: String, default: "" },
  sortBy: { type: String, default: "newest" },
});

const emit = defineEmits([
  "update:selectedCategories",
  "update:selectedWeight",
  "update:onlyAvailable",
  "update:priceRange",
  "update:query",
  "update:sortBy",
  "apply-filter",
]);

const drawerOpen = ref(false);
const currentTab = ref("");
const currentTabLabel = computed(
  () => tabs.find((t) => t.key === currentTab.value)?.label || "",
);

const localSelectedCategories = ref([...props.selectedCategories]);
const localSelectedWeight = ref([...props.selectedWeight]);
const localOnlyAvailable = ref(props.onlyAvailable);
const localPriceRange = ref([...props.priceRange]);
const localQuery = ref(props.query);
const localSortBy = ref(props.sortBy);

watch(localSelectedCategories, (v) => emit("update:selectedCategories", v));
watch(localSelectedWeight, (v) => emit("update:selectedWeight", v));
watch(localOnlyAvailable, (v) => emit("update:onlyAvailable", v));
watch(localQuery, (v) => emit("update:query", v));

function openDrawer(tab) {
  currentTab.value = tab;
  drawerOpen.value = true;
}

function onSearch() {
  applyFilters();
}

function selectSort(value) {
  localSortBy.value = value;
  emit("update:sortBy", value);
  applyFilters();
}

function applyFilters() {
  emit("update:priceRange", localPriceRange.value);
  emit("apply-filter");
  drawerOpen.value = false;
}
</script>

<style scoped>
/* =========================================================
   فیلتر موبایل - پالت میراز هوم (مینیمال با انحنای ملایم)
   ========================================================= */

.jb-mobile-filter {
  position: relative;
}

.jb-mf-tabs {
  display: flex;
  align-items: stretch;
  overflow-x: auto;
  gap: 4px; /* بود: 8px */
  padding: 8px 6px; /* بود: 10px 8px */
  background: var(--accent-fade, #ffffff);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1.5px solid var(--jb-border);
  border-radius: 8px;
  box-shadow: var(--jb-shadow-sm);
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x proximity;
  scroll-padding-inline: 6px;
  overscroll-behavior-x: contain;
}

.jb-mf-tabs::-webkit-scrollbar {
  display: none;
}

.jb-mf-tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 1 1 auto; /* بود: flex-shrink: 0 ← علت اصلی اسکرول */
  min-width: 0; /* اجازه‌ی جمع شدن */
  gap: 4px; /* بود: 8px */
  padding: 7px 6px; /* بود: 7px 12px */
  background: var(--accent-fade, #ffffff);
  font-size: 0.72rem; /* بود: 0.78rem */
  font-weight: 600;
  line-height: 1.2;
  color: var(--jb-text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  scroll-snap-align: start;
  font-family: inherit;
}

.jb-mf-tab:hover {
  color: var(--brand-navy);
}

.jb-mf-tab-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ===== Overlay ===== */
.jb-mf-overlay {
  position: fixed;
  inset: 0;
  background: rgba(6, 1, 41, 0.5);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  z-index: 40;
}

/* ===== Drawer ===== */
.jb-mf-drawer {
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 88vw;
  max-width: 380px;
  background: var(--accent-fade, #ffffff);
  border-left: 2px solid var(--jb-border);
  box-shadow: var(--jb-shadow-lg);
  z-index: 50;
  display: flex;
  flex-direction: column;
}

/* هدر دراور */
.jb-mf-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: var(--jb-bg);
  border-bottom: 1.5px solid var(--jb-border-subtle);
  flex-shrink: 0;
}

.jb-mf-drawer-header-title {
  display: flex;
  align-items: center;
  gap: 10px;
}

.jb-mf-drawer-header-title h3 {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-mf-header-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  box-shadow: var(--jb-shadow-sm);
}

.jb-mf-close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  background: var(--accent-fade, #ffffff);
  border: 1.5px solid var(--jb-border);
  color: var(--jb-text-soft);
  cursor: pointer;
  transition: all 0.2s ease;
}

.jb-mf-close-btn:hover {
  background: var(--jb-border-subtle);
  color: var(--brand-navy);
  border-color: var(--brand-navy);
}

/* خط جداکننده */
.jb-mf-dashed {
  height: 0;
  border-top: 1.5px solid var(--jb-border);
  margin: 0 16px;
  position: relative;
}

.jb-mf-dashed::before,
.jb-mf-dashed::after {
  content: "";
  position: absolute;
  top: -3.5px;
  width: 6px;
  height: 6px;
  border-radius: 1px;
  background: var(--brand-navy);
}

.jb-mf-dashed::before {
  right: -3px;
}
.jb-mf-dashed::after {
  left: -3px;
}

/* بدنه دراور */
.jb-mf-drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  scrollbar-width: thin;
}

.jb-mf-drawer-body::-webkit-scrollbar {
  width: 4px;
}

.jb-mf-drawer-body::-webkit-scrollbar-thumb {
  background: var(--jb-border);
  border-radius: 2px;
}

/* فوتر دراور */
.jb-mf-drawer-footer {
  flex-shrink: 0;
  padding: 12px 16px;
  background: var(--jb-bg);
  border-top: 1.5px solid var(--jb-border-subtle);
}

.jb-btn-linear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 18px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  border: 1px solid var(--brand-navy);
  border-radius: 5px;
  font-size: 0.88rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  box-shadow: var(--jb-shadow-sm);
  transition: all 0.2s ease;
}

.jb-btn-linear:hover {
  background: var(--jb-pink-500);
  border-color: var(--jb-pink-500);
  box-shadow: var(--jb-shadow-md);
}

/* ===== لیست مرتب‌سازی ===== */
.jb-mf-sort-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jb-mf-sort-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: var(--accent-fade, #ffffff);
  border: 1.5px solid var(--jb-border-subtle);
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}

.jb-mf-sort-item:hover {
  border-color: var(--brand-navy);
  background: var(--jb-bg);
}

.jb-mf-sort-item.is-active {
  background: var(--jb-bg);
  border-color: var(--brand-navy);
  box-shadow: var(--jb-shadow-sm);
}

.jb-mf-sort-item-inner {
  display: flex;
  align-items: center;
  gap: 10px;
}

.jb-mf-sort-item-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  background: var(--jb-bg);
  border: 1px solid var(--jb-border-subtle);
  color: var(--jb-text-soft);
  transition: all 0.2s ease;
}

.jb-mf-sort-item.is-active .jb-mf-sort-item-icon {
  background: var(--brand-navy);
  border-color: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  box-shadow: var(--jb-shadow-sm);
}

.jb-mf-sort-item-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--jb-text-soft);
}

.jb-mf-sort-item.is-active .jb-mf-sort-item-label {
  color: var(--brand-navy);
}

.jb-mf-sort-check {
  color: var(--brand-navy);
}

/* ===== انیمیشن‌ها ===== */
.jb-slide-enter-active,
.jb-slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.jb-slide-enter-from,
.jb-slide-leave-to {
  transform: translateX(100%);
}

.jb-overlay-enter-active,
.jb-overlay-leave-active {
  transition: opacity 0.25s ease;
}

.jb-overlay-enter-from,
.jb-overlay-leave-to {
  opacity: 0;
}
.jb-mf-tab-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px; /* بود: 22px */
  height: 18px;
  flex: 0 0 auto;
  border-radius: 3px;
}

.jb-mf-tab-icon svg {
  width: 15px;
  height: 15px;
}
@media (max-width: 420px) {
  .jb-mf-tab-icon {
    display: none;
  }

  .jb-mf-tab {
    padding: 0px;
    font-size: 0.75rem;
  }
}
</style>
