<script setup>
const route = useRoute();
const status = computed(() =>
  route.query.status === "success" ? "success" : "failed",
);
const walletTransactionId = computed(
  () => route.query.wallet_transaction_id || null,
);
const amount = computed(() => route.query.amount || null);
const balance = computed(() => route.query.balance || null);
const isSuccess = computed(() => status.value === "success");

const title = computed(() =>
  isSuccess.value
    ? "شارژ کیف پول با موفقیت انجام شد"
    : "شارژ کیف پول ناموفق بود",
);

const description = computed(() => {
  if (isSuccess.value) {
    let text = "کیف پول شما با موفقیت شارژ شد.";
    if (amount.value) {
      text += ` مبلغ ${new Intl.NumberFormat("fa-IR").format(
        Number(amount.value),
      )} تومان به حساب شما واریز شد.`;
    }
    if (balance.value) {
      text += ` موجودی فعلی شما: ${new Intl.NumberFormat("fa-IR").format(
        Number(balance.value),
      )} تومان`;
    }
    return text;
  }
  return "متاسفانه در فرایند شارژ کیف پول مشکلی پیش آمد. در صورت کسر وجه، مبلغ تا ۷۲ ساعت آینده به حساب شما بازخواهد گشت.";
});

const primaryAction = computed(() => {
  if (isSuccess.value) {
    return {
      label: "مشاهده کیف پول",
      to: "/panel/wallet",
    };
  }
  return {
    label: "تلاش مجدد",
    to: "/panel/wallet",
  };
});
useSeoMeta({
  title: () => "کیف پول پنل کاربری | سیسمونی جاوید",
  description: " کیف پول کاربر در پنل اختصاصی",
  robots: "noindex, nofollow",
});

useHead({
  link: [{ rel: "canonical", href: "https://mirazhome.ir/panel/result" }],
  // 🔹 جلوگیری از ایندکس شدن با متا تگ اضافی برای اطمینان بیشتر
  meta: [
    { name: "robots", content: "noindex, nofollow, noarchive, nosnippet" },
  ],
});
</script>

<template>
  <div class="jb-wallet-result-page">
    <!-- حباب‌های تزئینی -->
    <div class="jb-result-bubble jb-result-bubble-1"></div>
    <div class="jb-result-bubble jb-result-bubble-2"></div>

    <div class="jb-result-card" :class="isSuccess ? 'is-success' : 'is-failed'">
      <!-- ===== آیکون نتیجه ===== -->
      <div class="jb-result-icon-wrap">
        <div
          class="jb-result-icon"
          :class="isSuccess ? 'jb-icon-success' : 'jb-icon-failed'"
        >
          <svg
            v-if="isSuccess"
            class="w-10 h-10"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="3"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <svg
            v-else
            class="w-10 h-10"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="3"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>

        <span class="jb-result-ring jb-ring-1"></span>
        <span class="jb-result-ring jb-ring-2"></span>
      </div>

      <!-- ===== تیتر ===== -->
      <h1
        class="jb-result-title"
        :class="isSuccess ? 'jb-title-success' : 'jb-title-failed'"
      >
        {{ title }}
      </h1>

      <!-- خط تزئینی -->
      <div
        class="jb-result-divider"
        :class="isSuccess ? 'jb-divider-success' : 'jb-divider-failed'"
      ></div>

      <!-- توضیحات -->
      <p class="jb-result-desc">{{ description }}</p>

      <!-- اطلاعات تراکنش (در صورت موفقیت) -->
      <div v-if="isSuccess && walletTransactionId" class="jb-result-info">
        <div class="jb-result-info-row">
          <span class="jb-result-info-label">شماره تراکنش</span>
          <span class="jb-result-info-value" dir="ltr">
            {{ walletTransactionId }}
          </span>
        </div>
      </div>

      <!-- دکمه‌ها -->
      <div class="jb-result-actions">
        <NuxtLink
          :to="primaryAction.to"
          class="jb-btn-linear jb-result-btn-primary"
        >
          <span>{{ primaryAction.label }}</span>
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
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </NuxtLink>

        <NuxtLink v-if="!isSuccess" to="/" class="jb-result-btn-secondary">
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
              d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10"
            />
          </svg>
          بازگشت به صفحه اصلی
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* =========================================================
   صفحه نتیجه شارژ کیف پول - تم میراز هوم
   ========================================================= */

.jb-wallet-result-page {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;
  background:
    radial-gradient(circle at 88% 12%, rgba(6, 1, 41, 0.05), transparent 32%),
    radial-gradient(circle at 8% 88%, rgba(6, 1, 41, 0.04), transparent 30%),
    var(--jb-bg);
  background-attachment: fixed;
  overflow: hidden;
}

.jb-result-bubble {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  animation: jbFloatBubble 8s ease-in-out infinite;
}

.jb-result-bubble-1 {
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, rgba(6, 1, 41, 0.06), transparent 70%);
  top: -120px;
  right: -100px;
}

.jb-result-bubble-2 {
  width: 260px;
  height: 260px;
  background: radial-gradient(circle, rgba(6, 1, 41, 0.04), transparent 70%);
  bottom: -80px;
  left: -80px;
  animation-delay: 3s;
}

@keyframes jbFloatBubble {
  0%,
  100% {
    transform: translateY(0) scale(1);
  }

  50% {
    transform: translateY(-24px) scale(1.05);
  }
}

