<!-- components/layout/Footer.vue -->
<template>
  <footer class="jb-footer max-md:!pb-24">
    <div class="container mx-auto relative z-10">
      <!-- ============================================================
           نوار مزیت‌ها — یک ردیف افقی مینیمال با خطوط مویی
      ============================================================ -->
      <div class="jb-advantages-grid">
        <div
          v-for="item in advantages"
          :key="item.title"
          class="jb-advantage-card"
        >
          <div class="jb-advantage-icon">
            <img v-if="!item.enamad" :src="item.icon" :alt="item.title" />
            <a
              referrerpolicy="origin"
              v-else
              target="_blank"
              href="https://trustseal.enamad.ir/?id=702342&Code=GAPGPTMASKTOKENmxjojfp5s4X0X"
            >
              <img
                referrerpolicy="origin"
                src="https://trustseal.enamad.ir/logo.aspx?id=702342&Code=GAPGPTMASKTOKENmxjojfp5s4X1X"
                alt="اینماد"
                style="cursor: pointer"
                code="GAPGPTMASKTOKENmxjojfp5s4X2X"
              />
            </a>
          </div>
          <div class="jb-advantage-copy">
            <h4 class="jb-advantage-title">{{ item.title }}</h4>
            <p class="jb-advantage-subtitle">{{ item.subtitle }}</p>
          </div>
        </div>
      </div>

      <!-- خط جداکننده مینیمال پیوسته -->
      <div class="jb-footer-divider"></div>

      <!-- ============================================================
           بدنه اصلی: برند + ستون‌های لینک
      ============================================================ -->
      <div class="jb-footer-columns">
        <!-- ستون ۱: برند + شبکه‌های اجتماعی -->
        <div class="jb-footer-col jb-footer-col-brand">
          <NuxtLink to="/" class="jb-footer-logo">
            <img src="~/assets/images/logo1.jpg" :alt="siteName" />
          </NuxtLink>

          <h5 class="jb-footer-col-title">
            <span class="jb-footer-col-dot"></span>
            ما را دنبال کنید
          </h5>
          <div class="jb-footer-socials">
            <a
              v-for="item in socialLinks"
              :key="item.label"
              :href="item.href"
              target="_blank"
              rel="noopener"
              class="jb-social-card"
              :title="item.label"
            >
              <img :src="item.icon" :alt="item.label" />
              <span>{{ item.label }}</span>
            </a>
            <a
              referrerpolicy="origin"
              target="_blank"
              href="https://trustseal.enamad.ir/?id=702342&Code=GAPGPTMASKTOKENmxjojfp5s4X3X"
              class="jb-social-enamad"
            >
              <img
                referrerpolicy="origin"
                class="jb-social-card"
                src="https://trustseal.enamad.ir/logo.aspx?id=702342&Code=GAPGPTMASKTOKENmxjojfp5s4X4X"
                alt="اینماد میراز هوم"
                style="cursor: pointer"
                code="GAPGPTMASKTOKENmxjojfp5s4X5X"
              />
            </a>
          </div>
        </div>

        <!-- ستون ۲: دسترسی سریع -->
        <div class="jb-footer-col">
          <h5 class="jb-footer-col-title">
            <span class="jb-footer-col-dot"></span>
            دسترسی سریع
          </h5>
          <ul class="jb-footer-links">
            <li v-for="(item, i) in flatQuickAccess" :key="`q-${i}`">
              <NuxtLink :to="item.href" class="jb-footer-link">
                <span class="jb-footer-arrow">‹</span>
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- ستون ۳: دسته‌بندی‌ها -->
        <div class="jb-footer-col">
          <h5 class="jb-footer-col-title">
            <span class="jb-footer-col-dot"></span>
            دسته‌بندی‌های آشپزخانه
          </h5>
          <ul class="jb-footer-links">
            <li v-for="(item, i) in flatCategories" :key="`c-${i}`">
              <NuxtLink :to="item.href" class="jb-footer-link">
                <span class="jb-footer-arrow">‹</span>
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- ستون ۴: اطلاعات تماس -->
        <div class="jb-footer-col">
          <h5 class="jb-footer-col-title">
            <span class="jb-footer-col-dot"></span>
            اطلاعات تماس
          </h5>
          <ul class="jb-footer-contacts">
            <li
              v-for="item in contactItems"
              :key="item.label"
              class="jb-contact-item"
            >
              <span v-if="item.icon" class="jb-contact-icon">
                <img :src="item.icon" :alt="item.label" />
              </span>
              <a
                v-if="item.href"
                :href="item.href"
                class="jb-contact-text"
                :dir="item.dir || 'rtl'"
              >
                {{ item.label }}
              </a>
              <span v-else class="jb-contact-text">{{ item.label }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- خط جداکننده -->
      <div class="jb-footer-divider"></div>

      <!-- ============================================================
           ردیف پایین: کپی‌رایت + برگشت به بالا
      ============================================================ -->
      <div class="jb-footer-bottom">
        <p class="jb-footer-copy">{{ footerNote }}</p>

        <a
          href="https://padhosha.ir"
          target="_blank"
          class="jb-footer-copy jb-footer-copy-link"
        >
          پیاده‌سازی توسط پدهوشا
        </a>

        <!-- دکمه برگشت به بالا -->
        <button
          type="button"
          class="jb-scroll-top jb-btn-secondary"
          @click="scrollTop"
          aria-label="برگشت به بالا"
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
              d="M5 15l7-7 7 7"
            />
          </svg>
          <span>برگشت به بالا</span>
        </button>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from "vue";
import { useSettingStore } from "~/store/settings.js";
import { storeToRefs } from "pinia";

const settingStore = useSettingStore();
const { settings, menus } = storeToRefs(settingStore);

const siteName = computed(() => settings.value?.site?.site_name || "میراز هوم");

const footerNote = computed(() => {
  return (
    settings.value?.site?.site_footer_note ||
    "© تمامی حقوق برای فروشگاه لوازم آشپزخانه میراز هوم محفوظ است"
  );
});

/* ============================================================
   مزیت‌ها
============================================================ */
const advantages = [
  {
    title: "ارسال سریع و ایمن",
    subtitle: "۳ تا ۵ روز کاری",
    icon: "/icons/delivery.svg",
  },
  {
    title: "مشاوره تخصصی",
    subtitle: "راهنمای تجهیز آشپزخانه",
    icon: "/icons/support.svg",
  },
  {
    title: "اصالت کالا",
    subtitle: "تضمین بهترین کیفیت",
    icon: "/icons/quality.svg",
  },
  {
    title: "پرداخت مطمئن",
    subtitle: "درگاه رسمی بانکی",
    icon: "/icons/payment.svg",
  },
  {
    title: "ضمانت بازگشت",
    subtitle: "۷ روز مهلت تست",
    icon: "/icons/quality.svg",
    enamad: true,
  },
];

/* ============================================================
   دسترسی سریع - از منوها یا fallback
============================================================ */
const fallbackQuickAccess = [
  { label: "درباره میراز هوم", href: "/about-us" },
  { label: "تماس با ما", href: "/contact-us" },
  { label: "شرایط و قوانین", href: "/terms" },
  { label: "حریم خصوصی", href: "/privacy" },
  { label: "سوالات متداول", href: "/faq" },
  { label: "پیگیری سفارش", href: "/panel/orders" },
];

const flatQuickAccess = computed(() => {
  if (menus.value?.length) {
    return menus.value.slice(0, 6).map((menu) => ({
      label: menu.title,
      href: menu.link || "#",
    }));
  }
  return fallbackQuickAccess;
});

/* ============================================================
   دسته‌بندی‌های لوازم آشپزخانه
============================================================ */
const fallbackCategories = [
  { label: "ظروف پخت‌وپز و قابلمه", href: "/category/cookware" },
  { label: "ظروف پذیرایی و سرو", href: "/category/serveware" },
  { label: "ابزار و اکسسوری آشپزی", href: "/category/kitchen-tools" },
  { label: "سرویس قاشق، چنگال و چاقو", href: "/category/cutlery" },
  { label: "ماگ و سرو نوشیدنی", href: "/category/drinkware" },
  { label: "بانکه و نظم‌دهنده آشپزخانه", href: "/category/storage" },
];

const flatCategories = computed(() => fallbackCategories);

/* ============================================================
   شبکه‌های اجتماعی
============================================================ */
const fallbackSocials = [
  {
    label: "اینستاگرام",
    href: "https://instagram.com/mirazhome",
    icon: "/icons/instagram.svg",
  },
  {
    label: "تلگرام",
    href: "https://t.me/mirazhome",
    icon: "/icons/telegram.svg",
  },
];

const socialLinks = computed(() => {
  const socials = settings.value?.social || {};
  const map = [
    { key: "instagram", label: "اینستاگرام", icon: "/icons/instagram.svg" },
    { key: "telegram", label: "تلگرام", icon: "/icons/telegram.svg" },
    { key: "whatsapp", label: "واتساپ", icon: "/icons/whatsapp.svg" },
    { key: "youtube", label: "یوتیوب", icon: "/icons/youtube.svg" },
    { key: "rubika", label: "روبیکا", icon: "/icons/rubika.png" },
  ];

  const dynamicItems = map
    .filter((item) => socials[item.key])
    .map((item) => ({
      label: item.label,
      href: socials[item.key],
      icon: item.icon,
    }));

  return dynamicItems.length ? dynamicItems : fallbackSocials;
});

/* ============================================================
   اطلاعات تماس
============================================================ */
const fallbackContacts = [
  {
    label: "09210133186 - 09022072235",
    href: "tel:09210133186",
    icon: "/icons/phone.svg",
    dir: "ltr",
  },
  {
    label: "گرگان، خیابان رسالت، پاساژ رسالت",
    icon: "/icons/location.svg",
  },
];

const contactItems = computed(() => {
  const site = settings.value?.site || {};
  const items = [];

  if (site.site_phone) {
    items.push({
      label: site.site_phone,
      href: `tel:${site.site_phone.replace(/\s+/g, "")}`,
      icon: "/icons/phone.svg",
      dir: "ltr",
    });
  }

  if (site.site_email) {
    items.push({
      label: site.site_email,
      href: `mailto:${site.site_email}`,
      icon: "/icons/mail.svg",
      dir: "ltr",
    });
  }

  if (site.site_address) {
    items.push({
      label: site.site_address,
      icon: "/icons/location.svg",
    });
  }

  return items.length ? items : fallbackContacts;
});

/* ============================================================
   برگشت به بالا
============================================================ */
const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
</script>

<style scoped>
/* =========================================================
   فوتر مینیمال ادیتوریال — Brand Navy (#060129)
   ========================================================= */
.jb-footer {
  --brand-navy: #060129;
  --navy-hover: #0e054a;
  --border-subtle: rgba(255, 255, 255, 0.1);
  --border-light: rgba(255, 255, 255, 0.24);
  --card-bg: rgba(255, 255, 255, 0.04);
  --text-main: #f4f6f0;
  --text-muted: #9ca3af;
  --text-dimmed: #6b7280;

  position: relative;
  background-color: var(--brand-navy);
  color: var(--text-main);
  padding: 48px 0 24px;
  border-top: 1px solid var(--border-subtle);
}

/* =========================================================
   نوار مزیت‌ها — کارت‌ها حذف، فقط آیکون + متن با خط مویی
   ========================================================= */
.jb-advantages-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 4px 0;
}

