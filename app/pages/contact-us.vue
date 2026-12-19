<template>
  <main class="jb-contact-page">
    <div class="container mx-auto">
      <SharedBreadCrumb
        class="mb-8"
        :items="[{ label: 'تماس با ما', href: '/contact-us' }]"
      />

      <ContactHeroSection :contact-info="contactInfo" />

      <ContactFormSection
        class="mt-16"
        :model="form"
        :loading="loading"
        @submit="submitForm"
      />
    </div>
  </main>
</template>

<script setup>
import { reactive, ref, computed } from "vue";

const config = useRuntimeConfig();
const apiBase = (config.public.apiBase || config.public.baseURL || "").replace(
  /\/$/,
  "",
);

const siteUrl = "https://mirazhome.ir";
const contactPageUrl = `${siteUrl}/contact-us`;
const brandName = "میراز هوم";
const city = "گرگان";
const streetAddress = "پاساژ رسالت (دانژه)";

const contactInfo = {
  address: `${city}، ${streetAddress}`,
  mobile: "09117530960",
  phone: "",
  supportHours: "",
  storeHours: "",
  telegram: "",
  telegramId: "",
  instagram: "https://www.instagram.com/miraz.home/",
  instagramId: "miraz.home",
};

const internationalPhone = `+98${contactInfo.mobile.slice(1)}`;

const form = reactive({
  name: "",
  phone: "",
  message: "",
});

const loading = ref(false);

const toEnglishDigits = (value) => {
  const persianNums = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return value
    .toString()
    .split("")
    .map((char) => {
      const index = persianNums.indexOf(char);
      if (index > -1) return index.toString();
      return char;
    })
    .join("");
};

const resetForm = () => {
  form.name = "";
  form.phone = "";
  form.message = "";
};

const submitForm = async () => {
  const name = form.name.trim();
  const message = form.message.trim();
  const normalizedPhone = toEnglishDigits(form.phone).replace(/\D/g, "");

  if (!name) {
    alert("لطفاً نام و نام خانوادگی را وارد کنید.");
    return;
  }

  if (normalizedPhone.length !== 11) {
    alert("شماره موبایل باید دقیقاً ۱۱ رقم باشد.");
    return;
  }

  if (!message) {
    alert("متن پیام نمی‌تواند خالی باشد.");
    return;
  }

  loading.value = true;

  try {
    const fd = new FormData();
    fd.append("full_name", name);
    fd.append("subject", "پیام از فرم تماس میراز هوم");
    fd.append("mobile", normalizedPhone);
    fd.append("email", "");
    fd.append("body", message);

    await $fetch("/front/contact", {
      baseURL: apiBase,
      method: "POST",
      body: fd,
      headers: {
        Accept: "application/json",
      },
    });

    alert("پیام شما با موفقیت ارسال شد.");
    resetForm();
  } catch (error) {
    console.error(error);

    const status = error?.response?.status;
    const apiErrors = error?.response?._data;

    if (status === 422 && apiErrors?.errors) {
      const messages = Object.values(apiErrors.errors).flat().join("\n");
      alert(messages || apiErrors.message || "اعتبارسنجی با خطا مواجه شد.");
    } else {
      alert("ارسال پیام با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
    }
  } finally {
    loading.value = false;
  }
};
const contactTitle = `تماس با ${brandName} | آدرس و شمارهٔ تماس فروشگاه در گرگان`;
const contactDescription = `برای پرسش دربارهٔ ظروف آشپزخانه یا پیگیری سفارش، از فرم تماس با ${brandName} استفاده کنید یا با شمارهٔ ${contactInfo.mobile} تماس بگیرید. نشانی فروشگاه: ${contactInfo.address}.`;

useSeoMeta({
  title: contactTitle,
  description: contactDescription,
  ogTitle: `تماس با ${brandName}`,
  ogDescription:
    "نشانی فروشگاه میراز هوم در گرگان، شمارهٔ تماس، صفحهٔ اینستاگرام و فرم ارسال پیام.",
  ogSiteName: brandName,
  ogUrl: contactPageUrl,
  ogType: "website",
  ogLocale: "fa_IR",
  robots: "index, follow",
});

useHead({
  link: [{ rel: "canonical", href: contactPageUrl }],
  script: [
    {
      type: "application/ld+json",
      key: "contact-jsonld",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "@id": `${contactPageUrl}#webpage`,
        url: contactPageUrl,
        name: contactTitle,
        description: contactDescription,
        inLanguage: "fa-IR",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: {
          "@type": "Store",
          "@id": `${siteUrl}/#store`,
          name: brandName,
          url: siteUrl,
          telephone: internationalPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress,
            addressLocality: city,
            addressRegion: "گلستان",
            addressCountry: "IR",
          },
          sameAs: [contactInfo.instagram],
        },
      }),
    },
  ],
});
</script>

<style scoped>
.jb-contact-page {
  padding-bottom: 80px;
  background: var(--jb-bg);
  background-attachment: fixed;
  min-height: 100vh;
}
</style>
