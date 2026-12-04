<script setup lang="ts">
import './styles/base.css'
import HeroTile from './components/HeroTile.vue'
import CandleChart from './components/CandleChart.vue'
import ExperienceList from './components/ExperienceList.vue'
import MarketMap from './components/MarketMap.vue'
import SkillTile from './components/SkillTile.vue'
import ContactTile from './components/ContactTile.vue'
</script>

<template>
  <div class="page">
    <div class="grid">
      <HeroTile class="s7" />
      <CandleChart class="s5" />
      <ExperienceList class="s7" />
      <MarketMap class="s5" />
      <SkillTile class="s8" />
      <ContactTile class="s4" />
    </div>
  </div>
</template>
