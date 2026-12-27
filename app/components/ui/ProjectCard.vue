<script setup lang="ts">
import type { Component } from 'vue'
import type { ProjectItem, ProjectVisualKey } from '~/types/portfolio'
import CmsBuilderVisual from '~/components/visuals/CmsBuilderVisual.vue'
import SigmaPortalVisual from '~/components/visuals/SigmaPortalVisual.vue'
import MultiTenantVisual from '~/components/visuals/MultiTenantVisual.vue'
import CommerceStoreVisual from '~/components/visuals/CommerceStoreVisual.vue'

defineProps<{
  project: ProjectItem
}>()

const visualMap: Record<ProjectVisualKey, Component> = {
  cms: CmsBuilderVisual,
  portal: SigmaPortalVisual,
  tenant: MultiTenantVisual,
  commerce: CommerceStoreVisual,
}
</script>

<template>
  <article class="overflow-hidden rounded-[11px] border border-line bg-white">
    <component :is="visualMap[project.visual]" />
    <div class="p-[25px]">
      <span class="mb-[9px] block text-[12px] font-[750] tracking-[1px] text-brand">
        {{ project.type }}
      </span>
      <h3 class="mt-0 mb-[10px] text-[22px] leading-[1.25] font-bold tracking-[-0.6px]">
        {{ project.title }}
      </h3>
      <p class="mt-0 mb-[18px] text-[16px] text-muted">
        {{ project.description }}
      </p>
      <TagList :tags="project.tags" />
    </div>
  </article>
</template>
