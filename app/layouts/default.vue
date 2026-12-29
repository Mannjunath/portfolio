<template>
  <div>
    <a
      href="#main"
      class="absolute top-2 left-3 z-20 -translate-y-[200%] rounded-[6px] border border-line bg-card p-3 text-ink focus:translate-y-0"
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
