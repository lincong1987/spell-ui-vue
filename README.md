<div align="center">

# Spell UI · Vue 3

**A Vue 3 component library for Spell UI — 33 crafted components, 76 live examples, copy-paste source, with a bilingual gallery.**

[![Live Demo](https://img.shields.io/badge/demo-lincong1987.github.io%2Fspell--ui--vue-blue)](https://lincong1987.github.io/spell-ui-vue/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[English](./README.md) · [简体中文](./README.zh-CN.md) · [Components](#-components)

![Spell UI Vue — bilingual gallery with the Chart component](./.github/assets/gallery-chart.png)

</div>

## ✨ Overview

A **Vue 3 component library** with **33 components** and **76 interactive examples**. Components are plain Vue 3 TSX source files you copy into your app — there is no runtime package to adopt.

- **33 components, 76 live examples.** Display, text animation, button, input, feedback, background and interactive components, with consistent props, defaults and variants throughout.
- **Vue 3 TSX + SFC.** Components use `defineComponent` + `setup` + render functions; examples and the gallery shell are Vue single-file components.
- **Vue-native dependencies.** `motion` → `motion-v`, `@radix-ui/react-slot` → `reka-ui`'s `Primitive`, `lucide-react` → `@lucide/vue`, `embla-carousel-react` → `embla-carousel-vue`, `simple-icons` for brand marks. `three`, `qrcode` and `opentype.js` are used directly.
- **Bilingual gallery (中文 / EN).** Switch language in the header. Shell copy, component descriptions, example titles and example content all follow the selected language, persisted in `localStorage`; component source stays in English for a consistent API.
- **Theme-aware.** Light and dark themes follow `html.dark` and persist in `localStorage`; WebGL components react to the active theme.
- **Graceful fallbacks.** WebGL backgrounds keep their container look and console stays clean without WebGL/WebGL2; `FallbackAvatar` paints a 2D gradient fallback when WebGL is unavailable.

## 🧊 Components

| Group | Components | Examples |
| --- | --- | ---: |
| Display | `Chart` (5) · `PerspectiveBook` (2) · `Badge` (3) · `Kbd` (3) · `Marquee` (3) · `Tweet` (1) · `SpotifyCard` (2) · `LogosCarousel` (2) · `QRCode` (2) · `FallbackAvatar` (2) | 25 |
| Text Animations | `BlurReveal` (2) · `SpecialText` (2) · `ShimmerText` (2) · `HighlightedText` (2) · `SlideUpText` (3) · `TextMarquee` (2) · `WordsStagger` (3) · `Signature` (2) · `RandomizedText` (2) · `GradientWaveText` (1) | 21 |
| Buttons | `RichButton` (3) · `FlowButton` (3) · `CopyButton` (2) · `PopButton` (3) | 11 |
| Inputs | `ColorSelector` (3) · `LabelInput` (3) · `AnimatedCheckbox` (1) · `ExplodingInput` (1) | 8 |
| Feedback | `Spinner` (4) · `BarsSpinner` (2) | 6 |
| Backgrounds | `LightRays` (2) · `AnimatedGradient` (2) | 4 |
| Interactive | `TiltCard` (1) | 1 |

Props, defaults and behaviour live in each [component source](./src/registry/spell-ui); every export is also re-exported from [`src/registry/spell-ui/index.ts`](./src/registry/spell-ui/index.ts).

### Gallery preview

| Chart | Animated Gradient |
| --- | --- |
| ![Chart with hover tooltip](./.github/assets/gallery-chart.png) | ![Animated Gradient background](./.github/assets/gallery-gradient.png) |

| Light Rays | Spotify Card |
| --- | --- |
| ![Light Rays WebGL background](./.github/assets/gallery-lightrays.png) | ![Spotify Card with album cover and blurred backdrop](./.github/assets/gallery-spotify.png) |

## 🚀 Getting started

```bash
git clone https://github.com/lincong1987/spell-ui-vue.git
cd spell-ui-vue
npm install
npm run dev       # http://127.0.0.1:9865
```

| Script | Description |
| --- | --- |
| `npm run dev` | Start the gallery at `http://127.0.0.1:9865` |
| `npm run build` | Type-check with `vue-tsc` and build to `dist/` |
| `npm run preview` | Preview the production build |

For GitHub Pages the workflow builds with `VITE_BASE=/spell-ui-vue/` and copies `dist/index.html` to `dist/404.html`.

### Use the components in your project

Components are source files, not an npm package. Copy these folders into your app:

- `src/registry/spell-ui/` — all 33 components
- `src/components/ui/` — shared `Avatar`, `Button` and `Carousel` primitives
- `src/components/brand-icons.tsx` — `SiSpotify` / `SiX` icons
- `src/lib/` — `cn`, `asset`, `theme`, `tweet` helpers
- `public/LastoriaBoldRegular.otf` — font used by `Signature`

Install the dependencies those files import:

```bash
npm install vue motion-v @lucide/vue reka-ui class-variance-authority clsx tailwind-merge \
  embla-carousel-vue embla-carousel-autoplay simple-icons spotify-url-info \
  three qrcode opentype.js
npm install -D @types/three @types/qrcode @types/opentype.js
```

Requirements: **Vue 3.5+**, **Tailwind CSS v4**, and TypeScript with JSX support (`jsxImportSource: "vue"`). Import the theme tokens and Tailwind setup from [`src/index.css`](./src/index.css) or merge them into your own stylesheet.

```vue
<script setup lang="ts">
import { ref } from "vue";
import { AnimatedCheckbox } from "@/registry/spell-ui/animated-checkbox";
import { Badge } from "@/registry/spell-ui/badge";
import { Chart } from "@/registry/spell-ui/chart";

const done = ref(false);
</script>

<template>
  <Badge>Default</Badge>
  <AnimatedCheckbox title="Ship it" :default-checked="done" />
  <Chart
    :data="[12, 18, 15, 24, 31]"
    :labels="['Jan', 'Feb', 'Mar', 'Apr', 'May']"
    name="Demo"
  />
</template>
```

Assets referenced by components use the base-aware `asset()` helper from `src/lib/asset.ts`, so they work under any Vite `base` or GitHub Pages subpath.

## 🧱 Tech stack

- **Vue 3.5** + TypeScript 5.9, built with **Vite 8**
- **Tailwind CSS v4** via `@tailwindcss/vite` (`src/index.css`)
- **motion-v** for animations, **reka-ui** for primitives, **@lucide/vue** / **simple-icons** for icons
- **three.js**, **qrcode**, **opentype.js** for WebGL, QR and signature rendering
- **embla-carousel-vue** + **embla-carousel-autoplay** for carousels

## 📁 Project layout

```
src/
  registry/spell-ui/      # 33 Vue 3 components (TSX) + index.ts
  docs/<component>/       # 76 live examples (Vue SFC)
  components/ui/          # Avatar, Button, Carousel primitives
  components/brand-icons.tsx
  lib/                    # cn, theme, asset, tweet helpers, slot utilities
  gallery/catalog.json    # Component and example metadata
  i18n.ts                 # Language state and choose(zh, en)
  i18n/catalog.zh.ts      # Chinese descriptions and example titles
  i18n/demo.ts            # DOM-level localization for demo content
  App.vue / DemoCard.vue  # Bilingual gallery shell
  index.css               # Tailwind v4 theme and tokens
server/api.ts             # Vite dev/preview middleware for Spotify live lookups
public/                   # Logos, covers, favicon, font, static Spotify demo JSON
```

## 🌐 Localization

The gallery defaults to Chinese and remembers the last choice in `localStorage["spell-lang"]`; the header toggle switches between 中文 and EN and syncs `<html lang>`. Shell navigation, search, component descriptions, example titles and example content all translate. Technical names (component titles, API names, sample usernames) stay in their original form.

Example content is localized with a DOM-level observer (`src/i18n/demo.ts`) plus source-level `choose()` calls for split-text animations whose characters are rendered one per span. Switching language restores English originals.

## 🌗 Browser support & limitations

- **WebGL2** is used by `AnimatedGradient`; **WebGL** by `LightRays` and `FallbackAvatar`. Without WebGL, `AnimatedGradient` and `LightRays` keep their container background and `FallbackAvatar` falls back to a 2D gradient; no errors are thrown.
- **Tweet** fetches post data from the public `react-tweet.vercel.app` API at runtime, so it needs network access and the message can change availability over time.
- **SpotifyCard** requests `${BASE_URL}api/spotify/<track-id>.json`. The production site ships static fixtures for the four demo tracks (shown as "Spell UI Demo"); dynamic Spotify URLs only resolve when running `npm run dev` / `npm run preview` because they use the local `server/api.ts` middleware with live network lookups.
- Documentation pages are not included in this repository; the gallery covers all 33 components and 76 examples.
- The local API middleware (`server/api.ts`) uses `spotify-url-info` for live lookups and is excluded from the browser bundle; static hosting only serves the bundled demo fixtures.

## 🙏 Credits & license

- **Components and bilingual gallery** by [lincong1987](https://github.com/lincong1987).
- Tweet enrichment logic follows the MIT-licensed `react-tweet` utilities; brand marks come from `simple-icons`.

Released under the [MIT License](./LICENSE); see the license file for copyright notices.
