<script setup lang="ts">
const props = defineProps<{
  modelValue: string | number
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const onChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <select class="ui-select" :value="props.modelValue" @change="onChange">
    <slot />
  </select>
</template>

<style scoped>
.ui-select {
  width: 100%;
  padding: 0.8rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-family: var(--font-body);
}

.ui-select:focus-visible {
  border-color: var(--primary);
}
</style>
