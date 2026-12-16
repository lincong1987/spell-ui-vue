import type { Component } from "vue";

const demoModules = import.meta.glob("../docs/*/*.vue", { eager: true }) as Record<
  string,
  Record<string, unknown>
>;

const demoRawSources = import.meta.glob("../docs/*/*.vue", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

function keyOf(component: string, file: string) {
  return `../docs/${component}/${file}.vue`;
}

export function getDemoComponent(
  component: string,
  file: string,
): Component | null {
  const mod = demoModules[keyOf(component, file)];
  if (!mod) return null;
  const candidate =
    mod.default ?? Object.values(mod).find((value) => value != null);
  return candidate ? (candidate as Component) : null;
}

export function getDemoSource(component: string, file: string): string {
  return demoRawSources[keyOf(component, file)] ?? "";
}
