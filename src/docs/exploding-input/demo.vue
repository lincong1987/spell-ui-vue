<script setup lang="ts">
import { ExplodingInput } from "@/registry/spell-ui/exploding-input";

const content = [
  { key: "1", text: "🤩" },
  { key: "2", text: "👾" },
  { key: "3", text: "😺" },
  { key: "4", text: "👻" },
  { key: "5", text: "🎃" },
  { key: "6", text: "🖤" },
  { key: "7", text: "🗯️" },
];
</script>

<template>
  <label class="block w-full max-w-72">
    <input
      type="text"
      placeholder="try@spell.here"
      class="w-full p-0 h-10 text-base border-b bg-background font-medium placeholder:font-medium outline-none"
    />
    <ExplodingInput
      class-name="z-50"
      :direction="{ horizontal: 'left', vertical: 'top' }"
      :gravity="0.5"
      :duration="3"
      :count="3"
    >
      <span v-for="item in content" :key="item.key" class="text-4xl">{{ item.text }}</span>
    </ExplodingInput>
  </label>
</template>
