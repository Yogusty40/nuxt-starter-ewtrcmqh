<template>
  <a :href="href" class="navigation-item">
    {{ label }}
  </a>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  href: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.navigation-item {
  text-decoration: none;
  color: var(--color-text);
  font-weight: 600;
  transition: color 0.2s ease;
}

.navigation-item:hover {
  color: var(--color-primary);
}
</style>
