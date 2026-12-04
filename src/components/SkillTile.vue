<script setup lang="ts">
import { skillGroups } from '../data/profile'
import { useSkillFilter } from '../state/skillFilter'

const { selected, toggle } = useSkillFilter()
</script>

<template>
  <section class="tile">
    <h2>기술</h2>
    <p class="note muted">기술을 누르면 위 경력에서 해당 기술을 쓴 곳만 선명해집니다.</p>
    <div v-for="g in skillGroups" :key="g.group" class="group">
      <span class="label muted">{{ g.group }}</span>
      <span class="chips">
        <button
          v-for="s in g.items"
          :key="s"
          type="button"
          class="btn"
          :aria-pressed="selected === s"
          @click="toggle(s)"
        >{{ s }}</button>
      </span>
    </div>
  </section>
</template>

<style scoped>
.note { margin: 4px 0 8px; font-size: 14px; }
.group { display: grid; grid-template-columns: 110px 1fr; gap: 12px; padding: 10px 0; border-top: 1px solid var(--line); }
.label { padding-top: 12px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
@media (max-width: 520px) {
  .group { grid-template-columns: 1fr; gap: 4px; }
  .label { padding-top: 0; }
}
</style>
