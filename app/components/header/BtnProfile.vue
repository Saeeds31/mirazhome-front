<!-- app/components/header/BtnProfile.vue -->
<template>
  <!-- ====== وارد نشده ====== -->
  <button
    v-if="!user"
    @click="showLoginModal()"
    aria-label="ورود و عضویت"
    class="jb-profile-btn flex items-center gap-2 py-2 px-4 text-sm font-bold"
  >
    <span class="jb-header-profile-label whitespace-nowrap">ورود و عضویت</span>
    <img src="/icons/user.svg" class="jb-profile-icon w-5 h-5" alt="user" />
  </button>

  <!-- ====== وارد شده ====== -->
  <div v-else class="relative" ref="dropdownRef">
    <button
      @click="toggleDropdown"
      class="jb-profile-btn flex items-center gap-2 py-2 px-3 text-sm font-bold"
    >
      <span
        class="jb-header-profile-label text-xs whitespace-nowrap max-w-[85px] truncate"
      >
        {{ user.full_name || user.mobile }}
      </span>
      <img src="/icons/user.svg" class="jb-profile-icon w-5 h-5" alt="user" />
    </button>

    <transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="isDropdownOpen"
        class="absolute left-0 mt-2 w-52 jb-profile-dropdown z-50 p-1.5"
      >
        <NuxtLink
          to="/panel"
          @click="isDropdownOpen = false"
          class="jb-dropdown-item flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg transition"
        >
          <svg
            class="w-4 h-4"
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
          <span>پنل کاربری</span>
        </NuxtLink>

        <button
          @click="handleLogout"
          class="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg transition mt-1"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          <span>خروج از حساب</span>
        </button>
      </div>
    </transition>
  </div>

  <AuthLoginModal v-if="loginModal" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { storeToRefs } from "pinia";
import { useSettingStore } from "~/store/settings";
import { useAuth, useApiAuth } from "~/composables/useAuth";
import { toast } from "vue3-toastify";

const { logout } = useApiAuth();
const { loginModal } = useAuth();

const settingStore = useSettingStore();
const { user } = storeToRefs(settingStore);

const isDropdownOpen = ref(false);
const dropdownRef = ref(null);

const toggleDropdown = () => (isDropdownOpen.value = !isDropdownOpen.value);

const handleLogout = async () => {
  isDropdownOpen.value = false;
  await logout();
  toast.success("با موفقیت خارج شدید");
  navigateTo("/");
};

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    isDropdownOpen.value = false;
  }
};

onMounted(() => document.addEventListener("click", handleClickOutside));
onUnmounted(() => document.removeEventListener("click", handleClickOutside));

const route = useRoute();
function showLoginModal() {
  localStorage.setItem("lastPage", route.fullPath);
  loginModal.value = route.fullPath;
}
</script>
<style scoped>
/* دکمه‌های ورود و نام کاربر: پس‌زمینه شفاف، کادر و متن سرمه‌ای */
.jb-profile-btn {
  background: transparent !important;
  border: 1.5px solid #060129 !important;
  color: #060129 !important;
  border-radius: 8px;
  min-height: 42px;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.jb-profile-btn:hover {
  background: var(--accent-fade);
  transform: translateY(-1px);
}

.jb-profile-icon {
  flex-shrink: 0;
  filter: brightness(0); /* مشکی/سرمه‌ای کردن آیکون */
  opacity: 0.9;
}

/* دراپ‌داون پنل */
.jb-profile-dropdown {
  background-color: #ffffff;
  border: 1px solid #dcdfd7;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(6, 1, 41, 0.08);
}

.jb-dropdown-item {
  color: #060129;
}

.jb-dropdown-item:hover {
  background-color: #dcdfd7;
  color: #060129;
}
</style>
