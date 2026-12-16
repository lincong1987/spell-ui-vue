<script setup lang="ts">
import { HighlightedText } from "@/registry/spell-ui/highlighted-text";
import { choose } from "@/i18n";
</script>

<template>
  <div class="text-2xl md:text-4xl font-medium tracking-[-.03em] flex items-center">
    {{ choose("你", "You") }}&nbsp;<HighlightedText>{{ choose("可以", "can") }}</HighlightedText>&nbsp;{{ choose("只管", "just") }}&nbsp;
    <HighlightedText :delay="0.4" from="left">{{ choose("把东西发出去。", "ship things.") }}</HighlightedText>
  </div>
</template>
