<script setup lang="ts">
import { Badge } from "@/registry/spell-ui/badge";

const variants = [
  ["red", "Red"],
  ["blue", "Blue"],
  ["green", "Green"],
  ["yellow", "Yellow"],
  ["purple", "Purple"],
  ["pink", "Pink"],
  ["orange", "Orange"],
  ["cyan", "Cyan"],
  ["indigo", "Indigo"],
  ["violet", "Violet"],
  ["rose", "Rose"],
  ["amber", "Amber"],
  ["lime", "Lime"],
  ["emerald", "Emerald"],
  ["sky", "Sky"],
  ["fuchsia", "Fuchsia"],
] as const;
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Badge v-for="[variant, label] in variants" :key="variant" :variant="variant">
      {{ label }}
    </Badge>
  </div>
</template>
