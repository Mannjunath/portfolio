<script setup lang="ts">
const { app } = useRuntimeConfig()
const faviconHref = `${app.baseURL.replace(/\/?$/, '/')}favicon.svg`

useHead({
  link: [{ rel: 'icon', type: 'image/svg+xml', href: faviconHref }],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
