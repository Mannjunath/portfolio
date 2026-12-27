<script setup lang="ts">
import type { DeploymentItem } from '~/types/portfolio'

defineProps<{
  heading: string
  description: string
  items: DeploymentItem[]
}>()
</script>

<template>
  <div class="mt-[24px] rounded-[10px] border border-line bg-white p-[23px]">
    <h3 class="mt-0 mb-[10px] text-[17px] leading-[1.25] font-bold tracking-[-0.6px]">
      {{ heading }}
    </h3>
    <div class="flex flex-wrap gap-[12px]">
      <a
        v-for="item in items"
        :key="item.href"
        :href="item.href"
        target="_blank"
        rel="noopener noreferrer"
        class="text-[14px] font-[650] text-brand underline underline-offset-[3px]"
      >
        {{ item.name }}
      </a>
    </div>
    <p class="mt-[9px] mb-0 text-[14px] text-muted">
      {{ description }}
    </p>
  </div>
</template>
