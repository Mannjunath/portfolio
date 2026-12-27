<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer
    class="portfolio-wrap flex flex-wrap items-center justify-between gap-[18px] border-t border-line py-[25px] text-[14px] text-muted nav:flex-nowrap nav:gap-[15px]"
  >
    <BrandLogo />
    <p class="order-3 m-0 w-full nav:order-none nav:w-auto">
      © {{ currentYear }} {{ portfolioData.site.fullName }}
    </p>
    <a href="#home">Back to top</a>
  </footer>
</template>
