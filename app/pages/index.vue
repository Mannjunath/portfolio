<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

useSeoMeta({
  title: portfolioData.site.title,
  description: portfolioData.site.description,
  ogTitle: portfolioData.site.title,
  ogDescription: portfolioData.site.description,
  ogType: 'website',
  twitterCard: 'summary',
})
</script>

<template>
  <div>
    <HeroSection />
    <FactsStrip />
    <AboutSection />
    <ExpertiseSection />
    <WorkSection />
    <ExperienceSection />
    <ContactSection />
  </div>
</template>
