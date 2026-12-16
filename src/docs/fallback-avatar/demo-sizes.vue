<script setup lang="ts">
import FallbackAvatar from "@/registry/spell-ui/fallback-avatar";

const sizes = [20, 28, 36, 44] as const;
</script>

<template>
  <div class="flex items-end gap-3">
    <div v-for="size in sizes" :key="size" class="flex flex-col items-center gap-1">
      <FallbackAvatar class-name="border" name="spell" :size="size" />
      <span class="text-[11px] text-muted-foreground">{{ size }}px</span>
    </div>
  </div>
</template>
