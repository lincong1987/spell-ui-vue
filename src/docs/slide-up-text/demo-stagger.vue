<script setup lang="ts">
import { SlideUpText } from "@/registry/spell-ui/slide-up-text";
import { choose } from "@/i18n";
</script>

<template>
  <div class="flex flex-col gap-8">
    <div>
      <span class="text-sm font-mono text-muted-foreground mb-2">FROM FIRST</span>
      <SlideUpText from="first" class-name="text-xl font-medium" in-view>
        {{ choose("从第一个词开始", "Animation from first word") }}
      </SlideUpText>
    </div>
    <div>
      <span class="text-sm font-mono text-muted-foreground mb-2">FROM LAST</span>
      <SlideUpText from="last" class-name="text-xl font-medium" in-view>
        {{ choose("从最后一个词开始", "Animation from last word") }}
      </SlideUpText>
    </div>
    <div>
      <span class="text-sm font-mono text-muted-foreground mb-2">FROM CENTER</span>
      <SlideUpText from="center" class-name="text-xl font-medium" in-view>
        {{ choose("从中心向两侧展开", "Animation from center outward") }}
      </SlideUpText>
    </div>
  </div>
</template>
