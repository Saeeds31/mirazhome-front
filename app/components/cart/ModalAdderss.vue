<template>
  <div v-if="show" class="jb-address-modal-overlay" @click.self="emit('close')">
    <div class="jb-address-modal">
      <!-- نوار پیشرفت -->
      <div v-if="isSaving" class="jb-address-progress-track">
        <div
          class="jb-address-progress-bar"
          :style="{ width: progress + '%' }"
        ></div>
      </div>

      <!-- ============================================================
           هدر
      ============================================================ -->
      <div class="jb-address-header">
        <button
          class="jb-address-close-btn"
          @click="emit('close')"
          aria-label="بستن"
        >
          <X class="w-4 h-4" />
        </button>

        <h2 class="jb-address-title">
          <span class="jb-address-title-icon">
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
                d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.2"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </span>
          {{ editAddress ? "ویرایش آدرس" : "افزودن آدرس" }}
        </h2>
      </div>

      <!-- خط بریده‌بریده -->
      <div class="jb-address-dashed"></div>

      <!-- ============================================================
           بدنه فرم
      ============================================================ -->
      <div class="jb-address-body jb-scroll">
        <form
          id="addressForm"
          @submit.prevent="saveAddress"
          class="jb-address-form"
          :class="{ 'is-loading': isSaving }"
        >
          <!-- ===== ردیف ۱: استان و شهر ===== -->
          <div class="jb-form-row">
            <!-- استان -->
            <div class="jb-form-field" ref="provinceBox">
              <label for="province" class="jb-form-label">
                <span class="jb-form-label-dot"></span>
                استان
              </label>

              <input type="hidden" v-model="province_id" />
              <input
                id="province"
                type="text"
                v-model="provinceSearch"
                @focus="openProvinceDropdown"
                @input="onProvinceSearchInput"
                placeholder="جستجو یا انتخاب استان"
                class="jb-form-input"
                :class="{ 'is-error': errors.province_id }"
                autocomplete="new-password"
              />

              <ul
                v-if="provinceDropdownOpen && filteredProvinces.length"
                class="jb-form-dropdown"
              >
                <li
                  v-for="province in filteredProvinces"
                  :key="province.id"
                  @click="selectProvince(province)"
                  class="jb-form-dropdown-item"
                >
                  {{ province.name }}
                </li>
              </ul>

              <div
                v-if="provinceDropdownOpen && !filteredProvinces.length"
                class="jb-form-dropdown jb-form-dropdown-empty"
              >
                استانی یافت نشد
              </div>

              <span v-if="errors.province_id" class="jb-form-error">
                {{ errors.province_id }}
              </span>
            </div>

            <!-- شهر -->
            <div class="jb-form-field" ref="cityBox">
              <label for="city" class="jb-form-label">
                <span class="jb-form-label-dot"></span>
                شهر
              </label>

              <input type="hidden" v-model="city_id" />
              <input
                id="city"
                type="text"
                v-model="citySearch"
                @focus="openCityDropdown"
                @input="onCitySearchInput"
                placeholder="جستجو یا انتخاب شهر"
                class="jb-form-input"
                :class="{ 'is-error': errors.city_id }"
                :disabled="!province_id"
                autocomplete="new-password"
              />

              <ul
                v-if="cityDropdownOpen && filteredCities.length"
                class="jb-form-dropdown"
              >
                <li
                  v-for="city in filteredCities"
                  :key="city.id"
                  @click="selectCity(city)"
                  class="jb-form-dropdown-item"
                >
                  {{ city.name }}
                </li>
              </ul>

              <div
                v-if="cityDropdownOpen && !filteredCities.length"
                class="jb-form-dropdown jb-form-dropdown-empty"
              >
                شهری یافت نشد
              </div>

              <span v-if="errors.city_id" class="jb-form-error">
                {{ errors.city_id }}
              </span>
            </div>
          </div>

          <!-- ===== ردیف ۲: نام گیرنده ===== -->
          <div class="jb-form-row">
            <div class="jb-form-field">
              <label class="jb-form-label">
                <span class="jb-form-label-dot"></span>
                نام گیرنده
              </label>
              <input
                id="first_name"
                autocomplete="new-password"
                v-model="first_name"
                @blur="validateFirstName"
                type="text"
                placeholder="نام"
                class="jb-form-input"
                :class="{ 'is-error': errors.first_name }"
              />
              <span v-if="errors.first_name" class="jb-form-error">
                {{ errors.first_name }}
              </span>
            </div>

            <div class="jb-form-field">
              <label class="jb-form-label">
                <span class="jb-form-label-dot"></span>
                نام خانوادگی گیرنده
              </label>
              <input
                id="last_name"
                autocomplete="new-password"
                v-model="last_name"
                @blur="validateLastName"
                type="text"
                placeholder="نام خانوادگی"
                class="jb-form-input"
                :class="{ 'is-error': errors.last_name }"
              />
              <span v-if="errors.last_name" class="jb-form-error">
                {{ errors.last_name }}
              </span>
            </div>
          </div>

          <!-- ===== ردیف ۳: کدپستی و تلفن ===== -->
          <div class="jb-form-row">
            <div class="jb-form-field">
              <label for="postal" class="jb-form-label">
                <span class="jb-form-label-dot"></span>
                کد پستی
              </label>
              <input
                id="postal"
                v-model="postal_code"
                autocomplete="new-password"
                type="text"
                maxlength="10"
                placeholder="۱۰ رقم"
                class="jb-form-input"
                :class="{ 'is-error': errors.postal_code }"
              />
              <span v-if="errors.postal_code" class="jb-form-error">
                {{ errors.postal_code }}
              </span>
            </div>

            <div class="jb-form-field">
              <label for="phone" class="jb-form-label">
                <span class="jb-form-label-dot"></span>
                شماره تماس
              </label>
              <input
                id="phone"
                v-model="phone"
                @blur="validatePhone"
                type="tel"
                autocomplete="new-password"
                maxlength="11"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                class="jb-form-input"
                :class="{ 'is-error': errors.phone }"
                dir="ltr"
              />
              <span v-if="errors.phone" class="jb-form-error">
                {{ errors.phone }}
              </span>
            </div>
          </div>

          <!-- ===== ردیف ۴: آدرس کامل ===== -->
          <div class="jb-form-field jb-form-field-full">
            <label for="address_line" class="jb-form-label">
              <span class="jb-form-label-dot"></span>
              آدرس کامل
            </label>
            <textarea
              id="address_line"
              v-model="address_line"
              @blur="validateAddressLine"
              autocomplete="new-password"
              rows="3"
              placeholder="خیابان، کوچه، پلاک، واحد..."
              class="jb-form-input jb-form-textarea"
              :class="{ 'is-error': errors.address_line }"
            ></textarea>
            <span v-if="errors.address_line" class="jb-form-error">
              {{ errors.address_line }}
            </span>
          </div>
        </form>
      </div>

      <!-- ============================================================
           فوتر
      ============================================================ -->
      <div class="jb-address-footer">
        <button
          type="submit"
          form="addressForm"
          :disabled="isSaving"
          class="jb-btn-linear jb-address-save-btn"
        >
          <span v-if="!isSaving" class="jb-address-save-inner">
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
            ذخیره آدرس
          </span>

          <span v-else class="jb-address-save-inner">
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
            {{ saveAttempt > 1 ? "تلاش مجدد..." : "در حال ذخیره..." }}
            <span class="jb-address-save-percent"
              >({{ Math.round(progress) }}%)</span
            >
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from "vue";
import { X } from "lucide-vue-next";

