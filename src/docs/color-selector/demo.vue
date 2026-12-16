<script setup lang="ts">
import { ColorSelector } from "@/registry/spell-ui/color-selector";
</script>

<template>
  <ColorSelector
    :colors="['red', 'blue', 'green', 'yellow', 'purple']"
    default-value="blue"
  />
</template>
