<template>
  <!-- لودینگ -->
  <div v-if="loading" class="jb-order-detail-loading">
    <div class="jb-order-detail-spinner"></div>
    <span>در حال بارگذاری...</span>
  </div>

  <!-- خطا -->
  <div v-else-if="error" class="jb-order-detail-error">
    <div class="jb-error-icon">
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
    </div>
    <h3 class="jb-error-title">خطا در بارگذاری اطلاعات</h3>
    <p class="jb-error-desc">{{ error }}</p>
    <button @click="fetchOrder" class="jb-btn-linear">تلاش مجدد</button>
  </div>

  <div v-else class="jb-order-detail-card">
    <!-- ============================================================
         هدر
    ============================================================ -->
    <div class="jb-detail-header">
      <div class="jb-detail-header-title">
        <span class="jb-detail-header-icon">
          <MoveRight class="w-5 h-5" />
        </span>
        <h2>جزئیات سفارش</h2>
        <span class="jb-detail-header-code">#{{ orderData?.id || "---" }}</span>
      </div>

      <!-- بج سفارش فرزند -->
      <span v-if="orderData?.parent_order_id" class="jb-child-badge">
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
            d="M13 5l7 7-7 7M5 5l7 7-7 7"
          />
        </svg>
        سفارش فرزند
      </span>
    </div>

    <!-- خط بریده‌بریده -->
    <div class="jb-divider"></div>

    <!-- ============================================================
         وضعیت سفارش و پرداخت
    ============================================================ -->
    <div class="jb-status-bar">
      <div class="jb-status-item">
        <span class="jb-status-label">وضعیت سفارش</span>
        <span
          class="jb-status-badge"
          :class="getStatusClass(orderData?.status)"
        >
          {{ getStatusText(orderData?.status) }}
        </span>
      </div>
      <div class="jb-status-item">
        <span class="jb-status-label">کد رهگیری سفارش</span>
        <span class="jb-status-badge">
          {{ orderData?.shipping_tracking_code }}
        </span>
      </div>
      <div class="jb-status-item">
        <span class="jb-status-label">وضعیت پرداخت</span>
        <span
          class="jb-status-badge"
          :class="getPaymentStatusClass(orderData?.payment_status)"
        >
          {{ getPaymentStatusText(orderData?.payment_status) }}
        </span>
      </div>

      <div v-if="orderData?.reservation_type !== 'none'" class="jb-status-item">
        <span class="jb-status-label">نوع رزرو</span>
        <span class="jb-status-badge jb-badge-reserved">
          {{ getReservationTypeText(orderData?.reservation_type) }}
        </span>
      </div>
    </div>

    <!-- ============================================================
         بخش کارت به کارت
    ============================================================ -->
    <div
      v-if="orderData?.payment_method === 'card_transfer'"
      class="jb-card-transfer-box"
      :class="getCardTransferClass()"
    >
      <!-- در انتظار آپلود رسید -->
      <div
        v-if="
          orderData.status === 'card_transfer_pending' ||
          orderData.status === 'card_transfer_send_again'
        "
      >
        <div class="jb-card-transfer-alert">
          <span class="jb-alert-icon jb-alert-yellow">
            <IconClock class="w-4 h-4" />
          </span>
          <span class="jb-alert-text">
            لطفاً رسید پرداخت کارت به کارت را آپلود کنید
          </span>
        </div>

        <!-- راهنما -->
        <div class="jb-card-transfer-guide">
          <p class="jb-guide-title">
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
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            راهنمای پرداخت کارت به کارت
          </p>

          <ul v-if="remainingSeconds > 0" class="jb-guide-list">
            <!-- شماره کارت -->
            <li class="jb-guide-info">
              <div class="jb-guide-info-content">
                <span class="jb-guide-info-label">شماره کارت</span>
                <span class="jb-guide-info-value" dir="ltr">
                  {{ bankCardNumber }}
                </span>
              </div>
              <button @click="copyText(bankCardNumber)" class="jb-copy-btn">
                <svg
                  class="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                کپی
              </button>
            </li>

            <!-- شماره شبا -->
            <li class="jb-guide-info">
              <div class="jb-guide-info-content">
                <span class="jb-guide-info-label">شماره شبا</span>
                <span class="jb-guide-info-value" dir="ltr">
                  {{ bankShebaNumber }}
                </span>
              </div>
              <button @click="copyText(bankShebaNumber)" class="jb-copy-btn">
                <svg
                  class="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                کپی
              </button>
            </li>

            <!-- صاحب حساب -->
            <li class="jb-guide-owner">
              <span class="jb-guide-owner-label">صاحب حساب:</span>
              <span class="jb-guide-owner-name">{{ bankAccountOwner }}</span>
            </li>
          </ul>
        </div>

        <!-- تایمر -->
        <div class="jb-timer-box">
          <span class="jb-timer-label">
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
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            زمان باقی‌مانده برای آپلود:
          </span>

          <span v-if="remainingSeconds > 0" class="jb-timer-value">
            {{ formatTimer(remainingSeconds) }}
          </span>

          <span
            v-else-if="orderData.status === 'card_transfer_send_again'"
            class="jb-timer-error"
          >
            در اسرع وقت رسید خود را بارگذاری کنید - دلیل رد رسید قبلی:
            {{ orderData.card_transfer_receipt?.description }}
          </span>

          <span v-else class="jb-timer-error"> زمان تمام شد! </span>
        </div>

        <!-- دکمه آپلود -->
        <button
          v-if="
            remainingSeconds > 0 ||
            orderData.status === 'card_transfer_send_again'
          "
          @click="openUploadReceiptModal"
          class="jb-btn-linear jb-upload-btn"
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
              stroke-width="2.5"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
          آپلود رسید پرداخت
        </button>
      </div>

      <!-- در انتظار بررسی ادمین -->
      <div v-else-if="orderData.status === 'card_transfer_review'">
        <div class="jb-card-transfer-alert">
          <span class="jb-alert-icon jb-alert-blue">
            <IconClock class="w-4 h-4" />
          </span>
          <span class="jb-alert-text jb-alert-text-blue">
            رسید شما در انتظار بررسی ادمین است
          </span>
        </div>
        <p class="jb-alert-desc">
          پس از تأیید رسید، وضعیت سفارش به‌روزرسانی می‌شود
        </p>
      </div>

      <!-- رسید رد شده -->
      <div
        v-else-if="
          orderData.status === 'cancelled' &&
          orderData.cardTransferReceipt?.status === 'rejected'
        "
      >
        <div class="jb-card-transfer-alert">
          <span class="jb-alert-icon jb-alert-red">
            <IconX class="w-4 h-4" />
          </span>
          <span class="jb-alert-text jb-alert-text-red">
            رسید شما رد شده است
          </span>
        </div>
        <p
          v-if="orderData.cardTransferReceipt?.description"
          class="jb-alert-desc"
        >
          دلیل: {{ orderData.cardTransferReceipt.description }}
        </p>
      </div>

      <!-- رسید تأیید شده -->
      <div v-else-if="orderData.cardTransferReceipt?.status === 'approved'">
        <div class="jb-card-transfer-alert">
          <span class="jb-alert-icon jb-alert-green">
            <IconCheck class="w-4 h-4" />
          </span>
          <span class="jb-alert-text jb-alert-text-green">
            رسید شما تأیید شده است ✓
          </span>
        </div>
      </div>
    </div>

    <!-- ============================================================
         تصویر رسید
    ============================================================ -->
    <div
      v-if="orderData?.cardTransferReceipt?.image_url"
      class="jb-receipt-box"
    >
      <h4 class="jb-receipt-title">
        <span class="jb-title-dot"></span>
        رسید پرداخت
      </h4>
      <img
        :src="$getImageUrl(orderData.cardTransferReceipt.image_url)"
        alt="رسید پرداخت"
        class="jb-receipt-img"
        @click="
          openImagePreview(
            $getImageUrl(orderData.cardTransferReceipt.image_url),
          )
        "
      />
      <div
        v-if="orderData.cardTransferReceipt.tracking_code"
        class="jb-receipt-tracking"
      >
        <span class="jb-receipt-tracking-label">کد پیگیری:</span>
        <span class="jb-receipt-tracking-value" dir="ltr">
          {{ orderData.cardTransferReceipt.tracking_code }}
        </span>
      </div>
    </div>

    <!-- ============================================================
         اطلاعات سفارش
    ============================================================ -->
    <div class="jb-info-section">
      <h3 class="jb-section-title">
        <span class="jb-title-dot"></span>
        اطلاعات سفارش
      </h3>

      <div class="jb-info-grid">
        <div class="jb-info-item">
          <span class="jb-info-label">کد سفارش</span>
          <span class="jb-info-value jb-info-value-mono" dir="ltr">
            #{{ orderData?.id || "---" }}
          </span>
        </div>

        <div class="jb-info-item">
          <span class="jb-info-label">تحویل گیرنده</span>
          <span class="jb-info-value">
            {{ orderData?.address?.receiver_name || "---" }}
          </span>
        </div>

        <div class="jb-info-item">
          <span class="jb-info-label">شماره موبایل</span>
          <span class="jb-info-value jb-info-value-mono" dir="ltr">
            {{ orderData?.user?.mobile || "---" }}
          </span>
        </div>

        <div class="jb-info-item jb-info-item-full">
          <span class="jb-info-label">آدرس</span>
          <span class="jb-info-value">
            {{ orderData?.address?.address_line || "---" }}
          </span>
        </div>
      </div>
    </div>

    <!-- ============================================================
         اطلاعات حمل و نقل
    ============================================================ -->
    <div class="jb-info-section">
      <h3 class="jb-section-title">
        <span class="jb-title-dot"></span>
        <span class="jb-ship-title">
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
              d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.2"
              d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
            />
          </svg>
          {{ orderData?.shipping?.title || "ارسال عادی" }}
        </span>
      </h3>

      <div class="jb-info-grid">
        <div class="jb-info-item">
          <span class="jb-info-label">زمان تحویل</span>
          <span class="jb-info-value">
            {{ formatDate(orderData?.delivery_date) || "---" }}
          </span>
        </div>

        <div class="jb-info-item">
          <span class="jb-info-label">هزینه ارسال</span>
          <span class="jb-info-value">
            {{ formatPrice(orderData?.shipping?.cost) }}
            <span class="jb-info-unit">تومان</span>
          </span>
        </div>

        <div class="jb-info-item">
          <span class="jb-info-label">روش پرداخت</span>
          <span class="jb-info-value">
            {{ getPaymentMethodText(orderData?.payment_method) }}
          </span>
        </div>

        <div
          v-if="
            orderData.card_transfer_receipt?.status == 'rejected' &&
            orderData.payment_method == 'card_transfer'
          "
          class="jb-info-item"
        >
          <span class="jb-info-label">دلیل رد رسید</span>
          <span class="jb-info-value jb-info-value-danger">
            {{ orderData.card_transfer_receipt?.description }}
          </span>
        </div>

        <div v-if="orderData?.reserved_until" class="jb-info-item">
          <span class="jb-info-label">زمان انقضای رزرو</span>
          <span class="jb-info-value">
            {{ formatDate(orderData?.reserved_until) }}
          </span>
        </div>
      </div>
    </div>

    <!-- ============================================================
         محصولات سفارش اصلی
    ============================================================ -->
    <div class="jb-info-section" v-if="orderData?.items?.length">
      <h3 class="jb-section-title">
        <span class="jb-title-dot"></span>
        محصولات سفارش
      </h3>

      <div class="jb-items-list">
        <div
          v-for="item in orderData.items"
          :key="item.id"
          class="jb-item-card"
        >
          <div class="jb-item-main">
            <div v-if="item.product?.main_image" class="jb-item-img-wrap">
              <img
                :src="$getImageUrl(item.product.main_image)"
                :alt="item.product.title"
                class="jb-item-img"
              />
            </div>

            <div class="jb-item-info">
              <h4 class="jb-item-title">
                {{ item.product?.title || "نامشخص" }}
              </h4>

              <div class="jb-item-attrs">
                <span
                  v-for="(value, index) in item.variant?.values || []"
                  :key="index"
                  class="jb-item-attr-chip"
                >
                  <span class="jb-item-attr-name">
                    {{ getAttributeName(value.attribute_id) }}:
                  </span>
                  <span class="jb-item-attr-value">
                    {{ decodeURIComponent(value.value) }}
                  </span>
                </span>
              </div>

              <div class="jb-item-sku">
                <span class="jb-item-sku-label">کد:</span>
                <span class="jb-item-sku-value" dir="ltr">
                  {{ item.product?.sku || "---" }}
                </span>
              </div>
            </div>
          </div>

          <div class="jb-item-stats">
            <div class="jb-item-stat">
              <span class="jb-item-stat-label">تعداد</span>
              <span class="jb-item-stat-value">{{ item.quantity }}</span>
            </div>
            <div class="jb-item-stat">
              <span class="jb-item-stat-label">قیمت واحد</span>
              <span class="jb-item-stat-value">
                {{ formatPrice(item.price) }}
                <span class="jb-item-stat-unit">تومان</span>
              </span>
            </div>
            <div class="jb-item-stat">
              <span class="jb-item-stat-label">جمع</span>
              <span class="jb-item-stat-value jb-item-stat-total">
                {{ formatPrice(item.price * item.quantity) }}
                <span class="jb-item-stat-unit">تومان</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         سفارش‌های فرزند
    ============================================================ -->
    <div v-if="orderData?.child_orders?.length" class="jb-info-section">
      <h3 class="jb-section-title">
        <span class="jb-title-dot"></span>
        <span class="jb-ship-title">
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
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
          سفارش‌های مرتبط
        </span>
        <span class="jb-ship-count">
          ({{ orderData.child_orders.length }} سفارش)
        </span>
      </h3>

      <div class="jb-child-orders">
        <div
          v-for="child in orderData.child_orders"
          :key="child.id"
          class="jb-child-order-card"
        >
          <!-- هدر سفارش فرزند -->
          <div class="jb-child-header">
            <div class="jb-child-header-info">
              <span class="jb-child-id">سفارش #{{ child.id }}</span>

              <span
                class="jb-status-badge jb-status-sm"
                :class="getStatusClass(child.status)"
              >
                {{ getStatusText(child.status) }}
              </span>

              <span
                class="jb-status-badge jb-status-sm"
                :class="getPaymentStatusClass(child.payment_status)"
              >
                {{ getPaymentStatusText(child.payment_status) }}
              </span>
            </div>

            <span class="jb-child-date">{{
              formatDate(child.created_at)
            }}</span>
          </div>

          <!-- آیتم‌های سفارش فرزند -->
          <div class="jb-child-items">
            <div
              v-for="item in child.items"
              :key="item.id"
              class="jb-child-item"
            >
              <div class="jb-child-item-main">
                <div
                  v-if="item.product?.main_image"
                  class="jb-child-item-img-wrap"
                >
                  <img
                    :src="$getImageUrl(item.product.main_image)"
                    :alt="item.product.title"
                    class="jb-child-item-img"
                  />
                </div>

                <div class="jb-child-item-info">
                  <h4 class="jb-child-item-title">
                    {{ item.product?.title || "نامشخص" }}
                  </h4>

                  <div class="jb-item-attrs">
                    <span
                      v-for="(value, index) in item.variant?.values || []"
                      :key="index"
                      class="jb-item-attr-chip"
                    >
                      <span class="jb-item-attr-name">
                        {{ getAttributeName(value.attribute_id) }}:
                      </span>
                      <span class="jb-item-attr-value">
                        {{ decodeURIComponent(value.value) }}
                      </span>
                    </span>
                  </div>

                  <div class="jb-item-sku">
                    <span class="jb-item-sku-label">کد:</span>
                    <span class="jb-item-sku-value" dir="ltr">
                      {{ item.product?.sku || "---" }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="jb-item-stats jb-child-stats">
                <div class="jb-item-stat">
                  <span class="jb-item-stat-label">تعداد</span>
                  <span class="jb-item-stat-value">{{ item.quantity }}</span>
                </div>
                <div class="jb-item-stat">
                  <span class="jb-item-stat-label">واحد</span>
                  <span class="jb-item-stat-value">
                    {{ formatPrice(item.price) }}
                  </span>
                </div>
                <div class="jb-item-stat">
                  <span class="jb-item-stat-label">جمع</span>
                  <span class="jb-item-stat-value jb-item-stat-total">
                    {{ formatPrice(item.price * item.quantity) }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- جمع سفارش فرزند -->
          <div class="jb-child-summary">
            <div class="jb-child-summary-info">
              <span>
                تعداد اقلام:
                <strong>{{ child.items?.length || 0 }}</strong>
              </span>
              <span>
                هزینه ارسال:
                <strong>{{ formatPrice(child.shipping?.cost) }} تومان</strong>
              </span>
            </div>
            <div class="jb-child-summary-total">
              جمع: {{ formatPrice(child.total) }} تومان
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         جمع کل
    ============================================================ -->
    <div class="jb-totals-section">
      <h3 class="jb-section-title">
        <span class="jb-title-dot"></span>
        خلاصه پرداخت
      </h3>

      <div class="jb-totals-box">
        <div class="jb-total-row">
          <span class="jb-total-label">جمع سبد خرید</span>
          <span class="jb-total-value">
            {{ formatPrice(orderData?.subtotal) }}
            <span class="jb-total-unit">تومان</span>
          </span>
        </div>

        <div
          v-if="orderData?.child_orders?.length"
          class="jb-total-row jb-total-row-dashed"
        >
          <span class="jb-total-label">جمع سفارش‌های مرتبط</span>
          <span class="jb-total-value">
            {{ formatPrice(childOrdersSubtotal) }}
            <span class="jb-total-unit">تومان</span>
          </span>
        </div>

        <div
          v-if="orderData?.discount_amount > 0"
          class="jb-total-row jb-total-row-discount"
        >
          <span class="jb-total-label">تخفیف</span>
          <span class="jb-total-value">
            -{{ formatPrice(orderData.discount_amount) }}
            <span class="jb-total-unit">تومان</span>
          </span>
        </div>

        <div class="jb-total-row">
          <span class="jb-total-label">هزینه ارسال</span>
          <span class="jb-total-value">
            {{ formatPrice(orderData?.shipping?.cost) }}
            <span class="jb-total-unit">تومان</span>
          </span>
        </div>

        <div class="jb-total-divider"></div>

        <div class="jb-total-row jb-total-row-final">
          <span class="jb-total-label-final">جمع کل</span>
          <span class="jb-total-value-final">
            {{ formatPrice(totalWithChildren) }}
            <span class="jb-total-unit">تومان</span>
          </span>
        </div>

        <div v-if="orderData?.child_orders?.length" class="jb-total-note">
          * شامل {{ orderData.child_orders.length }} سفارش مرتبط
        </div>
      </div>
    </div>

    <!-- ============================================================
         دکمه‌های اقدام
    ============================================================ -->
    <div class="jb-actions">
      <button @click="goBack" class="jb-action-btn jb-action-back">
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
        بازگشت
      </button>

      <!-- <button v-if="
        orderData?.status === 'paid' ||
        orderData?.status === 'delivered' ||
        orderData?.status === 'reserved'
      " @click="printOrder" class="jb-btn-linear jb-action-print">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"
            d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
        </svg>
        چاپ فاکتور
      </button> -->
    </div>
  </div>

  <UploadReceiptModal
    :show="showUploadModal"
    :order-id="orderData?.id"
    @close="showUploadModal = false"
    @uploaded="onReceiptUploaded"
  />
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { MoveRight } from "lucide-vue-next";
import { useApi } from "~/composables/api/useApi";
import UploadReceiptModal from "~/components/card-transfer/UploadReceiptModal.vue";
import { toast } from "vue3-toastify";

const { $getImageUrl } = useNuxtApp();
const showUploadModal = ref(false);

const openUploadReceiptModal = () => {
  showUploadModal.value = true;
};

const onReceiptUploaded = (receipt) => {
  showUploadModal.value = false;
  // رفرش کردن اطلاعات سفارش
  fetchOrder();
  toast.success("رسید با موفقیت آپلود شد");
};
definePageMeta({
  layout: "panel",
  middleware: "auth",
});

const route = useRoute();
const router = useRouter();
const { getOrder } = useApi();

const orderData = ref(null);
const loading = ref(true);
const error = ref(null);

const orderId = computed(() => route.params.id);

// محاسبه جمع سفارش‌های فرزند
const childOrdersSubtotal = computed(() => {
  if (!orderData.value?.child_orders?.length) return 0;
  return orderData.value.child_orders.reduce(
    (sum, child) => sum + (child.total || 0),
    0,
  );
});

// محاسبه جمع کل با احتساب سفارش‌های فرزند
const totalWithChildren = computed(() => {
  if (!orderData.value) return 0;
  const mainTotal = orderData.value.total || 0;
  return mainTotal + childOrdersSubtotal.value;
});

// تابع دریافت نام ویژگی
const getAttributeName = (id) => {
  const names = { 1: "سایز", 2: "رنگ" };
  return names[id] || "ویژگی";
};

const fetchOrder = async () => {
  loading.value = true;
  error.value = null;

  try {
    const response = await getOrder(orderId.value);
    if (response && response.order) {
      orderData.value = response.order;
    } else {
      error.value = "سفارش مورد نظر یافت نشد";
    }
    if (orderData.value.status === "card_transfer_pending") {
      startTimer();
    }
  } catch (err) {
    console.error("Error fetching order:", err);
    error.value = err.response?.data?.message || "خطا در ارتباط با سرور";
  } finally {
    loading.value = false;
  }
};

const formatPrice = (price) => {
  if (!price && price !== 0) return "۰";
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};
const bankCardNumber = ref("6104-3310-4719-3157");
const bankAccountNumber = ref("4006051640119");
const bankShebaNumber = ref("IR190120010000002917515931");
const bankAccountOwner = ref("جاوید رحیمی نژاد - بانک ملت");
const formatDate = (date) => {
  if (!date) return "---";
  try {
    const dateObj = new Date(date);
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(dateObj);
  } catch {
    return date;
  }
};

const getStatusText = (status) => {
  const statusMap = {
    pending: "در انتظار پرداخت",
    paid: "پرداخت شده",
    reserved: "رزرو شده",
    completed: "تکمیل شده",
    card_transfer_pending: "در انتظار آپلود رسید",
    card_transfer_review: "در حال پردازش رسید",
    card_transfer_send_again: "در انتظار آپلود مجدد رسید",
    processing: "در حال پردازش",
    shipped: "ارسال شده",
    delivered: "تحویل داده شده",
    cancelled: "لغو شده",
    failed: "ناموفق",
  };
  return statusMap[status] || status || "نامشخص";
};

const getStatusClass = (status) => {
  const classMap = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-green-100 text-green-800",
    reserved: "bg-blue-100 text-blue-800",
    processing: "bg-indigo-100 text-indigo-800",
    shipped: "bg-purple-100 text-purple-800",
    delivered: "bg-emerald-100 text-emerald-800",
    cancelled: "bg-red-100 text-red-800",
    failed: "bg-rose-100 text-rose-800",
  };
  return classMap[status] || "bg-gray-100 text-gray-800";
};

const getPaymentStatusText = (status) => {
  const statusMap = {
    pending: "در انتظار پرداخت",
    paid: "پرداخت شده",
    unpaid: "پرداخت نشده",
    failed: "ناموفق",
    refunded: "بازگشت وجه",
  };
  return statusMap[status] || status || "نامشخص";
};

const getPaymentStatusClass = (status) => {
  const classMap = {
    paid: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    unpaid: "bg-yellow-100 text-yellow-800",
    failed: "bg-red-100 text-red-800",
    refunded: "bg-blue-100 text-blue-800",
  };
  return classMap[status] || "bg-gray-100 text-gray-800";
};

const getPaymentMethodText = (method) => {
  const methodMap = {
    wallet: "کیف پول",
    online: "درگاه اینترنتی",
    cash: "پرداخت نقدی",
    card_transfer: "کارت به کارت",
  };
  return methodMap[method] || method || "نامشخص";
};

const getReservationTypeText = (type) => {
  const typeMap = {
    three_days: "رزرو ۳ روزه",
    seven_days: "رزرو ۷ روزه",
    none: "بدون رزرو",
  };
  return typeMap[type] || type || "نامشخص";
};

const goBack = () => {
  router.back();
};

const printOrder = () => {
  window.print();
};
const getCardTransferClass = () => {
  if (orderData.value?.status === "card_transfer_pending") {
    return "border-yellow-300 bg-yellow-50";
  }
  if (orderData.value?.status === "card_transfer_review") {
    return "border-blue-300 bg-blue-50";
  }
  if (orderData.value?.status === "cancelled") {
    return "border-red-300 bg-red-50";
  }
  return "border-green-300 bg-green-50";
};
const copyText = (text) => {
  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        toast.success("متن با موفقیت کپی شد");
      })
      .catch(() => {
        // fallback
        copyTextFallback(text);
      });
  } else {
    copyTextFallback(text);
  }
};

