<template>
  <div
    aria-hidden="true"
    class="flex h-[205px] items-center justify-center overflow-hidden bg-[#dce1f0] p-[25px] dark:bg-[#1a243d] nav:h-[228px]"
  >
    <div class="flex w-[90%] max-w-[380px] flex-col items-center gap-0 text-[13px] font-[650]">
      <div
        class="rounded-[7px] border border-[#b7c2db] bg-[#233c79] px-[14px] py-[11px] text-center text-white shadow-[0_5px_10px_#263d6520] dark:border-[#3e5896] dark:bg-[#27468f]"
      >
        Console server
      </div>

      <div class="connector-lines" />

      <div class="flex w-full justify-between gap-[7px]">
        <div
          class="flex-1 rounded-[7px] border border-[#b7c2db] bg-white px-[14px] py-[11px] text-center shadow-[0_5px_10px_#263d6520] dark:border-[#32466e] dark:bg-[#141f36] dark:text-[#dfe7ff]"
        >
          Site A
        </div>
        <div
          class="flex-1 rounded-[7px] border border-[#b7c2db] bg-white px-[14px] py-[11px] text-center shadow-[0_5px_10px_#263d6520] dark:border-[#32466e] dark:bg-[#141f36] dark:text-[#dfe7ff]"
        >
          Site B
        </div>
        <div
          class="flex-1 rounded-[7px] border border-[#b7c2db] bg-white px-[14px] py-[11px] text-center shadow-[0_5px_10px_#263d6520] dark:border-[#32466e] dark:bg-[#141f36] dark:text-[#dfe7ff]"
        >
          Site C
        </div>
      </div>

      <div class="mt-[13px] text-[12px] text-[#4c5c80] dark:text-[#9cb0d9]">
        Dynamic service resolution
      </div>
    </div>
  </div>
</template>

<style scoped>
.connector-lines {
  height: 29px;
  width: 65%;
  border-inline: 1px solid #8b9dca;
  border-top: 1px solid #8b9dca;
  position: relative;
  margin-top: 14px;
}

.connector-lines::before {
  content: '';
  position: absolute;
  height: 44px;
  top: -15px;
  left: 50%;
  border-left: 1px solid #8b9dca;
}

:global(.dark) .connector-lines,
:global(.dark) .connector-lines::before {
  border-color: #4d6496;
}
</style>
