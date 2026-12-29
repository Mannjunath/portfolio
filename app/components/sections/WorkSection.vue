<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const { work } = portfolioData
</script>

<template>
  <section
    id="work"
    class="portfolio-wrap py-[52px] nav:py-[65px] tablet:py-[86px]"
  >
    <SectionKicker>{{ work.kicker }}</SectionKicker>

    <div class="mb-[29px] block nav:flex nav:items-end nav:justify-between nav:gap-[35px]">
      <h2
        class="m-0 max-w-[700px] text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.13] font-[780] tracking-[-0.065em]"
      >
        {{ work.heading }}
      </h2>
      <p class="mt-[12px] mb-0 max-w-none text-[15px] text-muted nav:mt-0 nav:max-w-[290px]">
        {{ work.intro }}
      </p>
    </div>

    <div class="grid grid-cols-1 gap-[20px] nav:grid-cols-2">
      <ProjectCard
        v-for="project in work.projects"
        :key="project.id"
        :project="project"
      />
    </div>

    <DeploymentsBanner
      :badge="work.deployments.badge"
      :heading="work.deployments.heading"
      :description="work.deployments.description"
      :highlights="work.deployments.highlights"
    />
  </section>
</template>
