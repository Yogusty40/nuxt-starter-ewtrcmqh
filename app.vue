<template>
  <div class="site">
    <!-- Navigation -->
    <header class="navbar">
      <div class="container nav-content">
        <h1 class="logo">Pangasinan Heritage</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#heritage">Heritage Sites</a>
          <a href="#about">About</a>
        </nav>
      </div>
    </header>

    <!-- Hero -->
    <section id="home" class="hero">
      <div class="hero-content">
        <p class="subtitle">THE PANGASINAN HERITAGE DIGITAL SHOWCASE</p>

        <h2>Discover the Heritage of Pangasinan</h2>

        <p class="hero-text">
          Explore cultural landmarks, historical attractions, and natural
          treasures of Pangasinan through a fast and accessible digital
          experience.
        </p>

        <a href="#heritage" class="button"> Explore Heritage Sites </a>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <div class="container feature-grid">
        <div class="feature-card">
          <div class="icon">⚡</div>
          <h3>Lightning Fast</h3>
          <p>Optimized for users with limited 3G and 4G mobile data.</p>
        </div>

        <div class="feature-card">
          <div class="icon">📱</div>
          <h3>Mobile-First</h3>
          <p>
            Designed primarily for mobile users and responsive on all devices.
          </p>
        </div>

        <div class="feature-card">
          <div class="icon">♿</div>
          <h3>Accessible</h3>
          <p>Designed with accessibility and inclusivity in mind.</p>
        </div>

        <div class="feature-card">
          <div class="icon">🔧</div>
          <h3>Maintainable</h3>
          <p>Structured so content and components can easily be updated.</p>
        </div>
      </div>
    </section>

    <!-- Heritage Sites -->
    <section id="heritage" class="heritage">
      <div class="container">
        <div class="section-title">
          <p>EXPLORE PANGASINAN</p>

          <h2>Featured Heritage Sites</h2>

          <span>
            Discover some of the province's most notable destinations.
          </span>
        </div>

        <!-- MOLECULE: SEARCH FORM -->
        <div class="search-form">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search heritage sites..."
            aria-label="Search heritage sites"
          />

          <button type="button" class="search-button" @click="clearSearch">
            {{ searchQuery ? 'Clear' : 'Search' }}
          </button>
        </div>

        <!-- Search Result Message -->
        <p v-if="searchQuery" class="search-result">
          Showing results for:
          <strong>{{ searchQuery }}</strong>
        </p>

        <!-- Heritage Grid -->
        <div v-if="filteredHeritageSites.length > 0" class="site-grid">
          <article
            v-for="site in filteredHeritageSites"
            :key="site.name"
            class="site-card"
          >
            <img :src="site.image" :alt="site.name" />

            <div class="site-content">
              <h3>{{ site.name }}</h3>

              <p>
                {{ site.description }}
              </p>

              <button @click="showDetails(site.name)">Learn More</button>
            </div>
          </article>
        </div>

        <!-- No Search Result -->
        <div v-else class="no-results">
          <div class="no-results-icon">🔍</div>

          <h3>No heritage site found</h3>

          <p>Try searching for Alaminos, Bolinao, or Balungao.</p>

          <button @click="clearSearch">Show All Sites</button>
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="about">
      <div class="container about-content">
        <p class="about-label">ABOUT THE PROJECT</p>

        <h2>Preserving Pangasinan's Heritage Through Technology</h2>

        <p>
          The Pangasinan Heritage Digital Showcase is a digital tourism
          initiative designed to promote cultural awareness and tourism. The
          website presents important heritage sites in a simple, accessible, and
          mobile-friendly platform.
        </p>

        <p>
          It focuses on fast performance, responsive design, accessibility, and
          maintainability.
        </p>
      </div>
    </section>

    <!-- Footer -->
    <footer>
      <p>© 2026 Pangasinan Heritage Digital Showcase</p>

      <p>Built with Vue and Nuxt 3</p>
    </footer>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';

/* =========================
 HERITAGE DATA
========================= */

