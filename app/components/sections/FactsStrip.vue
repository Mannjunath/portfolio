<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'
</script>

<template>
  <div
    class="portfolio-wrap grid grid-cols-1 gap-[17px] border-y border-line py-[22px] nav:grid-cols-3 nav:gap-0 nav:pt-[23px] nav:pb-[27px]"
  >
    <div
      v-for="fact in portfolioData.facts"
      :key="fact.value"
      class="flex flex-col gap-[2px] border-b border-line pb-[15px] last:border-b-0 last:pb-0 nav:border-b-0 nav:border-l nav:border-line nav:pb-0 nav:pl-[28px] nav:first:border-l-0 nav:first:pl-0"
    >
      <strong class="text-[27px] leading-[1.2] font-bold tracking-[-1.3px] nav:text-[33px]">
        {{ fact.value }}
      </strong>
      <span class="text-[14px] text-muted">{{ fact.label }}</span>
    </div>
  </div>
</template>
