<script setup lang="ts">
import { portfolioData } from '~/data/portfolio'

withDefaults(
  defineProps<{
    mutedInitials?: boolean
    ariaLabel?: string
  }>(),
  {
    mutedInitials: false,
    ariaLabel: undefined,
  },
)
</script>

<template>
  <a
    href="#home"
    :aria-label="ariaLabel"
    class="flex items-center gap-[10px] text-[15px] font-[750] tracking-[-0.4px] whitespace-nowrap"
  >
    <span
      class="grid size-[35px] place-items-center rounded-[8px] bg-brand-solid pr-[2px] text-[21px] font-extrabold tracking-[-2px] text-white"
    >
      {{ portfolioData.site.brandMark }}
    </span>
    <span v-if="mutedInitials">
      {{ portfolioData.site.firstName }} <span class="text-muted">{{ portfolioData.site.initials }}</span>
    </span>
    <span v-else>{{ portfolioData.site.fullName }}</span>
  </a>
</template>
