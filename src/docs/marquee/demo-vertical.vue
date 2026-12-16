<script setup lang="ts">
import { Marquee } from "@/registry/spell-ui/marquee";

const notifications = [
  { text: "New message received", time: "2 min ago", type: "info" },
  { text: "Upload completed", time: "5 min ago", type: "success" },
  { text: "Meeting starting soon", time: "10 min ago", type: "warning" },
  { text: "Task completed", time: "15 min ago", type: "success" },
  { text: "New follower", time: "20 min ago", type: "info" },
  { text: "System update available", time: "30 min ago", type: "warning" },
];

function dotClass(type: string) {
  if (type === "success") return "bg-green-500";
  if (type === "warning") return "bg-yellow-500";
  if (type === "info") return "bg-blue-500";
  return "";
}
</script>

<template>
  <div class="h-[300px]">
    <Marquee direction="up" class-name="h-full">
      <div
        v-for="(notification, index) in notifications"
        :key="index"
        class="mx-4 my-2 flex items-center gap-3 rounded-md border bg-card p-3"
      >
        <div class="h-2 w-2 rounded-full" :class="dotClass(notification.type)" />
        <div class="flex-1">
          <p class="text-sm font-medium">{{ notification.text }}</p>
          <p class="text-xs text-muted-foreground">{{ notification.time }}</p>
        </div>
      </div>
    </Marquee>
  </div>
</template>
