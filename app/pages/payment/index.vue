<template>
  <div class="container jb-payment-page">
    <SharedBreadCrumb
      :items="[
        { label: 'سبد خرید', href: '/cart' },
        { label: 'انتخاب آدرس و روش ارسال', href: '/shipping' },
        { label: 'پرداخت', href: '/payment' },
      ]"
    />
    <CartProgressSteps :current-step="3" />

    <div class="jb-payment-card">
      <!-- هدر -->
      <div class="jb-payment-header">
        <h2 class="jb-payment-title">
          <span class="jb-payment-title-icon">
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
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              />
            </svg>
          </span>
          انتخاب شیوه پرداخت
        </h2>
      </div>

      <div class="jb-divider"></div>
      <!-- <div class="jb-divider jb-divider-lg"></div> -->
      <div class="jb-payment-grid">
        <!-- ============================================================
             ستون راست: روش‌های پرداخت
        ============================================================ -->
        <div class="jb-payment-col">
          <!-- روش‌های پرداخت -->
          <div class="jb-payment-section">
            <h3 class="jb-section-title">
              <span class="jb-title-dot"></span>
              انتخاب روش پرداخت
            </h3>

            <div class="jb-payment-methods">
              <!-- پرداخت اینترنتی -->
              <label
                class="jb-pay-method"
                :class="{ 'is-selected': paymentMethod === 'online' }"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online"
                  v-model="paymentMethod"
                  class="jb-pay-radio-input"
                />
                <div class="jb-pay-method-inner">
                  <div
                    class="jb-pay-radio"
                    :class="{ 'is-checked': paymentMethod === 'online' }"
                  >
                    <div
                      v-if="paymentMethod === 'online'"
                      class="jb-pay-radio-dot"
                    ></div>
                  </div>
                  <div class="jb-pay-method-info">
                    <div class="jb-pay-method-title">
                      <span class="jb-pay-method-icon">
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
                            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                          />
                        </svg>
                      </span>
                      پرداخت اینترنتی
                    </div>
                    <span class="jb-pay-method-desc">
                      پرداخت با کلیه کارت‌های عضو شتاب
                    </span>
                  </div>
                </div>
              </label>

              <!-- کیف پول -->
              <label
                v-if="wallet && wallet.balance"
                class="jb-pay-method"
                :class="{ 'is-selected': paymentMethod === 'wallet' }"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="wallet"
                  v-model="paymentMethod"
                  class="jb-pay-radio-input"
                />
                <div class="jb-pay-method-inner">
                  <div
                    class="jb-pay-radio"
                    :class="{ 'is-checked': paymentMethod === 'wallet' }"
                  >
                    <div
                      v-if="paymentMethod === 'wallet'"
                      class="jb-pay-radio-dot"
                    ></div>
                  </div>
                  <div class="jb-pay-method-info">
                    <div class="jb-pay-method-title">
                      <span class="jb-pay-method-icon">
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
                            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                          />
                        </svg>
                      </span>
                      پرداخت از کیف پول
                    </div>
                    <span class="jb-pay-method-desc">
                      استفاده از موجودی کیف پول شما
                      <strong class="jb-pay-wallet-amount">
                        ({{ wallet.balance.toLocaleString("fa-IR") }} تومان)
                      </strong>
                    </span>
                  </div>
                </div>
              </label>

              <!-- کارت به کارت -->
              <label
                class="jb-pay-method"
                :class="{ 'is-selected': paymentMethod === 'card_transfer' }"
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card_transfer"
                  v-model="paymentMethod"
                  class="jb-pay-radio-input"
                />
                <div class="jb-pay-method-inner">
                  <div
                    class="jb-pay-radio"
                    :class="{ 'is-checked': paymentMethod === 'card_transfer' }"
                  >
                    <div
                      v-if="paymentMethod === 'card_transfer'"
                      class="jb-pay-radio-dot"
                    ></div>
                  </div>
                  <div class="jb-pay-method-info">
                    <div class="jb-pay-method-title">
                      <span class="jb-pay-method-icon">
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
                            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                          />
                        </svg>
                      </span>
                      کارت به کارت
                    </div>
                    <span class="jb-pay-method-desc">
                      پرداخت از طریق کارت به کارت و آپلود رسید
                    </span>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <!-- ============================================================
               انتخاب درگاه (فقط اینترنتی)
          ============================================================ -->
          <div v-if="paymentMethod === 'online'" class="jb-payment-section">
            <h3 class="jb-section-title">
              <span class="jb-title-dot"></span>
              انتخاب درگاه پرداخت
            </h3>

            <div class="jb-gateway-grid">
              <button
                type="button"
                aria-label="انتخاب درگاه زرین‌پال"
                class="jb-gateway-card"
                :class="{ 'is-selected': selected === 2 }"
                @click="selected = 2"
              >
                <span class="jb-gateway-logo">
                  <img
                    width="48"
                    height="48"
                    class="rounded-full"
                    src="/images/ziballogo.webp"
                    alt="پرداخت  نقدی با  درگاه زیبال سیسمونی جاوید"
                  />
                </span>
                <span class="jb-gateway-name">درگاه زیبال</span>
                <span class="jb-gateway-sub-name">پرداخت نقدی</span>
                <span v-if="selected === 2" class="jb-gateway-check">
                  <svg
                    class="w-3.5 h-3.5"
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
                </span></button
              >.

              <button
                type="button"
                aria-label="انتخاب درگاه ترب پی"
                class="jb-gateway-card"
                :class="{ 'is-selected': selected === 3 }"
                @click="selected = 3"
              >
                <span class="jb-gateway-logo">
                  <img
                    width="48"
                    height="48"
                    class="rounded-full"
                    src="/images/torobpaylogo.webp"
                    alt="پرداخت چهار قسطه با ترب پی سیسمونی جاوید"
                  />
                </span>
                <span class="jb-gateway-name">ترب پی</span>
                <span class="jb-gateway-sub-name">پرداخت 4 قسطه </span>
                <span v-if="selected === 3" class="jb-gateway-check">
                  <svg
                    class="w-3.5 h-3.5"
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
                </span>
              </button>
              <!-- <button type="button" aria-label="انتخاب درگاه دیجی پی" class="jb-gateway-card"
                :class="{ 'is-selected': selected === 4 }" @click="selected = 4">
                <span class="jb-gateway-logo">
                  <img width="48" height="48" class="rounded-full" src="/images/digipay.webp"
                    alt="پرداخت چهار قسطه با دیجی پی سیسمونی جاوید" />
                </span>
                <span class="jb-gateway-name">دیجی پی</span>
                <span class="jb-gateway-sub-name">پرداخت 4 قسطه </span>
                <span v-if="selected === 4" class="jb-gateway-check">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
              </button> -->
            </div>

            <!-- پیام توجه -->
            <div class="jb-info-box">
              <span class="jb-info-box-icon">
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
              </span>
              <span>
                بسته به حجم سفارشات شما عزیزان متعاقبا بسته‌های ارسالی‌تان بین
                ۲۴ تا ۴۸ ساعت زمان برای بسته‌بندی و ارسال نیاز دارد.
              </span>
            </div>

            <!-- توضیحات سفارش -->
            <div class="jb-form-field">
              <label class="jb-form-label">
                <span class="jb-form-label-dot"></span>
                توضیحات سفارش
              </label>
              <textarea
                v-model="user_note"
                class="jb-form-textarea"
                placeholder="توضیحات خود را در خصوص سفارش وارد کنید..."
                rows="3"
              ></textarea>
            </div>
          </div>

          <!-- ============================================================
               راهنمای کارت به کارت
          ============================================================ -->
          <div
            v-if="paymentMethod === 'card_transfer'"
            class="jb-card-transfer-box"
          >
            <div class="jb-card-transfer-header">
              <span class="jb-card-transfer-icon">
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
              </span>
              <span class="jb-card-transfer-title"
                >راهنمای پرداخت کارت به کارت</span
              >
            </div>

            <ul class="jb-card-transfer-list">
              <li class="jb-card-transfer-item">
                پس از ثبت سفارش، مبلغ را به یکی از روش‌های زیر واریز کنید
              </li>

              <!-- شماره کارت -->
              <li class="jb-card-transfer-info">
                <div class="jb-card-transfer-info-content">
                  <span class="jb-card-transfer-label">شماره کارت</span>
                  <span class="jb-card-transfer-value" dir="ltr">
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
              <li class="jb-card-transfer-info">
                <div class="jb-card-transfer-info-content">
                  <span class="jb-card-transfer-label">شماره شبا</span>
                  <span class="jb-card-transfer-value" dir="ltr">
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
              <li class="jb-card-transfer-owner">
                <span class="jb-card-transfer-label">صاحب حساب:</span>
                <span class="jb-card-transfer-owner-name">{{
                  bankAccountOwner
                }}</span>
              </li>

              <!-- هشدار -->
              <li class="jb-card-transfer-warning">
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
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <span>
                  توجه: پس از واریز، رسید را در صفحه سفارش آپلود کنید. برای ثبت
                  رسید تا ۱۵ دقیقه بعد از سفارش زمان دارید!
                </span>
              </li>
            </ul>
          </div>

          <!-- دکمه مرحله قبل -->
          <NuxtLink
            to="/shipping"
            class="jb-shipping-btn-secondary jb-payment-back-btn"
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
                d="M9 5l7 7-7 7"
              />
            </svg>
            مرحله قبل
          </NuxtLink>
        </div>

        <!-- ============================================================
             ستون چپ: خلاصه سفارش
        ============================================================ -->
        <div class="jb-payment-col">
          <!-- نوع سفارش (رزرو) -->
          <!-- <div
            class="jb-reservation-grid"
            :class="[
              selectedReservation && selectedReservation.order_id
                ? 'is-single'
                : 'is-three',
            ]"
          >
            <label
              class="jb-res-card"
              :class="{ 'is-selected': reservationType === 'none' }"
            >
              <input
                v-model="reservationType"
                type="radio"
                value="none"
                name="reservation_type"
                class="jb-pay-radio-input"
              />
              <div class="jb-res-card-inner">
                <div class="jb-pay-radio" :class="{ 'is-checked': reservationType === 'none' }">
                  <div v-if="reservationType === 'none'" class="jb-pay-radio-dot"></div>
                </div>
                <div class="jb-res-card-info">
                  <div class="jb-res-card-title">سفارش عادی</div>
                  <div class="jb-res-card-desc">
                    بدون رزرو
                    {{
                      selectedReservation && selectedReservation.order_id
                        ? ` به همراه سفارش ${selectedReservation.order_id}`
                        : ""
                    }}
                  </div>
                </div>
              </div>
            </label>

            <label
              v-if="!selectedReservation || !selectedReservation.order_id"
              class="jb-res-card"
              :class="{ 'is-selected': reservationType === 'three_days' }"
            >
              <input
                v-model="reservationType"
                type="radio"
                value="three_days"
                name="reservation_type"
                class="jb-pay-radio-input"
              />
              <div class="jb-res-card-inner">
                <div class="jb-pay-radio" :class="{ 'is-checked': reservationType === 'three_days' }">
                  <div v-if="reservationType === 'three_days'" class="jb-pay-radio-dot"></div>
                </div>
                <div class="jb-res-card-info">
                  <div class="jb-res-card-title">رزرو 3 روزه</div>
                  <div class="jb-res-card-desc">نگه داری سفارش برای سه روز </div>
                </div>
              </div>
            </label>

            <label
              v-if="!selectedReservation || !selectedReservation.order_id"
              class="jb-res-card"
              :class="{ 'is-selected': reservationType === 'seven_days' }"
            >
              <input
                v-model="reservationType"
                type="radio"
                value="seven_days"
                name="reservation_type"
                class="jb-pay-radio-input"
              />
              <div class="jb-res-card-inner">
                <div class="jb-pay-radio" :class="{ 'is-checked': reservationType === 'seven_days' }">
                  <div v-if="reservationType === 'seven_days'" class="jb-pay-radio-dot"></div>
                </div>
                <div class="jb-res-card-info">
                  <div class="jb-res-card-title">رزرو ۷ روزه</div>
                  <div class="jb-res-card-desc">نگه داری سفارش برای ۷ روز</div>
                </div>
              </div>
            </label>
          </div> -->

          <!-- اطلاعات آدرس -->
          <div
            v-if="isFetchingSummary"
            class="jb-summary-box jb-summary-loading"
          >
            <SharedLoadingSpinner size="sm" />
          </div>

          <div v-else-if="selectedAddress" class="jb-summary-box">
            <p class="jb-summary-box-title">
              <span class="jb-title-dot"></span>
              مشخصات تحویل گیرنده
            </p>

            <div class="jb-summary-line">
              <span class="jb-summary-label">نام:</span>
              <span class="jb-summary-value jb-summary-value-strong">
                {{ selectedAddress.receiver_name }}
              </span>
            </div>

            <div class="jb-summary-line">
              <span class="jb-summary-label">آدرس:</span>
              <span class="jb-summary-value">{{
                selectedAddress.address_line
              }}</span>
            </div>

            <div class="jb-summary-line">
              <span class="jb-summary-label">شماره تماس:</span>
              <span class="jb-summary-value" dir="ltr">{{
                selectedAddress.phone
              }}</span>
            </div>
          </div>

          <div v-else class="jb-summary-box jb-summary-empty">
            <span>اطلاعات آدرس یافت نشد</span>
          </div>

          <!-- خلاصه مالی -->
          <div class="jb-summary-box">
            <p class="jb-summary-box-title">
              <span class="jb-title-dot"></span>
              خلاصه سفارش
            </p>

            <div class="jb-summary-line">
              <span class="jb-summary-label">مجموع قیمت کالاها:</span>
              <span class="jb-summary-value">
                {{ subtotal.toLocaleString("fa-IR") }}
                <span class="jb-summary-unit">تومان</span>
              </span>
            </div>

            <div
              class="jb-summary-line"
              :class="discount > 0 ? 'jb-line-discount' : ''"
            >
              <span class="jb-summary-label">تخفیف محصولات:</span>
              <span class="jb-summary-value">
                {{ discount > 0 ? "-" : "" }}
                {{ discount.toLocaleString("fa-IR") }}
                <span class="jb-summary-unit">تومان</span>
              </span>
            </div>

            <div
              v-if="apiCouponDiscount > 0"
              class="jb-summary-line jb-line-discount"
            >
              <span class="jb-summary-label">
                تخفیف کوپن
                <span class="jb-summary-coupon">({{ couponCode }})</span>:
              </span>
              <span class="jb-summary-value">
                - {{ apiCouponDiscount.toLocaleString("fa-IR") }}
                <span class="jb-summary-unit">تومان</span>
              </span>
            </div>

            <div class="jb-summary-line">
              <span class="jb-summary-label">هزینه ارسال:</span>
              <span
                class="jb-summary-value"
                :class="shippingCost === 0 ? 'jb-line-free' : ''"
              >
                {{
                  shippingCost === 0
                    ? "رایگان"
                    : `${shippingCost.toLocaleString("fa-IR")} تومان`
                }}
              </span>
            </div>
            <div
              v-if="gatewayCommission > 0"
              class="jb-summary-line jb-line-commission"
            >
              <span class="jb-summary-label">
                هزینه درگاه {{ gatewayChannelName }}
                <span class="jb-summary-coupon"
                  >({{ gatewayCommissionPercent }}٪)</span
                >:
              </span>
              <span class="jb-summary-value">
                + {{ gatewayCommission.toLocaleString("fa-IR") }}
                <span class="jb-summary-unit">تومان</span>
              </span>
            </div>
            <div class="jb-summary-divider"></div>

            <div class="jb-summary-line jb-line-total">
              <span class="jb-summary-label-total">پرداخت نهایی:</span>
              <span class="jb-summary-value-total">
                {{ total.toLocaleString("fa-IR") }}
                <span class="jb-summary-unit">تومان</span>
              </span>
            </div>
          </div>

          <!-- دکمه پرداخت -->
          <button
            v-if="paymentMethod !== 'card_transfer'"
            @click="handlePayment"
            :disabled="isProcessing"
            class="jb-btn-linear jb-payment-btn"
          >
            <span v-if="isProcessing" class="jb-payment-btn-inner">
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
              در حال پردازش...
            </span>
            <span v-else class="jb-payment-btn-inner">
              <span>تکمیل و پرداخت</span>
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
            </span>
          </button>

          <button
            v-else
            @click="handleCardTransferOrder"
            :disabled="isProcessing"
            class="jb-btn-linear jb-payment-btn jb-payment-btn-yellow"
          >
            <span v-if="isProcessing" class="jb-payment-btn-inner">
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
              در حال ثبت سفارش...
            </span>
            <span v-else class="jb-payment-btn-inner">
              <span>ثبت سفارش کارت به کارت</span>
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
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useApi } from "@/composables/api/useApi";
import { toast } from "vue3-toastify";

