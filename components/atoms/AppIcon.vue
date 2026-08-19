<template>
  <span class="app-icon" :aria-label="label" role="img">
    {{ icon }}
  </span>
</template>

<script setup>
defineProps({
  icon: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.app-icon {
  display: inline-block;
  font-size: 32px;
  line-height: 1;
}
</style>
