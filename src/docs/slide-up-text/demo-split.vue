<script setup lang="ts">
import { SlideUpText } from "@/registry/spell-ui/slide-up-text";
import { choose } from "@/i18n";
</script>

<template>
  <div class="flex flex-col gap-8">
    <div>
      <span class="text-sm font-mono text-muted-foreground mb-2">BY WORDS</span>
      <SlideUpText split="words" class-name="text-xl font-medium">
        {{ choose("优美的动态文字", "Beautiful animated text") }}
      </SlideUpText>
    </div>
    <div>
      <span class="text-sm font-mono text-muted-foreground mb-2">BY CHARACTERS</span>
      <SlideUpText split="characters" :stagger="0.02" class-name="text-xl font-medium">
        {{ choose("你就是可以把东西发出去。", "You just can ship things.") }}
      </SlideUpText>
    </div>
    <div>
      <span class="text-sm font-mono text-muted-foreground mb-2">BY LINES</span>
      <SlideUpText split="lines" :stagger="0.2" class-name="text-xl font-medium" in-view>
        {{ choose("第一行\n第二行\n第三行", "First line\nSecond line\nThird line") }}
      </SlideUpText>
    </div>
  </div>
</template>
