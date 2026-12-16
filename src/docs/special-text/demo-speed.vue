<script setup lang="ts">
import { SpecialText } from "@/registry/spell-ui/special-text";
import { choose } from "@/i18n";
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-4">
      <span class="text-sm text-muted-foreground w-20 font-mono">FAST:</span>
      <SpecialText :speed="10" class-name="text-lg" in-view>{{ choose("快速动效", "FAST ANIMATION") }}</SpecialText>
    </div>
    <div class="flex items-center gap-4">
      <span class="text-sm text-muted-foreground w-20 font-mono">NORMAL:</span>
      <SpecialText :speed="20" class-name="text-lg" in-view>{{ choose("标准速度", "NORMAL SPEED") }}</SpecialText>
    </div>
    <div class="flex items-center gap-4">
      <span class="text-sm text-muted-foreground w-20 font-mono">SLOW:</span>
      <SpecialText :speed="40" class-name="text-lg" in-view>{{ choose("慢速动效", "SLOW MOTION") }}</SpecialText>
    </div>
  </div>
</template>
