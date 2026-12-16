<script setup lang="ts">
import { BlurReveal } from "@/registry/spell-ui/blur-reveal";
import { choose } from "@/i18n";
</script>

<template>
  <BlurReveal class="text-2xl md:text-4xl font-medium tracking-[-.03em]">
    {{ choose("你只管把东西发出去。", "You can just ship things.") }}
  </BlurReveal>
</template>
