<template>
  <article class="heritage-card">
    <AppImage :src="image" :alt="name" />

    <div class="content">
      <AppTypography tag="h3" variant="heading">
        {{ name }}
      </AppTypography>

      <AppTypography variant="body">
        {{ description }}
      </AppTypography>

      <AppButton @click="handleLearnMore"> Learn More </AppButton>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
});

function handleLearnMore() {
  alert(`You selected ${props.name}. More information coming soon!`);
}
</script>

<style scoped>
.heritage-card {
  background: var(--color-text-white);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 5px 20px var(--color-shadow);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.heritage-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
}

.content {
  padding: 25px;
}

.content :deep(h3) {
  color: var(--color-primary);
  margin-bottom: 12px;
}

.content :deep(p) {
  margin-bottom: 20px;
}
</style>