const heritageSites = [
  {
    name: 'Alaminos',
    description:
      'Explore the famous Hundred Islands and experience the natural and cultural beauty of Alaminos.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Bolinao Lighthouse',
    description:
      'Visit the historic lighthouse and enjoy scenic views of the coastline and surrounding areas.',
    image:
      'https://images.unsplash.com/photo-1498307833015-e7b400441eb8?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Balungao Hot Spring',
    description:
      'Relax and enjoy the natural hot springs while discovering the beauty of Balungao.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
  },
];

/* =========================
 MOLECULE: SEARCH FORM
========================= */

const searchQuery = ref('');

const filteredHeritageSites = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  if (!query) {
    return heritageSites;
  }

  return heritageSites.filter((site) => {
    return (
      site.name.toLowerCase().includes(query) ||
      site.description.toLowerCase().includes(query)
    );
  });
});

function clearSearch() {
  searchQuery.value = '';
}

/* =========================
 LEARN MORE BUTTON
========================= */

function showDetails(siteName) {
  alert(`You selected ${siteName}. More information coming soon!`);
}
</script>

<style>
/* =====================================================
 ATOM: COLOR TOKENS
===================================================== */

:root {
  --color-primary: #0866c6;
  --color-primary-dark: #07539f;
  --color-secondary: #0096be;

  --color-text: #1f2937;
  --color-text-light: #6b7280;
  --color-text-white: #ffffff;

  --color-background: #f8fafc;
  --color-background-blue: #eef6ff;
  --color-background-dark: #111827;

  --color-border: #d1d5db;

  --color-shadow: rgba(0, 0, 0, 0.08);
}

/* =====================================================
 GLOBAL
===================================================== */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  color: var(--color-text);
  background: var(--color-background);
}

.site {
  min-height: 100vh;
}

.container {
  width: 90%;
  max-width: 1150px;
  margin: auto;
}

/* =====================================================
 NAVIGATION
===================================================== */

.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-text-white);
  box-shadow: 0 2px 10px var(--color-shadow);
}

.nav-content {
  min-height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  color: var(--color-primary);
  font-size: 22px;
  font-weight: 700;
}

nav {
  display: flex;
  gap: 28px;
}

nav a {
  text-decoration: none;
  color: #374151;
  font-weight: 600;
  transition: color 0.2s ease;
}

nav a:hover {
  color: var(--color-primary);
}

/* =====================================================
 HERO
===================================================== */

.hero {
  min-height: 600px;
  display: flex;
  align-items: center;
  text-align: center;
  color: var(--color-text-white);

  background: linear-gradient(rgba(0, 80, 170, 0.75), rgba(0, 150, 190, 0.72)),
    url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')
      center/cover;
}

.hero-content {
  width: 90%;
  max-width: 850px;
  margin: auto;
}

.subtitle {
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 1.5px;
  margin-bottom: 18px;
}

.hero h2 {
  font-size: clamp(40px, 7vw, 72px);
  line-height: 1.1;
  margin-bottom: 25px;
}

.hero-text {
  max-width: 700px;
  margin: auto;
  font-size: 18px;
  line-height: 1.7;
}

.button {
  display: inline-block;
  margin-top: 30px;
  padding: 14px 25px;
  border-radius: 8px;
  background: var(--color-text-white);
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 700;
  transition: transform 0.2s ease;
}

.button:hover {
  transform: translateY(-2px);
}

/* =====================================================
 FEATURES
===================================================== */