// روش جایگزین برای کپی
const copyTextFallback = (text) => {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    toast.success("متن با موفقیت کپی شد");
  } catch (err) {
    toast.error("خطا در کپی متن");
  }
  document.body.removeChild(textarea);
};
const remainingSeconds = ref(0);
let timerInterval = null;

// تابع تایمر
const startTimer = () => {
  if (!orderData.value?.receipt_remaining_seconds) return;

  remainingSeconds.value = Math.ceil(
    Math.max(0, orderData.value.receipt_remaining_seconds),
  );

  if (timerInterval) clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (remainingSeconds.value > 0) {
      remainingSeconds.value--;
    } else {
      clearInterval(timerInterval);
      // زمان تمام شد، سفارش رو دوباره fetch کن
      fetchOrder();
    }
  }, 1000);
};
// باز کردن پیش‌نمایش تصویر
const openImagePreview = (imageUrl) => {
  // باز کردن تصویر در مودال یا new window
  window.open(imageUrl, "_blank");
};
// فرمت تایمر
const formatTimer = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
};
onMounted(() => {
  fetchOrder();
});
useSeoMeta({
  title: () => "جزئیات سفارش پنل کاربری | سیسمونی جاوید",
  description: " جزئیات سفارش کاربر در پنل اختصاصی",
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
/* جزئیات سفارش — میراز هوم */
.jb-order-detail-loading,
.jb-order-detail-error,
.jb-order-detail-card {
  --detail-surface: var(--accent-fade, #ffffff);
  --detail-soft: var(--jb-bg, #f4f6f0);
  --detail-line: var(--jb-border-subtle, #dcdcde);
  --detail-border: var(--jb-border, #b4b4b9);
  --detail-ink: var(--brand-navy, #060129);
  --detail-on-dark: var(--text-primery, #ffffff);
  --detail-text-soft: var(--jb-text-soft, #474751);
  --detail-muted: var(--jb-text-muted, #696973);
  --detail-hover: var(--brand-sage, #dcdcde);
  --detail-danger: var(--red, #b3261e);
  --detail-danger-bg: rgba(179, 38, 30, 0.07);
  --detail-danger-line: rgba(179, 38, 30, 0.25);
  --detail-pad: clamp(14px, 3vw, 24px);
  min-width: 0;
  border: 1px solid var(--detail-line);
  border-radius: 12px;
  background: var(--detail-surface);
  color: var(--jb-text, #060129);
  box-shadow: var(--jb-shadow-sm);
}

/* بارگذاری و خطا */
.jb-order-detail-loading,
.jb-order-detail-error {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 12px;
  min-block-size: 176px;
  padding: 32px var(--detail-pad);
  text-align: center;
  color: var(--detail-text-soft);
  font-size: 0.875rem;
  line-height: 1.75;
}

.jb-order-detail-spinner {
  inline-size: 28px;
  block-size: 28px;
  border: 3px solid var(--detail-line);
  border-block-start-color: var(--detail-ink);
  border-radius: 50%;
  animation: jbDetailSpin 0.9s linear infinite;
}

@keyframes jbDetailSpin {
  to {
    transform: rotate(360deg);
  }
}

.jb-error-icon {
  display: grid;
  place-items: center;
  inline-size: 64px;
  block-size: 64px;
  border: 1px solid var(--detail-danger-line);
  border-radius: 12px;
  background: var(--detail-danger-bg);
  color: var(--detail-danger);
}

.jb-error-title {
  margin: 0;
  color: var(--detail-danger);
  font-size: 1rem;
  font-weight: 600;
}

.jb-error-desc {
  max-inline-size: 55ch;
  margin: 0;
  overflow-wrap: anywhere;
}

/* هدر و نشان‌ها */
.jb-order-detail-card {
  padding: var(--detail-pad);
}

.jb-detail-header,
.jb-detail-header-title,
.jb-child-header,
.jb-child-header-info,
.jb-child-summary,
.jb-child-summary-info {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 12px;
  min-width: 0;
}

.jb-detail-header,
.jb-child-header,
.jb-child-summary {
  justify-content: space-between;
}

.jb-detail-header-title h2 {
  margin: 0;
  color: var(--detail-ink);
  font-size: clamp(1rem, 2.4vw, 1.125rem);
  font-weight: 600;
  line-height: 1.5;
}

.jb-detail-header-icon,
.jb-alert-icon {
  display: inline-grid;
  place-items: center;
  flex: none;
  inline-size: 36px;
  block-size: 36px;
  border-radius: 8px;
  background: var(--detail-ink);
  color: var(--detail-on-dark);
}

.jb-divider {
  margin-block: 16px 20px;
}

.jb-detail-header-code,
.jb-child-badge,
.jb-status-badge,
.jb-item-attr-chip {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  min-width: 0;
  max-inline-size: 100%;
  padding: 4px 9px;
  border: 1px solid var(--detail-line);
  border-radius: 6px;
  background: var(--detail-soft);
  color: var(--detail-ink);
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1.55;
  overflow-wrap: anywhere;
}

.jb-detail-header-code {
  direction: ltr;
  unicode-bidi: isolate;
}

.jb-status-bar,
.jb-info-grid,
.jb-item-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 155px), 1fr));
  gap: 10px;
}

.jb-status-bar {
  margin-block-end: 16px;
  padding: 12px;
  border: 1px solid var(--detail-line);
  border-radius: 10px;
  background: var(--detail-soft);
}

.jb-status-item {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 5px;
  min-width: 0;
  padding: 8px;
}

.jb-status-badge {
  background: var(--detail-surface);
}
.jb-status-sm {
  padding: 3px 8px;
}

/* نام کلاس‌های خروجی توابع بدون تغییر می‌ماند. */
.jb-status-badge:is(
  .bg-yellow-100,
  .bg-blue-100,
  .bg-indigo-100,
  .bg-purple-100,
  .jb-badge-reserved
) {
  background: var(--detail-hover) !important;
  color: var(--detail-ink) !important;
  border-color: var(--detail-border);
}

.jb-status-badge:is(.bg-green-100, .bg-emerald-100) {
  background: var(--detail-ink) !important;
  color: var(--detail-on-dark) !important;
  border-color: var(--detail-ink);
}

.jb-status-badge:is(.bg-red-100, .bg-rose-100) {
  background: var(--detail-danger-bg) !important;
  color: var(--detail-danger) !important;
  border-color: var(--detail-danger-line);
}

.jb-status-badge.bg-gray-100 {
  background: var(--detail-soft) !important;
  color: var(--detail-text-soft) !important;
}

/* کارت‌به‌کارت و رسید */
.jb-card-transfer-box,
.jb-receipt-box {
  margin-block-end: 16px;
  padding: clamp(12px, 2.5vw, 18px);
  border: 1px solid var(--detail-line);
  border-radius: 10px;
  background: var(--detail-soft);
}

.jb-card-transfer-box:is(
  .border-yellow-300,
  .border-blue-300,
  .border-green-300
) {
  border-color: var(--detail-border) !important;
  background: var(--detail-soft) !important;
}

.jb-card-transfer-box.border-red-300 {
  border-color: var(--detail-danger-line) !important;
  background: var(--detail-danger-bg) !important;
}

.jb-card-transfer-alert,
.jb-guide-title,
.jb-timer-label,
.jb-section-title,
.jb-receipt-title,
.jb-ship-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.jb-card-transfer-alert {
  margin-block-end: 12px;
}
.jb-card-transfer-alert:last-child {
  margin-block-end: 0;
}

.jb-alert-icon {
  inline-size: 32px;
  block-size: 32px;
}

.jb-alert-yellow,
.jb-alert-blue {
  background: var(--detail-hover);
  color: var(--detail-ink);
}

.jb-alert-red {
  background: var(--detail-danger-bg);
  color: var(--detail-danger);
}

.jb-alert-text,
.jb-guide-title,
.jb-guide-info-value,
.jb-guide-owner-name,
.jb-timer-value,
.jb-receipt-tracking-value {
  color: var(--detail-ink);
  font-size: 0.875rem;
  font-weight: 600;
}

.jb-alert-text-red,
.jb-timer-error,
.jb-info-value-danger {
  color: var(--detail-danger);
}

.jb-alert-desc,
.jb-timer-error {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.75;
  overflow-wrap: anywhere;
}

.jb-alert-desc {
  color: var(--detail-text-soft);
}

.jb-card-transfer-guide,
.jb-timer-box {
  margin-block-end: 12px;
  padding: 12px;
  border: 1px solid var(--detail-line);
  border-radius: 8px;
  background: var(--detail-surface);
}

.jb-guide-title {
  margin: 0 0 8px;
}
.jb-guide-title:last-child {
  margin-block-end: 0;
}

.jb-guide-list {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.jb-guide-info,
.jb-guide-owner,
.jb-timer-box,
.jb-receipt-tracking {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 10px;
}

.jb-guide-info,
.jb-guide-owner {
  padding: 8px 10px;
  border: 1px solid var(--detail-line);
  border-radius: 6px;
  background: var(--detail-soft);
}

.jb-guide-info {
  justify-content: space-between;
}

.jb-guide-info-content {
  display: grid;
  flex: 1 1 150px;
  gap: 3px;
  min-width: 0;
}

.jb-guide-info-value,
.jb-info-value-mono,
.jb-receipt-tracking-value,
.jb-item-sku-value {
  justify-self: start;
  unicode-bidi: isolate;
  overflow-wrap: anywhere;
}

.jb-timer-value {
  direction: ltr;
  unicode-bidi: isolate;
  font-size: 1.05rem;
}

.jb-upload-btn {
  width: 100%;
  justify-content: center;
}

.jb-receipt-img {
  display: block;
  max-inline-size: min(100%, 280px);
  max-block-size: 240px;
  object-fit: contain;
  border: 1px solid var(--detail-border);
  border-radius: 8px;
  background: var(--detail-surface);
  cursor: zoom-in;
}

.jb-receipt-tracking {
  margin-block-start: 10px;
}

/* اطلاعات، محصولات و سفارش‌های مرتبط */
.jb-info-section,
.jb-totals-section {
  padding-block: 16px;
  border-block-start: 1px solid var(--detail-line);
}

.jb-section-title,
.jb-receipt-title {
  flex-wrap: wrap;
  margin: 0 0 12px;
  color: var(--detail-ink);
  font-size: 0.9375rem;
  font-weight: 600;
}

.jb-title-dot {
  flex: none;
  inline-size: 6px;
  block-size: 6px;
  border-radius: 50%;
  background: var(--detail-ink);
}

.jb-info-item,
.jb-item-card,
.jb-child-order-card,
.jb-child-item {
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--detail-line);
  border-radius: 8px;
  background: var(--detail-surface);
}

.jb-info-item {
  display: grid;
  align-content: start;
  gap: 4px;
  background: var(--detail-soft);
}

.jb-info-item-full {
  grid-column: 1 / -1;
}

.jb-status-label,
.jb-info-label,
.jb-info-unit,
.jb-item-attr-name,
.jb-item-sku-label,
.jb-item-stat-label,
.jb-item-stat-unit,
.jb-child-date,
.jb-ship-count,
.jb-guide-info-label,
.jb-guide-owner-label,
.jb-timer-label,
.jb-receipt-tracking-label,
.jb-total-note {
  color: var(--detail-muted);
  font-size: 0.75rem;
  font-weight: 600;
}

.jb-info-value,
.jb-item-stat-value,
.jb-child-id,
.jb-child-summary-total {
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.jb-items-list,
.jb-child-orders,
.jb-child-items {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 10px;
}

.jb-item-main,
.jb-child-item-main {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.jb-item-img-wrap,
.jb-child-item-img-wrap {
  flex: none;
  inline-size: clamp(52px, 12vw, 76px);
  aspect-ratio: 1;
  padding: 4px;
  overflow: hidden;
  border: 1px solid var(--detail-line);
  border-radius: 8px;
  background: var(--detail-surface);
}

.jb-child-item-img-wrap {
  inline-size: 52px;
}

.jb-item-img,
.jb-child-item-img {
  display: block;
  inline-size: 100%;
  block-size: 100%;
  object-fit: contain;
}

.jb-item-info,
.jb-child-item-info {
  display: grid;
  flex: 1;
  gap: 6px;
  min-width: 0;
}

.jb-item-title,
.jb-child-item-title {
  margin: 0;
  color: var(--detail-ink);
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.jb-item-attrs,
.jb-item-sku {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
  min-width: 0;
}

.jb-item-attrs:empty {
  display: none;
}
.jb-item-sku {
  font-size: 0.75rem;
}
.jb-item-attr-value {
  min-width: 0;
}

.jb-item-stats {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 85px), 1fr));
  margin-block-start: 12px;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--detail-soft);
}

.jb-item-stat {
  display: grid;
  align-content: start;
  gap: 2px;
  min-width: 0;
}

.jb-item-stat-total {
  color: var(--detail-ink);
}
.jb-child-order-card {
  background: var(--detail-soft);
}
.jb-child-header {
  margin-block-end: 10px;
}

.jb-child-summary {
  margin-block-start: 10px;
  padding-block-start: 10px;
  border-block-start: 1px solid var(--detail-line);
}

.jb-child-summary-info {
  color: var(--detail-text-soft);
  font-size: 0.8125rem;
}

/* خلاصهٔ پرداخت و کنترل‌ها */
.jb-totals-box {
  max-inline-size: 480px;
  margin-inline-start: auto;
  padding: 12px;
  border: 1px solid var(--detail-line);
  border-radius: 10px;
  background: var(--detail-soft);
}

.jb-total-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 12px;
  padding: 7px 2px;
  font-size: 0.875rem;
  line-height: 1.65;
}

.jb-total-label {
  color: var(--detail-text-soft);
}

.jb-total-value,
.jb-total-value-final {
  min-width: 0;
  margin-inline-start: auto;
  font-weight: 600;
  overflow-wrap: anywhere;
  text-align: end;
}

.jb-total-unit {
  font-size: 0.75rem;
}
.jb-total-row-dashed {
  border-block-start: 1px solid var(--detail-line);
}
.jb-total-row-discount .jb-total-value {
  color: var(--detail-text-soft);
}

.jb-total-divider {
  block-size: 1px;
  margin-block: 6px 10px;
  background: var(--detail-line);
}

.jb-total-row-final {
  padding: 10px;
  border-radius: 8px;
  background: var(--detail-ink);
  color: var(--detail-on-dark);
  font-weight: 600;
}

.jb-total-value-final {
  font-size: 1rem;
}
.jb-total-note {
  margin-block-start: 8px;
}

.jb-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-block-start: 12px;
  border-block-start: 1px solid var(--detail-line);
}

.jb-action-btn,
.jb-copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  gap: 6px;
  min-block-size: 44px;
  padding: 6px 12px;
  border: 1px solid var(--detail-border);
  border-radius: 8px;
  background: var(--detail-surface);
  color: var(--detail-ink);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.jb-order-detail-error .jb-btn-linear,
.jb-order-detail-card .jb-btn-linear {
  min-block-size: 44px;
}

.jb-copy-btn:focus-visible,
.jb-action-btn:focus-visible,
.jb-order-detail-error .jb-btn-linear:focus-visible,
.jb-order-detail-card .jb-btn-linear:focus-visible {
  outline: 2px solid var(--detail-ink);
  outline-offset: 2px;
}

@media (hover: hover) {
  .jb-action-btn:hover,
  .jb-copy-btn:hover {
    border-color: var(--detail-ink);
    background: var(--detail-hover);
  }
}

@media (max-width: 480px) {
  .jb-status-item {
    padding: 4px;
  }
  .jb-status-bar {
    gap: 8px;
  }
  .jb-totals-box {
    max-inline-size: none;
  }
  .jb-actions > button {
    inline-size: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-order-detail-spinner {
    animation: none;
  }

  .jb-copy-btn,
  .jb-action-btn,
  .jb-order-detail-error .jb-btn-linear,
  .jb-order-detail-card .jb-btn-linear,
  .jb-order-detail-card .jb-btn-linear svg {
    transition: none;
  }

  .jb-order-detail-error .jb-btn-linear:hover,
  .jb-order-detail-card .jb-btn-linear:hover,
  .jb-order-detail-card .jb-btn-linear:hover svg {
    transform: none;
  }
}

@media print {
  header,
  footer,
  aside {
    display: none !important;
  }

  .jb-order-detail-card {
    padding: 0 !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
  }

  .jb-total-row-final {
    border: 1px solid var(--detail-line);
    background: none;
    color: var(--detail-ink);
  }

  .jb-actions,
  .jb-copy-btn,
  .jb-upload-btn {
    display: none !important;
  }
}
</style>
