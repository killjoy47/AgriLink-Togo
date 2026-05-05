<script setup lang="ts">
type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    block?: boolean
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    block: false,
    type: 'button',
    disabled: false
  }
)
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="ui-btn"
    :class="[`ui-btn--${variant}`, `ui-btn--${size}`, { 'ui-btn--block': block }]"
  >
    <slot />
  </button>
</template>

<style scoped>
.ui-btn {
  border-radius: var(--radius-sm);
  font-weight: 600;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.ui-btn--sm { padding: 0.5rem 0.85rem; font-size: 0.85rem; }
.ui-btn--md { padding: 0.75rem 1rem; font-size: 0.95rem; }
.ui-btn--lg { padding: 0.95rem 1.15rem; font-size: 1rem; }

.ui-btn--block { width: 100%; }

.ui-btn--primary {
  background: var(--cta);
  color: #fff;
}

.ui-btn--primary:hover:not(:disabled) {
  background: var(--cta-hover);
  transform: translateY(-1px);
}

.ui-btn--secondary {
  background: rgba(45, 90, 39, 0.04);
  color: var(--primary);
  border-color: var(--border);
}

.ui-btn--secondary:hover:not(:disabled) {
  background: rgba(45, 90, 39, 0.08);
}

.ui-btn--ghost {
  background: transparent;
  color: var(--primary);
  border-color: var(--border);
}

.ui-btn--ghost:hover:not(:disabled) {
  background: rgba(45, 90, 39, 0.08);
}

.ui-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