definePageMeta({
  middleware: "auth",
});

const { getCheckoutSummary } = useApi();
const { $api } = useNuxtApp();

const paymentMethod = ref("online"); // 'online' یا 'wallet'
const selected = ref(2); // برای انتخاب درگاه پرداخت
const cartData = ref(null);
const couponCode = ref(""); // کد تخفیف
const isProcessing = ref(false); // برای جلوگیری از کلیک مکرر
const checkoutSummary = ref(null); // داده‌های checkout summary از API
const isFetchingSummary = ref(false); // برای نمایش loading
const shippingInfo = ref(null); // اطلاعات shipping از API
const reservationStorageKey = "selected-reservation";
const selectedReservation = ref(null);
let user_note = ref("");

const bankCardNumber = ref("6104-3310-4719-3157");
const bankAccountNumber = ref("4006051640119");
const bankShebaNumber = ref("IR190120010000002917515931");
const bankAccountOwner = ref("جاوید رحیمی نژاد - بانک ملت");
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

// تابع ثبت سفارش کارت به کارت
async function handleCardTransferOrder() {
  if (isProcessing.value) return;

  if (!selectedAddress.value) {
    toast.error("آدرس تحویل یافت نشد");
    return;
  }

  if (!selectedShippingMethod.value) {
    toast.error("روش ارسال یافت نشد");
    return;
  }

  isProcessing.value = true;
  const torobClid = useCookie("torob_clid");
  try {
    const payload = {
      address_id: selectedAddress.value.id,
      shipping_id: selectedShippingMethod.value.id,
      payment_method: "card_transfer",
      coupon_code: couponCode.value.trim() || "",
      torob_clid: torobClid.value || null,
    };

    const response = await $api.post("/front/card-transfer/order", payload);

    toast.success(response.data?.message || "سفارش با موفقیت ثبت شد");

    localStorage.removeItem("cart-summary");

    // هدایت به صفحه جزئیات سفارش
    navigateTo(`/panel/order/${response.data.order_id}`);
  } catch (err) {
    console.error("❌ Card transfer order error:", err);
    toast.error(err.response?.data?.message || "خطا در ثبت سفارش");
  } finally {
    isProcessing.value = false;
  }
}
const getSelectedReservation = () => {
  if (!process.client) {
    return null;
  }

  const saved = localStorage.getItem(reservationStorageKey);

  if (!saved) {
    return null;
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    console.error("Invalid reservation storage:", error);

    localStorage.removeItem(reservationStorageKey);

    return null;
  }
};
onMounted(async () => {
  selectedReservation.value = getSelectedReservation();
  // بارگذاری اطلاعات cart از localStorage
  const savedCart = localStorage.getItem("cart-summary");
  if (savedCart) {
    try {
      cartData.value = JSON.parse(savedCart);

      // بارگذاری کد تخفیف از localStorage
      if (cartData.value.couponCode) {
        couponCode.value = cartData.value.couponCode;
      }
    } catch (err) {
      console.error("❌ Failed to parse cart data:", err);
    }
  }

  // بارگذاری اطلاعات shipping از localStorage
  const savedShipping = localStorage.getItem("shipping-info");
  if (savedShipping) {
    try {
      shippingInfo.value = JSON.parse(savedShipping);

      // بارگذاری checkout summary با استفاده از address_id و shipping_method_id
      if (
        shippingInfo.value?.address_id &&
        shippingInfo.value?.shipping_method_id
      ) {
        await fetchCheckoutSummary();
      } else {
        toast.error(
          "اطلاعات آدرس و روش ارسال یافت نشد. لطفاً به مرحله قبل بازگردید.",
        );
      }
    } catch (err) {
      console.error("❌ Failed to parse shipping data:", err);
      toast.error("خطا در بارگذاری اطلاعات. لطفاً به مرحله قبل بازگردید.");
    }
  } else {
    toast.error(
      "اطلاعات آدرس و روش ارسال یافت نشد. لطفاً به مرحله قبل بازگردید.",
    );
  }
});
const reservationType = ref("none");
// تابع برای fetch کردن checkout summary
const fetchCheckoutSummary = async () => {
  if (
    !shippingInfo.value?.address_id ||
    !shippingInfo.value?.shipping_method_id
  ) {
    return;
  }

  isFetchingSummary.value = true;

  try {
    const response = await getCheckoutSummary({
      address_id: shippingInfo.value.address_id,
      shipping_id: shippingInfo.value.shipping_method_id,
      coupon_code: couponCode.value || "",
      reservation_order_id: selectedReservation.value?.order_id || null,
      gateway: getSelectedGateway(),
    });

    checkoutSummary.value = response.data || response;

    // اگر کوپن از API برگشت، کد تخفیف رو آپدیت کن
    if (checkoutSummary.value?.coupon) {
      couponCode.value = checkoutSummary.value.coupon.code || "";
    }
  } catch (err) {
    console.error("❌ Failed to fetch checkout summary:", err);
    if (err.response?.status === 422) {
      toast.error(err.response.data?.message || "درگاه انتخابی در دسترس نیست");
      if (selected.value !== 2) {
        selected.value = 2;
      }
    }
  } finally {
    isFetchingSummary.value = false;
  }
};
watch(selected, () => {
  if (paymentMethod.value === "online") {
    fetchCheckoutSummary();
  }
});
watch(paymentMethod, (newVal) => {
  if (newVal === "online" && selected.value) {
    fetchCheckoutSummary();
  }
});
// محاسبه قیمت‌ها - از API اگر موجود باشه، وگرنه از localStorage
const subtotal = computed(() => {
  if (checkoutSummary.value?.summary?.subtotal !== undefined) {
    return checkoutSummary.value.summary.subtotal;
  }
  return cartData.value?.totalPrice || 0;
});

