<template>
  <div>
    <div v-if="sites.length > 0" class="heritage-grid">
      <HeritageCard
        v-for="site in sites"
        :key="site.name"
        :name="site.name"
        :description="site.description"
        :image="site.image"
      />
    </div>

    <div v-else class="no-results">
      <AppIcon icon="🔍" label="Search" />

      <h3>No heritage site found</h3>

      <p>Try searching for Alaminos, Bolinao, or Balungao.</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  sites: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
.heritage-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.no-results {
  max-width: 600px;
  margin: 30px auto;
  padding: 45px 25px;
  text-align: center;
  background: var(--color-text-white);
  border-radius: 14px;
  box-shadow: 0 5px 20px var(--color-shadow);
}

.no-results :deep(.app-icon) {
  margin-bottom: 15px;
}

.no-results h3 {
  color: var(--color-primary);
  margin: 15px 0 10px;
}

.no-results p {
  color: var(--color-text-light);
}

@media (max-width: 900px) {
  .heritage-grid {
    grid-template-columns: 1fr;
  }
}
</style>
