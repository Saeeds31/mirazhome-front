<template>
  <div class="jb-title-section">
    <!-- تیتر -->
    <h2 class="jb-title">
      <span class="jb-title-black">{{ titleBlack }}</span>
      <span class="jb-title-strong">{{ titleStrong }}</span>
    </h2>

    <!-- توضیحات -->
    <p v-if="description" class="jb-title-desc">{{ description }}</p>
  </div>
</template>

<script>
export default {
  name: "HomeTitleSection",
  props: {
    titleBlack: { type: String, required: true },
    titleStrong: { type: String, required: true },
    description: { type: String, default: "" },
  },
};
</script>

<style scoped>
/* ===== کانتینر ===== */
.jb-title-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
  padding: 4px 0;
}

/* ===== تیتر ===== */
.jb-title {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 600;
  line-height: 1.6;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 7px;
  letter-spacing: -0.01em;
}

/* کلمه معمولی */
.jb-title-black {
  color: var(--jb-text, #1c1c1a);
  font-weight: 500;
}

/* کلمه تأکیدی: همان رنگ، فقط وزن بیشتر */
.jb-title-strong {
  color: var(--jb-text, #1c1c1a);
  font-weight: 700;
}

/* ===== توضیحات ===== */
.jb-title-desc {
  margin: 0;
  color: var(--jb-text-muted, #8d8d87);
  font-size: 0.85rem;
  font-weight: 400;
  line-height: 1.9;
  max-width: 480px;
  padding: 0 12px;
}

/* ===== ریسپانسیو ===== */
@media (min-width: 768px) {
  .jb-title-section {
    gap: 10px;
  }
  .jb-title {
    font-size: 1.6rem;
    gap: 9px;
  }
  .jb-title-desc {
    font-size: 0.9rem;
  }
}

@media (min-width: 1024px) {
  .jb-title {
    font-size: 1.9rem;
  }
  .jb-title-desc {
    font-size: 1.2rem;
  }
}
</style>
