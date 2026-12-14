<template>
  <div class="jb-wallet-card">
    <!-- ===== هدر ===== -->
    <div class="jb-wallet-header">
      <h3 class="jb-wallet-header-title">
        <span class="jb-wallet-header-icon">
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
              d="M3 10h18M5 6h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z"
            />
          </svg>
        </span>
        کیف پول
      </h3>
    </div>

    <!-- خط بریده‌بریده -->
    <div class="jb-divider"></div>

    <!-- ===== حالت لودینگ ===== -->
    <div v-if="!walletData" class="jb-state-block">
      <SharedLoadingSpinner size="lg" />
    </div>

    <div v-else class="jb-wallet-body">
      <!-- ============================================================
           کارت موجودی
      ============================================================ -->
      <div class="jb-balance-card">
        <div class="jb-balance-inner">
          <div>
            <p class="jb-balance-label">
              <span class="jb-balance-label-icon"></span>
              موجودی کیف پول
            </p>
            <p class="jb-balance-value">
              {{ wallet?.balance?.toLocaleString() || "0" }}
              <span class="jb-balance-unit">تومان</span>
            </p>
          </div>

          <div class="jb-balance-icon">
            <Wallet class="w-7 h-7" />
          </div>
        </div>

        <!-- حباب تزئینی -->
        <span class="jb-balance-bubble jb-balance-bubble-1"></span>
        <span class="jb-balance-bubble jb-balance-bubble-2"></span>
      </div>

      <!-- ============================================================
           فرم شارژ کیف پول
      ============================================================ -->
      <div class="jb-charge-box">
        <h4 class="jb-section-title">
          <span class="jb-title-dot"></span>
          شارژ کیف پول
        </h4>

        <form @submit.prevent="handleCharge" class="jb-charge-form">
          <div class="jb-form-field">
            <label for="amount" class="jb-form-label">
              <span class="jb-form-dot"></span>
              مبلغ (تومان)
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
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </span>
              <input
                id="amount"
                v-model.number="chargeAmount"
                type="number"
                min="10000"
                step="1000"
                class="jb-form-input"
                placeholder="حداقل 10,000 تومان"
                required
              />
            </div>
            <p class="jb-form-hint">
              مبلغ را به تومان وارد کنید (حداقل ۱۰,۰۰۰ تومان)
            </p>
          </div>

          <button
            type="submit"
            data-button-plain
            class="jb-charge-btn"
            :disabled="isCharging || !chargeAmount || chargeAmount < 10000"
          >
            <span v-if="!isCharging" class="jb-charge-btn-inner">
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
                  d="M12 4v16m8-8H4"
                />
              </svg>
              شارژ کیف پول
            </span>
            <span v-else class="jb-charge-btn-inner">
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
              در حال انتقال به درگاه...
            </span>
          </button>
        </form>
      </div>

      <!-- ============================================================
           تراکنش‌های اخیر
      ============================================================ -->
      <div class="jb-transactions-box">
        <h4 class="jb-section-title">
          <span class="jb-title-dot"></span>
          تراکنش‌های اخیر
        </h4>

        <!-- لودینگ -->
        <div v-if="!transactionsData" class="jb-state-block">
          <SharedLoadingSpinner size="md" />
        </div>

        <!-- خالی -->
        <div v-else-if="transactions.length === 0" class="jb-state-empty">
          <div class="jb-empty-icon">
            <svg
              class="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.8"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <span>هیچ تراکنشی یافت نشد</span>
        </div>

        <!-- لیست تراکنش‌ها -->
        <div v-else class="jb-transactions-list">
          <div
            v-for="transaction in transactions"
            :key="transaction.id"
            class="jb-transaction-item"
            :class="
              transaction.type === 'credit'
                ? 'is-credit'
                : transaction.type === 'purchase'
                  ? 'is-purchase'
                  : 'is-debit'
            "
          >
            <div class="jb-transaction-inner">
              <div class="jb-transaction-icon-wrap">
                <component
                  :is="getTransactionIcon(transaction.type)"
                  class="w-4 h-4"
                />
              </div>

              <div class="jb-transaction-info">
                <p class="jb-transaction-title">
                  {{ getTransactionTitle(transaction.type) }}
                </p>
                <p class="jb-transaction-date">{{ transaction.date }}</p>
                <p v-if="transaction.description" class="jb-transaction-desc">
                  {{ transaction.description }}
                </p>
              </div>
            </div>

            <div class="jb-transaction-amount-wrap">
              <p
                class="jb-transaction-amount"
                :class="
                  transaction.type === 'credit' ? 'is-credit' : 'is-debit'
                "
              >
                {{ transaction.type === "credit" ? "+" : "-" }}
                {{ transaction.amount?.toLocaleString() }}
                <span class="jb-transaction-unit">تومان</span>
              </p>
              <span
                class="jb-transaction-status"
                :class="`status-${transaction.status}`"
              >
                {{ getStatusText(transaction.status) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useApi } from "@/composables/api/useApi";
import {
  Wallet,
  ArrowUpCircle,
  ArrowDownCircle,
  ShoppingCart,
} from "lucide-vue-next";
import { ref, computed } from "vue";
import { toast } from "vue3-toastify";

definePageMeta({
  layout: "panel",
  middleware: "auth",
});

const { getWallet, getWalletTransactions, chargeWallet } = useApi();

const { data: walletData, refresh: refreshWallet } = await useAsyncData(
  "userWallet",
  async () => {
    try {
      return await getWallet();
    } catch (error) {
      console.error("❌ Failed to fetch wallet:", error);
      return { data: null };
    }
  },
  {
    lazy: true,
    server: false,
  },
);

const { data: transactionsData, refresh: refreshTransactions } =
  await useAsyncData(
    "walletTransactions",
    async () => {
      try {
        return await getWalletTransactions();
      } catch (error) {
        console.error("❌ Failed to fetch transactions:", error);
        return { data: [] };
      }
    },
    {
      lazy: true,
      server: false,
    },
  );

const wallet = computed(() => walletData.value?.data || null);
const transactions = computed(() => transactionsData.value?.transactions || []);

const chargeAmount = ref(null);
const isCharging = ref(false);

async function handleCharge() {
  if (!chargeAmount.value || chargeAmount.value < 10000) {
    return;
  }

  isCharging.value = true;
  try {
    const response = await chargeWallet(chargeAmount.value);

    if (response.data?.payment_url) {
      window.location.href = response.data.payment_url;
    } else {
      await refreshWallet();
      await refreshTransactions();
      chargeAmount.value = null;
    }
  } catch (error) {
    console.error("❌ Charge failed:", error);
    toast.error("شارژ کیف پول با خطا مواجه شد. لطفا دوباره تلاش کنید.");
  } finally {
    isCharging.value = false;
  }
}

function getTransactionIcon(type) {
  switch (type) {
    case "credit":
      return ArrowUpCircle;
    case "debit":
      return ArrowDownCircle;
    case "purchase":
      return ShoppingCart;
    default:
      return Wallet;
  }
}

function getTransactionTitle(type) {
  switch (type) {
    case "credit":
      return "واریز به کیف پول";
    case "debit":
      return "برداشت از کیف پول";
    case "purchase":
      return "خرید";
    default:
      return "تراکنش";
  }
}

function getStatusText(status) {
  switch (status) {
    case "completed":
    case "success":
      return "موفق";
    case "pending":
      return "در انتظار";
    case "failed":
    case "cancelled":
      return "ناموفق";
    default:
      return status;
  }
}

useSeoMeta({
  title: () => "کیف پول پنل کاربری | سیسمونی جاوید",
  description: " کیف پول کاربر در پنل اختصاصی",
  robots: "noindex, nofollow",
});

useHead({
  link: [{ rel: "canonical", href: "https://mirazhome.ir/panel/wallet" }],
  // 🔹 جلوگیری از ایندکس شدن با متا تگ اضافی برای اطمینان بیشتر
  meta: [
    { name: "robots", content: "noindex, nofollow, noarchive, nosnippet" },
  ],
});
</script>

<style scoped>
/* کیف پول پنل — پالت میراز هوم */
.jb-wallet-card {
  --wallet-ink: var(--brand-navy, #060129);
  --wallet-hover: var(--bg-secondary-fade, #100b33);
  --wallet-white: var(--accent-fade, #fff);
  --wallet-on-navy: var(--text-primery, #fff);
  --wallet-line: var(--jb-border-subtle, #dcdcde);
  --wallet-edge: var(--jb-pink-300, #8e8e95);
  --wallet-gray: var(--jb-pink-100, #dcdcde);
  --wallet-soft: rgb(6 1 41 / 4%);
  --wallet-error: var(--red, #b3261e);

  min-inline-size: 0;
  padding: clamp(14px, 3vw, 24px);
  border: 1px solid var(--jb-pink-200);
  border-radius: 12px;
  background: var(--wallet-white);
  color: var(--wallet-ink);
  box-shadow: var(--jb-shadow-sm, 0 4px 14px rgb(6 1 41 / 4%));
}

.jb-wallet-header-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--wallet-ink);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.5;
}

.jb-wallet-header-icon,
.jb-balance-icon,
.jb-transaction-icon-wrap,
.jb-empty-icon {
  display: grid;
  flex: none;
  place-items: center;
  border-radius: 8px;
}

.jb-wallet-header-icon {
  inline-size: 36px;
  block-size: 36px;
  background: var(--wallet-ink);
  color: var(--wallet-on-navy);
}

.jb-divider {
  margin-block: 16px 20px;
  border-block-start: 1px solid var(--wallet-line);
}

.jb-wallet-body,
.jb-charge-form,
.jb-transactions-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

/* موجودی */
.jb-balance-card {
  padding: clamp(16px, 4vw, 24px);
  border-radius: 10px;
  background: var(--wallet-ink);
  color: var(--wallet-on-navy);
}

.jb-balance-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.jb-balance-inner > div:first-child {
  min-inline-size: 0;
}

.jb-balance-label,
.jb-balance-value,
.jb-balance-unit {
  color: var(--wallet-on-navy);
}

.jb-balance-label {
  margin: 0 0 6px;
  font-size: 0.825rem;
  font-weight: 600;
}

.jb-balance-value {
  margin: 0;
  font-size: clamp(1.35rem, 4vw, 2rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.jb-balance-unit {
  margin-inline-start: 4px;
  font-size: 0.8rem;
  font-weight: 600;
}

.jb-balance-icon {
  inline-size: 48px;
  block-size: 48px;
  border: 1px solid rgb(255 255 255 / 24%);
  background: rgb(255 255 255 / 10%);
}

.jb-balance-bubble,
.jb-balance-label-icon,
.jb-form-dot,
.jb-title-dot {
  display: none;
}

/* فرم شارژ */
.jb-charge-box,
.jb-transactions-box {
  min-inline-size: 0;
  padding: clamp(12px, 2.5vw, 18px);
  border: 1px solid var(--wallet-line);
  border-radius: 10px;
  background: var(--wallet-soft);
}

.jb-section-title {
  margin: 0 0 14px;
  font-size: 0.95rem;
  font-weight: 600;
}

.jb-form-field {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
}

.jb-form-label {
  font-size: 0.85rem;
  font-weight: 700;
}

.jb-input-wrap {
  position: relative;
}

.jb-input-icon {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 12px;
  display: grid;
  place-items: center;
  color: var(--wallet-ink);
  pointer-events: none;
}

.jb-form-input {
  box-sizing: border-box;
  inline-size: 100%;
  min-block-size: 44px;
  padding: 8px 12px;
  padding-inline-start: 38px;
  border: 1px solid var(--wallet-edge);
  border-radius: 8px;
  background: var(--wallet-white);
  color: var(--wallet-ink);
  font: inherit;
  font-size: 1rem;
  font-variant-numeric: tabular-nums;
  text-align: start;
  transition: border-color 160ms ease;
}

.jb-form-input::placeholder {
  color: var(--jb-text-muted, #696973);
  opacity: 1;
}

.jb-form-input:focus {
  border-color: var(--wallet-ink);
  outline: 2px solid var(--wallet-ink);
  outline-offset: 2px;
}

.jb-form-hint {
  margin: 0;
  font-size: 0.75rem;
  line-height: 1.65;
}

.jb-charge-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  inline-size: 100%;
  min-block-size: 44px;
  padding: 8px 14px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: var(--wallet-ink);
  color: var(--wallet-on-navy);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 160ms ease;
}

@media (hover: hover) {
  .jb-charge-btn:enabled:hover {
    background: var(--wallet-hover);
  }
}

.jb-charge-btn:enabled:active {
  background: var(--wallet-hover);
}

.jb-charge-btn:disabled {
  border-color: var(--wallet-line);
  background: var(--wallet-gray);
  color: var(--wallet-ink);
  cursor: not-allowed;
}

.jb-charge-btn:focus-visible {
  outline: 2px solid var(--wallet-ink);
  outline-offset: 3px;
}

.jb-charge-btn-inner {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.jb-charge-btn-inner svg {
  flex: none;
}

.jb-spinner {
  inline-size: 18px;
  block-size: 18px;
  animation: jbWalletSpin 0.9s linear infinite;
}

@keyframes jbWalletSpin {
  to {
    transform: rotate(360deg);
  }
}

/* تراکنش‌ها */
.jb-transactions-list {
  gap: 8px;
}

.jb-transaction-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 14px;
  min-inline-size: 0;
  padding: 12px;
  border: 1px solid var(--wallet-line);
  border-radius: 8px;
  background: var(--wallet-white);
}

.jb-transaction-inner {
  display: flex;
  flex: 1 1 12rem;
  align-items: center;
  gap: 10px;
  min-inline-size: 0;
}

.jb-transaction-icon-wrap,
.jb-empty-icon {
  background: var(--wallet-gray);
  color: var(--wallet-ink);
}

.jb-transaction-icon-wrap {
  inline-size: 36px;
  block-size: 36px;
}

.jb-transaction-info {
  display: grid;
  gap: 3px;
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.jb-transaction-info p,
.jb-transaction-amount {
  margin: 0;
  line-height: 1.55;
}

.jb-transaction-title,
.jb-transaction-amount {
  font-size: 0.875rem;
  font-weight: 600;
}

.jb-transaction-date,
.jb-transaction-desc,
.jb-transaction-unit {
  font-size: 0.75rem;
}

.jb-transaction-amount-wrap {
  display: grid;
  justify-items: end;
  gap: 4px;
  min-inline-size: 0;
  max-inline-size: 100%;
  margin-inline-start: auto;
}

.jb-transaction-amount {
  display: flex;
  flex-flow: row-reverse wrap;
  align-items: baseline;
  gap: 2px 5px;
  direction: ltr;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.jb-transaction-unit {
  direction: rtl;
  unicode-bidi: isolate;
}

.jb-transaction-status {
  max-inline-size: 100%;
  padding: 3px 8px;
  border: 1px solid var(--wallet-line);
  border-radius: 5px;
  background: var(--wallet-soft);
  color: var(--wallet-ink);
  font-size: 0.75rem;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.jb-transaction-status:is(.status-success, .status-completed) {
  border-color: var(--wallet-ink);
  background: var(--wallet-ink);
  color: var(--wallet-on-navy);
}

.jb-transaction-status.status-pending {
  background: var(--wallet-gray);
}

.jb-transaction-status:is(.status-failed, .status-cancelled) {
  border-color: var(--wallet-error);
  background: var(--wallet-white);
  color: var(--wallet-error);
}

.jb-state-block,
.jb-state-empty {
  display: grid;
  place-items: center;
  gap: 10px;
  padding: 26px 12px;
  text-align: center;
}

.jb-state-empty {
  font-size: 0.875rem;
}

.jb-empty-icon {
  inline-size: 52px;
  block-size: 52px;
}

@media (max-width: 480px) {
  .jb-balance-icon {
    inline-size: 40px;
    block-size: 40px;
  }

  .jb-transaction-amount-wrap {
    display: flex;
    flex: 1 1 100%;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px 10px;
    margin: 0;
    padding-block-start: 8px;
    border-block-start: 1px solid var(--wallet-line);
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-form-input,
  .jb-charge-btn {
    transition: none;
  }

  .jb-spinner {
    animation: none;
  }
}
</style>
