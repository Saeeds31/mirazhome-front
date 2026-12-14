<template>
  <div class="jb-filter-box mb-3 mt-3">
    <div class="jb-price-header">
      <span class="jb-filter-box-dot"></span>
      <h3 class="jb-price-title">محدوده قیمت</h3>
    </div>

    <div class="jb-price-inputs">
      <div class="jb-price-input-wrap">
        <span class="jb-price-label">از</span>
        <input
          type="number"
          v-model.number="localPriceRange[0]"
          class="jb-price-input"
          :placeholder="
            Number(mainPriceRange.min_price).toLocaleString('fa-IR')
          "
          min="0"
        />
      </div>
      <span class="jb-price-sep">تا</span>
      <div class="jb-price-input-wrap">
        <span class="jb-price-label">تا</span>
        <input
          type="number"
          v-model.number="localPriceRange[1]"
          class="jb-price-input"
          :placeholder="
            Number(mainPriceRange.max_price).toLocaleString('fa-IR')
          "
          min="0"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  priceRange: { type: Array },
  mainPriceRange: { type: Object },
});

const emit = defineEmits(["update:priceRange"]);
const localPriceRange = ref([...props.priceRange]);

watch(localPriceRange, (newVal) => emit("update:priceRange", newVal), {
  deep: true,
});
watch(
  () => props.priceRange,
  (newVal) => {
    localPriceRange.value = [...newVal];
  },
  { deep: true },
);
</script>

<style scoped>
/* =========================================================
   کامپوننت فیلتر محدوده قیمت - پالت میراز هوم (مینیمال)
   ========================================================= */

.jb-filter-box {
  background: var(--accent-fade, #ffffff);
  border: 1.5px solid var(--jb-border);
  border-radius: 8px;
  padding: 14px 16px;
  transition: all 0.25s ease;
}

.jb-price-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
}

.jb-filter-box-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.1);
}

.jb-price-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-price-inputs {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.jb-price-input-wrap {
  flex: 1;
  position: relative;
}

.jb-price-label {
  position: absolute;
  top: -8px;
  right: 10px;
  padding: 0 6px;
  background: var(--jb-bg);
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--jb-text-soft);
  border-radius: 3px;
  border: 1px solid var(--jb-border-subtle);
  line-height: 1.2;
}

.jb-price-input {
  width: 100%;
  padding: 9px 12px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border-subtle);
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--brand-navy);
  outline: none;
  transition: all 0.2s ease;
  text-align: center;
  font-family: inherit;
}

.jb-price-input:focus {
  background: var(--accent-fade, #ffffff);
  border-color: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.08);
}

.jb-price-input::placeholder {
  color: var(--jb-text-muted);
  font-weight: 600;
  opacity: 0.75;
}

.jb-price-sep {
  color: var(--jb-text-soft);
  font-weight: 600;
  font-size: 0.82rem;
  padding-bottom: 10px;
}
</style>
