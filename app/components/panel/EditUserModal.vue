<template>
  <div v-if="show" class="jb-edit-modal-overlay" @click.self="emit('close')">
    <div class="jb-edit-modal">
      <!-- دکمه بستن -->
      <button
        class="jb-edit-modal-close"
        @click="emit('close')"
        aria-label="بستن"
      >
        <X class="w-4 h-4" />
      </button>

      <!-- هدر -->
      <div class="jb-edit-modal-header">
        <div class="jb-edit-modal-icon">
          <svg
            class="w-5 h-5"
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
        <h2 class="jb-edit-modal-title">ویرایش اطلاعات کاربری</h2>
      </div>

      <!-- خط بریده‌بریده -->
      <div class="jb-edit-dashed"></div>

      <!-- بدنه فرم (اسکرول‌پذیر) -->
      <div class="jb-edit-modal-body jb-scroll">
        <form id="editUserForm" @submit.prevent="saveUser" class="jb-edit-form">
          <!-- ===== ردیف ۱ ===== -->
          <div class="jb-form-row">
            <!-- نام و نام خانوادگی -->
            <div class="jb-form-field">
              <label for="fullName" class="jb-form-label">
                <span class="jb-form-dot"></span>
                نام و نام خانوادگی
              </label>
              <div class="jb-input-wrap">
                <span class="jb-input-icon">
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
                <input
                  id="fullName"
                  v-model="name"
                  type="text"
                  placeholder="مثال: حمیدرضا حاج‌دادی"
                  class="jb-form-input"
                />
              </div>
            </div>

            <!-- تاریخ تولد -->
            <div class="jb-form-field">
              <label for="birthDate" class="jb-form-label">
                <span class="jb-form-dot"></span>
                تاریخ تولد
              </label>
              <div class="jb-input-wrap">
                <span class="jb-input-icon">
                  <Calendar class="w-4 h-4" />
                </span>
                <input
                  id="birthDate"
                  v-model="birthDate"
                  type="date"
                  class="jb-form-input jb-date-input"
                />
              </div>
            </div>
          </div>

          <!-- ===== ردیف ۲ ===== -->
          <div class="jb-form-row">
            <!-- شماره تماس -->
            <div class="jb-form-field">
              <label for="phone" class="jb-form-label">
                <span class="jb-form-dot"></span>
                شماره تماس
              </label>
              <div class="jb-input-wrap">
                <span class="jb-input-icon">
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
                </span>
                <input
                  id="phone"
                  v-model="phone"
                  type="text"
                  placeholder="۰۹*********"
                  class="jb-form-input"
                  dir="ltr"
                />
              </div>
            </div>

            <!-- کد ملی -->
            <div class="jb-form-field">
              <label for="nationalCode" class="jb-form-label">
                <span class="jb-form-dot"></span>
                کد ملی
              </label>
              <div class="jb-input-wrap">
                <span class="jb-input-icon">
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
                      d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0"
                    />
                  </svg>
                </span>
                <input
                  id="nationalCode"
                  v-model="nationalCode"
                  type="text"
                  placeholder="۱۲۳۴۵۶۷۸۹۰"
                  class="jb-form-input"
                  dir="ltr"
                />
              </div>
            </div>
          </div>

          <!-- ===== ردیف ۳: ایمیل (تمام عرض) ===== -->
          <div class="jb-form-field jb-form-field-full">
            <label for="email" class="jb-form-label">
              <span class="jb-form-dot"></span>
              ایمیل
            </label>
            <div class="jb-input-wrap">
              <span class="jb-input-icon">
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
              </span>
              <input
                id="email"
                v-model="email"
                type="email"
                placeholder="example@mail.com"
                class="jb-form-input"
                dir="ltr"
              />
            </div>
          </div>

          <!-- ===== خط جداکننده بخش رمز عبور ===== -->
          <div class="jb-form-section-divider">
            <span class="jb-form-section-text">تغییر رمز عبور (اختیاری)</span>
          </div>

          <!-- ===== ردیف ۴: رمز عبور ===== -->
          <div class="jb-form-row">
            <!-- رمز عبور -->
            <div class="jb-form-field">
              <label for="password" class="jb-form-label">
                <span class="jb-form-dot"></span>
                رمز عبور جدید
              </label>
              <div class="jb-input-wrap">
                <span class="jb-input-icon">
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
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </span>
                <input
                  id="password"
                  v-model="password"
                  type="password"
                  placeholder="در صورت تغییر وارد کنید"
                  class="jb-form-input"
                />
              </div>
            </div>

            <!-- تأیید رمز عبور -->
            <div class="jb-form-field">
              <label for="confirmPassword" class="jb-form-label">
                <span class="jb-form-dot"></span>
                تأیید رمز عبور
              </label>
              <div class="jb-input-wrap">
                <span class="jb-input-icon">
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
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </span>
                <input
                  id="confirmPassword"
                  v-model="confirmPassword"
                  type="password"
                  placeholder="تکرار رمز عبور"
                  class="jb-form-input"
                />
              </div>
            </div>
          </div>
        </form>
      </div>

      <!-- ===== فوتر ===== -->
      <div class="jb-edit-modal-footer">
        <button
          type="submit"
          form="editUserForm"
          :disabled="loading"
          class="jb-btn-linear jb-edit-save-btn"
        >
          <span v-if="!loading" class="jb-edit-save-inner">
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
                d="M5 13l4 4L19 7"
              />
            </svg>
            ذخیره اطلاعات
          </span>
          <span v-else class="jb-edit-save-inner">
            <svg class="jb-spinner" viewBox="0 0 24 24">
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
                fill="none"
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            در حال ذخیره...
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useApi } from "@/composables/api/useApi";
import { toast } from "vue3-toastify";
import { ref, watch } from "vue";
import { X, Calendar } from "lucide-vue-next";

