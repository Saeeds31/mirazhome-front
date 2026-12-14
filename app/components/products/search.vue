<template>
  <form @submit.prevent="onSubmit" class="jb-search-box mb-3 mt-3">
    <div class="jb-search-header">
      <span class="jb-filter-box-dot"></span>
      <h3 class="jb-search-title">جستجو کنید</h3>
    </div>

    <div class="jb-search-input-wrap">
      <input
        v-model="localQuery"
        class="jb-search-input"
        type="search"
        placeholder="نام محصول را وارد کنید..."
      />
      <button type="submit" class="jb-search-btn" aria-label="جستجو">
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
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: String, default: "" },
});

const emit = defineEmits(["update:modelValue", "search"]);
const localQuery = ref(props.modelValue);

watch(localQuery, (val) => emit("update:modelValue", val));

function onSubmit() {
  emit("search", localQuery.value);
}
</script>

<style scoped>
.jb-search-box {
  background: var(--accent-fade, #ffffff);
  border: 1px solid var(--jb-border);
  border-radius: 8px;
  padding: 14px 16px;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.jb-search-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.jb-filter-box-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.1);
}

.jb-search-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-search-input-wrap {
  position: relative;
}

.jb-search-input {
  width: 100%;
  padding: 10px 42px 10px 14px;
  background: var(--accent-fade, #ffffff);
  border: 1px solid var(--jb-border-subtle);
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--brand-navy);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
  outline: none;
  font-family: inherit;
}

.jb-search-input::placeholder {
  color: var(--jb-text-muted);
  font-weight: 500;
  opacity: 0.7;
}

.jb-search-input:focus {
  border-color: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.08);
}

.jb-search-btn {
  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  border: none;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
  box-shadow: var(--jb-shadow-sm);
}

.jb-search-btn:hover {
  background: var(--jb-pink-500);
  transform: translateY(-50%) scale(1.03);
  box-shadow: var(--jb-shadow-md);
}
</style>
