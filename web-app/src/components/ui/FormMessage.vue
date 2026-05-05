<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'error' | 'success' | 'info'
  }>(),
  {
    variant: 'info'
  }
)
</script>

<template>
  <p class="ui-message" :class="`ui-message--${variant}`">
    <slot />
  </p>
</template>

<style scoped>
.ui-message {
  font-size: 0.85rem;
  margin: 0.5rem 0 0.75rem;
}

.ui-message--error { color: #d64545; }
.ui-message--success { color: #2e7d32; }
.ui-message--info { color: var(--text-muted); }
</style>
