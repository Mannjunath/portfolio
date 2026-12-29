<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const { expertise } = portfolioData
</script>

<template>
  <section
    id="expertise"
    class="surface-alt-textured border-y border-line bg-surface-alt py-[52px] nav:py-[65px] tablet:py-[86px]"
  >
    <div class="portfolio-wrap">
      <SectionKicker>{{ expertise.kicker }}</SectionKicker>
      <h2
        class="mt-0 mb-[18px] text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.13] font-[780] tracking-[-0.065em]"
      >
        {{ expertise.heading }}
      </h2>
      <p class="mt-0 mb-0 text-[17px] text-muted">
        {{ expertise.intro }}
      </p>

      <div class="mt-[33px] grid grid-cols-1 gap-[17px] nav:grid-cols-2">
        <ExpertiseCard
          v-for="item in expertise.items"
          :key="item.id"
          :item="item"
        />
      </div>
    </div>
  </section>
</template>
