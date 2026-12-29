<template>
  <div
    aria-label="Frontend architecture illustration"
    class="relative isolate flex aspect-[1.15] min-h-[350px] max-h-[430px] w-full flex-col justify-between overflow-hidden rounded-[12px] bg-navy p-[24px] text-white shadow-[0_16px_40px_rgba(26,44,81,0.14)] dark:border dark:border-line dark:shadow-[0_20px_48px_rgba(0,0,0,0.45)] nav:aspect-[1/1.04] nav:min-h-[390px] nav:max-h-none tablet:min-h-[430px]"
  >
    <div class="art-grid" aria-hidden="true" />

    <div
      class="flex justify-between font-mono text-[10px] tracking-[1.4px] text-[#a6b4d6] nav:text-[11px]"
    >
      <span>MR / ENGINEERING</span>
      <span>INDIA</span>
    </div>

    <div class="px-[10px] pt-0 pb-[90px]">
      <div
        class="text-[9rem] leading-[0.85] font-[850] tracking-[-0.16em] text-[#ebefff] nav:text-[clamp(7rem,15vw,12rem)]"
      >
        M<span class="text-[#5475ff]">.</span>
      </div>
    </div>

    <div
      class="absolute right-[18px] bottom-[55px] w-[70%] max-w-[290px] -rotate-3 overflow-hidden rounded-[9px] border border-[#3b5078] bg-[#172745] shadow-[0_15px_40px_#0006] nav:right-[19px]"
    >
      <div class="flex items-center gap-[5px] border-b border-[#ffffff16] px-[12px] py-[10px]">
        <span class="size-[7px] rounded-full bg-[#ff887d]" />
        <span class="size-[7px] rounded-full bg-[#ffd06d]" />
        <span class="size-[7px] rounded-full bg-[#80c49b]" />
        <small class="ml-[6px] text-[11px] text-[#b1bddd]">architecture.ts</small>
      </div>
      <pre class="mx-[14px] my-[11px] font-mono text-[12px] leading-[1.75] text-[#dfe7ff]"><span class="text-[#b7a4ff]">const</span> foundation = {
  design: <span class="text-[#8be0bb]">'modular'</span>,
  focus: <span class="text-[#8be0bb]">'performance'</span>,
  mindset: <span class="text-[#8be0bb]">'scale'</span>
};</pre>
    </div>

    <div
      class="flex justify-between font-mono text-[10px] tracking-[1.4px] text-[#a6b4d6] nav:text-[11px]"
    >
      <span>DESIGN · BUILD · EVOLVE</span>
      <span>+</span>
    </div>
  </div>
</template>

<style scoped>
.art-grid {
  position: absolute;
  z-index: -1;
  inset: 0;
  background-image:
    linear-gradient(90deg, #ffffff0a 1px, transparent 1px),
    linear-gradient(#ffffff0a 1px, transparent 1px),
    radial-gradient(ellipse at 70% 30%, #264af23a, transparent 64%);
  background-size: 34px 34px, 34px 34px, 100% 100%;
}
</style>
