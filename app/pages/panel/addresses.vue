<template>
  <div class="jb-addresses-card">
    <!-- ===== هدر ===== -->
    <div class="jb-addresses-header">
      <h3 class="jb-addresses-header-title">
        <span class="jb-addresses-header-icon">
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
        آدرس‌ها
      </h3>

      <button
        @click="openNewAddressModal"
        class="jb-btn-linear jb-add-address-btn"
      >
        <Plus :size="18" />
        <span>افزودن آدرس جدید</span>
      </button>
    </div>

    <!-- خط بریده‌بریده -->
    <div class="jb-divider"></div>

    <!-- ===== حالت لودینگ ===== -->
    <div v-if="loading" class="jb-state-block">
      <SharedLoadingSpinner size="lg" />
    </div>

    <!-- ===== خطا ===== -->
    <div v-else-if="error" class="jb-state-block jb-state-error">
      <svg
        class="w-10 h-10"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="1.8"
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
      <span>{{ error }}</span>
    </div>

    <!-- ===== خالی ===== -->
    <div
      v-else-if="addresses.length === 0"
      class="jb-state-block jb-state-empty"
    >
      <div class="jb-state-icon">
        <svg
          class="w-10 h-10"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      </div>
      <span>هنوز آدرسی ثبت نشده است</span>
      <button @click="openNewAddressModal" class="jb-empty-add-btn">
        <Plus :size="16" />
        افزودن اولین آدرس
      </button>
    </div>

    <!-- ===== لیست آدرس‌ها ===== -->
    <div v-else class="jb-addresses-grid">
      <label
        v-for="address in addresses"
        :key="address.id"
        class="jb-address-card"
        :class="{ 'is-selected': selectedAddress === address.id }"
      >
        <input
          type="radio"
          name="address"
          :value="address.id"
          v-model="selectedAddress"
          class="jb-address-radio-input"
        />

        <div class="jb-address-card-inner">
          <!-- رادیو -->
          <div class="jb-address-radio-wrap">
            <div
              class="jb-address-radio"
              :class="{ 'is-checked': selectedAddress === address.id }"
            >
              <div
                v-if="selectedAddress === address.id"
                class="jb-address-radio-dot"
              ></div>
            </div>
          </div>

          <!-- اطلاعات -->
          <div class="jb-address-info">
            <p class="jb-address-line">
              <span class="jb-address-icon">
                <MapPin :size="16" />
              </span>
              <span>{{ address.address_line }}</span>
            </p>

            <p class="jb-address-meta">
              <span class="jb-address-icon">
                <Hash :size="16" />
              </span>
              <span>کدپستی: {{ address.postal_code }}</span>
            </p>

            <div class="jb-address-receiver">
              <span class="jb-address-icon">
                <User :size="16" />
              </span>
              <span class="jb-address-receiver-name">
                {{ address.receiver_name }}
              </span>
              <span class="jb-sep">|</span>
              <span class="jb-address-receiver-phone" dir="ltr">
                {{ address.phone }}
              </span>
            </div>
          </div>

          <!-- دکمه‌های عملیات -->
          <div class="jb-address-actions">
            <button
              @click.prevent="handleDeleteAddress(address.id)"
              type="button"
              class="jb-address-action-btn jb-delete-btn"
              aria-label="حذف"
            >
              <Trash2 :size="16" />
            </button>

            <button
              @click.prevent="openEditModal(address)"
              type="button"
              class="jb-address-action-btn jb-edit-btn"
              aria-label="ویرایش"
            >
              <MoreVertical :size="16" />
            </button>
          </div>
        </div>
      </label>
    </div>

    <!-- مودال -->
    <CartModalAdderss
      :show="showAddressModal"
      :edit-address="editingAddress"
      @close="showAddressModal = false"
      @save="addNewAddress"
    />
  </div>
</template>

<script setup>
import {
  Plus,
  MapPin,
  Hash,
  User,
  Trash2,
  MoreVertical,
} from "lucide-vue-next";

