<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

const { isOpen, toggle, close } = useMobileMenu()
</script>

<template>
  <header
    class="sticky top-0 z-[5] border-b border-line bg-header-bg backdrop-blur-[14px]"
  >
    <nav
      class="portfolio-wrap flex h-[65px] items-center justify-between nav:h-[78px]"
      aria-label="Main navigation"
    >
      <BrandLogo
        muted-initials
        :aria-label="`${portfolioData.site.fullName}, home`"
      />

      <div class="flex items-center gap-[10px] nav:gap-[16px] tablet:gap-[20px]">
        <div
          id="nav-links"
          :class="[
            isOpen ? 'flex' : 'hidden',
            'absolute top-[65px] right-0 left-0 flex-col items-stretch gap-0 border-b border-line bg-surface px-[22px] py-[18px] text-[14px] font-semibold shadow-[0_10px_20px_#16294f15] dark:shadow-[0_12px_28px_rgba(0,0,0,0.45)]',
            'nav:static nav:flex nav:flex-row nav:items-center nav:gap-[19px] nav:border-none nav:bg-transparent nav:p-0 nav:shadow-none tablet:gap-[30px]',
          ]"
        >
          <a
            v-for="link in portfolioData.navLinks"
            :key="link.href"
            :href="link.href"
            :class="
              link.isCta
                ? 'rounded-[6px] bg-cta-nav-bg p-[12px] text-center text-cta-nav-text hover:bg-brand-solid-hover hover:text-white nav:px-[18px] nav:py-[9px]'
                : 'p-[12px] nav:p-0'
            "
            @click="close"
          >
            {{ link.label }}
          </a>
        </div>

        <ThemeToggle />

        <button
          type="button"
          class="flex size-[42px] flex-col items-center justify-center gap-[6px] rounded-[7px] border border-line bg-card nav:hidden"
          :aria-label="isOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="isOpen"
          aria-controls="nav-links"
          @click="toggle"
        >
          <span class="block h-[2px] w-[20px] bg-ink" />
          <span class="block h-[2px] w-[20px] bg-ink" />
        </button>
      </div>
    </nav>
  </header>
</template>
