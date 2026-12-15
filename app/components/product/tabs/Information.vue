<template>
  <div class="jb-description-wrapper">
    <!-- خط تزئینی بالای متن -->
    <!-- <div class="jb-desc-top-line"></div> -->

    <!-- محتوای اصلی (از ادیتور) -->
    <div class="jb-description-content" v-html="props.description"></div>
  </div>
</template>

<script setup>
const props = defineProps({
  description: { type: String, default: "" },
});
</script>

<style scoped>
/* =========================================================
   توضیحات محصول - پالت میراز هوم (تایپوگرافی خوانا و مینیمال)
   ========================================================= */

.jb-description-wrapper {
  position: relative;
  padding: 8px 0;
}

/* خط تزئینی بالای متن */
/* .jb-desc-top-line {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
} */

/* .jb-desc-line {
  flex: 1;
  height: 1.5px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--jb-border),
    transparent
  );
  border-radius: 999px;
} */

/* .jb-desc-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--bg-secondary);
  color: var(--text-primery);
  box-shadow: 0 4px 14px
    color-mix(in srgb, var(--bg-secondary) 25%, transparent);
  border: 1.5px solid var(--jb-pink-50);
  flex-shrink: 0;
} */

/* =========================================================
   تایپوگرافی محتوای ادیتور
   ========================================================= */

.jb-description-content {
  font-size: 0.95rem;
  line-height: 2.15;
  color: var(--text);
  font-weight: 500;
  word-break: break-word;
}

/* ===== پاراگراف‌ها ===== */
.jb-description-content :deep(p) {
  margin-bottom: 18px;
  text-align: justify;
}

.jb-description-content :deep(p:last-child) {
  margin-bottom: 0;
}

/* اولین پاراگراف پررنگ‌تر */
.jb-description-content :deep(p:first-of-type) {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-strong);
  line-height: 2.2;
}

/* ===== تیترها ===== */
.jb-description-content :deep(h1),
.jb-description-content :deep(h2),
.jb-description-content :deep(h3),
.jb-description-content :deep(h4),
.jb-description-content :deep(h5),
.jb-description-content :deep(h6) {
  position: relative;
  color: var(--text-strong);
  font-weight: 600;
  line-height: 1.6;
  margin-top: 30px;
  margin-bottom: 14px;
  padding-right: 16px;
  padding-bottom: 8px;
  letter-spacing: -0.2px;
}

.jb-description-content :deep(h1:first-child),
.jb-description-content :deep(h2:first-child),
.jb-description-content :deep(h3:first-child) {
  margin-top: 0;
}

/* خط عمودی کنار تیترها */
.jb-description-content :deep(h1::before),
.jb-description-content :deep(h2::before),
.jb-description-content :deep(h3::before),
.jb-description-content :deep(h4::before),
.jb-description-content :deep(h5::before),
.jb-description-content :deep(h6::before) {
  content: "";
  position: absolute;
  right: 0;
  top: 0.2em;
  bottom: 0.4em;
  width: 4px;
  border-radius: 4px;
  background: var(--bg-secondary);
  box-shadow: 0 2px 6px color-mix(in srgb, var(--bg-secondary) 25%, transparent);
}

/* خط تزئینی زیر تیتر */
/* .jb-description-content :deep(h1::after),
.jb-description-content :deep(h2::after),
.jb-description-content :deep(h3::after) {
  content: "";
  position: absolute;
  bottom: 0;
  right: 16px;
  left: 0;
  height: 1.5px;
  background: linear-gradient(90deg, var(--jb-border), transparent);
  border-radius: 999px;
} */

.jb-description-content :deep(h1) {
  font-size: 1.45rem;
}
.jb-description-content :deep(h2) {
  font-size: 1.25rem;
}
.jb-description-content :deep(h3) {
  font-size: 1.12rem;
}
.jb-description-content :deep(h4),
.jb-description-content :deep(h5),
.jb-description-content :deep(h6) {
  font-size: 0.98rem;
}

