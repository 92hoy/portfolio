<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// 가상 데이터로 만든 시장 지도(트리맵)입니다. 실제 종목과 시세가 아닙니다.
interface Stock { id: string; size: number; change: number }
interface Sector { name: string; stocks: Stock[] }

const SECTORS = ['반도체', '2차전지', '금융', '바이오', '자동차', '인터넷']

const sectors = ref<Sector[]>([])
const selected = ref<string | null>(null)
const sector = ref<string | null>(null)
let timer: number | undefined

function build(): Sector[] {
  return SECTORS.map((name) => {
    const count = 2 + Math.floor(Math.random() * 2)
    return {
      name,
      stocks: Array.from({ length: count }, (_, i) => ({
        id: `${name} ${i + 1}`,
        size: 1 + Math.random() * 5,
        change: (Math.random() - 0.5) * 7,
      })),
    }
  })
}

function tick() {
  for (const s of sectors.value) {
    for (const st of s.stocks) {
      st.change = Math.max(-6, Math.min(6, st.change + (Math.random() - 0.5) * 0.5))
    }
  }
}

onMounted(() => {
  sectors.value = build()
  timer = window.setInterval(tick, 1400)
})
onBeforeUnmount(() => window.clearInterval(timer))

function fillOf(change: number): string {
  const a = Math.abs(change)
  if (change >= 0) return a > 3 ? '#d23b34' : a > 1.5 ? '#be322c' : '#a82a25'
  return a > 3 ? '#2f6fda' : a > 1.5 ? '#2a62c2' : '#2554a8'
}
const pct = (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`

const tiles = computed(() => {
  const total = sectors.value.reduce((a, s) => a + s.stocks.reduce((b, x) => b + x.size, 0), 0) || 1
  let left = 0
  const out: { id: string; sector: string; label: boolean; pct: string; style: Record<string, string> }[] = []
  for (const s of sectors.value) {
    const sum = s.stocks.reduce((b, x) => b + x.size, 0)
    const width = (sum / total) * 100
    let top = 0
    for (const x of s.stocks) {
      const height = (x.size / sum) * 100
      out.push({
        id: x.id,
        sector: s.name,
        label: width > 14 && height > 28,
        pct: pct(x.change),
        style: {
          left: `${left}%`,
          top: `${top}%`,
          width: `${width}%`,
          height: `${height}%`,
          background: fillOf(x.change),
          opacity: sector.value && sector.value !== s.name ? '0.2' : '1',
          border: selected.value === x.id ? '2px solid #141a24' : '1px solid #ffffff',
        },
      })
      top += height
    }
    left += width
  }
  return out
})

const detail = computed(() => {
  const t = tiles.value.find((x) => x.id === selected.value)
  return t ? `${t.sector} · ${t.id} · ${t.pct}` : '타일을 누르면 값을 봅니다.'
})
</script>

<template>
  <section class="tile map">
    <h2>시장 지도 (가상)</h2>

    <div class="chips">
      <button type="button" class="btn" :aria-pressed="sector === null" @click="sector = null">전체</button>
      <button
        v-for="n in SECTORS"
        :key="n"
        type="button"
        class="btn"
        :aria-pressed="sector === n"
        @click="sector = sector === n ? null : n"
      >{{ n }}</button>
    </div>

    <div class="plot">
      <button
        v-for="t in tiles"
        :key="t.id"
        type="button"
        class="cell"
        :style="t.style"
        :aria-label="`${t.id} ${t.pct}`"
        @click="selected = selected === t.id ? null : t.id"
      >
        <template v-if="t.label">
          <span class="name">{{ t.id }}</span>
          <span class="val mono">{{ t.pct }}</span>
        </template>
      </button>
    </div>

    <p class="detail" aria-live="polite">{{ detail }}</p>
  </section>
</template>

<style scoped>
.map { display: flex; flex-direction: column; gap: 14px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.plot { position: relative; height: 260px; }
.cell {
  position: absolute;
  box-sizing: border-box;
  margin: 0;
  padding: 6px 8px;
  overflow: hidden;
  text-align: left;
  color: #fff;
  cursor: pointer;
  transition: opacity 0.2s;
}
.cell:hover { filter: brightness(1.1); }
.name { display: block; font-weight: 700; font-size: 13px; }
.val { display: block; font-size: 12px; }
.detail { margin: 0; font-size: 14px; color: var(--ink2); min-height: 1.6em; }
</style>
