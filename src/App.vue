<script setup lang="ts">
import './styles/base.css'
import HeroTile from './components/HeroTile.vue'
import CandleChart from './components/CandleChart.vue'
</script>

<template>
  <div class="page">
    <div class="grid">
      <HeroTile class="s7" />
      <CandleChart class="s5" />
    </div>
  </div>
</template>
