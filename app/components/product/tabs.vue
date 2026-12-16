<template>
  <section class="relative pt-10">
    <h2 class="jb-related-title">
      <span class="jb-related-title-dot"></span>
      {{ title }}
    </h2>
    <HomeSlidersHomeOfferSlider :products="similarProducts" />
  </section>
  <Section class="jb-tabs-section flex flex-col lg:flex-row gap-4 mt-8">
    <div class="w-full">
      <ProductTabsSectionTab
        :productId="props.productId"
        :specifications="props.specifications"
        :description="props.description"
      />
    </div>
  </Section>
</template>

<script setup>
import { onMounted, ref, computed } from "vue";
import { useApi } from "@/composables/api/useApi";

const props = defineProps({
  specifications: Array,
  description: { type: String, default: "" },
  products: { type: Array, default: () => [] },
  title: { type: String, default: "این کالاهارو باهم بخر" },
  productId: { type: [String, Number], required: true },
});

const { getSimilarProducts } = useApi();
const { data: similarData } = await useAsyncData(
  () => `similar-products-${props.productId}`,
  () => {
    if (!props.productId) return null;
    return getSimilarProducts(props.productId);
  },
  { watch: [() => props.productId] },
);

const similarProducts = computed(() => {
  return similarData.value?.data?.similar_products || [];
});
</script>

<style scoped>
.jb-related-title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--jb-text);
}

.jb-related-title-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--jb-pink-500), var(--jb-fuchsia));
  box-shadow: 0 0 0 4px rgba(138, 140, 141, 0.18);
}
</style>