const shippingCost = computed(() => {
  if (checkoutSummary.value?.summary?.shipping_cost !== undefined) {
    return checkoutSummary.value.summary.shipping_cost;
  }
  return 0;
});

const discount = computed(() => {
  if (checkoutSummary.value?.summary?.product_discount !== undefined) {
    return checkoutSummary.value.summary.product_discount;
  }
  return cartData.value?.discount || 0;
});

const totalDiscount = computed(() => {
  if (checkoutSummary.value?.summary?.coupon_discount !== undefined) {
    return discount.value + checkoutSummary.value.summary.coupon_discount;
  }
  return discount.value;
});

// تخفیف کوپن از API
const apiCouponDiscount = computed(() => {
  if (checkoutSummary.value?.summary?.coupon_discount !== undefined) {
    return checkoutSummary.value.summary.coupon_discount;
  }
  return 0;
});

const total = computed(() => {
  if (checkoutSummary.value?.summary?.payable_with_commission !== undefined) {
    return checkoutSummary.value.summary.payable_with_commission;
  }
  if (checkoutSummary.value?.summary?.payable_amount !== undefined) {
    return checkoutSummary.value.summary.payable_amount;
  }
  return subtotal.value + shippingCost.value - totalDiscount.value;
});

// آدرس و روش ارسال انتخاب شده - مستقیماً از checkout summary
const selectedAddress = computed(() => {
  return checkoutSummary.value?.address || null;
});

