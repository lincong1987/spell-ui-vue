<script setup lang="ts">
import FallbackAvatar from "@/registry/spell-ui/fallback-avatar";

const names = ["spell", "max", "hugh", "diana", "solo"];
</script>

<template>
  <div class="flex items-center gap-3">
    <div v-for="name in names" :key="name" class="flex flex-col items-center gap-1">
      <FallbackAvatar class-name="border" :name="name" :size="32" />
      <span class="text-[11px] text-muted-foreground">{{ name }}</span>
    </div>
  </div>
</template>