const props = defineProps({
  show: Boolean,
  editAddress: Object,
});

const emit = defineEmits(["close", "save"]);

watch(
  () => props.show,
  (isOpen) => {
    if (!isOpen && isSaving.value) {
      cancelProgress();
      if (abortController) {
        abortController.abort();
        abortController = null;
      }
    }
  },
);

const { createAddress, updateAddress, loading } = useAddresses();
const { provinces, cities, fetchProvinces, fetchCities } = useLocations();

const isSaving = ref(false);
const progress = ref(0);
const saveAttempt = ref(0);
let progressInterval = null;
let abortController = null;

const first_name = ref("");
const last_name = ref("");
const TIMEOUT_MS = 3000;
const MAX_ATTEMPTS = 2;

const province_id = ref("");
const city_id = ref("");
const postal_code = ref("");
const phone = ref("");
const address_line = ref("");

const citySearch = ref("");
const cityDropdownOpen = ref(false);
const cityBox = ref(null);

const provinceSearch = ref("");
const provinceDropdownOpen = ref(false);
const provinceBox = ref(null);

const filteredProvinces = computed(() => {
  const list = provinces.value || [];
  if (!provinceSearch.value) return list;
  return list.filter((p) => p.name.includes(provinceSearch.value));
});

function openProvinceDropdown() {
  provinceDropdownOpen.value = true;
}

