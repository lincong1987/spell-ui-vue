<script setup lang="ts">
import { ref } from "vue";
import { ColorSelector } from "@/registry/spell-ui/color-selector";

const selectedColor = ref("purple");
</script>

<template>
  <div class="flex flex-col gap-4 items-center">
    <ColorSelector
      :colors="['red', 'blue', 'green', 'yellow', 'purple', 'pink', 'orange']"
      :default-value="selectedColor"
      :on-color-select="(color: string) => (selectedColor = color)"
    />
    <p class="text-sm text-muted-foreground">
      Selected color: <span class="font-semibold">{{ selectedColor }}</span>
    </p>
  </div>
</template>
