<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

useHead({
  link: [{ rel: 'canonical', href: 'https://manjunathrs.dev/' }],
})

useSeoMeta({
  title: portfolioData.site.title,
  description: portfolioData.site.description,
  ogTitle: portfolioData.site.title,
  ogDescription: portfolioData.site.description,
  ogUrl: 'https://manjunathrs.dev/',
  ogImage: 'https://manjunathrs.dev/images/profile.jpg',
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
