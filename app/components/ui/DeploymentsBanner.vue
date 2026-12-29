<script setup lang="ts">
defineProps<{
  badge: string
  heading: string
  description: string
  highlights: string[]
}>()
</script>

<template>
  <div class="mt-[24px] rounded-[10px] border border-line bg-card p-[24px] nav:p-[28px]">
    <div
      class="mb-[8px] flex items-center gap-[8px] text-[12px] font-[750] tracking-[1.2px] text-brand"
    >
      <span class="inline-block size-[7px] shrink-0 rounded-full bg-brand" />
      {{ badge }}
    </div>
    <h3 class="mt-0 mb-[8px] text-[20px] leading-[1.25] font-bold tracking-[-0.5px]">
      {{ heading }}
    </h3>
    <p class="mt-0 mb-[16px] max-w-[780px] text-[15px] leading-[1.65] text-muted">
      {{ description }}
    </p>
    <TagList :tags="highlights" />
  </div>
</template>
