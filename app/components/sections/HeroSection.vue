<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const { hero } = portfolioData
</script>

<template>
  <section
    id="home"
    class="portfolio-wrap grid grid-cols-1 items-center gap-[30px] py-[45px] nav:grid-cols-[1.15fr_0.85fr] nav:gap-[36px] nav:pt-[76px] nav:pb-[66px] tablet:gap-[64px]"
  >
    <div>
      <div
        class="mt-0 mb-[19px] flex items-center gap-[9px] text-[13px] font-[750] tracking-[1.5px] text-brand"
      >
        <span class="inline-block size-[8px] shrink-0 rounded-full bg-brand" />
        {{ hero.eyebrow }}
      </div>

      <h1
        class="mt-0 mb-[26px] text-[clamp(3.5rem,6vw,5.45rem)] leading-[0.99] font-extrabold tracking-[-0.081em]"
      >
        {{ hero.headingLine1 }}<br>{{ hero.headingLine2Prefix }}<em class="text-brand not-italic">{{ hero.headingEmphasis }}</em>
      </h1>

      <p class="mt-0 mb-[7px] text-[20px] font-[650] nav:text-[22px]">
        {{ hero.greeting }}
      </p>

      <p class="mt-0 mb-[28px] max-w-[540px] text-[16px] leading-[1.7] text-muted nav:text-[17px]">
        {{ hero.copy }}
      </p>

      <div class="flex flex-wrap items-center gap-[12px]">
        <a
          :href="hero.primaryCta.href"
          class="inline-flex min-h-[48px] items-center justify-center rounded-[7px] border border-transparent bg-brand-solid px-[22px] py-[10px] text-[15px] font-[650] text-white transition-[background,color] duration-200 hover:bg-brand-solid-hover hover:text-white"
        >
          {{ hero.primaryCta.label }}
        </a>
        <a
          :href="hero.secondaryCta.href"
          class="inline-flex min-h-[48px] items-center justify-center rounded-[7px] border border-line bg-card px-[22px] py-[10px] text-[15px] font-[650] text-ink transition-[background,border-color,color] duration-200 hover:border-brand hover:text-brand"
        >
          {{ hero.secondaryCta.label }}
        </a>
      </div>

      <div class="mt-[28px] flex flex-wrap items-center gap-[20px] text-[14px] font-semibold">
        <a
          v-for="item in hero.social"
          :key="item.href"
          :href="item.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ item.label }}
        </a>
        <span
          class="border-none pl-0 font-normal text-muted nav:border-l nav:border-line nav:pl-[18px]"
        >
          {{ hero.location }}
        </span>
      </div>
    </div>

    <HeroIllustration />
  </section>
</template>