definePageMeta({
  layout: "panel",
  middleware: "auth",
});

import { ref, onMounted } from "vue";
import { toast } from "vue3-toastify";

const { addresses, loading, error, fetchAddresses, deleteAddress } =
  useAddresses();

const showAddressModal = ref(false);
const editingAddress = ref(null);
const selectedAddress = ref(null);
const selectedShipping = ref(1);

onMounted(async () => {
  await fetchAddresses();
  if (addresses.value.length > 0) {
    selectedAddress.value = addresses.value[0].id;
  }
});

async function handleDeleteAddress(id) {
  const shouldDelete = confirm(
    "آیا مطمئن هستید که می‌خواهید این آدرس را حذف کنید؟",
  );

  if (shouldDelete) {
    try {
      await deleteAddress(id);
      if (selectedAddress.value === id && addresses.value.length > 0) {
        selectedAddress.value = addresses.value[0].id;
      }

      toast.success("آدرس با موفقیت حذف شد");
    } catch (err) {
      toast.error("خطا در حذف آدرس");
    }
  }
}

function addNewAddress() {
  fetchAddresses();
  showAddressModal.value = false;
  editingAddress.value = null;
}

function openEditModal(address) {
  editingAddress.value = address;
  showAddressModal.value = true;
}

function openNewAddressModal() {
  editingAddress.value = null;
  showAddressModal.value = true;
}

useSeoMeta({
  title: () => "آدرس ها پنل کاربری | سیسمونی جاوید",
  description: "لیست آدرس ها کاربر در پنل اختصاصی",
  robots: "noindex, nofollow",
});

useHead({
  link: [{ rel: "canonical", href: "https://mirazhome.ir/panel/addresses" }],
  // 🔹 جلوگیری از ایندکس شدن با متا تگ اضافی برای اطمینان بیشتر
  meta: [
    { name: "robots", content: "noindex, nofollow, noarchive, nosnippet" },
  ],
});
</script>

<style scoped>
/* پنل آدرس‌ها */
.jb-addresses-card {
  padding: 24px;
  color: var(--jb-text);
  background: var(--accent-fade);
  border: 1px solid var(--jb-border);
  border-radius: 12px;
  box-shadow: var(--jb-shadow-sm);
}

.jb-addresses-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
}

.jb-addresses-header-title {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--jb-text);
  font-size: 1.15rem;
  font-weight: 600;
}

.jb-addresses-header-icon,
.jb-state-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--brand-navy);
}

.jb-addresses-header-icon {
  inline-size: 36px;
  block-size: 36px;
  background: var(--brand-navy);
  border-radius: 8px;
  color: var(--text-primery, #ffffff);
}

/* رنگ و هاور از .jb-btn-linear در theme.css می‌آید */
.jb-add-address-btn {
  padding: 10px 20px;
  font-size: 0.85rem;
}

.jb-divider {
  margin-block: 18px 24px;
}

/* حالت‌های بارگذاری، خطا و خالی */
.jb-state-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 36px 16px;
  color: var(--jb-text-soft);
  font-size: 0.88rem;
  font-weight: 600;
  text-align: center;
}

.jb-state-error {
  color: var(--red);
}

.jb-state-empty {
  background: var(--jb-bg);
  border: 1px solid var(--jb-border-subtle);
  border-radius: var(--rounded);
}

.jb-state-icon {
  inline-size: 64px;
  block-size: 64px;
  margin-block-end: 4px;
  background: var(--accent-fade);
  border: 1px solid var(--jb-border);
  border-radius: 12px;
}

.jb-empty-add-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-block-start: 4px;
  padding: 10px 18px;
  color: var(--brand-navy);
  background: var(--accent-fade);
  border: 1px solid var(--jb-border);
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
}

.jb-empty-add-btn:hover {
  background: var(--jb-pink-100);
  border-color: var(--jb-pink-400);
}

/* گرید و کارت آدرس */
.jb-addresses-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}

