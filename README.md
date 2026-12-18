<div align="center">

# Spell UI Vue

**A Vue 3 component library — 33 crafted components, 76 live examples, TypeScript types, standalone styles, and a bilingual gallery.**

[![npm version](https://img.shields.io/npm/v/spell-ui-vue.svg)](https://www.npmjs.com/package/spell-ui-vue)
[![Live Demo](https://img.shields.io/badge/demo-lincong1987.github.io%2Fspell--ui--vue-blue)](https://lincong1987.github.io/spell-ui-vue/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[English](./README.md) · [简体中文](./README.zh-CN.md) · [Components](#-components)

![Spell UI Vue — bilingual gallery with the Chart component](./.github/assets/gallery-chart.png)

</div>

## ✨ Overview

**Spell UI Vue** is a **Vue 3 component library** with **33 components** and **76 interactive examples**. Install the compiled package from npm, or copy the Vue 3 TSX source into your app.

- **33 components, 76 live examples.** Display, text animation, button, input, feedback, background and interactive components, with consistent props, defaults and variants throughout.
- **Vue 3 TSX + SFC.** Components use `defineComponent` + `setup` + render functions; examples and the gallery shell are Vue single-file components.
- **Vue-native dependencies.** `motion-v` for animation, `reka-ui` for primitives, `@lucide/vue` and `simple-icons` for icons, plus `three`, `qrcode` and `opentype.js` for WebGL, QR and signature rendering.
- **Bilingual gallery (中文 / EN).** Switch language in the header. Shell copy, component descriptions, example titles and example content all follow the selected language, persisted in `localStorage`; component source stays in English for a consistent API.
- **Theme-aware.** Light and dark themes follow `html.dark` and persist in `localStorage`; WebGL components react to the active theme.
- **Graceful fallbacks.** WebGL backgrounds keep their container look and console stays clean without WebGL/WebGL2; `FallbackAvatar` paints a 2D gradient fallback when WebGL is unavailable.

## 📦 Install

```bash
npm install spell-ui-vue
```

`vue` `^3.5` is the only peer dependency. The package ships:

- ESM modules with preserved per-component files for tree-shaking (`dist-lib/index.js`, `dist-lib/registry/spell-ui/*.js`)
- TypeScript declarations (`dist-lib/index.d.ts` and matching module declarations)
- A self-contained stylesheet (`spell-ui-vue/style.css`) with compiled component utilities, design tokens, Tailwind preflight, and bundled Geist / Geist Mono / DynaPuff fonts
- The `Signature` font asset inside the package

Import the stylesheet once and use named exports from the package root:

```ts
// main.ts
import { createApp } from "vue";
import "spell-ui-vue/style.css";
import App from "./App.vue";

createApp(App).mount("#app");
```

```vue
<script setup lang="ts">
import { ref } from "vue";
import { AnimatedCheckbox, Badge, Chart } from "spell-ui-vue";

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

You do not need a Tailwind setup in the consuming app: `style.css` already contains the component styles and tokens. Toggle dark mode by adding or removing the `dark` class on `<html>` (or an ancestor element). Theme tokens can be overridden through the CSS variables defined in [`src/styles/theme.css`](./src/styles/theme.css).

### SpotifyCard data

`SpotifyCard` accepts `url`, `apiBase` (default `/api/spotify`), `fetcher`, and `resolveImage`.

- Default request: `GET <apiBase>/<track-id>.json` for track URLs, or `GET <apiBase>?url=<encoded-url>` otherwise. The response shape is `{ title, artist, image, link, audio? }`.
- Or pass `fetcher: ({ url, trackId }) => Promise<SpotifyTrack>` to load data from your own backend.
- Cover URLs are rendered as returned. If your API returns relative paths, pass `resolveImage` to convert them to absolute or base-aware URLs.

```vue
<SpotifyCard
  url="https://open.spotify.com/track/0DTSnA1bcVI5niJzoyBPyZ"
  api-base="/api/spotify"
  :resolve-image="(src) => new URL(src, window.location.origin).href"
/>
```

### Copy the source instead

The full Vue 3 TSX source is in the repository. Copy `src/registry/spell-ui/` (components, `index.ts`, and the bundled `assets/LastoriaBoldRegular.otf`), `src/components/brand-icons.tsx`, and `src/lib/{utils,slots,tweet}.ts` into your app. Runtime packages: `vue`, `motion-v`, `@lucide/vue`, `reka-ui`, `class-variance-authority`, `clsx`, `tailwind-merge`, `simple-icons`, `three`, `qrcode`, `opentype.js`. Source-copy projects need Tailwind CSS v4 with the theme in [`src/styles/theme.css`](./src/styles/theme.css), TypeScript JSX support (`jsxImportSource: "vue"`), and the `@` path alias pointing at `src` (or adjust the imports). The gallery-only examples also use `src/components/ui/` and `src/docs/`.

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

Props, defaults and behaviour live in each [component source](./src/registry/spell-ui); every component is exported from [`src/index.ts`](./src/index.ts) and [`src/registry/spell-ui/index.ts`](./src/registry/spell-ui/index.ts).

### Gallery preview

| Chart | Animated Gradient |
| --- | --- |
| ![Chart with hover tooltip](./.github/assets/gallery-chart.png) | ![Animated Gradient background](./.github/assets/gallery-gradient.png) |

| Light Rays | Spotify Card |
| --- | --- |
| ![Light Rays WebGL background](./.github/assets/gallery-lightrays.png) | ![Spotify Card with album cover and blurred backdrop](./.github/assets/gallery-spotify.png) |

## 🚀 Run the gallery locally

```bash
git clone https://github.com/lincong1987/spell-ui-vue.git
cd spell-ui-vue
npm install
npm run dev       # http://127.0.0.1:9865
```

| Script | Description |
| --- | --- |
| `npm run dev` | Start the gallery at `http://127.0.0.1:9865` |
| `npm run build` | Type-check with `vue-tsc` and build the gallery to `dist/` |
| `npm run build:lib` | Build the npm library to `dist-lib/` (JS, `.d.ts`, `style.css`, fonts) |
| `npm run preview` | Preview the production gallery build |

For GitHub Pages the workflow builds with `VITE_BASE=/spell-ui-vue/` and copies `dist/index.html` to `dist/404.html`.

## 🧱 Tech stack

- **Vue 3.5** + TypeScript 5.9, built with **Vite 8**
- **Tailwind CSS v4** via `@tailwindcss/vite` (gallery theme in `src/index.css`; shared tokens in `src/styles/theme.css`; library CSS in `src/styles/library.css`)
- **motion-v** for animations, **reka-ui** for primitives, **@lucide/vue** / **simple-icons** for icons
- **three.js**, **qrcode**, **opentype.js** for WebGL, QR and signature rendering
- **embla-carousel-vue** + **embla-carousel-autoplay** for gallery carousels

## 📁 Project layout

```
src/
  index.ts                # npm package entry: exports all components and public types
  registry/spell-ui/      # 33 Vue 3 components (TSX) + index.ts + assets/ (Signature font)
  docs/<component>/       # 76 live examples (Vue SFC)
  components/ui/          # Avatar, Button, Carousel primitives (gallery examples)
  components/brand-icons.tsx
  lib/                    # cn, slots, tweet helpers; theme and asset helpers for the gallery
  styles/theme.css        # Shared tokens, dark variant, keyframes, fonts, base layer
  styles/library.css      # Standalone library stylesheet (components only)
  gallery/catalog.json    # Component and example metadata
  i18n.ts                 # Language state and choose(zh, en)
  i18n/catalog.zh.ts      # Chinese descriptions and example titles
  i18n/demo.ts            # DOM-level localization for demo content
  App.vue / DemoCard.vue  # Bilingual gallery shell
  index.css               # Gallery stylesheet
vite.lib.config.ts        # Library build -> dist-lib/
tsconfig.lib.json         # Library type-check and declaration emit
server/api.ts             # Vite dev/preview middleware for Spotify live lookups
public/                   # Logos, covers, favicon, static Spotify demo JSON
```

## 🌐 Localization

The gallery defaults to Chinese and remembers the last choice in `localStorage["spell-lang"]`; the header toggle switches between 中文 and EN and syncs `<html lang>`. Shell navigation, search, component descriptions, example titles and example content all translate. Technical names (component titles, API names, sample usernames) stay in their original form.

Example content is localized with a DOM-level observer (`src/i18n/demo.ts`) plus source-level `choose()` calls for split-text animations whose characters are rendered one per span. Switching language restores English originals.

## 🌗 Browser support & limitations

- Components are client-side Vue components and use browser APIs such as `document`, `window`, `ResizeObserver`, canvas and WebGL. Importing the package in Node is safe, but server-side rendering of the components is not covered.
- **Stylesheet scope:** `spell-ui-vue/style.css` includes Tailwind preflight and base `body` colors and applies theme tokens globally. Import it once in your app entry and override the CSS variables if you need a different palette.
- **WebGL2** is used by `AnimatedGradient`; **WebGL** by `LightRays` and `FallbackAvatar`. Without WebGL, `AnimatedGradient` and `LightRays` keep their container background and `FallbackAvatar` falls back to a 2D gradient; no errors are thrown.
- **Tweet** fetches post data from the public `react-tweet.vercel.app` API at runtime, so it needs network access and availability depends on that third-party service.
- **SpotifyCard** has no bundled backend or demo data in the npm package. It calls `apiBase` (default `/api/spotify`) or your `fetcher`; provide an endpoint or fetcher to resolve tracks.
- **Install size:** runtime dependencies include `three`, `opentype.js`, and `qrcode`. The ESM output preserves modules so consumer bundlers can tree-shake unused components and dependencies.
- Documentation pages are not included in the repository; the gallery covers all 33 components and 76 examples.
- In the gallery, the local API middleware (`server/api.ts`) uses `spotify-url-info` for live lookups and is excluded from the browser bundle; the published site only serves the bundled demo fixtures for four tracks.

## 🙏 Credits & license

- **Components and bilingual gallery** by [lincong1987](https://github.com/lincong1987).
- Tweet enrichment logic follows the MIT-licensed `react-tweet` utilities; brand marks come from `simple-icons`.

Released under the [MIT License](./LICENSE); see the license file for copyright notices.