/* ===== لیست‌ها ===== */
.jb-description-content :deep(ul),
.jb-description-content :deep(ol) {
  margin: 16px 0 20px;
  padding-right: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.jb-description-content :deep(ul li),
.jb-description-content :deep(ol li) {
  position: relative;
  line-height: 2;
  padding-right: 8px;
}

/* بولت سفارشی برای ul */
.jb-description-content :deep(ul) {
  list-style: none;
  padding-right: 6px;
}

.jb-description-content :deep(ul li) {
  padding-right: 24px;
}

.jb-description-content :deep(ul li::before) {
  content: "";
  position: absolute;
  right: 4px;
  top: 0.85em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--bg-secondary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--bg-secondary) 15%, transparent);
}

/* شماره‌ها برای ol */
.jb-description-content :deep(ol) {
  counter-reset: jb-counter;
  list-style: none;
  padding-right: 6px;
}

.jb-description-content :deep(ol li) {
  counter-increment: jb-counter;
  padding-right: 38px;
}

.jb-description-content :deep(ol li::before) {
  content: counter(jb-counter);
  position: absolute;
  right: 0;
  top: 0.4em;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  background: var(--bg-secondary);
  color: var(--text-primery);
  font-size: 0.72rem;
  font-weight: 600;
  box-shadow: 0 3px 8px color-mix(in srgb, var(--bg-secondary) 25%, transparent);
  line-height: 1;
}

/* لیست تو در تو */
.jb-description-content :deep(li > ul),
.jb-description-content :deep(li > ol) {
  margin-top: 10px;
  margin-bottom: 4px;
}

/* ===== بولد و ایتالیک ===== */
.jb-description-content :deep(strong),
.jb-description-content :deep(b) {
  color: var(--text-strong);
  font-weight: 600;
}

.jb-description-content :deep(em),
.jb-description-content :deep(i) {
  color: var(--bg-secondary);
  font-style: italic;
}

/* ===== لینک‌ها ===== */
.jb-description-content :deep(a) {
  color: var(--text-strong);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1.5px dashed var(--bg-secondary);
  transition: all 0.2s ease;
}

.jb-description-content :deep(a:hover) {
  color: var(--bg-secondary-fade);
  background-color: var(--jb-pink-100);
  border-bottom-color: var(--bg-secondary-fade);
}

/* ===== نقل‌قول ===== */
.jb-description-content :deep(blockquote) {
  position: relative;
  margin: 22px 0;
  padding: 16px 20px;
  background: var(--jb-pink-50);
  border-right: 4px solid var(--bg-secondary);
  border-radius: 8px;
  color: var(--text-strong);
  font-weight: 700;
  font-style: italic;
  line-height: 2;
  box-shadow: 0 4px 16px
    color-mix(in srgb, var(--bg-secondary) 06%, transparent);
}

.jb-description-content :deep(blockquote::before) {
  content: "❞";
  position: absolute;
  top: -10px;
  right: 14px;
  font-size: 1.8rem;
  color: var(--bg-secondary);
  line-height: 1;
  background: var(--jb-pink-50);
  padding: 0 6px;
  border-radius: 4px;
}

.jb-description-content :deep(blockquote p:last-child) {
  margin-bottom: 0;
}

/* ===== کد ===== */
.jb-description-content :deep(code) {
  background: var(--jb-pink-50);
  color: var(--text-strong);
  padding: 2px 8px;
  border-radius: 5px;
  font-family: "Vazirmatn", monospace;
  font-size: 0.85em;
  font-weight: 700;
  border: 1px solid var(--jb-border);
}

.jb-description-content :deep(pre) {
  margin: 20px 0;
  padding: 14px 16px;
  background: var(--bg-secondary);
  color: var(--text-primery);
  border-radius: 8px;
  overflow-x: auto;
  font-size: 0.85rem;
  line-height: 1.9;
  border: 1.5px solid var(--bg-secondary-fade);
  box-shadow: 0 6px 18px
    color-mix(in srgb, var(--bg-secondary) 15%, transparent);
}

