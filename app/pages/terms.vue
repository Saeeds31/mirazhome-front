<!-- app/pages/terms.vue -->
<template>
  <main class="jb-terms-page">
    <div class="container mx-auto">
      <SharedBreadCrumb :items="[{ label: 'قوانین و مقررات', href: '/terms' }]" />

      <!-- هدر صفحه -->
      <section class="jb-terms-hero">
        <div class="jb-terms-hero__content">
          <span class="jb-terms-hero__badge">راهنمای خرید</span>
          <h1 class="jb-terms-hero__title">قوانین و مقررات خرید از فروشگاه</h1>
          <p class="jb-terms-hero__subtitle">
            مشتریان عزیز، لطفاً پیش از ثبت سفارش، قوانین زیر را مطالعه فرمایید. ثبت سفارش در سایت به منزله پذیرش شرایط خرید و ارسال فروشگاه است.
          </p>
        </div>
      </section>

      <!-- بخش‌های قوانین -->
      <section class="jb-terms-content">
        <div class="jb-terms-grid">
          <article
            v-for="(section, index) in termsSections"
            :key="section.id"
            :id="section.id"
            class="jb-terms-card"
          >
            <div class="jb-terms-card__header">
              <span class="jb-terms-card__number">{{ toPersianNumber(index + 1) }}</span>
              <h2 class="jb-terms-card__title">{{ section.title }}</h2>
            </div>

            <div class="jb-terms-card__body">
              <!-- پاراگراف مقدماتی -->
              <p v-if="section.intro" class="jb-terms-card__intro">
                {{ section.intro }}
              </p>

              <!-- لیست آیتم‌ها -->
              <ul v-if="section.items && section.items.length" class="jb-terms-list">
                <li v-for="(item, i) in section.items" :key="i" class="jb-terms-list__item">
                  <span class="jb-terms-list__dot" aria-hidden="true"></span>
                  <span class="jb-terms-list__text">{{ item }}</span>
                </li>
              </ul>

              <!-- لیست روش‌های ارسال -->
              <div v-if="section.shippingMethods" class="jb-terms-shipping">
                <div
                  v-for="method in section.shippingMethods"
                  :key="method"
                  class="jb-terms-shipping__chip"
                >
                  {{ method }}
                </div>
              </div>

              <!-- زیرعنوان -->
              <h3 v-if="section.subTitle" class="jb-terms-card__subtitle">
                {{ section.subTitle }}
              </h3>

              <!-- پاراگراف پایانی -->
              <p v-if="section.outro" class="jb-terms-card__outro">
                {{ section.outro }}
              </p>

              <!-- هایلایت -->
              <div v-if="section.highlight" class="jb-terms-highlight">
                {{ section.highlight }}
              </div>
            </div>
          </article>
        </div>

        <!-- باکس پایانی -->
        <div class="jb-terms-footer-box">
          <p class="jb-terms-footer-box__text">
            از اعتماد شما سپاسگزاریم. ❤️
          </p>
          <p class="jb-terms-footer-box__sub">
            هدف ما ارائه محصولات باکیفیت، بسته‌بندی مناسب و تجربه خریدی مطمئن برای شماست.
          </p>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
const siteUrl = "https://mirazhome.ir";

