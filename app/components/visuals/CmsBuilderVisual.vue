<template>
  <div
    aria-hidden="true"
    class="flex h-[205px] items-center justify-center overflow-hidden bg-[#dce4ff] p-[25px] nav:h-[228px]"
  >
    <div
      class="w-[85%] max-w-[392px] overflow-hidden rounded-[7px] border border-[#c8d1e7] bg-white shadow-[0_12px_35px_#24386d30]"
    >
      <div class="flex h-[27px] items-center gap-[4px] border-b border-line bg-[#f3f5fa] p-[8px]">
        <div class="size-[6px] rounded-full bg-[#b0bcda]" />
        <div class="size-[6px] rounded-full bg-[#b0bcda]" />
        <div class="size-[6px] rounded-full bg-[#b0bcda]" />
        <span class="ml-[6px] text-[9px] text-[#677ba8]">Page builder</span>
      </div>

      <div class="flex h-[135px]">
        <aside class="flex w-[30%] flex-col gap-[5px] bg-[#f4f5fb] p-[8px] text-[9px]">
          <b>Components</b>
          <i class="rounded-[4px] border border-[#d9def0] bg-white p-[3px] not-italic">Heading</i>
          <i class="rounded-[4px] border border-[#d9def0] bg-white p-[3px] not-italic">Image</i>
          <i class="rounded-[4px] border border-[#d9def0] bg-white p-[3px] not-italic">Layout</i>
          <i class="rounded-[4px] border border-[#d9def0] bg-white p-[3px] not-italic">Form</i>
        </aside>

        <div class="w-[70%] p-[10px]">
          <div class="h-[8px] w-full rounded-[3px] bg-[#ccd6ee]" />
          <div
            class="my-[10px] flex flex-col gap-[5px] border border-dashed border-[#6b86f2] bg-[#e6eaff] px-[10px] py-[16px]"
          >
            <div class="h-[6px] w-[58%] rounded-[3px] bg-[#8ba1f0]" />
            <div class="h-[6px] w-[85%] rounded-[3px] bg-[#bcc8f3]" />
            <div class="h-[6px] w-[30%] rounded-[3px] bg-brand" />
          </div>
          <div class="flex gap-[6px]">
            <span class="h-[25px] flex-1 rounded-[3px] bg-[#dbe1f1]" />
            <span class="h-[25px] flex-1 rounded-[3px] bg-[#dbe1f1]" />
            <span class="h-[25px] flex-1 rounded-[3px] bg-[#dbe1f1]" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
