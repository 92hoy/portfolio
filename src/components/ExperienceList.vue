<script setup lang="ts">
import { computed, ref } from 'vue'
import { jobs } from '../data/profile'
import { useSkillFilter } from '../state/skillFilter'

const { selected } = useSkillFilter()
const opened = ref<number[]>([])

const allOpen = computed(() => opened.value.length === jobs.length)
const note = computed(() => {
  if (!selected.value) return '기술을 누르면 관련 경력만 선명해집니다.'
  const n = jobs.filter((j) => j.tags.includes(selected.value as string)).length
  return `${selected.value}: ${n}곳에서 사용`
})

function isHit(tags: string[]): boolean {
  return !selected.value || tags.includes(selected.value)
}
function toggle(i: number) {
  opened.value = opened.value.includes(i) ? opened.value.filter((q) => q !== i) : [...opened.value, i]
}
function toggleAll() {
  opened.value = allOpen.value ? [] : jobs.map((_, i) => i)
}
</script>

<template>
  <section class="tile">
    <div class="head">
      <h2>경력</h2>
      <button type="button" class="btn" @click="toggleAll">{{ allOpen ? '모두 접기' : '모두 펼치기' }}</button>
    </div>
    <p class="note muted" aria-live="polite">{{ note }}</p>

    <div v-for="(j, i) in jobs" :key="j.company" class="job" :style="{ opacity: isHit(j.tags) ? 1 : 0.3 }">
      <button type="button" class="row" :aria-expanded="opened.includes(i)" @click="toggle(i)">
        <span><strong>{{ j.company }}</strong><span class="muted"> · {{ j.role }}</span></span>
        <span v-if="j.period" class="period mono muted">{{ j.period }}</span>
      </button>
      <p v-if="opened.includes(i)" class="detail">{{ j.detail }}</p>
    </div>
  </section>
</template>

<style scoped>
.head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 12px; }
.note { margin: 0 0 8px; font-size: 14px; }
.job { border-top: 1px solid var(--line); transition: opacity 0.2s; }
.row {
  width: 100%;
  min-height: 56px;
  padding: 10px 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background: transparent;
  border: 0;
  border-radius: 8px;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
}
.row:hover { background: #eef1f5; }
.period { font-size: 14px; white-space: nowrap; }
.detail { margin: 0; padding: 4px 8px 16px; }
</style>
