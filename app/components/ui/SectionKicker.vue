<script setup lang="ts">
withDefaults(
  defineProps<{
    light?: boolean
  }>(),
  {
    light: false,
  },
)
</script>

<template>
  <p
    :class="[
      'mt-0 mb-[19px] text-[13px] font-[750] tracking-[1.5px]',
      light ? 'text-[#8fa9ff]' : 'text-brand',
    ]"
  >
    <slot />
  </p>
</template>