.jb-advantage-card {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 12px 14px;
  background: transparent;
  border: 0;
  border-radius: 0;
  text-align: start;
  transition: opacity 0.2s ease;
}

.jb-advantage-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background-color: var(--card-bg);
  border: 1px solid var(--border-subtle);
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.jb-advantage-icon img {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.jb-advantage-copy {
  min-width: 0;
}

.jb-advantage-title {
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.5;
  color: var(--text-main);
  margin: 0;
}

.jb-advantage-subtitle {
  font-size: 0.7rem;
  font-weight: 400;
  line-height: 1.5;
  color: var(--text-muted);
  margin: 0;
}

@media (hover: hover) {
  .jb-advantage-card:hover .jb-advantage-icon {
    background-color: var(--navy-hover);
    border-color: var(--border-light);
  }
}

/* =========================================================
   خط جداکننده
   ========================================================= */
.jb-footer-divider {
  height: 1px;
  width: 100%;
  background-color: var(--border-subtle);
  margin: 28px 0;
}

/* =========================================================
   ستون‌ها
   ========================================================= */
.jb-footer-columns {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
}

.jb-footer-col {
  min-width: 0;
}

/* ستون برند */
.jb-footer-col-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.jb-footer-logo {
  display: inline-flex;
  width: 150px;
  margin-bottom: 24px;
  transition: opacity 0.25s ease;
}

.jb-footer-logo img {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.jb-footer-logo:hover {
  opacity: 0.85;
}

.jb-footer-col-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  font-weight: 700;
  line-height: 1.6;
  color: var(--text-main);
  margin: 0 0 16px;
}

.jb-footer-col-brand .jb-footer-col-title {
  justify-content: center;
}

.jb-footer-col-dot {
  flex: none;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: var(--text-dimmed);
}

/* لینک‌ها */
.jb-footer-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.jb-footer-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 400;
  line-height: 1.6;
  color: var(--text-muted);
  text-decoration: none;
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.jb-footer-arrow {
  color: var(--text-dimmed);
  font-size: 0.95rem;
  line-height: 1;
  transition: color 0.2s ease;
}

@media (hover: hover) {
  .jb-footer-link:hover {
    color: var(--text-main);
    transform: translateX(-3px);
  }

  .jb-footer-link:hover .jb-footer-arrow {
    color: var(--text-main);
  }
}

/* =========================================================
   شبکه‌های اجتماعی
   ========================================================= */
.jb-footer-socials {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.jb-social-card {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  background-color: var(--card-bg);
  border: 1px solid var(--border-subtle);
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.jb-social-card img {
  width: 16px;
  height: 16px;
  object-fit: contain;
}

.jb-social-enamad {
  display: inline-flex;
}

.jb-social-enamad .jb-social-card {
  padding: 6px 10px;
  background-color: #fff;
  border-color: transparent;
}

@media (hover: hover) {
  .jb-social-card:hover {
    background-color: var(--navy-hover);
    border-color: var(--border-light);
    color: var(--text-main);
  }

  .jb-social-enamad .jb-social-card:hover {
    background-color: #fff;
  }
}

/* =========================================================
   اطلاعات تماس
   ========================================================= */
.jb-footer-contacts {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.jb-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.8rem;
}

.jb-contact-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background-color: var(--card-bg);
  border: 1px solid var(--border-subtle);
}

.jb-contact-icon img {
  width: 14px;
  height: 14px;
  object-fit: contain;
  filter: brightness(0) invert(1);
  opacity: 0.85;
}

.jb-contact-text {
  padding-top: 4px;
  color: var(--text-muted);
  font-weight: 400;
  line-height: 1.7;
  text-decoration: none;
  transition: color 0.2s ease;
  word-break: break-word;
}

@media (hover: hover) {
  a.jb-contact-text:hover {
    color: var(--text-main);
  }
}

/* =========================================================
   ردیف پایین
   ========================================================= */
.jb-footer-bottom {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
}

.jb-footer-copy {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.7;
  color: var(--text-dimmed);
}

.jb-footer-copy-link {
  color: var(--text-muted);
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

@media (hover: hover) {
  .jb-footer-copy-link:hover {
    color: var(--text-main);
  }
}

.jb-scroll-top {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 8px 16px;
  font-family: inherit;
  font-size: 0.75rem;
  text-decoration: none;
  white-space: nowrap;
}

.jb-scroll-top svg {
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
}

/* =========================================================
   ریسپانسیو
   ========================================================= */
@media (min-width: 640px) {
  .jb-advantages-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .jb-footer-socials {
    justify-content: flex-start;
  }

  .jb-footer-col-brand .jb-footer-col-title {
    justify-content: flex-start;
  }
}

@media (min-width: 768px) {
  .jb-footer {
    padding: 56px 0 26px;
  }

  .jb-footer-columns {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 40px 32px;
  }

  .jb-footer-col-brand {
    align-items: flex-start;
    text-align: start;
  }

  .jb-footer-bottom {
    flex-direction: row;
    justify-content: space-between;
    text-align: start;
  }
}

@media (min-width: 1024px) {
  .jb-advantages-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  /* خطوط مویی عمودی بین مزیت‌ها */
  .jb-advantage-card {
    padding-inline: 18px;
  }

  .jb-advantage-card + .jb-advantage-card {
    border-inline-start: 1px solid var(--border-subtle);
  }

  .jb-footer-columns {
    grid-template-columns: 1.4fr 1fr 1fr 1.15fr;
    gap: 40px;
  }

  .jb-footer-col-brand {
    padding-inline-end: 24px;
  }
}

@media (min-width: 1280px) {
  .jb-advantage-card {
    padding-inline: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .jb-advantage-card,
  .jb-advantage-icon,
  .jb-footer-link,
  .jb-footer-arrow,
  .jb-social-card,
  .jb-footer-copy-link,
  .jb-footer-logo {
    transition: none;
  }

  .jb-footer-link:hover {
    transform: none;
  }
}
</style>
