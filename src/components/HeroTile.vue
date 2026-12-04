<script setup lang="ts">
import { profile } from '../data/profile'
</script>

<template>
  <section class="tile hero">
    <div>
      <h1>{{ profile.name }}</h1>
      <p class="role">{{ profile.title }}</p>
    </div>
    <p class="intro">{{ profile.intro }}</p>
  </section>
</template>

<style scoped>
.hero { display: flex; flex-direction: column; justify-content: space-between; gap: 48px; padding: 40px; }
h1 { margin: 0; font-size: 84px; line-height: 1.05; font-weight: 700; letter-spacing: -0.03em; }
.role { margin: 12px 0 0; font-size: 22px; color: var(--ink2); }
.intro { margin: 0; max-width: 30em; font-size: 17px; }
@media (max-width: 860px) {
  .hero { padding: 28px; gap: 32px; }
  h1 { font-size: 52px; }
}
</style>
