<template>
<form class="search-form" @submit.prevent="handleSearch">

  <input
    v-model="query"
    type="search"
    placeholder="Search heritage sites..."
    aria-label="Search heritage sites"
  />

  <button type="submit">
    {{ query ? "Clear" : "Search" }}
  </button>

</form>
</template>

<script setup>
import { ref } from "vue"

const query = ref("")

const emit = defineEmits(["search"])

function handleSearch() {
if (query.value.trim()) {
  emit("search", query.value)
} else {
  emit("search", "")
}
}

function clearSearch() {
query.value = ""
emit("search", "")
}
</script>

<style scoped>
.search-form {
max-width: 650px;
margin: 0 auto 30px;

display: flex;
gap: 10px;
padding: 8px;

background: var(--color-text-white);
border: 1px solid var(--color-border);
border-radius: 12px;
box-shadow: 0 4px 15px var(--color-shadow);
}

.search-form input {
flex: 1;
border: none;
outline: none;
padding: 14px;
font-size: 16px;
color: var(--color-text);
background: transparent;
}

.search-form input::placeholder {
color: #9ca3af;
}

.search-form button {
border: none;
border-radius: 8px;
padding: 12px 20px;
background: var(--color-primary);
color: var(--color-text-white);
font-weight: 700;
cursor: pointer;
}

.search-form button:hover {
background: var(--color-primary-dark);
}

@media (max-width: 600px) {
.search-form {
  flex-direction: column;
}

.search-form button {
  width: 100%;
}
}