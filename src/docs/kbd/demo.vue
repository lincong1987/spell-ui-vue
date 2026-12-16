<script setup lang="ts">
import { Kbd } from "@/registry/spell-ui/kbd";

const items = [
  ["alt"],
  [{ display: "ENTER", key: "enter" }],
  ["space"],
  ["ctrl", "j"],
  [{ display: "HOLD", key: "H" }],
  ["up"],
];
</script>

<template>
  <div class="flex gap-4">
    <Kbd v-for="(keys, index) in items" :key="index" :keys="keys" listen-to-keyboard />
  </div>
</template>
