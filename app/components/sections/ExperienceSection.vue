<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const { experience } = portfolioData
</script>

<template>
  <section
    id="experience"
    class="surface-alt-textured border-y border-line bg-surface-alt py-[52px] nav:py-[65px] tablet:py-[86px]"
  >
    <div
      class="portfolio-wrap grid grid-cols-1 gap-[20px] nav:grid-cols-[1fr_1.4fr] nav:gap-[40px] tablet:gap-[70px]"
    >
      <div>
        <SectionKicker>{{ experience.kicker }}</SectionKicker>
        <h2
          class="mt-0 mb-[18px] text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.13] font-[780] tracking-[-0.065em]"
        >
          {{ experience.heading }}
        </h2>
        <p class="mt-0 mb-0 text-[17px] text-muted">
          {{ experience.intro }}
        </p>
      </div>

      <div class="ml-[6px] border-l-2 border-timeline-line pl-[30px] nav:ml-0">
        <TimelineItem
          v-for="item in experience.timeline"
          :key="item.id"
          :item="item"
        />

        <div class="border-t border-line pt-[17px]">
          <b>{{ experience.education.label }}</b>
          <p class="mt-[4px] mb-0 text-[14px] text-muted">
            {{ experience.education.degree }}<br>{{ experience.education.institution }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
