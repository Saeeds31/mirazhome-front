<template>
  <div class="jb-filter-box mb-3 mt-3">
    <div class="jb-filter-box-header" @click="collapsed = !collapsed">
      <h3 class="jb-filter-box-title">
        <span class="jb-filter-box-dot"></span>
        سایز
      </h3>
      <button class="jb-filter-collapse-btn" :class="{ 'is-open': !collapsed }">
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
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </div>

    <transition name="jb-collapse">
      <div v-show="!collapsed" class="jb-weight-grid">
        <button
          v-for="(item, index) in weight"
          :key="index"
          type="button"
          @click="selectWeight(item)"
          class="jb-weight-chip"
          :class="{ 'is-active': localSelectedWeight.includes(item) }"
        >
          {{ item }}
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  selectedWeight: { type: Array, default: () => [] },
});

const emit = defineEmits(["update:selectedWeight"]);
const collapsed = ref(false);
const weight = [36, 38, 40, 42, 44, 48];
const localSelectedWeight = ref([...props.selectedWeight]);

watch(localSelectedWeight, (val) => emit("update:selectedWeight", val));
watch(
  () => props.selectedWeight,
  (val) => (localSelectedWeight.value = [...val]),
  { deep: true },
);

function toggleCollapse() {
  collapsed.value = !collapsed.value;
}

function selectWeight(item) {
  if (localSelectedWeight.value.includes(item)) {
    localSelectedWeight.value = [];
  } else {
    localSelectedWeight.value = [item];
  }
}
</script>

<style scoped>
/* استایل‌های هماهنگ با پالت میراز هوم — مینیمال */
.jb-filter-box {
  background: var(--accent-fade, #ffffff);
  border: 1px solid var(--jb-border);
  border-radius: 8px;
  overflow: hidden;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
  box-shadow: var(--jb-shadow-sm);
}

.jb-filter-box:hover {
  /* border-color: var(--jb-border); */
  box-shadow: var(--jb-shadow-md);
}

.jb-filter-box-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  cursor: pointer;
  background: var(--jb-bg);
}

.jb-filter-box-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-filter-box-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.1);
}

.jb-filter-collapse-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  background: var(--jb-border-subtle);
  color: var(--jb-text-soft);
  border: 1px solid var(--jb-border);
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s ease;
  cursor: pointer;
}

.jb-filter-collapse-btn.is-open {
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  border-color: var(--brand-navy);
  transform: rotate(180deg);
}

/* گرید سایز */
.jb-weight-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 12px;
}

.jb-weight-chip {
  padding: 9px 6px;
  background: var(--accent-fade, #ffffff);
  border: 1px solid var(--jb-border);
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--brand-navy);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
  font-family: inherit;
}

.jb-weight-chip:hover {
  border-color: var(--brand-navy);
  background: var(--jb-bg);
  color: var(--jb-text-soft);
}

.jb-weight-chip.is-active {
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  border-color: var(--brand-navy);
  box-shadow: var(--jb-shadow-sm);
}

.jb-collapse-enter-active,
.jb-collapse-leave-active {
  transition: all 0.3s ease;
  max-height: 500px;
  overflow: hidden;
}

.jb-collapse-enter-from,
.jb-collapse-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}
</style>