function onProvinceSearchInput() {
  province_id.value = "";
  provinceDropdownOpen.value = true;
  errors.value.province_id = "";
}

function selectProvince(province) {
  province_id.value = province.id;
  provinceSearch.value = province.name;
  provinceDropdownOpen.value = false;
  validateProvince();
}

const filteredCities = computed(() => {
  const list = cities.value || [];
  if (!citySearch.value) return list;
  return list.filter((c) => c.name.includes(citySearch.value));
});

function openCityDropdown() {
  if (!province_id.value) return;
  cityDropdownOpen.value = true;
}

function onCitySearchInput() {
  city_id.value = "";
  cityDropdownOpen.value = true;
  errors.value.city_id = "";
}

function selectCity(city) {
  city_id.value = city.id;
  citySearch.value = city.name;
  cityDropdownOpen.value = false;
  validateCity();
}

function handleClickOutside(e) {
  if (cityBox.value && !cityBox.value.contains(e.target)) {
    cityDropdownOpen.value = false;
  }
  if (provinceBox.value && !provinceBox.value.contains(e.target)) {
    provinceDropdownOpen.value = false;
  }
}

onMounted(async () => {
  if (provinces.value.length === 0) {
    await fetchProvinces();
  }
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

watch(
  () => props.show,
  async (isOpen) => {
    if (isOpen) {
      if (provinces.value.length === 0) {
        await fetchProvinces();
      }

      if (props.editAddress) {
        const fullName = (props.editAddress.receiver_name || "").trim();
        const parts = fullName.split(/\s+/);
        first_name.value = parts[0] || "";
        last_name.value = parts.slice(1).join(" ") || "";
        province_id.value = props.editAddress.province_id || "";
        city_id.value = props.editAddress.city_id || "";
        postal_code.value = props.editAddress.postal_code || "";
        phone.value = props.editAddress.phone || "";
        address_line.value = props.editAddress.address_line || "";

        const foundProvince = (provinces.value || []).find(
          (p) => p.id === province_id.value,
        );
        provinceSearch.value = foundProvince ? foundProvince.name : "";

        if (province_id.value) {
          await fetchCities(province_id.value);
          const found = (cities.value || []).find(
            (c) => c.id === city_id.value,
          );
          citySearch.value = found ? found.name : "";
        }
      } else {
        province_id.value = "";
        city_id.value = "";
        first_name.value = "";
        last_name.value = "";
        postal_code.value = "";
        phone.value = "";
        address_line.value = "";
        citySearch.value = "";
        cityDropdownOpen.value = false;
        provinceSearch.value = "";
        provinceDropdownOpen.value = false;
      }
    }
  },
);

watch(province_id, async (newProvinceId, oldProvinceId) => {
  if (newProvinceId && newProvinceId !== oldProvinceId) {
    city_id.value = "";
    citySearch.value = "";
    cityDropdownOpen.value = false;
    await fetchCities(newProvinceId);
  } else if (!newProvinceId) {
    cities.value = [];
    citySearch.value = "";
    city_id.value = "";
    cityDropdownOpen.value = false;
  }
});

const errors = ref({
  province_id: "",
  city_id: "",
  first_name: "",
  last_name: "",
  postal_code: "",
  phone: "",
  address_line: "",
});

const validateFirstName = () => {
  if (!first_name.value.trim()) {
    errors.value.first_name = "نام الزامی است";
    return false;
  }
  if (first_name.value.trim().length < 2) {
    errors.value.first_name = "نام باید حداقل 2 حرف باشد";
    return false;
  }
  errors.value.first_name = "";
  return true;
};

const validateLastName = () => {
  if (!last_name.value.trim()) {
    errors.value.last_name = "نام خانوادگی الزامی است";
    return false;
  }
  if (last_name.value.trim().length < 2) {
    errors.value.last_name = "نام خانوادگی باید حداقل 2 حرف باشد";
    return false;
  }
  errors.value.last_name = "";
  return true;
};

const validatePhone = () => {
  if (!phone.value.trim()) {
    errors.value.phone = "شماره تماس الزامی است";
    return false;
  }
  const phoneRegex = /^09\d{9}$/;
  if (!phoneRegex.test(phone.value)) {
    errors.value.phone = "شماره تماس باید 11 رقم و با 09 شروع شود";
    return false;
  }
  errors.value.phone = "";
  return true;
};

const validatePostalCode = () => {
  if (!postal_code.value.trim()) {
    errors.value.postal_code = "کد پستی الزامی است";
    return false;
  }
  const postalRegex = /^\d{10}$/;
  if (!postalRegex.test(postal_code.value)) {
    errors.value.postal_code = "کد پستی باید 10 رقم باشد";
    return false;
  }
  errors.value.postal_code = "";
  return true;
};

const validateAddressLine = () => {
  if (!address_line.value.trim()) {
    errors.value.address_line = "آدرس الزامی است";
    return false;
  }
  const wordCount = address_line.value.trim().split(/\s+/).length;
  if (wordCount < 3) {
    errors.value.address_line = "آدرس باید حداقل 3 کلمه داشته باشد";
    return false;
  }
  errors.value.address_line = "";
  return true;
};

const validateProvince = () => {
  if (!province_id.value) {
    errors.value.province_id = "انتخاب استان الزامی است";
    return false;
  }
  errors.value.province_id = "";
  return true;
};

const validateCity = () => {
  if (!city_id.value) {
    errors.value.city_id = "انتخاب شهر الزامی است";
    return false;
  }
  errors.value.city_id = "";
  return true;
};

const isFormValid = computed(() => {
  return (
    !errors.value.province_id &&
    !errors.value.city_id &&
    !errors.value.first_name &&
    !errors.value.last_name &&
    !errors.value.postal_code &&
    !errors.value.phone &&
    !errors.value.address_line &&
    province_id.value &&
    city_id.value &&
    postal_code.value &&
    phone.value &&
    address_line.value
  );
});

async function executeWithTimeoutAndRetry(
  fn,
  { timeout = TIMEOUT_MS, retries = 1 } = {},
) {
  let lastError = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    saveAttempt.value = attempt + 1;
    abortController = new AbortController();

    const timeoutId = setTimeout(() => {
      abortController.abort();
    }, timeout);

    try {
      const result = await fn(abortController.signal);
      clearTimeout(timeoutId);
      return result;
    } catch (err) {
      clearTimeout(timeoutId);
      lastError = err;

      if (attempt === retries) {
        throw err;
      }

      console.warn(
        `⏱️ Attempt ${attempt + 1} failed, retrying...`,
        err?.message,
      );
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  throw lastError;
}

function startProgress() {
  progress.value = 0;
  isSaving.value = true;

  progressInterval = setInterval(() => {
    if (progress.value < 90) {
      progress.value += Math.random() * 8;
    } else if (progress.value < 98) {
      progress.value += 0.5;
    }
  }, 200);
}

function finishProgress() {
  clearInterval(progressInterval);
  progressInterval = null;
  progress.value = 100;

  setTimeout(() => {
    isSaving.value = false;
    progress.value = 0;
    saveAttempt.value = 0;
  }, 400);
}

function cancelProgress() {
  clearInterval(progressInterval);
  progressInterval = null;
  isSaving.value = false;
  progress.value = 0;
  saveAttempt.value = 0;
}

async function saveAddress() {
  const isProvinceValid = validateProvince();
  const isCityValid = validateCity();
  const isFirstNameValid = validateFirstName();
  const isLastNameValid = validateLastName();
  const isPhoneValid = validatePhone();
  const isAddressValid = validateAddressLine();

  if (
    !isProvinceValid ||
    !isCityValid ||
    !isFirstNameValid ||
    !isLastNameValid ||
    !isPhoneValid ||
    !isAddressValid
  ) {
    return;
  }

  const receiver_name =
    `${first_name.value.trim()} ${last_name.value.trim()}`.trim();
  const addressData = {
    receiver_name: receiver_name,
    province_id: province_id.value,
    city_id: city_id.value,
    postal_code: postal_code.value,
    address_line: address_line.value,
    phone: phone.value,
  };

  startProgress();

  try {
    const isEdit = props.editAddress && props.editAddress.id;

    await executeWithTimeoutAndRetry(
      (signal) =>
        isEdit
          ? updateAddress(props.editAddress.id, addressData, signal)
          : createAddress(addressData, signal),
      { timeout: TIMEOUT_MS, retries: 1 },
    );

    finishProgress();

    province_id.value = "";
    city_id.value = "";
    first_name.value = "";
    last_name.value = "";
    postal_code.value = "";
    phone.value = "";
    address_line.value = "";
    citySearch.value = "";
    cityDropdownOpen.value = false;
    provinceSearch.value = "";
    provinceDropdownOpen.value = false;
    errors.value = {
      province_id: "",
      city_id: "",
      first_name: "",
      last_name: "",
      postal_code: "",
      phone: "",
      address_line: "",
    };

    emit("save");
  } catch (err) {
    cancelProgress();
    const isTimeout =
      err?.name === "AbortError" || err?.code === "ERR_CANCELED";

    if (err.response?.data?.errors) {
      const serverErrors = err.response.data.errors;
      if (serverErrors.receiver_name)
        errors.value.first_name = serverErrors.receiver_name[0];
      if (serverErrors.province_id)
        errors.value.province_id = serverErrors.province_id[0];
      if (serverErrors.city_id) errors.value.city_id = serverErrors.city_id[0];
      if (serverErrors.postal_code)
        errors.value.postal_code = serverErrors.postal_code[0];
      if (serverErrors.address_line)
        errors.value.address_line = serverErrors.address_line[0];
      if (serverErrors.phone) errors.value.phone = serverErrors.phone[0];
    }
  }
}
</script>

<style scoped>
/* مودال آدرس — پالت میراز هوم */
.jb-address-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  padding: 16px;
  background: rgba(6, 1, 41, 0.55);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

.jb-address-modal {
  --address-surface: var(--accent-fade, #ffffff);
  --address-gutter: 24px;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 640px;
  max-height: min(780px, calc(100vh - 32px));
  max-height: min(780px, calc(100dvh - 32px));
  background: var(--address-surface);
  color: var(--jb-text, #060129);
  border: 1px solid var(--jb-border, #b4b4b9);
  border-radius: 12px;
  box-shadow: var(--jb-shadow-lg, 0 18px 40px rgba(6, 1, 41, 0.11));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: jbModalIn 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes jbModalIn {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.jb-address-progress-track {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  direction: rtl;
  background: var(--jb-border-subtle, #dcdcde);
  z-index: 20;
}

.jb-address-progress-bar {
  height: 100%;
  background: var(--brand-navy, #060129);
  transition: width 0.2s ease-out;
  border-start-end-radius: 2px;
  border-end-end-radius: 2px;
}

.jb-address-header {
  position: relative;
  flex-shrink: 0;
  padding: 16px 68px;
  background: var(--jb-bg, #f4f6f0);
}

.jb-address-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--brand-navy, #060129);
  text-align: center;
  margin: 0;
  min-height: 44px;
  line-height: 1.5;
}

.jb-address-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: var(--brand-navy, #060129);
  color: var(--text-primery, #ffffff);
}

.jb-address-close-btn {
  position: absolute;
  top: 50%;
  left: var(--address-gutter);
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--address-surface);
  border: 1px solid var(--jb-border, #b4b4b9);
  color: var(--brand-navy, #060129);
  cursor: pointer;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
  z-index: 10;
}

.jb-address-close-btn:hover {
  background: var(--brand-sage, #dcdcde);
  border-color: var(--brand-navy, #060129);
}

.jb-address-close-btn:focus-visible,
.jb-address-save-btn:focus-visible {
  outline: 2px solid var(--brand-navy, #060129);
  outline-offset: 2px;
}

.jb-address-dashed {
  flex: none;
  border-top: 1px solid var(--jb-border-subtle, #dcdcde);
}

.jb-address-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  padding: 20px var(--address-gutter);
}

.jb-address-body.jb-scroll::-webkit-scrollbar {
  width: 5px;
}

.jb-address-body.jb-scroll::-webkit-scrollbar-thumb {
  background: var(--jb-border, #b4b4b9);
  border-radius: 3px;
}

.jb-address-body.jb-scroll::-webkit-scrollbar-thumb:hover {
  background: var(--jb-accent, #474751);
}

.jb-address-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: opacity 0.3s ease;
}

.jb-address-form.is-loading {
  opacity: 0.6;
  pointer-events: none;
}

.jb-form-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 14px;
}

@media (min-width: 640px) {
  .jb-form-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.jb-form-field {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto;
  align-content: start;
  gap: 7px;
  min-width: 0;
}

.jb-form-field:has(> .jb-form-dropdown) {
  z-index: 2;
}

.jb-form-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--brand-navy, #060129);
}

.jb-form-label-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--brand-navy, #060129);
  box-shadow: 0 0 0 2px var(--jb-border-subtle, #dcdcde);
}

.jb-form-input {
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 10px 14px;
  background: var(--address-surface);
  border: 1px solid var(--jb-border, #b4b4b9);
  border-radius: 8px;
  font-size: 0.94rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--jb-text, #060129);
  outline: none;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
  font-family: inherit;
}

.jb-form-input::placeholder {
  color: var(--jb-text-muted, #696973);
  font-weight: 500;
  opacity: 1;
}

.jb-form-input:focus {
  border-color: var(--brand-navy, #060129);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.12);
}

.jb-form-input:disabled {
  background: var(--jb-bg, #f4f6f0);
  color: var(--jb-text-muted, #696973);
  cursor: not-allowed;
}

.jb-form-input.is-error {
  border-color: var(--red, #b3261e);
}

.jb-form-input.is-error:focus {
  box-shadow: 0 0 0 3px rgba(179, 38, 30, 0.16);
}

.jb-form-textarea {
  resize: none;
  min-height: 88px;
  line-height: 1.8;
}

.jb-form-dropdown {
  /* ردیف دوم خود فیلد: متن خطا جای منو را جابه‌جا نمی‌کند. */
  position: absolute;
  grid-area: 2 / 1 / 3 / 2;
  inset-block-start: calc(100% + 6px);
  inset-inline: 0;
  max-height: 220px;
  max-height: min(220px, 36dvh);
  overflow-y: auto;
  overscroll-behavior-y: contain;
  background: var(--address-surface);
  border: 1px solid var(--jb-border, #b4b4b9);
  border-radius: 8px;
  box-shadow: var(--jb-shadow-md, 0 10px 24px rgba(6, 1, 41, 0.07));
  list-style: none;
  padding: 5px;
  z-index: 3;
  margin: 0;
  animation: jbDropdownIn 0.2s ease;
}

@keyframes jbDropdownIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.jb-form-dropdown-item {
  padding: 9px 12px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--brand-navy, #060129);
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.jb-form-dropdown-item:hover {
  background: var(--brand-sage, #dcdcde);
}

.jb-form-dropdown-empty {
  padding: 14px;
  text-align: center;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--jb-text-muted, #696973);
}

.jb-form-error {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--red, #b3261e);
  padding: 3px 8px;
  background: rgba(179, 38, 30, 0.07);
  border-radius: 4px;
  width: fit-content;
}

.jb-address-footer {
  flex-shrink: 0;
  padding: 14px var(--address-gutter);
  background: var(--address-surface);
  border-top: 1px solid var(--jb-border-subtle, #dcdcde);
}

.jb-address-footer .jb-address-save-btn {
  width: 100%;
  min-height: 44px;
  justify-content: center;
  padding: 10px 16px;
  font-size: 0.94rem;
  color: var(--text-primery, #ffffff);
}

.jb-address-footer .jb-address-save-btn:not(:disabled):hover {
  background: var(--bg-secondary-fade, #100b33);
  border-color: var(--bg-secondary-fade, #100b33);
  transform: translateY(-1px);
}

.jb-address-footer .jb-address-save-btn:disabled {
  background: var(--brand-navy, #060129);
  border-color: var(--brand-navy, #060129);
  color: var(--text-primery, #ffffff);
  cursor: wait;
  transform: none;
  box-shadow: none;
}

.jb-address-footer .jb-address-save-btn:hover svg {
  transform: none;
}

.jb-address-save-inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.jb-address-save-percent {
  font-size: 0.72rem;
  opacity: 0.85;
}

.jb-spinner {
  width: 18px;
  height: 18px;
  animation: jbSpin 0.9s linear infinite;
}

@keyframes jbSpin {
  to {
    transform: rotate(360deg);
  }
}

@media (width < 640px) {
  .jb-address-modal-overlay {
    padding: 12px;
  }

  .jb-address-modal {
    --address-gutter: 14px;
    max-height: calc(100vh - 24px);
    max-height: calc(100dvh - 24px);
  }

  .jb-address-header {
    padding: 10px 64px;
  }
  .jb-address-body {
    padding-block: 16px;
  }

  .jb-address-title {
    font-size: 0.95rem;
    gap: 6px;
  }

  .jb-address-title-icon {
    width: 28px;
    height: 28px;
  }

  .jb-form-input {
    padding-inline: 12px;
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-address-modal,
  .jb-form-dropdown,
  .jb-spinner {
    animation: none;
  }

  .jb-address-progress-bar,
  .jb-address-form,
  .jb-address-close-btn,
  .jb-form-input,
  .jb-form-dropdown-item,
  .jb-address-footer .jb-address-save-btn {
    transition: none;
  }

  .jb-address-footer .jb-address-save-btn:not(:disabled):hover {
    transform: none;
  }
}
</style>