const selectedShippingMethod = computed(() => {
  return checkoutSummary.value?.shipping_method || null;
});
const wallet = computed(() => {
  return checkoutSummary.value?.wallet || null;
});
const gatewayCommission = computed(() => {
  return checkoutSummary.value?.summary?.gateway_commission || 0;
});
const gatewayCommissionPercent = computed(() => {
  return checkoutSummary.value?.summary?.gateway_commission_percent || 0;
});
const gatewayChannelName = computed(() => {
  return checkoutSummary.value?.gateway_channel?.name || "";
});
// وقتی می‌خواهید درگاه را ارسال کنید
const getSelectedGateway = () => {
  const gatewayMap = {
    1: "parsian",
    2: "zibal",
    3: "torobpay",
    4: "digipay",
  };
  return gatewayMap[selected.value] || "parsian";
};
// تابع ثبت سفارش
async function handlePayment() {
  const { $api } = useNuxtApp();

  if (isProcessing.value) return;

  // اعتبارسنجی
  if (!selectedAddress.value) {
    toast.error("آدرس تحویل یافت نشد");
    return;
  }

  if (!selectedShippingMethod.value) {
    toast.error("روش ارسال یافت نشد");
    return;
  }

  isProcessing.value = true;
  const torobClid = useCookie("torob_clid");
  try {
    const payload = {
      address_id: selectedAddress.value.id,
      gateway: getSelectedGateway(),
      user_note: user_note.value,
      torob_clid: torobClid.value || null,
      shipping_id: selectedShippingMethod.value.id,
      payment_method: paymentMethod.value === "wallet" ? "wallet" : "online",
      coupon_code: couponCode.value.trim() || "", // همیشه ارسال میشه، حتی اگه خالی باشه
    };

    if (reservationType.value && reservationType.value !== "none") {
      payload.reservation_type = reservationType.value;
    }

    if (selectedReservation.value?.order_id) {
      payload.parent_order_id = selectedReservation.value.order_id;
    }
    const response = await $api.post("/front/order", payload);
    if (process.client) {
      localStorage.removeItem("selected-reservation");
    }
    localStorage.removeItem("cart-summary");
    if (response.data?.gateway_url) {
      toast.error(
        response.data?.message ||
          "سفارش شما با موفقیت ثبت شد , در حال انتقال به درگاه",
      );
      window.location.href = response.data.gateway_url;
    } else {
      toast.error(response.data?.message || "سفارش شما با موفقیت ثبت شد ");
      navigateTo("/panel/orders");
    }
  } catch (err) {
    console.error("❌ Order error:", err);
    toast.error(err.response?.data?.message || "خطا در ثبت سفارش");
  } finally {
    isProcessing.value = false;
  }
}
useSeoMeta({
  title: "نحوه پرداخت سفارش | سیسمونی جاوید",
  description: "مشاهده و مدیریت نحوه پرداخت سفارش در فروشگاه سیسمونی جاوید.",
  robots: "noindex, nofollow", // 🔴 مهم‌ترین خط
});

