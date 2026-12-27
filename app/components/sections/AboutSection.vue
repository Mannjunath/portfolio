<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const { about } = portfolioData
</script>

<template>
  <section
    id="about"
    class="portfolio-wrap grid grid-cols-1 gap-[20px] py-[52px] nav:grid-cols-[1fr_1.3fr] nav:gap-[40px] nav:py-[65px] tablet:gap-[70px] tablet:py-[86px]"
  >
    <div>
      <SectionKicker>{{ about.kicker }}</SectionKicker>
      <h2
        class="mt-0 mb-[18px] text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.13] font-[780] tracking-[-0.065em]"
      >
        {{ about.headingLines[0] }}<br>{{ about.headingLines[1] }}
      </h2>
    </div>

    <div>
      <p
        v-for="paragraph in about.paragraphs"
        :key="paragraph"
        class="mt-0 mb-[17px] text-[17px] text-muted"
      >
        {{ paragraph }}
      </p>

      <div
        class="flex items-start gap-[10px] rounded-[8px] bg-tint-blue p-[16px] text-[15px] font-semibold text-brand-deep"
      >
        <span class="mt-[8px] inline-block size-[8px] shrink-0 rounded-full bg-brand" />
        {{ about.note }}
      </div>
    </div>
  </section>
</template>
