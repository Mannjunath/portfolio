<script setup lang="ts">
import type { ExperienceItem } from '~/types/portfolio'

defineProps<{
  item: ExperienceItem
}>()
</script>

<template>
  <article class="relative pb-[26px]">
    <span
      aria-hidden="true"
      class="absolute top-[7px] -left-[38px] size-[12px] rounded-full bg-brand shadow-[0_0_0_4px_var(--color-surface-alt)]"
    />
    <span class="text-[12px] font-[750] tracking-[1px] text-brand">
      {{ item.period }}
    </span>
    <h3 class="mt-[7px] mb-[3px] text-[22px] leading-[1.25] font-bold tracking-[-0.6px]">
      {{ item.role }}
    </h3>
    <p class="mt-0 mb-[7px] text-[16px] font-[650] text-ink">
      {{ item.company }}
    </p>
    <p class="m-0 text-[16px] text-muted">
      {{ item.summary }}
    </p>
  </article>
</template>