useHead({
  link: [{ rel: "canonical", href: "https://mirazhome.ir/payment" }],
});
</script>
<style scoped>
/* =========================================================
   صفحه پرداخت - پالت میراز هوم
   ========================================================= */

.jb-payment-page {
  padding-bottom: 40px;
}

.jb-payment-card {
  background: var(--accent-fade, #ffffff);
  border: 1px solid var(--jb-border);
  border-radius: 8px;
  padding: 24px;
  box-shadow: var(--jb-shadow-sm);
}

/* ===== هدر ===== */
.jb-payment-header {
  margin-bottom: 4px;
}

.jb-payment-title {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-payment-title-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  box-shadow: var(--jb-shadow-sm);
  border: 1px solid var(--jb-border-subtle);
}

/* ===== گرید اصلی ===== */
.jb-payment-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 1024px) {
  .jb-payment-grid {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
}

.jb-payment-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ===== تیتر بخش‌ها ===== */
.jb-payment-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.jb-section-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-title-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.1);
  flex-shrink: 0;
}

/* =========================================================
   روش‌های پرداخت
   ========================================================= */
.jb-payment-methods {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.jb-pay-method {
  position: relative;
  display: block;
  padding: 16px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.jb-pay-method:hover {
  border-color: var(--jb-pink-300);
  box-shadow: var(--jb-shadow-md);
  transform: translateY(-2px);
}

.jb-pay-method.is-selected {
  border-color: var(--brand-navy);
  background: var(--accent-fade, #ffffff);
  box-shadow: var(--jb-shadow-md);
}

.jb-pay-method-inner {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.jb-pay-radio-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.jb-pay-radio {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid var(--jb-border);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  background: var(--accent-fade, #ffffff);
  margin-top: 1px;
}

.jb-pay-radio.is-checked {
  border-color: var(--brand-navy);
  background: rgba(6, 1, 41, 0.06);
}

.jb-pay-radio-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 1px 4px rgba(6, 1, 41, 0.25);
}

.jb-pay-method-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.jb-pay-method-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-pay-method-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 5px;
  background: var(--jb-bg);
  color: var(--jb-text-soft);
}

.jb-pay-method-desc {
  font-size: 0.78rem;
  color: var(--jb-text-muted);
  font-weight: 600;
  line-height: 1.7;
}

.jb-pay-wallet-amount {
  color: var(--brand-navy);
  font-weight: 600;
}

/* =========================================================
   درگاه‌های پرداخت
   ========================================================= */
.jb-gateway-grid {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.jb-gateway-card {
  position: relative;
  width: 140px;
  height: 100px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: inherit;
}

.jb-gateway-card:hover {
  border-color: var(--jb-pink-300);
  background: var(--accent-fade, #ffffff);
  transform: translateY(-2px);
  box-shadow: var(--jb-shadow-md);
}

.jb-gateway-card.is-selected {
  border-color: var(--brand-navy);
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  box-shadow: var(--jb-shadow-md);
}

.jb-gateway-logo {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 6px;
  color: var(--jb-text-soft);
  transition: all 0.25s ease;
}

.jb-gateway-card.is-selected .jb-gateway-logo {
  color: var(--text-primery, #ffffff);
}

.jb-gateway-name {
  font-size: 0.95rem;
  font-weight: 600;
  text-align: center;
  color: var(--brand-navy);
}

.jb-gateway-sub-name {
  font-size: 0.78rem;
  font-weight: 600;
  text-align: center;
  color: var(--brand-navy);
}

.jb-gateway-card.is-selected .jb-gateway-name,
.jb-gateway-card.is-selected .jb-gateway-sub-name {
  color: var(--text-primery, #ffffff);
}

.jb-gateway-check {
  position: absolute;
  top: 8px;
  left: 8px;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--accent-fade, #ffffff);
  color: var(--brand-navy);
  box-shadow: 0 2px 6px rgba(6, 1, 41, 0.15);
  animation: jbCheckIn 0.25s ease;
}

@keyframes jbCheckIn {
  0% {
    transform: scale(0);
  }
  70% {
    transform: scale(1.15);
  }
  100% {
    transform: scale(1);
  }
}

/* =========================================================
   پیام اطلاع‌رسانی
   ========================================================= */
.jb-info-box {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 16px;
  background: var(--jb-bg);
  border: 1px solid var(--jb-border);
  border-radius: 6px;
  color: var(--jb-text-soft);
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.8;
}

.jb-info-box-icon {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 4px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  margin-top: 1px;
}

/* =========================================================
   فرم توضیحات
   ========================================================= */
.jb-form-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.jb-form-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-form-label-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--brand-navy);
  box-shadow: 0 0 0 2px rgba(6, 1, 41, 0.1);
}

.jb-form-textarea {
  width: 100%;
  padding: 11px 14px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border);
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--brand-navy);
  outline: none;
  transition: all 0.25s ease;
  font-family: inherit;
  resize: none;
  line-height: 1.8;
}

.jb-form-textarea::placeholder {
  color: var(--jb-text-muted);
  font-weight: 500;
}

.jb-form-textarea:focus {
  background: var(--accent-fade, #ffffff);
  border-color: var(--brand-navy);
  box-shadow: 0 0 0 3px rgba(6, 1, 41, 0.08);
}

/* =========================================================
   کارت به کارت
   ========================================================= */
.jb-card-transfer-box {
  padding: 16px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border);
  border-radius: 6px;
}

.jb-card-transfer-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--jb-border-subtle);
}

.jb-card-transfer-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  box-shadow: var(--jb-shadow-sm);
}