const props = defineProps({
  show: Boolean,
  userData: Object,
});
const emit = defineEmits(["close", "save"]);

const name = ref("");
const birthDate = ref("");
const phone = ref("");
const email = ref("");
const nationalCode = ref("");
const password = ref("");
const confirmPassword = ref("");

watch(
  () => [props.show, props.userData],
  ([show, userData]) => {
    if (show && userData) {
      name.value = userData.full_name || "";
      birthDate.value = userData.birth_date || "";
      phone.value = userData.mobile || "";
      email.value = userData.email || "";
      nationalCode.value = userData.national_code || "";
      password.value = "";
      confirmPassword.value = "";
    }
  },
  { immediate: true },
);

const { updateUserProfile } = useApi();
const loading = ref(false);

async function saveUser() {
  if (!name.value || !phone.value) {
    toast.error("لطفاً نام و شماره تماس را وارد کنید");
    return;
  }

  if (password.value && password.value !== confirmPassword.value) {
    toast.error("رمز عبور و تأیید آن یکسان نیست");
    return;
  }

  loading.value = true;

  try {
    const updateData = {
      full_name: name.value,
      mobile: phone.value,
      birth_date: birthDate.value || undefined,
      email: email.value || undefined,
      national_code: nationalCode.value || undefined,
    };

    if (password.value) {
      updateData.password = password.value;
      updateData.password_confirmation = confirmPassword.value;
    }

    await updateUserProfile(updateData);

    toast.success("اطلاعات با موفقیت به‌روزرسانی شد");
    emit("save");
    emit("close");
  } catch (error) {
    console.error("Failed to update profile:", error);
    toast.error(error.response?.data?.message || "خطا در به‌روزرسانی اطلاعات");
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
/* مودال ویرایش اطلاعات کاربری — پالت میراز هوم */
.jb-edit-modal-overlay {
  --edit-ink: var(--brand-navy, #060129);
  --edit-text: var(--jb-text, #060129);
  --edit-hover: var(--bg-secondary-fade, #100b33);
  --edit-surface: var(--accent-fade, #ffffff);
  --edit-on-navy: var(--text-primery, #ffffff);
  --edit-line: var(--jb-border-subtle, #dcdcde);
  --edit-border: var(--jb-border, #b4b4b9);
  --edit-sage: var(--brand-sage, #dcdcde);
  --edit-bg: var(--jb-bg, #f4f6f0);
  --edit-inset: clamp(10px, 3vw, 16px);
  --edit-gutter: clamp(14px, 4vw, 24px);

  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  padding: var(--edit-inset);
  background: rgba(6, 1, 41, 0.55);
  -webkit-backdrop-filter: blur(5px);
  backdrop-filter: blur(5px);
}

.jb-edit-modal {
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  inline-size: 100%;
  max-inline-size: 680px;
  min-inline-size: 0;
  max-block-size: calc(100vh - 2 * var(--edit-inset));
  max-block-size: calc(100dvh - 2 * var(--edit-inset));
  overflow: hidden;
  border: 1px solid var(--edit-border);
  border-radius: 12px;
  background: var(--edit-surface);
  color: var(--edit-text);
  box-shadow: var(--jb-shadow-lg, 0 18px 40px rgb(6 1 41 / 11%));
  direction: rtl;
  animation: jbEditUserEnter 180ms ease-out both;
}

@keyframes jbEditUserEnter {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.jb-edit-modal-header {
  display: flex;
  flex: none;
  align-items: center;
  gap: 10px;
  min-block-size: 72px;
  box-sizing: border-box;
  padding-block: 12px;
  padding-inline: var(--edit-gutter) calc(var(--edit-gutter) + 48px);
  background: var(--edit-bg);
}

.jb-edit-modal-icon,
.jb-edit-modal-close,
.jb-input-icon {
  display: grid;
  flex: none;
  place-items: center;
  border-radius: 8px;
}

.jb-edit-modal-icon {
  inline-size: 36px;
  block-size: 36px;
  background: var(--edit-ink);
  color: var(--edit-on-navy);
}

.jb-edit-modal-title {
  min-inline-size: 0;
  margin: 0;
  color: var(--edit-ink);
  font-size: clamp(0.95rem, 3vw, 1.125rem);
  font-weight: 600;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.jb-edit-modal-close {
  position: absolute;
  inset-block-start: 14px;
  inset-inline-end: var(--edit-gutter);
  z-index: 1;
  inline-size: 44px;
  block-size: 44px;
  padding: 0;
  border: 1px solid var(--edit-border);
  background: var(--edit-surface);
  color: var(--edit-ink);
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease;
}

@media (hover: hover) {
  .jb-edit-modal-close:hover {
    background: var(--edit-sage);
    border-color: var(--edit-ink);
  }
}

.jb-edit-dashed {
  flex: none;
  border-block-start: 1px solid var(--edit-line);
}

/* فقط بدنهٔ فرم اسکرول می‌خورد. */
.jb-edit-modal-body {
  flex: 1 1 auto;
  min-block-size: 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  padding: 18px var(--edit-gutter);
  scroll-padding-block: 12px;
  scrollbar-width: thin;
  scrollbar-color: var(--edit-border) var(--edit-surface);
}

.jb-edit-form,
.jb-form-field {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-inline-size: 0;
}

.jb-edit-form {
  gap: 14px;
}

.jb-form-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

@media (min-width: 640px) {
  .jb-form-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.jb-form-field {
  gap: 6px;
}

.jb-form-label {
  color: var(--edit-ink);
  font-size: 0.85rem;
  font-weight: 700;
  line-height: 1.5;
}

.jb-form-dot {
  display: none;
}

.jb-input-wrap {
  position: relative;
  min-inline-size: 0;
}

.jb-input-icon {
  position: absolute;
  inset-block-start: 50%;
  inset-inline-start: 9px;
  z-index: 1;
  inline-size: 28px;
  block-size: 28px;
  transform: translateY(-50%);
  background: var(--edit-bg);
  color: var(--edit-ink);
  pointer-events: none;
}

.jb-form-input {
  display: block;
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
  min-block-size: 44px;
  padding: 8px 12px;
  padding-inline-start: 46px;
  border: 1px solid var(--edit-border);
  border-radius: 8px;
  background: var(--edit-surface);
  color: var(--edit-text);
  font: inherit;
  font-size: 1rem;
  text-align: start;
}

/* متن LTR است ولی آیکون همچنان در سمت راست فیلد می‌ماند. */
.jb-form-input[dir="ltr"] {
  padding-inline: 12px 46px;
  font-variant-numeric: tabular-nums;
}

.jb-form-input::placeholder {
  color: var(--jb-text-muted, #696973);
  opacity: 1;
}

.jb-form-input:focus {
  border-color: var(--edit-ink);
  outline: none;
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.12);
}

.jb-form-input:focus-visible {
  outline: 2px solid var(--edit-ink);
  outline-offset: 2px;
}

.jb-input-wrap:focus-within .jb-input-icon {
  background: var(--edit-ink);
  color: var(--edit-on-navy);
}

/* آیکون و انتخابگر بومی تاریخ را مخفی نکن. */
.jb-date-input {
  min-inline-size: 0;
  color-scheme: light;
}

@supports selector(:has(*)) {
  .jb-input-wrap:has(.jb-date-input) .jb-input-icon {
    display: none;
  }

  .jb-date-input {
    padding-inline: 12px;
  }
}

.jb-form-section-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-block: 4px;
}

.jb-form-section-divider::before,
.jb-form-section-divider::after {
  content: "";
  flex: 1;
  border-block-start: 1px solid var(--edit-line);
}

.jb-form-section-text {
  min-inline-size: 0;
  padding: 4px 10px;
  border: 1px solid var(--edit-line);
  border-radius: 6px;
  background: var(--edit-bg);
  color: var(--edit-ink);
  font-size: 0.75rem;
  font-weight: 700;
  text-align: center;
  overflow-wrap: anywhere;
}

.jb-edit-modal-footer {
  flex: none;
  padding: 12px var(--edit-gutter) 14px;
  border-block-start: 1px solid var(--edit-line);
  background: var(--edit-surface);
}

.jb-edit-save-btn.jb-btn-linear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 100%;
  min-block-size: 44px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.875rem;
  text-align: center;
  background: var(--edit-ink);
  border-color: var(--edit-ink);
  color: var(--edit-on-navy);
}

.jb-edit-save-btn.jb-btn-linear:not(:disabled):hover {
  background: var(--edit-hover);
  border-color: var(--edit-hover);
  transform: translateY(-1px);
}

.jb-edit-modal-close:focus-visible,
.jb-edit-save-btn.jb-btn-linear:focus-visible {
  outline: 2px solid var(--edit-ink);
  outline-offset: 2px;
}

.jb-edit-save-btn.jb-btn-linear:disabled {
  border-color: var(--edit-ink);
  background: var(--edit-ink);
  color: var(--edit-on-navy);
  box-shadow: none;
  transform: none;
  opacity: 1;
  cursor: wait;
}

.jb-edit-save-inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.jb-edit-save-inner svg {
  flex: none;
}

.jb-edit-save-btn.jb-btn-linear:hover .jb-edit-save-inner svg {
  transform: none;
}

.jb-spinner {
  inline-size: 18px;
  block-size: 18px;
  animation: jbEditUserSpin 0.9s linear infinite;
}

@keyframes jbEditUserSpin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-edit-modal,
  .jb-spinner {
    animation: none;
  }

  .jb-edit-modal-close,
  .jb-edit-save-btn.jb-btn-linear {
    transition: none;
  }

  .jb-edit-save-btn.jb-btn-linear:not(:disabled):hover {
    transform: none;
  }
}
</style>
