<script setup lang="ts">
import { RandomizedText } from "@/registry/spell-ui/randomized-text";
import { choose } from "@/i18n";
</script>

<template>
  <div class="flex justify-center items-center min-h-[200px]">
    <div class="flex flex-col items-start gap-4 max-w-2xl px-4">
      <RandomizedText
        split="chars"
        class-name="text-2xl md:text-3xl font-semibold tracking-tighter"
      >
        {{ choose("隆重推出 Spell UI", "Introducing Spell UI") }}
      </RandomizedText>
      <RandomizedText class-name="text-base font-[550] tracking-tight text-muted-foreground">
        {{ choose("这是一段示例文字，用来展示随机字符逐渐显现的动画效果，适合用于标题和短段落。", "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Animi architecto soluta modi facilis fugit possimus commodi! Ipsam delectus unde repellendus.") }}
      </RandomizedText>
    </div>
  </div>
</template>
