<template>
  <component :is="tag" :class="variant">
    <slot />
  </component>
</template>

<script setup>
defineProps({
  tag: {
    type: String,
    default: 'p',
  },
  variant: {
    type: String,
    default: 'body',
  },
});
</script>

<style scoped>
.title {
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 700;
  line-height: 1.2;
}

.heading {
  font-size: 30px;
  font-weight: 700;
}

.subtitle {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.body {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-light);
}

.small {
  font-size: 14px;
  color: var(--color-text-light);
}
</style>