.jb-description-content :deep(pre code) {
  background: transparent;
  color: inherit;
  padding: 0;
  border: none;
}

/* ===== تصاویر ===== */
.jb-description-content :deep(img) {
  display: block;
  max-width: 100%;
  height: auto;
  margin: 20px auto;
  border-radius: 10px;
  border: 2px solid var(--jb-pink-50);
  box-shadow: 0 8px 24px
    color-mix(in srgb, var(--bg-secondary) 12%, transparent);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.jb-description-content :deep(img:hover) {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px
    color-mix(in srgb, var(--bg-secondary) 18%, transparent);
}

/* ===== جدول ===== */
.jb-description-content :deep(table) {
  width: 100%;
  margin: 20px 0;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1.5px solid var(--jb-border);
  box-shadow: 0 4px 16px
    color-mix(in srgb, var(--bg-secondary) 06%, transparent);
}

.jb-description-content :deep(thead) {
  background: var(--bg-secondary);
  color: var(--text-primery);
}

.jb-description-content :deep(th) {
  padding: 12px 14px;
  font-size: 0.85rem;
  font-weight: 600;
  text-align: right;
}

.jb-description-content :deep(td) {
  padding: 11px 14px;
  font-size: 0.85rem;
  border-top: 1.5px dashed var(--jb-border);
  background: var(--jb-pink-50);
  color: var(--text);
  font-weight: 600;
}

.jb-description-content :deep(tbody tr:hover td) {
  background: var(--jb-pink-100);
}

.jb-description-content :deep(tbody tr:nth-child(even):not(:hover) td) {
  background: color-mix(in srgb, var(--jb-pink-100) 38%, var(--jb-pink-50));
}

/* متن تو‌در‌تو در بخش‌های تیره، رنگ روشن خودش را حفظ می‌کند. */
.jb-description-content :deep(thead :is(p, strong, b, em, i, a)),
.jb-description-content :deep(pre :is(strong, b, em, i, a)) {
  color: inherit;
}

.jb-description-content :deep(thead a),
.jb-description-content :deep(pre a) {
  border-bottom-color: currentColor;
}

.jb-description-content :deep(thead a:hover),
.jb-description-content :deep(pre a:hover) {
  background-color: var(--bg-secondary-fade);
}

/* ===== خط افقی ===== */
.jb-description-content :deep(hr) {
  margin: 26px 0;
  border: none;
  height: 1.5px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--jb-border),
    transparent
  );
  border-radius: 999px;
}

/* ===== ویدیو/iframe ===== */
.jb-description-content :deep(iframe),
.jb-description-content :deep(video) {
  width: 100%;
  max-width: 100%;
  margin: 20px 0;
  border-radius: 10px;
  border: 2px solid var(--jb-pink-50);
  box-shadow: 0 8px 24px
    color-mix(in srgb, var(--bg-secondary) 12%, transparent);
}

/* ===== واکنش‌گرا ===== */
@media (max-width: 768px) {
  .jb-description-content {
    font-size: 0.88rem;
    line-height: 2.05;
  }

  .jb-description-content :deep(h1) {
    font-size: 1.25rem;
  }
  .jb-description-content :deep(h2) {
    font-size: 1.1rem;
  }
  .jb-description-content :deep(h3) {
    font-size: 1rem;
  }

  .jb-description-content :deep(p:first-of-type) {
    font-size: 0.92rem;
  }

  .jb-desc-top-line {
    margin-bottom: 18px;
  }

  /* .jb-desc-icon {
    width: 32px;
    height: 32px;
    border-radius: 7px;
  } */

  .jb-description-content :deep(img) {
    border-radius: 8px;
    margin: 16px auto;
  }
}
</style>
