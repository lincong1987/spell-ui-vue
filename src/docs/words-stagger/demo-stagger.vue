<script setup lang="ts">
import { WordsStagger } from "@/registry/spell-ui/words-stagger";
import { choose } from "@/i18n";

const staggers = [
  { label: "SMALL STAGGER (0.05s)", stagger: 0.05 },
  { label: "NORMAL STAGGER (0.1s)", stagger: 0.1 },
  { label: "LARGE STAGGER (0.2s)", stagger: 0.2 },
];
</script>

<template>
  <div class="flex flex-col gap-8">
    <div v-for="item in staggers" :key="item.label" class="space-y-2">
      <p class="text-sm text-muted-foreground font-mono">{{ item.label }}</p>
      <WordsStagger :stagger="item.stagger" class-name="text-xl font-medium" in-view>
        {{ choose("你只管把东西发出去。", "You can just ship things.") }}
      </WordsStagger>
    </div>
  </div>
</template>
