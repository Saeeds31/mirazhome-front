<!-- app/pages/about-us.vue -->
<template>
  <main class="jb-about-page">
    <div class="container mx-auto">
      <SharedBreadCrumb :items="[{ label: 'درباره ما', href: '/about-us' }]" />

      <AboutHeroCollage
        :image-src="aboutData.hero.imageSrc"
        :alt="aboutData.hero.alt"
        :fallback-src="aboutData.hero.fallbackSrc"
      />

      <AboutStorySection
        :title="aboutData.story.title"
        :paragraphs="aboutData.story.paragraphs"
        :highlight="aboutData.story.highlight"
        :image-src="aboutData.story.imageSrc"
        :image-alt="aboutData.story.imageAlt"
        :fallback-src="aboutData.story.fallbackSrc"
      />

      <AboutFAQSection />
    </div>
  </main>
</template>

<script setup>
import { computed } from "vue";

const siteUrl = "https://mirazhome.ir";

const defaultAbout = {
  hero: {
    imageSrc: "/about/Group.jpg",
    alt: "لوازم آشپزخانه و ظروف میراز هوم",
    fallbackSrc: "/contact/Group.svg",
  },
  story: {
    title: "میراز هوم؛ آشپزخانه‌ای که دوستش دارید",
    paragraphs: [
      "میراز هوم از سال ۱۳۹۵ کار خود را با یک هدف روشن آغاز کرد: رساندن لوازم آشپزخانه‌ای که هم زیبا باشند و هم در استفاده‌ی روزمره دوام بیاورند. از همان ابتدا تمرکز ما روی یک گوشه‌ی مشخص از خانه بود؛ آشپزخانه؛ جایی که بیشترین ساعت‌های زندگی روزمره در آن می‌گذرد و کیفیت وسایلش مستقیماً روی حس آن روز اثر می‌گذارد.",
      "امروز مجموعه‌ی ما از سرویس‌های غذاخوری و ظروف پذیرایی تا قابلمه و ماهیتابه، ابزار آشپزی، ظروف نگهداری مواد غذایی و اکسسوری‌های چیدمان میز را در بر می‌گیرد. تلاش کرده‌ایم برای آشپزخانه‌های کوچک آپارتمانی و آشپزخانه‌های بزرگ، برای شروع زندگی مشترک و برای تکمیل خانه‌ی سال‌ها ساخته‌شده، گزینه‌ای متناسب با فضا، سلیقه و بودجه داشته باشیم.",
      "معیار ما برای انتخاب محصول ساده است: جنس بدنه و کیفیت پوشش سطح، مقاومت در برابر حرارت و خط‌وخش، و راحتی استفاده در آشپزخانه‌ی واقعی. در توضیحات هر کالا شفاف می‌نویسیم چه چیزی را باید انتظار داشته باشید؛ مناسب بودن برای ماشین ظرفشویی، مایکروویو یا اجاق‌های القایی، ظرفیت واقعی و نوع جنس. ترجیح می‌دهیم پیش از خرید بدانید دقیقاً چه چیزی می‌گیرید.",
      "میراز هوم یک فروشگاه اینترنتی است، اما خودمان را فقط فروشنده نمی‌دانیم؛ همراه شما در چیدن آشپزخانه‌ای هستیم که هر بار واردش می‌شوید حس خوبی داشته باشید. سفارش‌ها با بسته‌بندی ایمن و ضربه‌گیر به سراسر ایران ارسال می‌شود و اگر برای انتخاب ست هماهنگ یا تکمیل آشپزخانه تردید داشتید، کارشناسان ما آماده‌ی مشاوره‌اند.",
    ],
    highlight:
      "آشپزخانه‌ی خوب با وسایل گران‌قیمت ساخته نمی‌شود؛ با وسایلی ساخته می‌شود که هر روز بی‌دغدغه در دست بگیرید. ما محصولات را با همین معیار انتخاب می‌کنیم: دوام، ایمنی و زیبایی در استفاده‌ی روزمره.",
    imageSrc: "/about/model-pink.jpg",
    imageAlt: "سرویس غذاخوری و ظروف آشپزخانه میراز هوم",
    fallbackSrc: "/contact/Group.svg",
  },
};

const { data } = await useAsyncData("about-page", async () => {
  return null;
});

const aboutData = computed(() => data.value ?? defaultAbout);

useSeoMeta({
  title: "درباره ما | میراز هوم - فروشگاه آنلاین لوازم آشپزخانه",
  description:
    "آشنایی با میراز هوم؛ از سال ۱۳۹۵ با انتخابی دقیق از لوازم آشپزخانه: سرویس غذاخوری، قابلمه و ماهیتابه، ابزار آشپزی، ظروف نگهداری و اکسسوری میز؛ با ارسال به سراسر ایران.",
  ogTitle: "درباره میراز هوم",
  ogDescription:
    "داستان میراز هوم؛ انتخاب لوازم آشپزخانه بر پایه‌ی دوام، ایمنی و زیبایی در استفاده‌ی روزمره.",
  ogImage: `${siteUrl}/about/Group.jpg`,
  ogUrl: `${siteUrl}/about-us`,
  ogType: "website",
  twitterCard: "summary_large_image",
  robots: "index, follow",
});

useHead({
  link: [{ rel: "canonical", href: `${siteUrl}/about-us` }],
  script: [
    {
      type: "application/ld+json",
      key: "about-jsonld",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        url: `${siteUrl}/about-us`,
        mainEntity: {
          "@type": "OnlineStore",
          name: "میراز هوم",
          alternateName: "Miraz Home",
          url: siteUrl,
          logo: `${siteUrl}/logo.png`,
          foundingDate: "2016", // سال ۱۳۹۵ شمسی ≈ ۲۰۱۶ میلادی
          description:
            "میراز هوم فروشگاه آنلاین لوازم آشپزخانه است؛ از سرویس غذاخوری و ظروف پذیرایی تا قابلمه و ماهیتابه، ابزار آشپزی، ظروف نگهداری مواد غذایی و اکسسوری چیدمان میز.",
          knowsAbout: [
            "لوازم آشپزخانه",
            "سرویس غذاخوری",
            "ظروف پذیرایی",
            "قابلمه و ماهیتابه",
            "ابزار آشپزی",
            "ظروف نگهداری مواد غذایی",
          ],
          areaServed: {
            "@type": "Country",
            name: "Iran",
          },
          // ⚠️ اگر آدرس/تلفن/شبکه‌های اجتماعی رسمی دارید اینجا اضافه کنید
          // telephone: "+98...",
          // address: { "@type": "PostalAddress", ... },
          // sameAs: ["https://instagram.com/..."],
        },
      }),
    },
  ],
});
</script>

<style scoped>
.jb-about-page {
  padding-bottom: 80px;
  background: var(--jb-bg);
  background-attachment: fixed;
  min-height: 100vh;
}
</style>
