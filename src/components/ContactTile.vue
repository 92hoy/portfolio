<script setup lang="ts">
import { profile } from '../data/profile'

function printPage() {
  window.print()
}
</script>

<template>
  <section class="tile contact">
    <h2>함께 일할 곳을 찾고 있습니다</h2>
    <div class="links">
      <button type="button" class="go" @click="printPage">PDF로 저장</button>
      <a v-if="profile.email" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
      <a :href="profile.github" target="_blank" rel="noopener">github.com/92hoy</a>
    </div>
  </section>
</template>

<style scoped>
.contact { background: #141a24; border-color: #141a24; color: #fff; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; }
.contact h2 { font-size: 22px; line-height: 1.3; }
.links { display: flex; flex-direction: column; gap: 8px; }
.links a { color: #fff; min-height: 44px; display: flex; align-items: center; }
.go { align-self: flex-start; min-height: 44px; padding: 0 14px; border-radius: 10px; border: 1px solid #5b6678; background: transparent; color: #fff; cursor: pointer; }
.go:hover { background: #2a3447; }
</style>
