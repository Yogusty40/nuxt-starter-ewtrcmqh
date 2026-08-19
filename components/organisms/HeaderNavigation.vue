<template>
  <header class="header">
    <div class="container">
      <div class="brand">
        <h1>Pangasinan Heritage</h1>
      </div>

      <nav>
        <NavigationItem label="Home" href="#home" />

        <NavigationItem label="Heritage Sites" href="#heritage" />

        <NavigationItem label="About" href="#about" />
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-text-white);
  box-shadow: 0 2px 10px var(--color-shadow);
}

.container {
  width: 90%;
  max-width: 1150px;
  min-height: 70px;
  margin: auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand h1 {
  color: var(--color-primary);
  font-size: 22px;
}

nav {
  display: flex;
  gap: 28px;
}

@media (max-width: 600px) {
  .container {
    flex-direction: column;
    gap: 15px;
    padding: 18px 0;
  }

  nav {
    gap: 15px;
    font-size: 14px;
  }
}
</style>
