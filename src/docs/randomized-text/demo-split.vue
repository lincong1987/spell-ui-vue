<script setup lang="ts">
import { RandomizedText } from "@/registry/spell-ui/randomized-text";
import { choose } from "@/i18n";
</script>

<template>
  <div class="flex flex-col justify-start items-center min-h-[200px] w-[500px] gap-4">
    <div class="flex flex-col items-start gap-1 justif-start">
      <span class="text-sm font-mono text-muted-foreground">BY CHARACTERS</span>
      <RandomizedText
        split="chars"
        class-name="text-base tracking-tight font-medium"
        in-view
      >
        {{ choose("这是一段示例文字，用来展示随机字符逐渐显现的动画效果。", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis debitis ipsam saepe incidunt laboriosam eaque quasi commodi beatae excepturi quos!") }}
      </RandomizedText>
    </div>
    <div class="flex flex-col items-start gap-1 justif-start">
      <span class="text-sm font-mono text-muted-foreground">BY WORDS</span>
      <RandomizedText class-name="text-base tracking-tight font-medium" in-view>
        {{ choose("这是一段示例文字，用来展示随机字符逐渐显现的动画效果。", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis debitis ipsam saepe incidunt laboriosam eaque quasi commodi beatae excepturi quos!") }}
      </RandomizedText>
    </div>
  </div>
</template>
