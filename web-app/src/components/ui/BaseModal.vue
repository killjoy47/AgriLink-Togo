<script setup lang="ts">
import BaseCard from './BaseCard.vue'

defineEmits<{
  (e: 'close'): void
}>()

withDefaults(
  defineProps<{
    maxWidth?: string
  }>(),
  {
    maxWidth: '520px'
  }
)
</script>

<template>
  <div class="ui-modal-overlay" @click.self="$emit('close')">
    <BaseCard class="ui-modal-content" :style="{ maxWidth }">
      <slot />
    </BaseCard>
  </div>
</template>

<style scoped>
.ui-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(45, 90, 39, 0.35);
  backdrop-filter: blur(6px);
}

.ui-modal-content {
  width: 100%;
}
</style>
