<template>
  <div class="jb-orders-card">
    <!-- ===== هدر ===== -->
    <div class="jb-orders-header">
      <h3 class="jb-orders-header-title">
        <span class="jb-orders-header-icon">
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
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
        </span>
        سفارش‌ها
      </h3>
    </div>

    <!-- خط بریده‌بریده -->
    <div class="jb-divider"></div>

    <!-- ===== لودینگ ===== -->
    <div v-if="!ordersData" class="jb-state-block">
      <SharedLoadingSpinner size="lg" />
    </div>

    <!-- ===== خالی ===== -->
    <div v-else-if="orders.length === 0" class="jb-state-block jb-state-empty">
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
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
      </div>
      <span>هیچ سفارشی یافت نشد</span>
    </div>

    <!-- ===== لیست سفارشات ===== -->
    <div v-else class="jb-orders-list">
      <div
        v-for="order in orders"
        :key="order.id"
        class="jb-order-card"
        :class="`status-${getStatusClass(order.status)}`"
      >
        <div class="jb-order-card-inner">
          <!-- ===== بالای کارت: وضعیت + مشاهده ===== -->
          <div class="jb-order-top">
            <div class="jb-order-status">
              <span
                class="jb-order-status-icon"
                :class="`status-icon-${getStatusClass(order.status)}`"
              >
                <component :is="getStatusIcon(order.status)" class="w-4 h-4" />
              </span>
              <span
                class="jb-order-status-text"
                :class="`status-text-${getStatusClass(order.status)}`"
              >
                {{ getStatusText(order.status) }}
              </span>
            </div>

            <NuxtLink
              :to="`order/${order.id}`"
              class="jb-order-view-btn"
              aria-label="مشاهده جزئیات"
            >
              <ChevronLeft class="w-4 h-4" />
            </NuxtLink>
          </div>

          <!-- ===== اطلاعات سفارش ===== -->
          <div class="jb-order-meta">
            <span class="jb-order-meta-item">
              <svg
                class="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {{ order.date }}
            </span>

            <span class="jb-order-meta-dot"></span>

            <span class="jb-order-meta-item">
              <svg
                class="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.2"
                  d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
                />
              </svg>
              کد سفارش:
              <strong class="jb-order-meta-strong">#{{ order.id }}</strong>
            </span>

            <span class="jb-order-meta-dot"></span>

            <span class="jb-order-meta-item">
              <svg
                class="w-3.5 h-3.5"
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
              مبلغ:
              <strong class="jb-order-meta-strong">
                {{ order.total?.toLocaleString() }}
                <span class="jb-order-meta-unit">تومان</span>
              </strong>
            </span>
          </div>

          <!-- ===== محصول ===== -->
          <div v-if="order.items.length" class="jb-order-product">
            <div class="jb-order-product-img-wrap">
              <img
                :src="$getImageUrl(order.items[0].product.main_image)"
                :alt="order.items[0].product.title"
                class="jb-order-product-img"
              />
            </div>
            <div class="jb-order-product-info">
              <span class="jb-order-product-title">
                {{ order.items[0].product.title }}
              </span>
              <span v-if="order.items.length > 1" class="jb-order-product-more">
                و {{ order.items.length - 1 }} محصول دیگر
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
const { $getImageUrl } = useNuxtApp();

definePageMeta({
  layout: "panel",
  middleware: "auth",
});

import { CheckCircle, Clock, AlertCircle, ChevronLeft } from "lucide-vue-next";

const { getOrders } = useApi();

const { data: ordersData } = await useAsyncData(
  "userOrders",
  async () => {
    try {
      return await getOrders();
    } catch (error) {
      console.error("❌ Failed to fetch orders:", error);
      return { data: [] };
    }
  },
  {
    lazy: true,
    server: false,
  },
);

const orders = computed(() => ordersData.value?.orders || []);

function getStatusIcon(status) {
  switch (status) {
    case "cancelled":
      return AlertCircle;
    case "pending":
      return Clock;
    case "delivered":
      return CheckCircle;
    default:
      return Clock;
  }
}

