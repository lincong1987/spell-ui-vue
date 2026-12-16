<script setup lang="ts">
import {
  MenuIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  XIcon,
} from "@lucide/vue";
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import CopyButton from "@/components/CopyButton.vue";
import DemoCard from "@/DemoCard.vue";
import catalogJson from "@/gallery/catalog.json";
import { choose, lang, setLang, type Lang } from "@/i18n";
import { categoryZh, componentDescriptionZh } from "@/i18n/catalog.zh";
import { isDark, setTheme } from "@/lib/theme";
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

interface Category {
  key: string;
  label: string;
  count: number;
}

const catalog = catalogJson as unknown as {
  categories: Category[];
  components: ComponentEntry[];
};

function initialSelection(): string {
  const fromHash = window.location.hash.replace(/^#\/?/, "");
  return catalog.components.some((component) => component.name === fromHash)
    ? fromHash
    : catalog.components[0].name;
}

const selected = ref(initialSelection());
const query = ref("");
const navOpen = ref(false);
const searchRef = ref<HTMLInputElement | null>(null);

const component = computed(
  () =>
    catalog.components.find((item) => item.name === selected.value) ??
    catalog.components[0],
);

const categoryLabel = (key: string) =>
  lang.value === "zh"
    ? (categoryZh[key] ?? catalog.categories.find((c) => c.key === key)?.label ?? key)
    : catalog.categories.find((c) => c.key === key)?.label ?? key;

const descriptionOf = (item: ComponentEntry) =>
  lang.value === "zh"
    ? (componentDescriptionZh[item.name] ?? item.description)
    : item.description;

const titleOf = (item: ComponentEntry) => item.title;

const dependencyMap: Record<string, string> = {
  motion: "motion-v",
  "@radix-ui/react-slot": "reka-ui",
  "react-hotkeys-hook": "内置键盘监听",
  "lucide-react": "@lucide/vue",
  "react-tweet": "内置 useTweet",
  "@icons-pack/react-simple-icons": "simple-icons",
};

const dependenciesOf = (item: ComponentEntry) =>
  item.dependencies.map((dep) => dependencyMap[dep] ?? dep);

const filtered = computed(() => {
  const needle = query.value.trim().toLowerCase();
  if (!needle) return catalog.components;
  return catalog.components.filter((item) =>
    [
      item.title,
      item.name,
      item.description,
      item.category,
      componentDescriptionZh[item.name] ?? "",
      categoryZh[item.category] ?? "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(needle),
  );
});

const grouped = computed(() =>
  catalog.categories
    .map((category) => ({
      ...category,
      label: categoryLabel(category.key),
      items: filtered.value.filter((item) => item.category === category.key),
    }))
    .filter((group) => group.items.length > 0),
);

const totalExamples = computed(() =>
  catalog.components.reduce((sum, item) => sum + item.examples.length, 0),
);

const installCommand = computed(
  () => `pnpm dlx shadcn@latest add @spell/${component.value.name}`,
);

const selectComponent = (name: string) => {
  selected.value = name;
  navOpen.value = false;
  if (window.location.hash !== `#/${name}`) {
    window.location.hash = `#/${name}`;
  }
  window.scrollTo({ top: 0 });
};

const onHashChange = () => {
  const next = window.location.hash.replace(/^#\/?/, "");
  if (catalog.components.some((item) => item.name === next)) {
    selected.value = next;
  }
};

const onKeydown = (event: KeyboardEvent) => {
  const target = event.target as HTMLElement | null;
  const typing =
    target &&
    (target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.isContentEditable);
  if (event.key === "Escape") {
    navOpen.value = false;
  }
  if (event.key === "/" && !typing) {
    event.preventDefault();
    searchRef.value?.focus();
  }
};

onMounted(() => {
  window.addEventListener("hashchange", onHashChange);
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("hashchange", onHashChange);
  window.removeEventListener("keydown", onKeydown);
});

const switchLang = (next: Lang) => {
  setLang(next);
};

const toggleTheme = () => {
  setTheme(isDark.value ? "light" : "dark");
};
</script>

<template>
  <div class="min-h-dvh bg-background font-sans text-foreground antialiased">
    <button
      v-if="navOpen"
      type="button"
      :aria-label="choose('关闭导航', 'Close navigation')"
      class="fixed inset-0 z-30 cursor-default bg-black/50 lg:hidden"
      @click="navOpen = false"
    />

    <aside
      data-sidebar
      :class="
        cn(
          'fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col border-r border-border bg-background transition-transform duration-200 lg:translate-x-0',
          navOpen ? 'translate-x-0' : '-translate-x-full',
        )
      "
    >
      <div class="flex h-14 items-center justify-between border-b border-border px-4">
        <div class="flex items-center gap-2">
          <svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
            <path
              d="M12 2.4c.45 5.2 2 6.75 7.2 7.2-5.2.45-6.75 2-7.2 7.2-.45-5.2-2-6.75-7.2-7.2 5.2-.45 6.75-2 7.2-7.2Z"
              fill="currentColor"
            />
            <path
              d="M18.6 15.4c.15 1.75.7 2.3 2.45 2.45-1.75.15-2.3.7-2.45 2.45-.15-1.75-.7-2.3-2.45-2.45 1.75-.15 2.3-.7 2.45-2.45Z"
              fill="currentColor"
              opacity="0.55"
            />
          </svg>
          <span class="text-[15px] font-semibold tracking-tight">Spell UI Vue</span>
        </div>
        <button
          type="button"
          :aria-label="choose('关闭导航', 'Close navigation')"
          class="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-muted lg:hidden"
          @click="navOpen = false"
        >
          <XIcon class="size-4" />
        </button>
      </div>

      <div class="border-b border-border p-3">
        <label
          class="flex items-center gap-2 rounded-md border border-border bg-muted/30 px-2.5 py-1.5 focus-within:ring-1 focus-within:ring-ring"
        >
          <SearchIcon class="size-3.5 shrink-0 text-muted-foreground" />
          <input
            ref="searchRef"
            v-model="query"
            :placeholder="choose('搜索组件…', 'Search components…')"
            :aria-label="choose('搜索组件', 'Search components')"
            class="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd
            class="hidden rounded border border-border px-1 font-mono text-[10px] text-muted-foreground sm:inline"
          >
            /
          </kbd>
        </label>
      </div>

      <nav class="flex-1 overflow-y-auto px-3 py-4">
        <p
          v-if="grouped.length === 0"
          class="px-2 py-6 text-sm text-muted-foreground"
        >
          {{ choose(`没有匹配「${query.trim()}」的组件`, `No components match “${query.trim()}”`) }}
        </p>
        <div v-for="group in grouped" :key="group.key" class="mb-5">
          <div class="mb-1.5 flex items-center justify-between px-2">
            <span
              class="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              {{ group.label }}
            </span>
            <span
              class="font-mono text-[10px] tabular-nums text-muted-foreground"
            >
              {{ group.items.length }}
            </span>
          </div>
          <ul class="space-y-0.5">
            <li v-for="item in group.items" :key="item.name">
              <button
                type="button"
                :data-component="item.name"
                :aria-current="item.name === component.name ? 'page' : undefined"
                :class="
                  cn(
                    'flex w-full cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-left text-sm transition-colors',
                    item.name === component.name
                      ? 'bg-muted font-medium text-foreground'
                      : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                  )
                "
                @click="selectComponent(item.name)"
              >
                <span class="truncate">{{ titleOf(item) }}</span>
                <span
                  class="ml-2 font-mono text-[10px] tabular-nums text-muted-foreground"
                >
                  {{ item.examples.length }}
                </span>
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <div class="border-t border-border px-4 py-3 text-xs text-muted-foreground">
        <span class="font-mono tabular-nums">
          {{ choose(`${catalog.components.length} 组件 · ${totalExamples} 示例`, `${catalog.components.length} components · ${totalExamples} examples`) }}
        </span>
      </div>
    </aside>

    <div class="lg:pl-[280px]">
      <header
        class="sticky top-0 z-20 flex h-14 items-center justify-between gap-4 border-b border-border bg-background/85 px-4 backdrop-blur md:px-8"
      >
        <div class="flex min-w-0 items-center gap-3">
          <button
            type="button"
            :aria-label="choose('打开导航', 'Open navigation')"
            class="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-muted lg:hidden"
            @click="navOpen = true"
          >
            <MenuIcon class="size-4" />
          </button>
          <div
            class="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground"
          >
            <span class="hidden sm:inline">{{ choose("组件", "Components") }}</span>
            <span class="hidden text-muted-foreground/50 sm:inline">/</span>
            <span class="truncate font-medium text-foreground">
              {{ component.title }}
            </span>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <div
            class="inline-flex items-center rounded-md border border-border p-0.5"
            role="group"
            :aria-label="choose('语言', 'Language')"
          >
            <button
              type="button"
              data-lang="zh"
              :aria-pressed="lang === 'zh'"
              :class="
                cn(
                  'cursor-pointer rounded px-2 py-1 text-xs transition-colors',
                  lang === 'zh'
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )
              "
              @click="switchLang('zh')"
            >
              中文
            </button>
            <button
              type="button"
              data-lang="en"
              :aria-pressed="lang === 'en'"
              :class="
                cn(
                  'cursor-pointer rounded px-2 py-1 text-xs transition-colors',
                  lang === 'en'
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )
              "
              @click="switchLang('en')"
            >
              EN
            </button>
          </div>
          <button
            type="button"
            :aria-label="choose('切换亮暗主题', 'Toggle light / dark theme')"
            :title="choose('切换亮暗主题', 'Toggle light / dark theme')"
            data-theme-toggle
            class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            @click="toggleTheme"
          >
            <SunIcon v-if="isDark" class="size-4" />
            <MoonIcon v-else class="size-4" />
          </button>
        </div>
      </header>

      <main class="mx-auto w-full max-w-[1240px] px-4 py-8 md:px-10 md:py-12">
        <article
          :data-component-view="component.name"
          class="space-y-10"
        >
          <header class="space-y-5">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span
                class="rounded-full border border-border px-2.5 py-1 font-mono uppercase tracking-wider text-muted-foreground"
              >
                {{ categoryLabel(component.category) }}
              </span>
              <span class="font-mono text-muted-foreground">
                {{ choose(`${component.examples.length} 个示例`, `${component.examples.length} examples`) }}
              </span>
              <span
                v-if="component.dependencies.length > 0"
                class="font-mono text-muted-foreground"
              >
                · {{ choose("依赖", "deps") }} {{ dependenciesOf(component).join(", ") }}
              </span>
            </div>
            <div class="space-y-3">
              <h1 class="text-4xl font-medium tracking-tight md:text-5xl">
                {{ component.title }}
              </h1>
              <p
                class="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                {{ descriptionOf(component) }}
              </p>
            </div>
            <div
              class="flex max-w-xl items-center gap-2 rounded-lg border border-border bg-muted/30 py-1.5 pl-3 pr-1"
            >
              <span class="font-mono text-xs text-muted-foreground">$</span>
              <code
                class="flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs md:text-sm"
              >
                {{ installCommand }}
              </code>
              <CopyButton
                :text="installCommand"
                :label="choose('复制安装命令', 'Copy install command')"
              />
            </div>
          </header>

          <div class="space-y-12">
            <DemoCard
              v-for="(example, index) in component.examples"
              :key="`${component.name}/${example.file}`"
              :component="component"
              :example="example"
              :index="index"
            />
          </div>
        </article>

        <footer
          class="mt-16 border-t border-border pt-6 text-xs text-muted-foreground"
        >
          <p>
            {{ choose("Spell UI Vue · 33 个组件 / 76 个示例", "Spell UI Vue · 33 components / 76 examples") }}
          </p>
        </footer>
      </main>
    </div>
  </div>
</template>
