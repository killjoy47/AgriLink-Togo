<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: string | number
    type?: string
    placeholder?: string
    required?: boolean
    maxlength?: number
  }>(),
  {
    type: 'text',
    placeholder: '',
    required: false
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    class="ui-input"
    :type="type"
    :value="props.modelValue"
    :placeholder="placeholder"
    :required="required"
    :maxlength="maxlength"
    @input="onInput"
  />
</template>

<style scoped>
.ui-input {
  width: 100%;
  padding: 0.8rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
}

.ui-input:focus-visible {
  border-color: var(--primary);
}
</style>