.jb-card-transfer-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-card-transfer-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.jb-card-transfer-item {
  font-size: 0.8rem;
  color: var(--jb-text-soft);
  font-weight: 600;
  line-height: 1.8;
}

.jb-card-transfer-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  background: var(--accent-fade, #ffffff);
  border-radius: 6px;
  border: 1px solid var(--jb-border);
}

.jb-card-transfer-info-content {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.jb-card-transfer-label {
  font-size: 0.7rem;
  color: var(--jb-text-muted);
  font-weight: 700;
}

.jb-card-transfer-value {
  font-family: "Courier New", monospace;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--brand-navy);
  letter-spacing: 0.5px;
  word-break: break-all;
}

.jb-copy-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  border: 1px solid transparent;
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: var(--jb-shadow-sm);
}

.jb-copy-btn:hover {
  background: var(--jb-pink-500);
  border-color: var(--jb-pink-500);
  transform: translateY(-1px);
  box-shadow: var(--jb-shadow-md);
}

.jb-card-transfer-owner {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: var(--accent-fade, #ffffff);
  border-radius: 6px;
  border: 1px solid var(--jb-border);
  font-size: 0.82rem;
}

.jb-card-transfer-owner-name {
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-card-transfer-warning {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 14px;
  background: rgba(179, 38, 30, 0.08);
  border: 1.5px solid rgba(179, 38, 30, 0.25);
  border-radius: 6px;
  color: var(--red, #b3261e);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.8;
}

.jb-card-transfer-warning svg {
  flex-shrink: 0;
  margin-top: 2px;
}

/* =========================================================
   دکمه مرحله قبل
   ========================================================= */
.jb-shipping-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--accent-fade, #ffffff);
  border: 1.5px solid var(--jb-border);
  border-radius: 8px;
  color: var(--brand-navy);
  font-size: 0.88rem;
  font-weight: 600;
  font-family: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.25s ease;
}

.jb-shipping-btn-secondary:hover {
  background: var(--jb-bg);
  border-color: var(--jb-pink-300);
  color: var(--brand-navy);
  transform: translateY(-1px);
  box-shadow: var(--jb-shadow-sm);
}

.jb-payment-back-btn {
  width: 100%;
  margin-top: auto;
}

/* =========================================================
   رزرو (نوع سفارش)
   ========================================================= */
.jb-reservation-grid {
  display: grid;
  gap: 10px;
}

.jb-reservation-grid.is-three {
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .jb-reservation-grid.is-three {
    grid-template-columns: repeat(3, 1fr);
  }
}

.jb-reservation-grid.is-single {
  grid-template-columns: 1fr;
}

.jb-res-card {
  position: relative;
  display: block;
  padding: 14px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.jb-res-card:hover {
  border-color: var(--jb-pink-300);
  transform: translateY(-2px);
  background: var(--accent-fade, #ffffff);
}

.jb-res-card.is-selected {
  border-color: var(--brand-navy);
  background: var(--accent-fade, #ffffff);
  box-shadow: var(--jb-shadow-md);
}

.jb-res-card-inner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.jb-res-card-info {
  flex: 1;
  min-width: 0;
}

.jb-res-card-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-res-card-desc {
  font-size: 0.72rem;
  color: var(--jb-text-muted);
  font-weight: 600;
  margin-top: 3px;
  line-height: 1.7;
}

/* =========================================================
   خلاصه سفارش
   ========================================================= */
.jb-summary-box {
  padding: 18px;
  background: var(--jb-bg);
  border: 1.5px solid var(--jb-border);
  border-radius: 8px;
}

.jb-summary-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 90px;
}

.jb-summary-empty {
  text-align: center;
  font-size: 0.82rem;
  color: var(--jb-text-muted);
  font-weight: 600;
}

.jb-summary-box-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--brand-navy);
  margin-bottom: 14px;
}

.jb-summary-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.82rem;
  padding: 6px 0;
}

.jb-summary-label {
  color: var(--jb-text-soft);
  font-weight: 700;
}

.jb-summary-value {
  color: var(--brand-navy);
  font-weight: 600;
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
}

.jb-summary-value-strong {
  color: var(--brand-navy);
  font-weight: 600;
}

.jb-summary-unit {
  font-size: 0.65rem;
  color: var(--jb-text-muted);
  font-weight: 600;
}

.jb-summary-coupon {
  color: var(--jb-text-soft);
  font-weight: 600;
}

.jb-line-discount .jb-summary-value {
  color: var(--jb-text-soft);
}

.jb-line-free .jb-summary-value {
  color: var(--jb-text-soft);
}

.jb-summary-divider {
  height: 0;
  border-top: 1.5px solid var(--jb-border-subtle);
  margin: 8px 0;
}

.jb-line-total {
  padding-top: 6px;
}

.jb-summary-label-total {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--brand-navy);
}

