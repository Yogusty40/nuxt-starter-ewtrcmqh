<template>
  <button class="app-button" type="button" @click="$emit('click')">
    <slot />
  </button>
</template>

<script setup>
defineEmits(['click']);
</script>

<style scoped>
.app-button {
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  background: var(--color-primary);
  color: var(--color-text-white);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s ease;
}

.app-button:hover {
  background: var(--color-primary-dark);
  transform: translateY(-2px);
}
</style>