function getStatusText(status) {
  switch (status) {
    case "card_transfer_pending":
      return "در انتظار آپلود رسید";
    case "card_transfer_review":
      return "در حال پردازش رسید";
    case "card_transfer_send_again":
      return "در انتظار آپلود مجدد رسید";
    case "cancelled":
      return "لغو شده";
    case "pending":
      return "در حال بررسی";
    case "delivered":
      return "تحویل داده شد";
    case "paid":
      return "پرداخت شده";
    case "completed":
      return "تکمیل شده";
    case "reserved":
      return "رزرو شده";
    default:
      return "نامشخص";
  }
}

/* دسته‌بندی وضعیت‌ها برای رنگ‌بندی تم */
function getStatusClass(status) {
  switch (status) {
    case "cancelled":
      return "cancelled";
    case "pending":
    case "card_transfer_pending":
    case "card_transfer_review":
    case "card_transfer_send_again":
    case "reserved":
      return "pending";
    case "delivered":
    case "paid":
    case "completed":
      return "success";
    default:
      return "muted";
  }
}
useSeoMeta({
  title: () => "سفارش‌ها | پنل کاربری میراز هوم",
  description: "لیست سفارشات کاربر در پنل اختصاصی",
  robots: "noindex, nofollow",
});

useHead({
  link: [{ rel: "canonical", href: "https://mirazhome.ir/panel/orders" }],
  // 🔹 جلوگیری از ایندکس شدن با متا تگ اضافی برای اطمینان بیشتر
  meta: [
    { name: "robots", content: "noindex, nofollow, noarchive, nosnippet" },
  ],
});
</script>

