<!-- pages/products/index.js -->
<template>
  <main class="container mx-auto md:pb-6" dir="rtl">
    <sharedBreadCrumb :items="[{ label: 'محصولات', href: '/products' }]" />

    <section class="flex flex-col lg:flex-row gap-6 mt-0 md:mt-4">
      <!-- سایدبار فیلتر -->
      <ProductsAside
        class="hidden lg:block"
        v-model:selectedCategories="filters.categories"
        v-model:selectedWeight="filters.weights"
        v-model:onlyAvailable="filters.inStock"
        v-model:priceRange="filters.priceRange"
        v-model:query="filters.search"
        @apply-filter="applyFilters"
      />

      <!-- نمایش محصولات -->
      <div class="flex-1">
        <ProductsSort class="hidden lg:block" v-model="sortBy" />
        <ProductsFilterMobile
          class="lg:hidden"
          v-model:selectedCategories="filters.categories"
          v-model:selectedWeight="filters.weights"
          v-model:onlyAvailable="filters.inStock"
          v-model:priceRange="filters.priceRange"
          v-model:query="filters.search"
          v-model:sortBy="sortBy"
          @apply-filter="applyFilters"
        />

        <div v-if="pending" class="text-center text-gray-500 mt-6">
          <SharedLoadingSpinner size="lg" />
        </div>

        <div v-else-if="error" class="text-center text-red-500 mt-6">
          خطا در دریافت محصولات
        </div>

        <div
          v-else-if="!products?.length"
          class="text-center text-gray-500 mt-6"
        >
          محصولی یافت نشد.
        </div>

        <div
          v-else
          id="productList"
          class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-md:gap-3 mt-6"
        >
          <SharedProductCard
            v-for="item in products"
            :key="item.id"
            :product="item"
          />
        </div>

        <ProductsPagination
          v-if="!pending && !error && products?.length"
          v-model="currentPage"
          :total-pages="totalPages"
          class="mt-6"
        />
      </div>
    </section>
    <section
      v-if="!pending && !error && products?.length"
      class="jb-products-seo-content mt-12 pt-8 border-t border-gray-300"
    >
      <h2 class="text-xl font-bold text-gray-800 mb-6">
        راهنمای خرید لوازم آشپزخانه از میراز هوم
      </h2>

      <div class="space-y-4 text-sm text-gray-600 leading-8 font-semibold">
        <p>
          در این صفحه مجموعه‌ای از کاربردی‌ترین لوازم آشپزخانه را برای شما گرد
          آورده‌ایم؛ از سرویس‌های غذاخوری و ظروف پذیرایی گرفته تا قابلمه و
          ماهیتابه، لوازم پخت‌وپز، ابزار آشپزی، ظروف نگهداری مواد غذایی و
          اکسسوری‌های چیدمان میز. هدف ما این است که هم برای آشپزخانه‌های کوچک
          آپارتمانی و هم برای آشپزخانه‌های بزرگ، گزینه‌ای متناسب با سلیقه، فضا و
          بودجه شما وجود داشته باشد.
        </p>
        <p>
          برای رسیدن سریع‌تر به محصول مورد نظر، از فیلترهای کنار صفحه استفاده
          کنید: دسته‌بندی (مثلاً «سرویس غذاخوری»، «قابلمه و ماهیتابه» یا «ظروف
          نگهداری»)، محدوده قیمت، جنس و ظرفیت، و گزینه «فقط کالاهای موجود». اگر
          میان چند مدل مشابه تردید دارید، پیشنهاد می‌کنیم ابتدا دسته‌بندی مرتبط
          را انتخاب کنید و سپس با مرتب‌سازی بر اساس قیمت یا جدیدترین، مقایسه را
          ساده‌تر کنید.
        </p>
        <p>
          در انتخاب محصولات میراز هوم به دو نکته توجه ویژه داشته‌ایم: جنس بدنه و
          پوشش سطح (مقاوم در برابر حرارت، خط‌وخش و شست‌وشو) و کاربردی بودن در
          استفاده روزمره؛ مثلاً مناسب بودن برای ماشین ظرفشویی، مایکروویو یا
          اجاق‌های القایی در توضیحات هر کالا مشخص شده است. اگر برای تکمیل
          آشپزخانه یا انتخاب ست هماهنگ به مشاوره نیاز دارید، از طریق صفحه
          <NuxtLink
            to="/contact-us"
            class="text-lime-600 underline decoration-dotted hover:text-lime-700"
            >تماس با ما
          </NuxtLink>
          با کارشناسان میراز هوم در ارتباط باشید.
        </p>
      </div>

      <!-- یک بخش سوالات متداول کوتاه (اختیاری اما عالی برای سئو) -->
      <div class="mt-8 pt-6 border-t border-gray-300">
        <h3 class="text-base font-bold text-gray-700 mb-4">سوالات پرتکرار</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p class="font-bold text-gray-800 mb-1">
              آیا امکان ارسال به سراسر کشور وجود دارد؟
            </p>
            <p class="text-gray-600 leading-7">
              بله، سفارش‌های میراز هوم با بسته‌بندی ایمن و ضدضربه به تمام نقاط
              ایران ارسال می‌شود.
            </p>
          </div>
          <div>
            <p class="font-bold text-gray-800 mb-1">
              ظروف قابل شست‌وشو در ماشین ظرفشویی هستند؟
            </p>
            <p class="text-gray-600 leading-7">
              در توضیحات هر محصول، مناسب بودن یا نبودن آن برای ماشین ظرفشویی و
              مایکروویو به‌صورت شفاف ذکر شده است.
            </p>
          </div>
          <div>
            <p class="font-bold text-gray-800 mb-1">
              اگر کالا در حین ارسال آسیب ببیند چه کنم؟
            </p>
            <p class="text-gray-600 leading-7">
              بسته‌بندی‌ها با ضربه‌گیر انجام می‌شود؛ در صورت مشاهده هرگونه آسیب،
              تا ۴۸ ساعت پس از تحویل از طریق پشتیبانی پیگیری کنید.
            </p>
          </div>
          <div>
            <p class="font-bold text-gray-800 mb-1">
              می‌توانم ست ظروف و اقلام هماهنگ انتخاب کنم؟
            </p>
            <p class="text-gray-600 leading-7">
              بله، در دسته‌بندی‌های مربوطه سرویس‌ها و ست‌های هماهنگ ارائه شده و
              برای چیدمان یکدست میز می‌توانید آن‌ها را با هم سفارش دهید.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useApi } from "@/composables/api/useApi";
