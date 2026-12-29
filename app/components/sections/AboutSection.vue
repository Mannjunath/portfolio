<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const { about, site, hero } = portfolioData
const { app } = useRuntimeConfig()
const photoSrc = `${app.baseURL.replace(/\/?$/, '/')}${about.photo.src}`
</script>

<template>
  <section
    id="about"
    class="portfolio-wrap grid grid-cols-1 gap-[24px] py-[52px] nav:grid-cols-[1fr_1.3fr] nav:gap-[40px] nav:py-[65px] tablet:gap-[70px] tablet:py-[86px]"
  >
    <div>
      <SectionKicker>{{ about.kicker }}</SectionKicker>
      <h2
        class="mt-0 mb-[22px] text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.13] font-[780] tracking-[-0.065em]"
      >
        {{ about.headingLines[0] }}<br>{{ about.headingLines[1] }}
      </h2>

      <figure
        class="m-0 flex w-full items-stretch gap-[18px] rounded-[12px] border border-line bg-card p-[16px] shadow-[0_8px_24px_rgba(20,32,48,0.04)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.3)] nav:gap-[20px] nav:p-[18px]"
      >
        <div
          class="size-[116px] shrink-0 overflow-hidden rounded-[10px] border border-line bg-surface-alt nav:size-[136px]"
        >
          <img
            :src="photoSrc"
            :alt="about.photo.alt"
            width="600"
            height="600"
            loading="lazy"
            decoding="async"
            class="size-full object-cover object-center"
          >
        </div>
        <figcaption class="flex min-w-0 flex-1 flex-col justify-between py-[2px]">
          <div>
            <div class="text-[18px] leading-[1.25] font-bold tracking-[-0.3px] text-ink">
              {{ site.fullName }}
            </div>
            <div class="mt-[3px] text-[14px] font-semibold text-brand">
              Principal Engineer
            </div>
          </div>

          <div class="border-t border-line pt-[10px]">
            <div class="text-[13px] font-medium text-ink">
              Frontend &amp; Software Architecture
            </div>
            <div class="mt-[2px] text-[12.5px] text-muted">
              {{ hero.location }}
            </div>
          </div>
        </figcaption>
      </figure>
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
