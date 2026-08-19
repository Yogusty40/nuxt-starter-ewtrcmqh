<template>
  <img :src="src" :alt="alt" class="app-image" loading="lazy" />
</template>

<script setup>
defineProps({
  src: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    default: '',
  },
});
</script>

<style scoped>
.app-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
}
</style>