import { usePageLoading } from "@/composables/usePageLoading";

const { getProducts, getBase } = useApi();
const { fetchWishlist } = useWishlist();
const { loadPageWithBase } = usePageLoading();
const route = useRoute();
const router = useRouter();

// state فیلترها
const filters = ref({
  search: route.query.search || "",
  categories: route.query.category_ids
    ? route.query.category_ids.split(",")
    : [],
  weights: [],
  inStock: route.query.in_stock === "1",
  priceRange: [
    route.query.min_price ? Number(route.query.min_price) : "",
    route.query.max_price ? Number(route.query.max_price) : "",
  ],
});

// state مرتب‌سازی
const sortBy = ref(route.query.sort_by || "newest");
const currentPage = ref(Number(route.query.page) || 1);

const apiParams = computed(() => ({
  search: filters.value.search || undefined,
  in_stock: filters.value.inStock ? 1 : undefined,
  min_price: filters.value.priceRange[0] || undefined,
  max_price: filters.value.priceRange[1] || undefined,
  category_ids: filters.value.categories
    ? filters.value.categories.join(",")
    : undefined,
  weight: filters.value.weights.length
    ? filters.value.weights.join(",")
    : undefined,
  sort_by: sortBy.value || undefined,
  page: currentPage.value || undefined,
}));

// بارگذاری همزمان base + products + wishlist
const pending = ref(true);
const error = ref(null);
const data = ref(null);

try {
  await loadPageWithBase(
    [
      async () => {
        const response = await getProducts(apiParams.value);
        data.value = response;
        return response;
      },
      async () => await fetchWishlist(),
    ],
    "در حال بارگذاری محصولات...",
    getBase,
  );
} catch (err) {
  error.value = err;
  console.error("خطا در بارگذاری محصولات:", err);
} finally {
  pending.value = false;
}

const products = computed(() => data.value?.data?.data || []);
const paginationData = computed(() => data.value?.data || {});
const totalPages = computed(() => paginationData.value.last_page || 1);

const refresh = async () => {
  pending.value = true;
  error.value = null;
  try {
    await loadPageWithBase(
      [
        async () => {
          const response = await getProducts(apiParams.value);
          data.value = response;
          return response;
        },
      ],
      "در حال بارگذاری مجدد...",
    );
  } catch (err) {
    error.value = err;
  } finally {
    pending.value = false;
  }
};

// تابع تغییر URL وقتی کاربر روی دکمه اعمال فیلتر کلیک می‌کند
async function applyFilters() {
  const query = {};

  if (apiParams.value.search) query.search = apiParams.value.search;
  if (apiParams.value.in_stock) query.in_stock = apiParams.value.in_stock;
  if (apiParams.value.min_price) query.min_price = apiParams.value.min_price;
  if (apiParams.value.max_price) query.max_price = apiParams.value.max_price;
  if (apiParams.value.category_ids)
    query.category_ids = apiParams.value.category_ids;
  if (filters.value.weights.length)
    query.weight = filters.value.weights.join(",");
  if (sortBy.value && sortBy.value !== "newest") query.sort_by = sortBy.value;

  // وقتی فیلتر اعمال میشه، صفحه به ۱ برگرده
  currentPage.value = 1;

  await router.push({ query });
}