const termsSections = [
  {
    id: "order-registration",
    title: "ثبت سفارش",
    items: [
      "سفارش‌ها از طریق وب‌سایت ثبت می‌شوند.",
      "ثبت سفارش پس از بررسی موجودی و تأیید نهایی فروشگاه قطعی خواهد شد.",
      "لطفاً هنگام ثبت سفارش، اطلاعات تماس و آدرس خود را با دقت وارد کنید.",
      "مسئولیت وارد کردن اطلاعات اشتباه در زمان ثبت سفارش بر عهده مشتری است.",
    ],
  },
  {
    id: "preparation-time",
    title: "زمان آماده‌سازی و ارسال",
    items: [
      "زمان آماده‌سازی و ارسال سفارش‌ها معمولاً بین ۳ تا ۵ روز کاری پس از تأیید سفارش است.",
      "در شرایط خاص ممکن است این زمان کمی افزایش پیدا کند.",
      "پس از ارسال، کد رهگیری یا اطلاعات مربوط به بارنامه در اختیار مشتری قرار می‌گیرد.",
    ],
  },
  {
    id: "shipping-methods",
    title: "روش ارسال و هزینه حمل",
    intro:
      "ارسال سفارش‌ها با توجه به نوع کالا، وزن، ابعاد بسته و مقصد، از روش‌های زیر انجام می‌شود:",
    shippingMethods: ["پست پیشتاز", "تیپاکس", "چاپار", "باربری", "اتوبوس بین‌شهری"],
    outro:
      "روش ارسال با توجه به شرایط سفارش و هماهنگی با مشتری انتخاب می‌شود. هزینه ارسال و حمل کالا بر عهده مشتری است و بر اساس تعرفه شرکت حمل‌ونقل محاسبه می‌شود. در صورت انتخاب روش ارسال خاص توسط مشتری، هماهنگی لازم پیش از ارسال انجام خواهد شد.",
  },
  {
    id: "price-changes",
    title: "تغییر احتمالی قیمت محصولات",
    intro:
      "با توجه به نوسانات قیمت بازار و احتمال به‌روزرسانی نشدن قیمت بعضی محصولات در سایت، قیمت کالاها پیش از نهایی شدن سفارش بررسی می‌شود.",
    subTitle: "در صورت تغییر قیمت:",
    items: [
      "قیمت جدید به مشتری اطلاع داده می‌شود.",
      "در صورت موافقت مشتری، سفارش با پرداخت مابه‌التفاوت نهایی خواهد شد.",
      "در صورت عدم موافقت، سفارش لغو و وجه پرداختی مسترد می‌شود.",
    ],
    highlight: "هیچ مبلغ اضافه‌ای بدون اطلاع و تأیید مشتری دریافت نخواهد شد.",
  },
  {
    id: "cancellation",
    title: "قوانین لغو سفارش",
    items: [
      "مشتری می‌تواند تا ۲۴ ساعت پس از ثبت سفارش، درخواست لغو خود را به پشتیبانی اعلام کند.",
      "پس از گذشت ۲۴ ساعت، سفارش وارد مرحله آماده‌سازی و بسته‌بندی می‌شود و امکان لغو عادی سفارش وجود ندارد.",
      "پس از تحویل سفارش به شرکت حمل‌ونقل، امکان لغو ارسال وجود نخواهد داشت و درخواست‌های بعدی طبق مقررات مربوط به انصراف از خرید و مرجوعی بررسی می‌شوند.",
    ],
  },
  {
    id: "returns",
    title: "شرایط مرجوعی و تعویض کالا",
    intro:
      "با توجه به ماهیت محصولات فروشگاه و تنوع ظروف، مرجوعی کالا در موارد زیر قابل بررسی است:",
    items: [
      "ارسال کالای اشتباه یا مغایر با سفارش ثبت‌شده.",
      "شکستگی کالا هنگام دریافت سفارش.",
      "وجود ایراد یا نقص در محصول هنگام تحویل.",
    ],
    subTitle: "نکات مهم:",
    outro:
      "در این شرایط، مشتری باید در اولین فرصت پس از دریافت کالا، موضوع را همراه با عکس یا فیلم از محصول و بسته‌بندی به پشتیبانی اطلاع دهد تا بررسی و برای تعویض کالا یا بازپرداخت وجه اقدام شود. آسیب‌های ناشی از استفاده نادرست، نگهداری نامناسب یا ضربه پس از تحویل، شامل تعویض و مرجوعی فروشگاه نمی‌شود. لطفاً هنگام دریافت کالا، سلامت ظاهری بسته‌بندی و محصولات را بررسی کنید. در صورت تأیید اشتباه یا ایراد از طرف فروشگاه، هزینه ارسال و بازگشت کالا بر عهده فروشگاه خواهد بود. حق انصراف قانونی خرید اینترنتی نیز مطابق قوانین تجارت الکترونیکی محفوظ است.",
  },
  {
    id: "fragile-items",
    title: "نکات مربوط به کالاهای شکستنی",
    intro:
      "تمام تلاش ما بر این است که محصولات با بسته‌بندی مناسب و ایمن ارسال شوند؛ با این حال، به دلیل ماهیت شکستنی برخی کالاها، لطفاً هنگام دریافت سفارش دقت لازم را داشته باشید.",
    outro:
      "در صورت مشاهده شکستگی یا آسیب‌دیدگی، از محصول و بسته‌بندی آن عکس یا فیلم تهیه کرده و برای پشتیبانی ارسال کنید تا موضوع بررسی و پیگیری شود.",
  },
  {
    id: "support",
    title: "پشتیبانی و پیگیری سفارش",
    intro:
      "برای پیگیری سفارش‌ها، اعلام مشکلات احتمالی و هماهنگی‌های مربوط به ارسال و مرجوعی، می‌توانید از طریق راه‌های ارتباطی درج‌شده در سایت با پشتیبانی فروشگاه در تماس باشید.",
  },
];

