<template>
  <div class="jb-filter-box">
    <div class="jb-available-header">
      <div class="jb-available-title-wrap">
        <span class="jb-filter-box-dot"></span>
        <h3 class="jb-available-title">حالت نمایش</h3>
      </div>
    </div>

    <div class="jb-available-row">
      <p class="jb-available-label">فقط کالاهای موجود</p>
      <label class="jb-switch">
        <input type="checkbox" v-model="localOnlyAvailable" />
        <span class="jb-slider">
          <span class="jb-slider-dot"></span>
        </span>
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  onlyAvailable: { type: Boolean, default: false },
});

const emit = defineEmits(["update:onlyAvailable"]);
const localOnlyAvailable = ref(props.onlyAvailable);

watch(localOnlyAvailable, (val) => emit("update:onlyAvailable", val));
watch(
  () => props.onlyAvailable,
  (val) => (localOnlyAvailable.value = val),
);
</script>

<style scoped>
/* =========================================================
   کامپوننت فیلتر حالت نمایش (فقط کالاهای موجود) - پالت میراز هوم
   ========================================================= */

.jb-filter-box {
  background: var(--accent-fade, #ffffff);
  border: 1.5px solid var(--jb-border);
  border-radius: 8px;
  overflow: hidden;
  padding: 14px 16px;
  transition: all 0.25s ease;
}

.jb-available-header {
  margin-bottom: 14px;
}

.jb-available-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.jb-filter-box-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.1);
}

.jb-available-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-available-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 4px;
}

.jb-available-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--jb-text-soft);
}

/* سوییچ */
.jb-switch {
  position: relative;
  display: inline-block;
  width: 52px;
  height: 28px;
  flex-shrink: 0;
}

.jb-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.jb-slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background: var(--jb-bg);
  border-radius: 999px;
  transition: all 0.3s ease;
  border: 1.5px solid var(--jb-border-subtle);
}

.jb-slider-dot {
  position: absolute;
  top: 50%;
  right: 4px;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--accent-fade, #ffffff);
  box-shadow: 0 2px 6px rgba(6, 1, 41, 0.12);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.jb-switch input:checked + .jb-slider {
  background: var(--brand-navy);
  border-color: var(--brand-navy);
  box-shadow: 0 3px 10px rgba(6, 1, 41, 0.22);
}

.jb-switch input:checked + .jb-slider .jb-slider-dot {
  right: calc(100% - 22px);
  box-shadow: 0 2px 8px rgba(6, 1, 41, 0.18);
}
</style>
