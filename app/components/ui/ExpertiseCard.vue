<script setup lang="ts">
import type { ExpertiseItem } from '~/types/portfolio'

defineProps<{
  item: ExpertiseItem
}>()
</script>

<template>
  <article class="rounded-[10px] border border-line bg-white p-[26px]">
    <div
      class="mb-[19px] grid size-[43px] place-items-center rounded-[8px] bg-tint-icon text-[23px] font-bold text-brand"
    >
      {{ item.icon }}
    </div>
    <h3 class="mt-0 mb-[10px] text-[22px] leading-[1.25] font-bold tracking-[-0.6px]">
      {{ item.title }}
    </h3>
    <p class="mt-0 mb-[18px] text-[16px] text-muted">
      {{ item.description }}
    </p>
    <TagList :tags="item.tags" />
  </article>
</template>
