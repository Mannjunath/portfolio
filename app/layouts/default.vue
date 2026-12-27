<template>
  <div>
    <a
      href="#main"
      class="absolute top-2 left-3 z-20 -translate-y-[200%] bg-white p-3 focus:translate-y-0"
    >
      Skip to content
    </a>
    <SiteHeader />
    <main id="main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