function toPersianNumber(num) {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(num).replace(/\d/g, (d) => persianDigits[d]);
}

useSeoMeta({
  title: "قوانین و مقررات | میراز هوم - فروشگاه آنلاین لوازم آشپزخانه",
  description:
    "قوانین و مقررات خرید از فروشگاه میراز هوم؛ ثبت سفارش، زمان ارسال، روش‌های حمل، تغییر قیمت، لغو سفارش، شرایط مرجوعی و تعویض کالا و نکات کالاهای شکستنی.",
  ogTitle: "قوانین و مقررات | میراز هوم",
  ogDescription:
    "پیش از ثبت سفارش، قوانین و مقررات خرید از فروشگاه میراز هوم را مطالعه فرمایید.",
  ogImage: `${siteUrl}/about/Group.jpg`,
  ogUrl: `${siteUrl}/terms`,
  ogType: "website",
  twitterCard: "summary_large_image",
  robots: "index, follow",
});

useHead({
  link: [{ rel: "canonical", href: `${siteUrl}/terms` }],
  script: [
    {
      type: "application/ld+json",
      key: "terms-jsonld",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        url: `${siteUrl}/terms`,
        name: "قوانین و مقررات | میراز هوم",
        description:
          "قوانین و مقررات خرید از فروشگاه میراز هوم؛ ثبت سفارش، ارسال، لغو، مرجوعی و پشتیبانی.",
        isPartOf: {
          "@type": "OnlineStore",
          name: "میراز هوم",
          alternateName: "Miraz Home",
          url: siteUrl,
          logo: `${siteUrl}/logo.png`,
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "خانه",
              item: siteUrl,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "قوانین و مقررات",
              item: `${siteUrl}/terms`,
            },
          ],
        },
      }),
    },
  ],
});
</script>

<style scoped>
.jb-terms-page {
  padding-bottom: 80px;
  background: var(--jb-bg);
  background-attachment: fixed;
  min-height: 100vh;
}

/* ---------- Hero ---------- */
.jb-terms-hero {
  position: relative;
  margin: 24px 0 40px;
  padding: 48px 32px;
  border-radius: 28px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.92),
    rgba(255, 255, 255, 0.72)
  );
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 18px 45px -25px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}

.jb-terms-hero::before {
  content: "";
  position: absolute;
  inset-inline-end: -80px;
  top: -80px;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(
    circle at center,
    rgba(196, 150, 90, 0.18),
    transparent 70%
  );
  pointer-events: none;
}

