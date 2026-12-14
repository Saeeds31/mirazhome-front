<template>
  <div class="jb-profile-card">
    <!-- ===== هدر ===== -->
    <div class="jb-profile-header">
      <h2 class="jb-profile-header-title">
        <span class="jb-profile-header-icon">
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
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </span>
        اطلاعات کاربری
      </h2>
    </div>

    <!-- خط بریده‌بریده -->
    <div class="jb-divider"></div>

    <!-- ===== لودینگ ===== -->
    <div v-if="profilePending" class="jb-state-block">
      <SharedLoadingSpinner size="lg" />
    </div>

    <!-- ===== اطلاعات ===== -->
    <div v-else-if="profileData" class="jb-profile-grid">
      <!-- نام و نام خانوادگی -->
      <div class="jb-profile-field">
        <div class="jb-field-icon">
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
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        <div class="jb-field-content">
          <span class="jb-field-label">نام و نام خانوادگی</span>
          <span class="jb-field-value">
            {{ profileData?.user?.full_name || "-" }}
          </span>
        </div>
      </div>

      <!-- کد ملی -->
      <div class="jb-profile-field">
        <div class="jb-field-icon">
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
              d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.418.835 2.83 2M9 14a3.001 3.001 0 00-2 2M15 11h.01V14h3v-3H15zm0 0h3m-3 4h.01v.01H15V15zm0 0h3v.01H15V15z"
            />
          </svg>
        </div>
        <div class="jb-field-content">
          <span class="jb-field-label">کد ملی</span>
          <span class="jb-field-value jb-field-value-mono" dir="ltr">
            {{ profileData?.user?.national_code || "-" }}
          </span>
        </div>
      </div>

      <!-- ایمیل -->
      <div class="jb-profile-field">
        <div class="jb-field-icon">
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
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
        <div class="jb-field-content">
          <span class="jb-field-label">ایمیل</span>
          <span class="jb-field-value jb-field-value-mono" dir="ltr">
            {{ profileData?.user?.email || "-" }}
          </span>
        </div>
      </div>

      <!-- شماره تماس -->
      <div class="jb-profile-field">
        <div class="jb-field-icon">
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
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
        </div>
        <div class="jb-field-content">
          <span class="jb-field-label">شماره تماس</span>
          <span class="jb-field-value jb-field-value-mono" dir="ltr">
            {{ profileData?.user?.mobile || "-" }}
          </span>
        </div>
      </div>
    </div>

    <!-- ===== دکمه ویرایش ===== -->
    <div v-if="profileData" class="jb-profile-actions">
      <button type="button" class="jb-edit-btn" @click="showModal = true">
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
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          />
        </svg>
        <span>ویرایش اطلاعات</span>
      </button>
    </div>

    <!-- مودال -->
    <panelEditUserModal
      :show="showModal"
      :userData="profileData?.user"
      @close="showModal = false"
      @save="handleSave"
    />
  </div>
</template>

<script setup>
import { useApi } from "@/composables/api/useApi";
import { ref } from "vue";

definePageMeta({
  layout: "panel",
  middleware: "auth",
});

const { getUserProfile } = useApi();

const {
  data: profileData,
  pending: profilePending,
  refresh: refreshProfile,
} = await useAsyncData(
  "userProfile",
  async () => {
    try {
      return await getUserProfile();
    } catch (error) {
      console.error("❌ Failed to fetch user profile:", error);
      return { data: null };
    }
  },
  {
    lazy: true,
    server: false,
  },
);

const showModal = ref(false);

async function handleSave() {
  await refreshProfile();
}
useSeoMeta({
  title: () => " پنل کاربری | سیسمونی جاوید",
  description: "  کاربر در پنل اختصاصی",
  robots: "noindex, nofollow",
});

useHead({
  link: [{ rel: "canonical", href: "https://mirazhome.ir/panel" }],
  // 🔹 جلوگیری از ایندکس شدن با متا تگ اضافی برای اطمینان بیشتر
  meta: [
    { name: "robots", content: "noindex, nofollow, noarchive, nosnippet" },
  ],
});
</script>

<style scoped>
/* اطلاعات کاربری — پالت میراز هوم */
.jb-profile-card {
  --profile-ink: var(--brand-navy, #060129);
  --profile-hover: var(--bg-secondary-fade, #100b33);
  --profile-white: var(--accent-fade, #fff);
  --profile-line: var(--jb-border-subtle, #dcdcde);
  --profile-soft: var(--jb-pink-50, #fff);
  --profile-icon-bg: var(--jb-pink-100, #dcdcde);
  --profile-on-navy: var(--text-primery, #fff);

  min-inline-size: 0;
  padding: 24px;
  border: 1px solid var(--jb-pink-200);
  border-radius: 12px;
  background: var(--profile-white);
  color: var(--profile-ink);
  box-shadow: var(--jb-shadow-sm, 0 4px 16px rgb(6 1 41 / 6%));
}

.jb-profile-header-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--profile-ink);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.5;
}

.jb-profile-header-icon,
.jb-field-icon {
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 8px;
}

.jb-profile-header-icon {
  inline-size: 36px;
  block-size: 36px;
  background: var(--profile-ink);
  color: var(--profile-on-navy);
}

.jb-divider {
  border-block-start: 1px solid var(--profile-line);
  margin-block: 16px 20px;
}

.jb-state-block {
  display: grid;
  place-items: center;
  min-block-size: 144px;
  padding: 24px 16px;
}

.jb-profile-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}

@media (min-width: 768px) {
  .jb-profile-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.jb-profile-field {
  display: flex;
  align-items: center;
  gap: 12px;
  min-inline-size: 0;
  padding: 14px;
  border: 1px solid var(--profile-line);
  border-radius: 10px;
  background: var(--profile-soft);
}

.jb-field-icon {
  inline-size: 40px;
  block-size: 40px;
  background: var(--profile-icon-bg);
  color: var(--profile-ink);
}

.jb-field-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-inline-size: 0;
}

.jb-field-label,
.jb-field-value {
  color: var(--profile-ink);
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.jb-field-label {
  font-size: 0.75rem;
  font-weight: 600;
}

.jb-field-value {
  font-size: 0.9rem;
  font-weight: 600;
}

.jb-field-value-mono {
  font-variant-numeric: tabular-nums;
  text-align: end;
  unicode-bidi: isolate;
}

.jb-profile-actions {
  display: flex;
  justify-content: flex-start;
  margin-block-start: 20px;
  padding-block-start: 16px;
  border-block-start: 1px solid var(--profile-line);
}

.jb-edit-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-block-size: 44px;
  padding: 8px 18px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: var(--profile-ink);
  color: var(--profile-on-navy);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 160ms ease;
}

.jb-edit-btn svg {
  flex: none;
}

@media (hover: hover) {
  .jb-edit-btn:hover {
    background: var(--profile-hover);
  }
}

.jb-edit-btn:active {
  background: var(--profile-hover);
}

.jb-edit-btn:focus-visible {
  outline: 2px solid var(--profile-ink);
  outline-offset: 3px;
}

@media (max-width: 640px) {
  .jb-profile-card {
    padding: 16px;
  }

  .jb-profile-header-title {
    font-size: 1rem;
  }

  .jb-profile-header-icon {
    inline-size: 32px;
    block-size: 32px;
  }

  .jb-profile-field {
    padding: 12px;
  }

  .jb-field-icon {
    inline-size: 36px;
    block-size: 36px;
  }

  .jb-edit-btn {
    inline-size: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-edit-btn {
    transition: none;
  }
}
</style>
