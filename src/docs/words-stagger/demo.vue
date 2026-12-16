<script setup lang="ts">
import { WordsStagger } from "@/registry/spell-ui/words-stagger";
import { choose } from "@/i18n";
</script>

<template>
  <div class="flex items-center justify-center">
    <WordsStagger class-name="text-2xl md:text-3xl font-[550] tracking-tight max-w-[600px]">
      {{ choose("Spell UI 是一套开源的精美组件集合，对用户友好，可与各类框架和 AI 模型无缝集成。", "Spell UI is an open source collection of elegant, user friendly components that seamlessly integrate with frameworks and AI models.") }}
    </WordsStagger>
  </div>
</template>
