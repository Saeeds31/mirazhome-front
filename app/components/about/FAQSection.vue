<!-- app/components/about/FAQSection.vue -->
<template>
  <section class="jb-faq-section">
    <div class="container mx-auto">
      <!-- تیتر -->
      <div class="jb-faq-header">
        <h2 class="jb-faq-title">
          <span class="jb-faq-icon">❓</span>
          سوالات <span class="jb-faq-title-strong">متداول</span>
        </h2>
        <p class="jb-faq-subtitle">
          پاسخ به پرسش‌های پرتکرار شما درباره خرید از میراز هوم
        </p>
      </div>

      <!-- لیست سوالات -->
      <ul class="jb-faq-list">
        <li
          v-for="(item, idx) in faqs"
          :key="item.id + '-' + idx"
          class="jb-faq-item"
          :class="{ 'is-active': activeId === item.id }"
        >
          <button
            class="jb-faq-btn"
            :aria-expanded="activeId === item.id"
            @click="toggle(item.id)"
          >
            <!-- بج شماره -->
            <span class="jb-faq-num">{{
              String(idx + 1).padStart(2, "0")
            }}</span>

            <!-- سوال -->
            <span class="jb-faq-question">{{ item.question }}</span>

            <!-- فلش -->
            <span
              class="jb-faq-arrow"
              :class="{ 'is-open': activeId === item.id }"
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
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
          </button>

          <!-- جواب -->
          <transition name="faq-slide">
            <div
              v-if="activeId === item.id && item.answer"
              class="jb-faq-answer-wrap"
            >
              <div class="jb-faq-divider"></div>
              <p class="jb-faq-answer">{{ item.answer }}</p>
            </div>
          </transition>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const faqs = ref([
  {
    id: 1,
    question: "چطور می‌توانم از میراز هوم سفارش ثبت کنم؟",
    answer:
      "محصول مورد نظرتان را از میان لوازم آشپزخانه انتخاب کنید، به سبد خرید اضافه کنید و مراحل ثبت سفارش و پرداخت را تکمیل کنید.",
  },
  {
    id: 2,
    question: "برای ثبت سفارش، ساخت حساب کاربری لازم است؟",
    answer:
      "برای تکمیل سفارش و پیگیری آن، در صورت درخواست سایت وارد حساب کاربری شوید یا مراحل ثبت‌نام را انجام دهید.",
  },
  {
    id: 3,
    question: "چطور سفارش ثبت‌شده‌ام را پیگیری کنم؟",
    answer:
      "وضعیت سفارش را از بخش حساب کاربری و سفارش‌های من بررسی کنید. پس از ارسال، اطلاعات رهگیری در دسترس شما قرار می‌گیرد.",
  },
  {
    id: 4,
    question: "سفارش چه زمانی به دستم می‌رسد؟",
    answer:
      "زمان آماده‌سازی و ارسال به نوع محصول و مقصد بستگی دارد. جزئیات زمان ارسال هنگام ثبت سفارش یا از طریق پشتیبانی به شما اعلام می‌شود.",
  },
  {
    id: 5,
    question: "آیا به شهرهای دیگر هم ارسال دارید؟",
    answer:
      "بله، امکان ارسال سفارش به شهرهای مختلف فراهم است. هزینه و زمان ارسال با توجه به مقصد و روش ارسال مشخص می‌شود.",
  },
  {
    id: 6,
    question: "آیا امکان تحویل حضوری سفارش وجود دارد؟",
    answer:
      "اگر امکان تحویل حضوری برای سفارش شما فراهم باشد، اطلاعات مربوط به محل و زمان تحویل هنگام هماهنگی به شما اعلام خواهد شد.",
  },
  {
    id: 7,
    question: "اگر درباره محصول یا سفارشم سوالی داشته باشم، چطور تماس بگیرم؟",
    answer:
      "برای دریافت راهنمایی درباره محصولات، لوازم آشپزخانه یا وضعیت سفارش، از راه‌های ارتباطی درج‌شده در سایت میراز هوم با پشتیبانی تماس بگیرید.",
  },
]);

const activeId = ref(null);

function toggle(id) {
  activeId.value = activeId.value === id ? null : id;
}
</script>

<style scoped>
/* =========================================================
   سکشن سوالات متداول — هماهنگ با پالت سراسری پروژه
   ========================================================= */

.jb-faq-section {
  padding: 48px 0 56px;
  position: relative;
}

/* ===== هدر ===== */
.jb-faq-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 32px;
}

.jb-faq-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--brand-navy, #060129);
  letter-spacing: -0.3px;
}

