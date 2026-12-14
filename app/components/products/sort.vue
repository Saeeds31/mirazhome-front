<template>
  <div class="jb-sort-bar mb-2">
    <div class="jb-sort-label">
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
          d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
        />
      </svg>
      <span>مرتب‌سازی:</span>
    </div>

    <ul class="jb-sort-list">
      <li
        v-for="option in sortOptions"
        :key="option.label"
        :class="{ active: selectedLabel === option.label }"
        @click="selectSort(option)"
        class="jb-sort-item"
      >
        {{ option.label }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: String, default: "newest" },
});

const emit = defineEmits(["update:modelValue"]);

const sortOptions = [
  { label: "جدیدترین", value: "newest" },
  { label: "ارزان‌ترین", value: "cheapest" },
  { label: "گران‌ترین", value: "expensive" },
  { label: "پرفروش‌ترین", value: "best_selling" },
];

const selectedLabel = ref(
  sortOptions.find((opt) => opt.value === props.modelValue)?.label ||
    "جدیدترین",
);

watch(
  () => props.modelValue,
  (newVal) => {
    const found = sortOptions.find((opt) => opt.value === newVal);
    selectedLabel.value = found ? found.label : "جدیدترین";
  },
);

const selectSort = (option) => {
  selectedLabel.value = option.label;
  emit("update:modelValue", option.value);
};
</script>

<style scoped>
.jb-sort-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  background: var(--brand-sage);
  border: 1px solid var(--border-light);
  border-radius: 8px;
  flex-wrap: wrap;
}

.jb-sort-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-strong);
  flex-shrink: 0;
}

.jb-sort-label svg {
  color: var(--text-strong);
}

.jb-sort-list {
  display: flex;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
  flex-wrap: nowrap;
  overflow-x: auto;
  scrollbar-width: none;
}

.jb-sort-item {
  padding: 7px 14px;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-muted);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.15s ease;
  user-select: none;
}

.jb-sort-item:hover {
  background: var(--accent);
  border-color: var(--border-light);
  color: var(--bg-secondary);
}

/* حالت اکتیو: هماهنگ با دکمه اصلی (سرمه‌ای برند با متن سفید) */
.jb-sort-item.active {
  background: var(--bg-secondary);
  color: #ffffff;
  border-color: var(--bg-secondary);
  box-shadow: var(--shadow);
}

@media (max-width: 768px) {
  .jb-sort-bar {
    padding: 12px;
    gap: 10px;
    background: transparent;
    border: none;
  }

  .jb-sort-item {
    padding: 6px 12px;
    font-size: 0.75rem;
  }
}
</style>