.jb-summary-value-total {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--brand-navy);
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
}

/* =========================================================
   دکمه پرداخت
   ========================================================= */
.jb-payment-btn {
  width: 100%;
  justify-content: center;
  padding: 13px 24px !important;
  font-size: 0.92rem !important;
  background: var(--brand-navy);
  color: var(--text-primery, #ffffff);
  border: 1px solid transparent;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: var(--jb-shadow-sm);
}

.jb-payment-btn:hover:not(:disabled) {
  background: var(--jb-pink-500);
  border-color: var(--jb-pink-500);
  transform: translateY(-1px);
  box-shadow: var(--jb-shadow-md);
}

.jb-payment-btn-inner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.jb-payment-btn-yellow {
  background: var(--brand-navy) !important;
  box-shadow: var(--jb-shadow-sm) !important;
}

.jb-payment-btn-yellow:hover {
  background: var(--jb-pink-500) !important;
  box-shadow: var(--jb-shadow-md) !important;
}

.jb-payment-btn:disabled {
  opacity: 0.7;
  cursor: wait;
  transform: none !important;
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

/* =========================================================
   ریسپانسیو
   ========================================================= */
@media (max-width: 640px) {
  .jb-payment-card {
    padding: 16px;
    border-radius: 6px;
  }

  .jb-payment-title {
    font-size: 0.95rem;
  }

  .jb-payment-title-icon {
    width: 32px;
    height: 32px;
  }

  .jb-pay-method {
    padding: 14px;
  }

  .jb-gateway-card {
    width: 100%;
    flex: 1;
    height: 108px;
  }

  .jb-card-transfer-info {
    flex-direction: column;
    align-items: stretch;
  }

  .jb-copy-btn {
    align-self: flex-end;
  }

  .jb-reservation-grid.is-three {
    grid-template-columns: 1fr;
  }
}

.jb-line-commission .jb-summary-value {
  color: var(--jb-text-muted);
}
</style>
