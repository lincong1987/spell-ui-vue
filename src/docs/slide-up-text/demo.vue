<script setup lang="ts">
import { SlideUpText } from "@/registry/spell-ui/slide-up-text";
import { choose } from "@/i18n";
</script>

<template>
  <SlideUpText
    split="words"
    class-name="text-2xl sm:text-4xl font-medium tracking-[-.03em]"
  >
    {{ choose("你只管把东西发出去。", "You can just ship things.") }}
  </SlideUpText>
</template>
