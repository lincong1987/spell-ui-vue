<script setup lang="ts">
import { CheckIcon, CopyIcon } from "@lucide/vue";
import { computed, onBeforeUnmount, ref } from "vue";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

const props = withDefaults(
  defineProps<{
    text: string;
    label: string;
    className?: string;
  }>(),
  { className: "" },
);

const copied = ref(false);
let timer: number | null = null;

const buttonClass = computed(() =>
  cn(
    "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
    props.className,
  ),
);

async function onClick() {
  if (await copyText(props.text)) {
    copied.value = true;
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      copied.value = false;
    }, 1500);
  }
}

onBeforeUnmount(() => {
  if (timer) window.clearTimeout(timer);
});
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :title="label"
    :class="buttonClass"
    @click="onClick"
  >
    <CheckIcon v-if="copied" class="size-4 text-green-500" />
    <CopyIcon v-else class="size-4" />
  </button>
</template>
