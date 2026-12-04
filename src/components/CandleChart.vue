<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

// 가상 데이터로 만든 캔들 차트입니다. 실제 시세가 아닙니다.
interface Candle { o: number; h: number; l: number; c: number }

const TIMEFRAMES = [
  { label: '1분', vol: 700 },
  { label: '5분', vol: 1500 },
  { label: '일봉', vol: 3200 },
]
const COUNT = 36

const tf = ref(0)
const ma = ref(false)
const paused = ref(false)
const hover = ref<number | null>(null)
const candles = ref<Candle[]>([])
let timer: number | undefined

function make(prev: number): Candle {
  const v = TIMEFRAMES[tf.value].vol
  const c = prev + (Math.random() - 0.5) * v
  return {
    o: prev,
    c,
    h: Math.max(prev, c) + Math.random() * v * 0.35,
    l: Math.min(prev, c) - Math.random() * v * 0.35,
  }
}

function seed() {
  const out: Candle[] = []
  let p = 50000
  for (let i = 0; i < COUNT; i++) {
    const k = make(p)
    out.push(k)
    p = k.c
  }
  candles.value = out
  hover.value = null
}

function tick() {
  if (paused.value) return
  const a = candles.value
  candles.value = [...a.slice(1), make(a[a.length - 1].c)]
}

watch(tf, seed)
onMounted(() => {
  seed()
  timer = window.setInterval(tick, 1400)
})
onBeforeUnmount(() => window.clearInterval(timer))

const view = computed(() => {
  const a = candles.value
  if (a.length === 0) return { bars: [], dots: [] as { left: string; top: string }[], last: 0, change: 0 }
  const hi = Math.max(...a.map((k) => k.h))
  const lo = Math.min(...a.map((k) => k.l))
  const range = hi - lo || 1
  const y = (v: number) => ((hi - v) / range) * 92 + 4
  const w = 100 / a.length

  const bars = a.map((k, i) => {
    const color = k.c >= k.o ? '#e5463e' : '#2f6fda'
    return {
      box: { left: `${i * w}%`, width: `${w}%` },
      wick: { top: `${y(k.h)}%`, height: `${y(k.l) - y(k.h)}%`, background: color },
      body: {
        top: `${y(Math.max(k.o, k.c))}%`,
        height: `${Math.max(1, Math.abs(y(k.o) - y(k.c)))}%`,
        background: color,
      },
    }
  })

  const dots: { left: string; top: string }[] = []
  if (ma.value) {
    a.forEach((_, i) => {
      if (i < 4) return
      const avg = a.slice(i - 4, i + 1).reduce((t, q) => t + q.c, 0) / 5
      dots.push({ left: `${(i + 0.5) * w}%`, top: `${y(avg)}%` })
    })
  }

  const last = a[a.length - 1].c
  return { bars, dots, last, change: ((last - a[0].o) / a[0].o) * 100 }
})

const fmt = (v: number) => Math.round(v).toLocaleString('ko-KR')
const readout = computed(() => {
  const k = hover.value === null ? null : candles.value[hover.value]
  return k
    ? `시 ${fmt(k.o)} 고 ${fmt(k.h)} 저 ${fmt(k.l)} 종 ${fmt(k.c)}`
    : '봉 위에 마우스를 올려 보세요.'
})
const changeText = computed(() => `${view.value.change >= 0 ? '+' : ''}${view.value.change.toFixed(2)}%`)
</script>

<template>
  <section class="tile chart">
    <div class="head">
      <h2>실시간 차트 (가상)</h2>
      <button type="button" class="btn" @click="paused = !paused">{{ paused ? '재개' : '일시정지' }}</button>
    </div>

    <div class="controls">
      <button
        v-for="(f, i) in TIMEFRAMES"
        :key="f.label"
        type="button"
        class="btn"
        :aria-pressed="tf === i"
        @click="tf = i"
      >{{ f.label }}</button>
      <button type="button" class="btn" :aria-pressed="ma" @click="ma = !ma">이동평균(5)</button>
    </div>

    <p class="price mono" :class="view.change >= 0 ? 'up' : 'down'">
      {{ fmt(view.last) }} <span>{{ changeText }}</span>
    </p>

    <div class="plot" @mouseleave="hover = null">
      <div v-for="(b, i) in view.bars" :key="i" class="bar" :class="{ on: hover === i }" :style="b.box" @mouseenter="hover = i">
        <div class="wick" :style="b.wick"></div>
        <div class="body" :style="b.body"></div>
      </div>
      <div v-for="(d, i) in view.dots" :key="'d' + i" class="dot" :style="d"></div>
    </div>

    <p class="readout mono">{{ readout }}</p>
    <p class="note muted">봉 단위를 바꾸면 변동 폭이 달라집니다. 상승은 빨강, 하락은 파랑입니다.</p>
  </section>
</template>

<style scoped>
.chart { display: flex; flex-direction: column; gap: 14px; }
.head { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; }
.price { margin: 0; font-size: 26px; font-weight: 500; }
.price span { font-size: 16px; }
.price.up { color: var(--up); }
.price.down { color: var(--down); }
.plot { position: relative; height: 220px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.bar { position: absolute; top: 0; height: 100%; }
.bar.on { background: rgba(20, 26, 36, 0.07); }
.wick { position: absolute; left: 50%; width: 1px; }
.body { position: absolute; left: 20%; width: 60%; }
.dot { position: absolute; width: 5px; height: 5px; margin: -2px 0 0 -2px; border-radius: 50%; background: var(--ink); }
.readout { margin: 0; font-size: 14px; color: var(--ink2); min-height: 1.6em; }
.note { margin: 0; font-size: 14px; }
</style>
