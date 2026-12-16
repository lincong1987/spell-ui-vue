<script setup lang="ts">
import { ref } from "vue";
import AnimatedGradient from "@/registry/spell-ui/animated-gradient";

const presets = ["Lava", "Prism", "Plasma", "Pulse", "Vortex", "Mist"] as const;
const activePreset = ref<(typeof presets)[number]>("Lava");
</script>

<template>
  <div class="relative min-h-[500px] w-full md:min-h-[350px] flex flex-col">
    <AnimatedGradient :style="{ zIndex: 0 }" :config="{ preset: activePreset }" />
    <div class="relative z-10 flex gap-2 p-4 flex-wrap">
      <button
        v-for="preset in presets"
        :key="preset"
        type="button"
        class="px-3 py-1 text-sm font-medium tracking-tight cursor-pointer rounded-full transition-colors"
        :class="
          activePreset === preset
            ? 'bg-foreground text-background'
            : 'bg-transparent text-foreground'
        "
        @click="activePreset = preset"
      >
        {{ preset }}
      </button>
    </div>
    <div class="relative z-10 flex-1 flex items-center justify-center">
      <p class="text-4xl font-semibold tracking-tighter text-foreground">
        {{ activePreset }}
      </p>
    </div>
  </div>
</template>
