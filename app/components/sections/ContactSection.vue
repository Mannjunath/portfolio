<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const { contact } = portfolioData
</script>

<template>
  <section
    id="contact"
    class="portfolio-wrap py-[42px] nav:py-[65px]"
  >
    <div
      class="surface-navy-textured grid grid-cols-1 items-center gap-[24px] rounded-[13px] bg-navy px-[22px] py-[28px] text-white dark:border dark:border-line nav:grid-cols-[1fr_auto] nav:gap-[40px] nav:p-[45px]"
    >
      <div>
        <SectionKicker light>{{ contact.kicker }}</SectionKicker>
        <h2
          class="mt-0 mb-[15px] text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.13] font-[780] tracking-[-0.065em]"
        >
          {{ contact.headingLines[0] }}<br>{{ contact.headingLines[1] }}
        </h2>
        <p class="m-0 max-w-[560px] text-[#c2cce3]">
          {{ contact.copy }}
        </p>
      </div>

      <div class="flex min-w-[220px] flex-col items-stretch gap-[11px]">
        <a
          :href="contact.email.href"
          class="inline-flex min-h-[48px] items-center justify-center rounded-[7px] border border-transparent bg-white px-[22px] py-[10px] text-[15px] font-[650] text-navy transition-[background,color] duration-200 hover:bg-[#dbe4ff] hover:text-navy"
        >
          {{ contact.email.label }}
        </a>
        <a
          :href="contact.linkedin.href"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-[48px] items-center justify-center rounded-[7px] border border-[#657697] px-[22px] py-[10px] text-[15px] font-[650] text-white transition-[background,color] duration-200 hover:bg-[#243b68] hover:text-white"
        >
          {{ contact.linkedin.label }}
        </a>
        <a
          :href="contact.github.href"
          target="_blank"
          rel="noopener noreferrer"
          class="text-center text-[14px] text-[#bbcaed] hover:text-white"
        >
          {{ contact.github.label }}
        </a>
      </div>
    </div>
  </section>
</template>
