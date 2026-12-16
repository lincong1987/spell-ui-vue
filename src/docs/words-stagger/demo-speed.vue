<script setup lang="ts">
import { WordsStagger } from "@/registry/spell-ui/words-stagger";
import { choose } from "@/i18n";

const speeds = [
  { label: "SLOW (1)", speed: 1 },
  { label: "NORMAL (0.5)", speed: 0.5 },
  { label: "FAST (0.3)", speed: 0.3 },
];
</script>

<template>
  <div class="flex flex-col gap-8">
    <div v-for="item in speeds" :key="item.label" class="space-y-2">
      <p class="text-sm font-mono text-muted-foreground">{{ item.label }}</p>
      <WordsStagger :speed="item.speed" class-name="text-xl font-medium" in-view>
        {{ choose("你只管把东西发出去。", "You can just ship things.") }}
      </WordsStagger>
    </div>
  </div>
</template>