<style scoped>
/* پنل سفارش‌ها — پالت میراز هوم */
.jb-orders-card {
  --orders-surface: var(--accent-fade, #ffffff);
  --orders-soft: var(--jb-bg, #f4f6f0);
  --orders-ink: var(--brand-navy, #060129);
  --orders-line: var(--jb-border-subtle, #dcdcde);
  min-width: 0;
  padding: 24px;
  border: 1px solid var(--jb-pink-200);
  border-radius: 12px;
  background: var(--orders-surface);
  color: var(--jb-text, #060129);
  box-shadow: var(--jb-shadow-sm);
}

.jb-orders-header-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--orders-ink);
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.5;
}

.jb-orders-header-icon,
.jb-state-icon,
.jb-order-status-icon,
.jb-order-view-btn {
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 8px;
}

.jb-orders-header-icon {
  inline-size: 36px;
  block-size: 36px;
  background: var(--orders-ink);
  color: var(--text-primery, #ffffff);
}

.jb-divider {
  margin-block: 16px 20px;
}

/* حالت بارگذاری و لیست خالی */
.jb-state-block {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 12px;
  min-block-size: 176px;
  padding: 24px 12px;
  text-align: center;
  color: var(--jb-text-soft, #474751);
  font-size: 0.875rem;
  font-weight: 600;
}

.jb-state-empty {
  border: 1px solid var(--orders-line);
  border-radius: 10px;
  background: var(--orders-soft);
}

.jb-state-icon {
  inline-size: 68px;
  block-size: 68px;
  border: 1px solid var(--orders-line);
  background: var(--orders-surface);
  color: var(--orders-ink);
}

/* کارت و وضعیت سفارش */
.jb-orders-list {
  display: grid;
  gap: 14px;
}

.jb-order-card {
  --order-marker: var(--jb-pink-300, #8e8e95);
  --order-status-bg: var(--orders-soft);
  --order-status-icon: var(--orders-ink);
  --order-status-text: var(--jb-text-soft, #474751);
  position: relative;
  min-width: 0;
  padding: 16px 18px;
  border: 1px solid var(--orders-line);
  border-radius: 10px;
  background: var(--orders-surface);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.jb-order-card::before {
  content: "";
  position: absolute;
  inset-block: 12px;
  inset-inline-start: 0;
  inline-size: 3px;
  border-radius: 4px;
  background: var(--order-marker);
  pointer-events: none;
}

.jb-order-card.status-pending {
  --order-marker: var(--jb-accent, #474751);
  --order-status-bg: var(--jb-pink-100, #dcdcde);
  --order-status-text: var(--orders-ink);
}

.jb-order-card.status-success {
  --order-marker: var(--orders-ink);
  --order-status-bg: var(--orders-ink);
  --order-status-icon: var(--text-primery, #ffffff);
  --order-status-text: var(--orders-ink);
}

.jb-order-card.status-cancelled {
  --order-marker: var(--red, #b3261e);
  --order-status-bg: rgba(179, 38, 30, 0.08);
  --order-status-icon: var(--red, #b3261e);
  --order-status-text: var(--red, #b3261e);
}

.jb-order-card:focus-within {
  border-color: var(--jb-pink-300, #8e8e95);
  box-shadow: var(--jb-shadow-sm);
}

.jb-order-card-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}

.jb-order-top,
.jb-order-status,
.jb-order-product {
  display: flex;
  align-items: center;
  gap: 10px;
}

.jb-order-top {
  justify-content: space-between;
}

.jb-order-status {
  min-width: 0;
}

.jb-order-status-icon {
  inline-size: 32px;
  block-size: 32px;
  background: var(--order-status-bg);
  color: var(--order-status-icon);
}

.jb-order-status-text {
  color: var(--order-status-text);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.jb-order-view-btn {
  inline-size: 44px;
  block-size: 44px;
  border: 1px solid var(--jb-border, #b4b4b9);
  background: var(--orders-surface);
  color: var(--orders-ink);
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.jb-order-view-btn:focus-visible {
  outline: 2px solid var(--orders-ink);
  outline-offset: 2px;
}

@media (hover: hover) {
  .jb-order-card:hover {
    border-color: var(--jb-pink-300, #8e8e95);
    box-shadow: var(--jb-shadow-sm);
  }

  .jb-order-view-btn:hover {
    border-color: var(--orders-ink);
    background: var(--brand-sage, #dcdcde);
    color: var(--orders-ink);
  }
}

/* اطلاعات و پیش‌نمایش محصول */
.jb-order-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
  padding: 10px 12px;
  border: 1px solid var(--orders-line);
  border-radius: 8px;
  background: var(--orders-soft);
  font-size: 0.8125rem;
  line-height: 1.6;
}

.jb-order-meta-item {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 5px;
  min-width: 0;
  color: var(--jb-text-soft, #474751);
  overflow-wrap: anywhere;
}

.jb-order-meta-item svg {
  flex: none;
  color: var(--orders-ink);
}

.jb-order-meta-strong {
  min-width: 0;
  color: var(--orders-ink);
  font-weight: 600;
}

.jb-order-meta-unit {
  margin-inline-start: 2px;
  color: var(--jb-text-muted, #696973);
  font-size: 0.75rem;
  font-weight: 600;
}

.jb-order-meta-dot {
  display: none;
}

.jb-order-product {
  padding-block-start: 12px;
  border-block-start: 1px solid var(--orders-line);
}

.jb-order-product-img-wrap {
  flex: none;
  inline-size: 60px;
  block-size: 60px;
  padding: 4px;
  overflow: hidden;
  border: 1px solid var(--orders-line);
  border-radius: 8px;
  background: var(--orders-surface);
}

.jb-order-product-img {
  display: block;
  inline-size: 100%;
  block-size: 100%;
  object-fit: contain;
}

.jb-order-product-info {
  display: grid;
  flex: 1;
  gap: 4px;
  min-width: 0;
}

.jb-order-product-title {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;
  color: var(--orders-ink);
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.65;
}

.jb-order-product-more {
  justify-self: start;
  max-inline-size: 100%;
  padding: 2px 8px;
  border: 1px solid var(--orders-line);
  border-radius: 6px;
  background: var(--orders-soft);
  color: var(--jb-text-soft, #474751);
  font-size: 0.75rem;
  font-weight: 600;
}

@media (max-width: 640px) {
  .jb-orders-card {
    padding: 14px;
  }
  .jb-orders-header-title {
    font-size: 1rem;
  }
  .jb-order-card {
    padding: 12px;
  }
  .jb-order-meta {
    gap: 6px 12px;
  }

  .jb-order-product-img-wrap {
    inline-size: 52px;
    block-size: 52px;
  }
}

@media (max-width: 400px) {
  .jb-order-meta {
    flex-direction: column;
    align-items: stretch;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-order-card,
  .jb-order-view-btn {
    transition: none;
  }
}
</style>