.jb-faq-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background-color: var(--bg-primary, #f4f6f0);
  font-size: 1rem;
  box-shadow: 0 2px 8px rgba(6, 1, 41, 0.04);
  border: 1px solid var(--border-light, #dcdfd7);
}

.jb-faq-title-strong {
  color: var(--brand-navy, #060129);
  font-weight: 600;
}

.jb-faq-subtitle {
  font-size: 0.88rem;
  color: var(--text-muted, #6b7280);
  font-weight: 500;
  line-height: 1.8;
}

/* ===== لیست ===== */
.jb-faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ===== آیتم ===== */
.jb-faq-item {
  background-color: #ffffff;
  border: 1px solid var(--border-light, #dcdfd7);
  border-radius: 12px;
  overflow: hidden;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    transform 0.25s ease;
  box-shadow: 0 2px 8px rgba(6, 1, 41, 0.03);
}

.jb-faq-item:hover {
  border-color: #c5c5c5;
  box-shadow: 0 6px 18px rgba(6, 1, 41, 0.06);
  transform: translateY(-1px);
}

.jb-faq-item.is-active {
  border-color: var(--brand-navy, #060129);
  box-shadow: 0 8px 24px rgba(6, 1, 41, 0.08);
  background-color: #ffffff;
}

/* ===== دکمه سوال ===== */
.jb-faq-btn {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: right;
  font-family: inherit;
  transition: background-color 0.25s ease;
}

/* بج شماره */
.jb-faq-num {
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: var(--bg-primary, #f4f6f0);
  color: var(--brand-navy, #060129);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease;
  border: 1px solid var(--border-light, #dcdfd7);
}

.jb-faq-item.is-active .jb-faq-num {
  background-color: var(--brand-navy, #060129);
  color: #ffffff;
  border-color: var(--brand-navy, #060129);
}

/* سوال */
.jb-faq-question {
  flex: 1;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--brand-navy, #060129);
  line-height: 1.7;
  transition: color 0.25s ease;
  text-align: right;
}

.jb-faq-item.is-active .jb-faq-question {
  color: var(--brand-navy, #060129);
  font-weight: 600;
}

/* فلش */
.jb-faq-arrow {
  flex-shrink: 0;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background-color: var(--bg-primary, #f4f6f0);
  color: var(--brand-navy, #060129);
  border: 1px solid var(--border-light, #dcdfd7);
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.25s ease;
}

.jb-faq-arrow.is-open {
  background-color: var(--brand-navy, #060129);
  color: #ffffff;
  border-color: var(--brand-navy, #060129);
  transform: rotate(180deg);
}

/* ===== جواب ===== */
.jb-faq-answer-wrap {
  padding: 0 20px 20px;
  overflow: hidden;
}

/* جداکننده باریک و پیوسته، به‌جای خط‌چین */
.jb-faq-divider {
  width: 100%;
  height: 1px;
  background-color: var(--border-light, #dcdfd7);
  margin-bottom: 16px;
}

.jb-faq-answer {
  font-size: 0.86rem;
  line-height: 2;
  color: var(--text-muted, #6b7280);
  font-weight: 500;
  padding-right: 52px;
  text-align: right;
}

/* ===== انیمیشن باز شدن ===== */
.faq-slide-enter-active,
.faq-slide-leave-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  max-height: 500px;
}

.faq-slide-enter-from,
.faq-slide-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0;
  padding-bottom: 0;
}

/* =========================================================
   ریسپانسیو
   ========================================================= */
@media (max-width: 768px) {
  .jb-faq-section {
    padding: 32px 0 40px;
  }

  .jb-faq-title {
    font-size: 1.05rem;
    gap: 8px;
  }

  .jb-faq-icon {
    width: 32px;
    height: 32px;
    font-size: 0.85rem;
    border-radius: 8px;
  }

  .jb-faq-subtitle {
    font-size: 0.8rem;
  }

  .jb-faq-btn {
    padding: 14px;
    gap: 10px;
  }

  .jb-faq-num {
    width: 32px;
    height: 32px;
    font-size: 0.72rem;
    border-radius: 7px;
  }

  .jb-faq-question {
    font-size: 0.84rem;
    line-height: 1.6;
  }

  .jb-faq-arrow {
    width: 30px;
    height: 30px;
    border-radius: 7px;
  }

  .jb-faq-answer-wrap {
    padding: 0 14px 14px;
  }

  .jb-faq-answer {
    font-size: 0.8rem;
    line-height: 1.95;
    padding-right: 42px;
  }
}

@media (max-width: 480px) {
  .jb-faq-question {
    font-size: 0.8rem;
  }

  .jb-faq-num {
    width: 28px;
    height: 28px;
    font-size: 0.68rem;
    border-radius: 6px;
  }

  .jb-faq-arrow {
    width: 26px;
    height: 26px;
    border-radius: 6px;
  }

  .jb-faq-answer {
    padding-right: 38px;
  }
}
</style>