// watch برای تغییرات sortBy
watch(sortBy, () => {
  applyFilters();
});

// watch برای تغییرات currentPage
watch(currentPage, async (newPage) => {
  const query = { ...route.query };
  if (newPage > 1) {
    query.page = newPage;
  } else {
    delete query.page;
  }
  await router.push({ query });
});

watch(
  () => route.query,
  (newQuery) => {
    // update filters from URL
    filters.value.search = newQuery.search || "";
    filters.value.inStock = newQuery.in_stock === "1";
    filters.value.categories = newQuery.category_id
      ? [Number(newQuery.category_id)]
      : [];
    filters.value.weights = newQuery.weight
      ? newQuery.weight.split(",").map(Number)
      : [];
    filters.value.priceRange = [
      newQuery.min_price ? Number(newQuery.min_price) : 0,
      newQuery.max_price ? Number(newQuery.max_price) : 2000000,
    ];
    sortBy.value = newQuery.sort_by || "newest";
    currentPage.value = Number(newQuery.page) || 1;
    refresh();
  },
);
const siteUrl = "https://mirazhome.ir";
const pageTitle = computed(() => {
  const base = "خرید لوازم آشپزخانه و ظروف | فروشگاه آنلاین میراز هوم";
  return currentPage.value > 1 ? `${base} - صفحه ${currentPage.value}` : base;
});

useSeoMeta({
  title: () => pageTitle.value,
  description:
    "خرید آنلاین لوازم آشپزخانه از میراز هوم؛ سرویس غذاخوری، قابلمه و ماهیتابه، ابزار آشپزی، ظروف نگهداری و اکسسوری میز. مشاهده و فیلتر محصولات بر اساس دسته‌بندی، قیمت و موجودی.",
  ogTitle: () => pageTitle.value,
  ogDescription:
    "مجموعه‌ای از کاربردی‌ترین لوازم آشپزخانه و ظروف پذیرایی میراز هوم با امکان فیلتر و جستجوی سریع.",
  ogUrl: () => {
    const base = `${siteUrl}/products`;
    return currentPage.value > 1 ? `${base}?page=${currentPage.value}` : base;
  },
  ogType: "website",
  twitterCard: "summary_large_image",
  robots: "index, follow",
});
useHead({
  link: [
    // کنونیکال خودارجاع برای هر صفحه
    {
      rel: "canonical",
      href: () => {
        const base = `${siteUrl}/products`;
        return currentPage.value > 1
          ? `${base}?page=${currentPage.value}`
          : base;
      },
    },
    // لینک به صفحه بعد (اگر وجود دارد)
    ...(currentPage.value < totalPages.value
      ? [
          {
            rel: "next",
            href: `${siteUrl}/products?page=${currentPage.value + 1}`,
          },
        ]
      : []),
    // لینک به صفحه قبل (اگر صفحه فعلی بزرگ‌تر از ۱ است)
    ...(currentPage.value > 1
      ? [
          {
            rel: "prev",
            href:
              currentPage.value === 2
                ? `${siteUrl}/products`
                : `${siteUrl}/products?page=${currentPage.value - 1}`,
          },
        ]
      : []),
  ],
  script: [
    // اسکیمای سوالات متداول برای گوگل (هم‌راستا با متن نمایش‌داده‌شده در صفحه)
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "آیا امکان ارسال به سراسر کشور وجود دارد؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "بله، سفارش‌های میراز هوم با بسته‌بندی ایمن و ضدضربه به تمام نقاط ایران ارسال می‌شود.",
            },
          },
          {
            "@type": "Question",
            name: "ظروف قابل شست‌وشو در ماشین ظرفشویی هستند؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "در توضیحات هر محصول، مناسب بودن یا نبودن آن برای ماشین ظرفشویی و مایکروویو به‌صورت شفاف ذکر شده است.",
            },
          },
          {
            "@type": "Question",
            name: "اگر کالا در حین ارسال آسیب ببیند چه کنم؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "بسته‌بندی‌ها با ضربه‌گیر انجام می‌شود؛ در صورت مشاهده هرگونه آسیب، تا ۴۸ ساعت پس از تحویل از طریق پشتیبانی پیگیری کنید.",
            },
          },
          {
            "@type": "Question",
            name: "می‌توانم ست ظروف و اقلام هماهنگ انتخاب کنم؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "بله، در دسته‌بندی‌های مربوطه سرویس‌ها و ست‌های هماهنگ ارائه شده و برای چیدمان یکدست میز می‌توانید آن‌ها را با هم سفارش دهید.",
            },
          },
        ],
      }),
    },
  ],
});
</script>
