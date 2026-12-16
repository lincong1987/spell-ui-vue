<script setup lang="ts">
import { TextMarquee } from "@/registry/spell-ui/text-marquee";

const speeds = [
  { speed: 0.5, items: ["Tomato", "Apple", "Carrot", "Lettuce", "Onion"] },
  { speed: 1, items: ["Tomato", "Apple", "Carrot", "Lettuce", "Onion"] },
  { speed: 2, items: ["Tomato", "Apple", "Carrot", "Lettuce", "Onion"] },
];
</script>

<template>
  <div class="flex gap-8">
    <div v-for="group in speeds" :key="group.speed" class="space-y-2">
      <p class="text-sm text-muted-foreground">Speed: {{ group.speed }}</p>
      <TextMarquee :speed="group.speed">
        <p v-for="item in group.items" :key="item" class="text-xl font-medium">
          {{ item }}
        </p>
      </TextMarquee>
    </div>
  </div>
</template>
