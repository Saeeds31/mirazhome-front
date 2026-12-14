<!-- app/components/header/Search.vue -->
<template>
  <div class="relative w-full">
    <div
      class="jb-header-search-box flex items-center bg-transparent rounded-lg border border-[#060129] overflow-hidden h-12 focus-within:shadow-[0_0_0_2px_#060129] transition-all"
    >
      <!-- اینپوت -->
      <input
        v-model="query"
        @keyup.enter="handleSearch"
        type="text"
        placeholder="جستجوی محصولات …"
        class="jb-header-search-input flex-1 text-sm font-medium px-4 outline-none text-right bg-transparent text-[#060129] placeholder:text-[#6b7280]"
      />

      <!-- دکمه جستجو -->
      <button
        type="button"
        class="jb-header-search-submit w-12 h-full flex items-center justify-center transition-all bg-transparent hover:opacity-75"
        @click="handleSearch"
        aria-label="جستجو"
      >
        <svg
          class="w-5 h-5 text-[#060129]"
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
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const query = ref("");
const router = useRouter();

const handleSearch = () => {
  const q = query.value.trim();
  if (!q) {
    router.push("/products");
    return;
  }
  router.push(`/products?search=${encodeURIComponent(q)}`);
};
</script>
