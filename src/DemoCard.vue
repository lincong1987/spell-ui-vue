<script setup lang="ts">
import { Code2Icon, EyeIcon } from "@lucide/vue";
import { computed, ref } from "vue";
import CopyButton from "@/components/CopyButton.vue";
import { getDemoComponent, getDemoSource } from "@/gallery/demos";
import { useDemoLocalizer } from "@/i18n/demo";
import { choose, lang } from "@/i18n";
import { exampleTitleZh } from "@/i18n/catalog.zh";
import { cn } from "@/lib/utils";

interface Example {
  title: string;
  file: string;
  className: string;
}

interface ComponentEntry {
  name: string;
  title: string;
  description: string;
  category: string;
  dependencies: string[];
  examples: Example[];
}

const props = defineProps<{
  component: ComponentEntry;
  example: Example;
  index: number;
}>();

const showCode = ref(false);
const previewRef = ref<HTMLElement | null>(null);

const Demo = computed(() => getDemoComponent(props.component.name, props.example.file));
const source = computed(() => getDemoSource(props.component.name, props.example.file));
const displayTitle = computed(() => {
  if (lang.value === "en") return props.example.title;
  return exampleTitleZh[`${props.component.name}/${props.example.file}`] ?? props.example.title;
});

useDemoLocalizer(previewRef);

const previewClass = computed(() =>
  cn(
    "preview not-prose flex h-full min-h-64 w-full items-center justify-center overflow-hidden rounded-xl border border-border p-10 md:min-h-80",
    props.example.className,
  ),
);

const tabListLabel = computed(() => choose("预览或查看代码", "Preview or view code"));
</script>

<template>
  <section
    class="space-y-3"
    :data-example="example.file"
    :data-example-title="example.title"
  >
    <div class="flex items-end justify-between gap-4">
      <div class="flex items-baseline gap-3">
        <span class="font-mono text-xs tabular-nums text-muted-foreground">
          {{ String(index + 1).padStart(2, "0") }}
        </span>
        <h3 class="text-lg font-medium tracking-tight">
          {{ displayTitle }}
        </h3>
      </div>
      <div
        class="inline-flex items-center rounded-lg border border-border p-0.5"
        role="tablist"
        :aria-label="tabListLabel"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="!showCode"
          :class="
            cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors',
              !showCode
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )
          "
          @click="showCode = false"
        >
          <EyeIcon class="size-3.5" />
          {{ choose("预览", "Preview") }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="showCode"
          :class="
            cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors',
              showCode
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )
          "
          @click="showCode = true"
        >
          <Code2Icon class="size-3.5" />
          {{ choose("代码", "Code") }}
        </button>
      </div>
    </div>

    <div
      v-if="!Demo"
      class="rounded-xl border border-destructive/40 p-4 text-sm text-destructive"
    >
      {{ choose(`示例 ${component.name}/${example.file} 未找到`, `Example ${component.name}/${example.file} not found`) }}
    </div>

    <div
      v-else-if="showCode"
      class="relative overflow-hidden rounded-xl border border-border bg-muted/30"
    >
      <div class="absolute right-2 top-2 z-10">
        <CopyButton
          :text="source"
          :label="choose('复制示例代码', 'Copy example code')"
        />
      </div>
      <pre class="max-h-[420px] overflow-auto p-4 pr-12 font-mono text-xs leading-relaxed"><code>{{ source }}</code></pre>
    </div>

    <div
      v-else
      ref="previewRef"
      :data-demo="`${component.name}/${example.file}`"
      :class="previewClass"
    >
      <component :is="Demo" :key="lang" />
    </div>
  </section>
</template>
