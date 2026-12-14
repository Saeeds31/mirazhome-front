<template>
  <teleport to="body">
    <transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="show"
        class="loading-overlay"
        :class="{ 'full-screen': fullScreen }"
      >
        <div class="loading-content">
          <SharedLoadingSpinner :size="size" :color="color" />
          <p v-if="message" class="loading-message">{{ message }}</p>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  message: {
    type: String,
    default: "",
  },
  fullScreen: {
    type: Boolean,
    default: true,
  },
  size: {
    type: String,
    default: "lg",
  },
  color: {
    type: String,
    default: "#4F46E5",
  },
});
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(58, 58, 56, 0.42);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  backdrop-filter: blur(4px);
}

.loading-overlay.full-screen {
  width: 100vw;
  height: 100vh;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 28px;
  background-color: #ffffff;
  border: 1px solid #e8e2d4;
  border-radius: 8px;
  box-shadow: 0 12px 30px rgba(58, 58, 56, 0.16);
}

.loading-message {
  font-size: 16px;
  color: #3a3a38;
  margin: 0;
  text-align: center;
  font-weight: 500;
}
</style>
