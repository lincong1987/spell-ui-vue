<script setup lang="ts">
import { Signature } from "@/registry/spell-ui/signature";
</script>

<template>
  <div class="flex w-full items-center justify-center">
    <Signature
      class-name="h-auto max-w-full dark:invert-100"
      text="Spell Studio"
      :font-size="16"
      color="#1D1D1F"
    />
  </div>
</template>