@media (min-width: 768px) {
  .jb-addresses-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.jb-address-card {
  position: relative;
  display: block;
  padding: 16px;
  background: var(--accent-fade);
  border: 1px solid var(--jb-border);
  border-radius: var(--rounded);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.jb-address-card:hover {
  border-color: var(--jb-pink-400);
}

.jb-address-card.is-selected {
  background: var(--jb-bg);
  border-color: var(--brand-navy);
}

.jb-address-card-inner {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.jb-address-radio-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.jb-address-radio-wrap {
  flex-shrink: 0;
  margin-block-start: 2px;
}

.jb-address-radio {
  display: grid;
  place-items: center;
  inline-size: 20px;
  block-size: 20px;
  background: var(--accent-fade);
  border: 2px solid var(--jb-pink-400);
  border-radius: 50%;
}

.jb-address-radio.is-checked {
  border-color: var(--brand-navy);
}

.jb-address-radio-dot {
  inline-size: 9px;
  block-size: 9px;
  background: var(--brand-navy);
  border-radius: 50%;
}

.jb-address-radio-input:focus-visible
  + .jb-address-card-inner
  .jb-address-radio,
.jb-add-address-btn:focus-visible,
.jb-empty-add-btn:focus-visible,
.jb-address-action-btn:focus-visible {
  outline: 2px solid var(--brand-navy);
  outline-offset: 3px;
}

/* اطلاعات آدرس */
.jb-address-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.jb-address-line,
.jb-address-meta,
.jb-address-receiver {
  display: flex;
  gap: 8px;
  line-height: 1.65;
}

.jb-address-line {
  align-items: flex-start;
  color: var(--jb-text);
  font-size: 0.85rem;
  font-weight: 700;
}

.jb-address-meta,
.jb-address-receiver {
  align-items: center;
  color: var(--jb-text-soft);
  font-size: 0.78rem;
  font-weight: 600;
}

.jb-address-receiver {
  flex-wrap: wrap;
}

.jb-address-receiver-name {
  color: var(--jb-text);
  font-weight: 700;
}

.jb-address-receiver-phone {
  font-variant-numeric: tabular-nums;
}

.jb-address-icon {
  display: inline-flex;
  flex-shrink: 0;
  margin-block-start: 1px;
  color: var(--brand-navy);
}

.jb-sep {
  color: var(--jb-pink-400);
  font-weight: 400;
}

/* ویرایش و حذف */
.jb-address-actions {
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  gap: 6px;
}

.jb-address-action-btn {
  display: grid;
  place-items: center;
  inline-size: 34px;
  block-size: 34px;
  padding: 0;
  background: var(--accent-fade);
  border: 1px solid var(--jb-border);
  border-radius: 8px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.jb-edit-btn {
  color: var(--brand-navy);
}

.jb-edit-btn:hover {
  background: var(--jb-pink-100);
  border-color: var(--brand-navy);
}

.jb-delete-btn {
  color: var(--red);
}

.jb-delete-btn:hover {
  border-color: var(--red);
}

@media (max-width: 640px) {
  .jb-addresses-card {
    padding: 16px;
  }

  .jb-addresses-header {
    flex-direction: column;
    align-items: stretch;
  }

  .jb-addresses-header-title {
    font-size: 1rem;
  }

  .jb-add-address-btn {
    inline-size: 100%;
    justify-content: center;
  }

  .jb-address-card {
    padding: 12px;
  }

  .jb-address-card-inner {
    flex-wrap: wrap;
    gap: 8px;
  }

  .jb-address-actions {
    flex: 0 0 100%;
    flex-direction: row;
    justify-content: flex-end;
    box-sizing: border-box;
  }

  .jb-address-action-btn {
    inline-size: 44px;
    block-size: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-address-card,
  .jb-address-action-btn,
  .jb-add-address-btn,
  .jb-add-address-btn :deep(svg) {
    transition: none;
  }

  .jb-add-address-btn:hover,
  .jb-add-address-btn:hover :deep(svg) {
    transform: none;
  }
}
</style>
