<script setup lang="ts">
defineProps<{
  tags: string[]
}>()
</script>

<template>
  <div class="flex flex-wrap gap-[7px]">
    <span
      v-for="tag in tags"
      :key="tag"
      class="rounded-[5px] border border-tag-border bg-tag-bg px-[9px] py-[4px] text-[13px] font-[550] text-tag-text"
    >
      {{ tag }}
    </span>
  </div>
</template>