.jb-terms-hero__content {
  position: relative;
  z-index: 1;
  max-width: 760px;
}

.jb-terms-hero__badge {
  display: inline-block;
  padding: 6px 16px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: #8a5a2b;
  background: rgba(196, 150, 90, 0.14);
  border: 1px solid rgba(196, 150, 90, 0.28);
  margin-bottom: 16px;
}

.jb-terms-hero__title {
  font-size: clamp(24px, 4vw, 38px);
  font-weight: 800;
  line-height: 1.4;
  color: var(--jb-text, #1f1f1f);
  margin: 0 0 14px;
}

.jb-terms-hero__subtitle {
  font-size: 15px;
  line-height: 2;
  color: var(--jb-text-muted, #5c5c5c);
  margin: 0;
}

/* ---------- Grid ---------- */
.jb-terms-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.jb-terms-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

@media (max-width: 860px) {
  .jb-terms-grid {
    grid-template-columns: 1fr;
  }
}

/* ---------- Card ---------- */
.jb-terms-card {
  position: relative;
  padding: 28px 26px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 12px 30px -22px rgba(0, 0, 0, 0.35);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  scroll-margin-top: 100px;
}

.jb-terms-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 40px -24px rgba(0, 0, 0, 0.4);
}

.jb-terms-card__header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

.jb-terms-card__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 42px;
  height: 42px;
  padding: 0 10px;
  border-radius: 14px;
  font-size: 18px;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #c4965a, #a97a3f);
  box-shadow: 0 8px 18px -8px rgba(169, 122, 63, 0.6);
  flex-shrink: 0;
}

.jb-terms-card__title {
  font-size: 18px;
  font-weight: 700;
  color: var(--jb-text, #1f1f1f);
  margin: 0;
  line-height: 1.5;
}

.jb-terms-card__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.jb-terms-card__intro,
.jb-terms-card__outro {
  font-size: 14px;
  line-height: 2;
  color: var(--jb-text-muted, #5c5c5c);
  margin: 0;
}

.jb-terms-card__subtitle {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--jb-text, #1f1f1f);
  margin: 6px 0 0;
}

/* ---------- List ---------- */
.jb-terms-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.jb-terms-list__item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 14px;
  line-height: 1.95;
  color: var(--jb-text-muted, #5c5c5c);
}

.jb-terms-list__dot {
  width: 8px;
  height: 8px;
  margin-top: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c4965a, #a97a3f);
  flex-shrink: 0;
}

.jb-terms-list__text {
  flex: 1;
}

/* ---------- Shipping chips ---------- */
.jb-terms-shipping {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 4px 0;
}

.jb-terms-shipping__chip {
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  color: #8a5a2b;
  background: rgba(196, 150, 90, 0.12);
  border: 1px solid rgba(196, 150, 90, 0.26);
}

/* ---------- Highlight ---------- */
.jb-terms-highlight {
  position: relative;
  padding: 14px 18px;
  border-radius: 14px;
  font-size: 13.5px;
  line-height: 2;
  font-weight: 600;
  color: #8a5a2b;
  background: rgba(196, 150, 90, 0.1);
  border-inline-start: 4px solid #c4965a;
}

/* ---------- Footer box ---------- */
.jb-terms-footer-box {
  margin-top: 8px;
  padding: 32px 24px;
  border-radius: 22px;
  text-align: center;
  background: linear-gradient(
    135deg,
    rgba(196, 150, 90, 0.12),
    rgba(196, 150, 90, 0.04)
  );
  border: 1px dashed rgba(196, 150, 90, 0.4);
}

.jb-terms-footer-box__text {
  font-size: 18px;
  font-weight: 700;
  color: #8a5a2b;
  margin: 0 0 8px;
}

.jb-terms-footer-box__sub {
  font-size: 14px;
  line-height: 1.9;
  color: var(--jb-text-muted, #5c5c5c);
  margin: 0;
}
</style>