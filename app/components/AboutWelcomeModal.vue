<!-- app/components/AboutWelcomeModal.vue -->
<template>
  <Teleport to="body">
    <transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isVisible"
        class="jb-welcome-overlay fixed inset-0 z-[9999] flex items-center justify-center p-4"
        @click.self="closeModal"
      >
        <transition
          enter-active-class="transition ease-out duration-300"
          enter-from-class="transform opacity-0 scale-95 translate-y-4"
          enter-to-class="transform opacity-100 scale-100 translate-y-0"
          leave-active-class="transition ease-in duration-200"
          leave-from-class="transform opacity-100 scale-100"
          leave-to-class="transform opacity-0 scale-95"
        >
          <div
            v-if="isVisible"
            class="jb-welcome-card relative w-full max-w-md rounded-2xl p-6 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
          >
            <!-- دکمه بستن -->
            <button
              @click="closeModal"
              aria-label="بستن"
              class="jb-welcome-close absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center transition"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <!-- آیکون -->
            <div class="jb-welcome-icon-wrap mx-auto mb-4 w-16 h-16 rounded-full flex items-center justify-center">
              <svg
                class="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>

            <!-- عنوان -->
            <h2
              id="welcome-title"
              class="jb-welcome-title text-center text-xl font-extrabold mb-2"
            >
              از دیدن سایت ما سپاسگزاریم 🌹
            </h2>

            <!-- متن -->
            <p class="jb-welcome-text text-center text-sm leading-7 mb-6">
              خوشحالیم که به میراز هوم سر زدید. برای اطلاع از آخرین محصولات،
              تخفیف‌ها و پیشنهادهای ویژه، همین حالا ثبت‌نام کنید و در کنار ما
              باشید.
            </p>

            <!-- دکمه ثبت‌نام (شبیه دکمه هدر) -->
            <button
              @click="handleRegister"
              class="jb-welcome-register-btn w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-bold"
            >
              <span class="whitespace-nowrap">عضویت و اطلاع از جدیدترین‌ها</span>
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </button>

            <!-- دکمه بعداً -->
            <button
              @click="closeModal"
              class="jb-welcome-later-btn w-full mt-3 py-2 text-xs font-semibold transition"
            >
              بعداً، شاید دفعه بعد
            </button>
          </div>
        </transition>
      </div>
    </transition>
  </Teleport>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useSettingStore } from "~/store/settings";
import { useAuth } from "~/composables/useAuth";

const STORAGE_KEY = "miraz_welcome_seen";

const settingStore = useSettingStore();
const { user } = storeToRefs(settingStore);
const { loginModal } = useAuth();

const isVisible = ref(false);

onMounted(() => {
  // اگر کاربر قبلاً پاپ‌آپ را دیده باشد، نمایش داده نشود
  const hasSeen = localStorage.getItem(STORAGE_KEY);
  if (hasSeen) return;

  // اگر کاربر وارد شده باشد، نیازی به فراخوانی ثبت‌نام نیست (اختیاری)
  // اگر می‌خواهید حتی برای کاربر واردشده هم نمایش داده شود، این شرط را حذف کنید
  if (user.value) {
    localStorage.setItem(STORAGE_KEY, "1");
    return;
  }

  // نمایش با کمی تأخیر برای حس بهتر
  setTimeout(() => {
    isVisible.value = true;
  }, 800);
});

const closeModal = () => {
  isVisible.value = false;
  localStorage.setItem(STORAGE_KEY, "1");
};

const handleRegister = () => {
  // ذخیره وضعیت دیده‌شدن
  localStorage.setItem(STORAGE_KEY, "1");
  isVisible.value = false;

  // فراخوانی مودال ثبت‌نام (همان مکانیزم هدر)
  const route = useRoute();
  localStorage.setItem("lastPage", route.fullPath);
  loginModal.value = route.fullPath;
};
</script>

<style scoped>
.jb-welcome-overlay {
  background: rgba(6, 1, 41, 0.55);
  backdrop-filter: blur(4px);
}

.jb-welcome-card {
  background: #ffffff;
  border: 1px solid #dcdfd7;
  box-shadow: 0 25px 60px rgba(6, 1, 41, 0.25);
}

.jb-welcome-close {
  color: #060129;
  background: transparent;
  border: 1.5px solid #dcdfd7;
}

.jb-welcome-close:hover {
  background: #f3f4f0;
  transform: rotate(90deg);
}

.jb-welcome-icon-wrap {
  background: var(--accent-fade, #f3f4f0);
  color: #060129;
  border: 1.5px solid #dcdfd7;
}

.jb-welcome-title {
  color: #060129;
}

.jb-welcome-text {
  color: #4b5563;
}

/* دکمه ثبت‌نام: دقیقاً هم‌سبک دکمه‌های هدر (پس‌زمینه شفاف، کادر و متن سرمه‌ای) */
.jb-welcome-register-btn {
  background: transparent !important;
  border: 1.5px solid #060129 !important;
  color: #060129 !important;
  border-radius: 8px;
  min-height: 46px;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.jb-welcome-register-btn:hover {
  background: var(--accent-fade, #f3f4f0);
  transform: translateY(-1px);
}

.jb-welcome-register-btn svg {
  filter: brightness(0);
  opacity: 0.9;
}

.jb-welcome-later-btn {
  color: #6b7280;
  background: transparent;
  border: none;
  cursor: pointer;
}

.jb-welcome-later-btn:hover {
  color: #060129;
}
</style>