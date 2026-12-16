<script setup lang="ts">
import { Kbd } from "@/registry/spell-ui/kbd";

const keysList = [
  ["command"],
  ["control"],
  ["alt"],
  ["up"],
  ["down"],
  ["left"],
  ["right"],
];
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Kbd v-for="(keys, index) in keysList" :key="index" :keys="keys" listen-to-keyboard />
  </div>
</template>