.features {
  padding: 65px 0;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.feature-card {
  background: var(--color-text-white);
  padding: 30px 22px;
  text-align: center;
  border-radius: 12px;
  box-shadow: 0 4px 18px var(--color-shadow);
}

.icon {
  font-size: 35px;
  margin-bottom: 15px;
}

.feature-card h3 {
  color: var(--color-primary);
  margin-bottom: 10px;
}

.feature-card p {
  color: var(--color-text-light);
  line-height: 1.6;
  font-size: 14px;
}

/* =====================================================
 HERITAGE
===================================================== */

.heritage {
  padding: 80px 0;
  background: var(--color-background-blue);
}

.section-title {
  text-align: center;
  margin-bottom: 30px;
}

.section-title p,
.about-label {
  color: var(--color-primary);
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 1px;
}

.section-title h2 {
  font-size: 38px;
  margin: 10px 0;
}

.section-title span {
  color: var(--color-text-light);
}

/* =====================================================
 MOLECULE: SEARCH FORM
===================================================== */

.search-form {
  max-width: 650px;
  margin: 0 auto 25px;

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

.search-button {
  border: none;
  border-radius: 8px;

  padding: 12px 20px;

  background: var(--color-primary);
  color: var(--color-text-white);

  font-weight: bold;
  cursor: pointer;

  transition: background 0.2s ease;
}

.search-button:hover {
  background: var(--color-primary-dark);
}

.search-result {
  text-align: center;
  margin-bottom: 25px;
  color: var(--color-text-light);
}

/* =====================================================
 HERITAGE GRID
===================================================== */

.site-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.site-card {
  background: var(--color-text-white);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 5px 20px var(--color-shadow);

  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.site-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
}

.site-card img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
}

.site-content {
  padding: 25px;
}

.site-content h3 {
  color: var(--color-primary);
  font-size: 22px;
  margin-bottom: 12px;
}

.site-content p {
  color: var(--color-text-light);
  line-height: 1.7;
  margin-bottom: 20px;
}

.site-content button {
  border: none;
  border-radius: 7px;

  padding: 11px 18px;

  background: var(--color-primary);
  color: var(--color-text-white);

  font-weight: bold;
  cursor: pointer;
}

.site-content button:hover {
  background: var(--color-primary-dark);
}

/* =====================================================
 NO RESULTS
===================================================== */

.no-results {
  max-width: 600px;
  margin: 30px auto 0;

  text-align: center;

  background: var(--color-text-white);
  padding: 45px 25px;

  border-radius: 14px;
  box-shadow: 0 5px 20px var(--color-shadow);
}

.no-results-icon {
  font-size: 45px;
  margin-bottom: 15px;
}

.no-results h3 {
  color: var(--color-primary);
  margin-bottom: 10px;
}

.no-results p {
  color: var(--color-text-light);
  margin-bottom: 20px;
}

.no-results button {
  border: none;
  border-radius: 7px;
  padding: 11px 18px;

  background: var(--color-primary);
  color: var(--color-text-white);

  font-weight: bold;
  cursor: pointer;
}

.no-results button:hover {
  background: var(--color-primary-dark);
}

/* =====================================================
 ABOUT
===================================================== */

.about {
  padding: 85px 0;
  background: var(--color-text-white);
}

.about-content {
  max-width: 850px;
  text-align: center;
}

.about h2 {
  font-size: 38px;
  margin: 12px 0 25px;
}

.about p:not(.about-label) {
  color: var(--color-text-light);
  line-height: 1.8;
  margin-bottom: 15px;
}

/* =====================================================
 FOOTER
===================================================== */

footer {
  padding: 30px;
  text-align: center;

  color: #d1d5db;
  background: var(--color-background-dark);

  font-size: 14px;
}

footer p + p {
  margin-top: 8px;
}

/* =====================================================
 RESPONSIVE DESIGN
===================================================== */

@media (max-width: 900px) {
  .feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .site-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .nav-content {
    flex-direction: column;
    gap: 15px;
    padding: 18px 0;
  }

  nav {
    gap: 15px;
    font-size: 14px;
  }

  .hero {
    min-height: 520px;
  }

  .hero h2 {
    font-size: 42px;
  }

  .hero-text {
    font-size: 16px;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .section-title h2,
  .about h2 {
    font-size: 30px;
  }

  /* Search form becomes vertical on small screens */

  .search-form {
    flex-direction: column;
  }

  .search-button {
    width: 100%;
  }
}
</style>