/* کارت */
.jb-result-card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 480px;
  padding: 48px 32px 36px;
  background: var(--accent-fade, #ffffff);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--jb-border);
  border-radius: 10px;
  text-align: center;
  box-shadow:
    var(--jb-shadow-lg),
    var(--jb-shadow-sm),
    inset 0 1px 0 rgba(255, 255, 255, 0.85);
  animation: jbCardIn 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes jbCardIn {
  0% {
    opacity: 0;
    transform: translateY(40px) scale(0.95);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.jb-result-card.is-success {
  border-color: var(--brand-navy);
}

.jb-result-card.is-failed {
  border-color: rgba(179, 38, 30, 0.32);
}

/* آیکون */
.jb-result-icon-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 110px;
  height: 110px;
  margin-bottom: 24px;
}

.jb-result-icon {
  position: relative;
  z-index: 2;
  width: 88px;
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: var(--accent-fade, #ffffff);
  border: 4px solid var(--accent-fade, #ffffff);
  animation: jbIconPop 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.15s backwards;
}

@keyframes jbIconPop {
  0% {
    transform: scale(0);
  }

  60% {
    transform: scale(1.15);
  }

  100% {
    transform: scale(1);
  }
}

.jb-icon-success {
  background: var(--brand-navy);
  box-shadow: var(--jb-shadow-lg), var(--jb-shadow-sm);
}

.jb-icon-failed {
  background: var(--red, #b3261e);
  box-shadow:
    0 12px 30px rgba(179, 38, 30, 0.25),
    0 4px 10px rgba(179, 38, 30, 0.16);
}

/* حلقه‌های تزئینی */
.jb-result-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 1;
}

.jb-ring-1 {
  width: 100px;
  height: 100px;
  border: 1px solid;
  animation: jbRingPulse 2.5s ease-in-out infinite;
}

.jb-ring-2 {
  width: 120px;
  height: 120px;
  border: 1px solid;
  animation: jbRingPulse 2.5s ease-in-out infinite 0.4s;
  opacity: 0.5;
}

.is-success .jb-ring-1,
.is-success .jb-ring-2 {
  border-color: rgba(6, 1, 41, 0.18);
}

.is-failed .jb-ring-1,
.is-failed .jb-ring-2 {
  border-color: rgba(179, 38, 30, 0.34);
}

@keyframes jbRingPulse {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.7;
  }

  50% {
    transform: translate(-50%, -50%) scale(1.08);
    opacity: 1;
  }
}

/* تیتر */
.jb-result-title {
  font-size: 1.35rem;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: -0.3px;
  margin-bottom: 14px;
  color: var(--brand-navy);
}

.jb-title-success {
  color: var(--brand-navy);
}

.jb-title-failed {
  color: var(--red, #b3261e);
}

/* خط تزئینی */
.jb-result-divider {
  width: 80px;
  height: 3px;
  border-radius: 2px;
  margin: 0 auto 18px;
}

.jb-divider-success {
  background: var(--brand-navy);
  box-shadow: var(--jb-shadow-sm);
}

.jb-divider-failed {
  background: var(--red, #b3261e);
  box-shadow: 0 2px 8px rgba(179, 38, 30, 0.16);
}

/* توضیحات */
.jb-result-desc {
  font-size: 0.88rem;
  line-height: 2;
  color: var(--jb-text-soft);
  font-weight: 600;
  padding: 0 8px;
  margin-bottom: 24px;
}

/* اطلاعات تراکنش */
.jb-result-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px;
  background: var(--jb-bg);
  border: 1px solid var(--jb-border);
  border-radius: 6px;
  margin-bottom: 24px;
}

.jb-result-info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.82rem;
}

.jb-result-info-label {
  color: var(--jb-text-muted);
  font-weight: 700;
}

.jb-result-info-value {
  color: var(--brand-navy);
  font-weight: 600;
  font-family: "Courier New", monospace;
  letter-spacing: 0.5px;
  word-break: break-all;
}

/* دکمه‌ها */
.jb-result-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.jb-result-btn-primary {
  width: 100%;
  justify-content: center;
  padding: 14px 24px !important;
  font-size: 0.92rem !important;
}

.jb-result-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 13px 24px;
  background: var(--jb-bg);
  border: 1px solid var(--jb-border);
  border-radius: 6px;
  color: var(--brand-navy);
  font-size: 0.88rem;
  font-weight: 600;
  font-family: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s ease;
}

.jb-result-btn-secondary:hover {
  background: var(--jb-border-subtle);
  border-color: var(--brand-navy);
  transform: translateY(-2px);
  box-shadow: var(--jb-shadow-md);
}

/* ریسپانسیو */
@media (max-width: 480px) {
  .jb-result-card {
    padding: 40px 20px 28px;
    border-radius: 8px;
  }

  .jb-result-icon-wrap {
    width: 96px;
    height: 96px;
  }

  .jb-result-icon {
    width: 76px;
    height: 76px;
  }

  .jb-ring-1 {
    width: 88px;
    height: 88px;
  }

  .jb-ring-2 {
    width: 106px;
    height: 106px;
  }

  .jb-result-title {
    font-size: 1.15rem;
  }

  .jb-result-desc {
    font-size: 0.82rem;
    line-height: 1.9;
  }
}
</style>
