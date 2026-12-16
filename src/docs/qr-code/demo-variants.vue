<script setup lang="ts">
import { QRCode } from "@/registry/spell-ui/qr-code";

const variants = [
  { fgColor: "#c2410c" },
  { fgColor: "#1d4ed8" },
  { fgColor: "#15803d" },
];
</script>

<template>
  <div class="flex flex-wrap gap-6 items-center justify-center">
    <div
      v-for="variant in variants"
      :key="variant.fgColor"
      class="w-[105px] md:w-[140px] rounded-lg p-2 shadow-[0_0_0_1px_rgba(0,0,0,.08),_0px_2px_2px_rgba(0,0,0,.04)] dark:border dark:border-input [&_svg]:w-full [&_svg]:h-auto"
    >
      <QRCode
        value="https://spell.sh"
        :size="140"
        :fg-color="variant.fgColor"
        bg-color="var(--background)"
      />
    </div>
  </div>
</template>
