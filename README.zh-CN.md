<div align="center">

# Spell UI Vue

**面向 Vue 3 的组件库 —— 33 个精修组件、76 个交互示例、TypeScript 类型、独立样式与中英双语画廊。**

[![npm version](https://img.shields.io/npm/v/spell-ui-vue.svg)](https://www.npmjs.com/package/spell-ui-vue)
[![在线体验](https://img.shields.io/badge/demo-lincong1987.github.io%2Fspell--ui--vue-blue)](https://lincong1987.github.io/spell-ui-vue/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[English](./README.md) · [简体中文](./README.zh-CN.md) · [组件一览](#-组件一览)

![Spell UI Vue 中英双语画廊 —— Chart 组件](./.github/assets/gallery-chart-zh.png)

</div>

## ✨ 简介

**Spell UI Vue** 是一个面向 **Vue 3** 的组件库，包含 **33 个组件** 与 **76 个可交互示例**。可以从 npm 安装编译好的包，也可以把 Vue 3 TSX 源码直接复制进项目。

- **33 个组件、76 个交互示例**：涵盖展示、文字动画、按钮、输入、反馈、背景与交互组件，属性、默认值与变体保持统一。
- **Vue 3 TSX + SFC**：组件使用 `defineComponent` + `setup` + render 函数；示例与画廊壳为 Vue 单文件组件。
- **Vue 原生依赖**：`motion-v` 负责动画，`reka-ui` 提供原语，`@lucide/vue` 与 `simple-icons` 提供图标，`three`、`qrcode`、`opentype.js` 负责 WebGL、二维码与签名渲染。
- **中英文双语画廊**：顶部可切换 中文 / EN。界面文案、组件描述、示例标题与示例内容同步切换，并持久化到 `localStorage`；组件源码保持英文，API 命名统一。
- **主题响应**：亮暗主题跟随 `html.dark` 并持久化到 `localStorage`；WebGL 组件会随主题更新配色。
- **优雅降级**：没有 WebGL/WebGL2 时背景组件保留容器底色且控制台无报错；`FallbackAvatar` 在无 WebGL 时降级为 2D 渐变头像。

## 📦 安装

```bash
npm install spell-ui-vue
```

`vue` `^3.5` 是唯一的 peer 依赖。包内提供：

- 保留按组件模块结构的 ESM 产物，便于 tree-shaking（`dist-lib/index.js`、`dist-lib/registry/spell-ui/*.js`）
- TypeScript 类型声明（`dist-lib/index.d.ts` 及对应的模块声明）
- 自包含样式表（`spell-ui-vue/style.css`），包含编译后的组件工具类、设计变量、Tailwind preflight，以及内置的 Geist / Geist Mono / DynaPuff 字体
- `Signature` 使用的字体资源

在应用入口引入一次样式表，并从包根按名称导入组件：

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

使用方不需要配置 Tailwind：`style.css` 已包含组件样式与主题变量。在 `<html>`（或祖先元素）上添加或移除 `dark` class 即可切换暗色。主题变量可通过 [`src/styles/theme.css`](./src/styles/theme.css) 中定义的 CSS 变量覆盖。

### SpotifyCard 数据来源

`SpotifyCard` 支持 `url`、`apiBase`（默认 `/api/spotify`）、`fetcher` 与 `resolveImage`。

- 默认请求：曲目链接请求 `GET <apiBase>/<曲目 ID>.json`，其他链接请求 `GET <apiBase>?url=<编码后的链接>`。返回结构为 `{ title, artist, image, link, audio? }`。
- 也可以传入 `fetcher: ({ url, trackId }) => Promise<SpotifyTrack>`，从自己的后端加载数据。
- 封面地址按返回值直接渲染。若接口返回相对路径，通过 `resolveImage` 转换为绝对地址或带 base 的地址。

```vue
<SpotifyCard
  url="https://open.spotify.com/track/0DTSnA1bcVI5niJzoyBPyZ"
  api-base="/api/spotify"
  :resolve-image="(src) => new URL(src, window.location.origin).href"
/>
```

### 改为复制源码

完整的 Vue 3 TSX 源码保留在仓库中。可以复制 `src/registry/spell-ui/`（组件、`index.ts` 与内置的 `assets/LastoriaBoldRegular.otf`）、`src/components/brand-icons.tsx` 与 `src/lib/{utils,slots,tweet}.ts` 到自己的项目。运行时依赖：`vue`、`motion-v`、`@lucide/vue`、`reka-ui`、`class-variance-authority`、`clsx`、`tailwind-merge`、`simple-icons`、`three`、`qrcode`、`opentype.js`。源码复制方式需要 Tailwind CSS v4 并使用 [`src/styles/theme.css`](./src/styles/theme.css) 的主题、TypeScript JSX 支持（`jsxImportSource: "vue"`），以及把 `@` 路径别名指向 `src`（或调整导入路径）。画廊示例还会用到 `src/components/ui/` 与 `src/docs/`。

## 🧊 组件一览

| 分类 | 组件 | 示例数 |
| --- | --- | ---: |
| 展示 | `Chart` (5) · `PerspectiveBook` (2) · `Badge` (3) · `Kbd` (3) · `Marquee` (3) · `Tweet` (1) · `SpotifyCard` (2) · `LogosCarousel` (2) · `QRCode` (2) · `FallbackAvatar` (2) | 25 |
| 文字动画 | `BlurReveal` (2) · `SpecialText` (2) · `ShimmerText` (2) · `HighlightedText` (2) · `SlideUpText` (3) · `TextMarquee` (2) · `WordsStagger` (3) · `Signature` (2) · `RandomizedText` (2) · `GradientWaveText` (1) | 21 |
| 按钮 | `RichButton` (3) · `FlowButton` (3) · `CopyButton` (2) · `PopButton` (3) | 11 |
| 输入 | `ColorSelector` (3) · `LabelInput` (3) · `AnimatedCheckbox` (1) · `ExplodingInput` (1) | 8 |
| 反馈 | `Spinner` (4) · `BarsSpinner` (2) | 6 |
| 背景 | `LightRays` (2) · `AnimatedGradient` (2) | 4 |
| 交互 | `TiltCard` (1) | 1 |

属性、默认值与行为说明见各个[组件源码](./src/registry/spell-ui)；所有组件都从 [`src/index.ts`](./src/index.ts) 与 [`src/registry/spell-ui/index.ts`](./src/registry/spell-ui/index.ts) 导出。

### 画廊预览

| Chart | Animated Gradient |
| --- | --- |
| ![带悬停提示卡的 Chart](./.github/assets/gallery-chart-zh.png) | ![Animated Gradient 动态渐变背景](./.github/assets/gallery-gradient-zh.png) |

| Light Rays | Spotify Card |
| --- | --- |
| ![Light Rays WebGL 光线背景](./.github/assets/gallery-lightrays-zh.png) | ![带专辑封面与模糊背景的 Spotify Card](./.github/assets/gallery-spotify-zh.png) |

## 🚀 本地运行画廊

```bash
git clone https://github.com/lincong1987/spell-ui-vue.git
cd spell-ui-vue
npm install
npm run dev       # http://127.0.0.1:9865
```

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动画廊，默认 `http://127.0.0.1:9865` |
| `npm run build` | 使用 `vue-tsc` 类型检查并构建画廊到 `dist/` |
| `npm run build:lib` | 构建 npm 库到 `dist-lib/`（JS、`.d.ts`、`style.css`、字体） |
| `npm run preview` | 预览生产构建的画廊 |

GitHub Pages 部署由 workflow 以 `VITE_BASE=/spell-ui-vue/` 构建，并把 `dist/index.html` 复制为 `dist/404.html`。

## 🧱 技术栈

- **Vue 3.5** + TypeScript 5.9，**Vite 8** 构建
- **Tailwind CSS v4**（`@tailwindcss/vite`；画廊主题在 `src/index.css`，共享变量在 `src/styles/theme.css`，库样式在 `src/styles/library.css`）
- **motion-v** 动画、**reka-ui** 原语、**@lucide/vue** / **simple-icons** 图标
- **three.js**、**qrcode**、**opentype.js** 负责 WebGL、二维码与签名渲染
- **embla-carousel-vue** + **embla-carousel-autoplay** 供画廊示例使用

## 📁 目录结构

```
src/
  index.ts                # npm 包入口：导出全部组件与公开类型
  registry/spell-ui/      # 33 个 Vue 3 组件（TSX）+ index.ts + assets/（Signature 字体）
  docs/<component>/       # 76 个交互示例（Vue SFC）
  components/ui/          # Avatar、Button、Carousel 原语（画廊示例使用）
  components/brand-icons.tsx
  lib/                    # cn、slots、tweet 辅助函数；画廊使用的 theme 与 asset 辅助
  styles/theme.css        # 共享变量、dark 变体、keyframes、字体与基础层
  styles/library.css      # 独立的库样式表（只包含组件）
  gallery/catalog.json    # 组件与示例元数据
  i18n.ts                 # 语言状态与 choose(zh, en)
  i18n/catalog.zh.ts      # 中文描述与示例标题
  i18n/demo.ts            # 示例内容的 DOM 层本地化
  App.vue / DemoCard.vue  # 双语画廊壳
  index.css               # 画廊样式表
vite.lib.config.ts        # 库构建 -> dist-lib/
tsconfig.lib.json         # 库类型检查与声明文件输出
server/api.ts             # 开发/预览下的 Spotify 实时查询中间件
public/                   # 标志、封面、favicon 与静态 Spotify 演示数据
```

## 🌐 本地化

画廊默认显示中文，并在 `localStorage["spell-lang"]` 中记住上次选择；顶部切换 中文 / EN 会同步 `<html lang>`。导航、搜索、组件描述、示例标题与示例内容都会跟随切换，组件标题和 API 名称等技术名词保持英文原名。

示例内容使用 DOM 观察器（`src/i18n/demo.ts`）做本地化；逐字拆分的文字动画无法在 DOM 层逐字翻译，改由示例源码中的 `choose()` 提供当前语言文本。切换回英文会恢复原始英文。

## 🌗 浏览器支持与已知限制

- 组件是客户端 Vue 组件，会使用 `document`、`window`、`ResizeObserver`、canvas 与 WebGL 等浏览器能力。在 Node 中导入包是安全的，但不承诺组件支持服务端渲染。
- **样式作用范围**：`spell-ui-vue/style.css` 包含 Tailwind preflight 与 `body` 基础配色，会在全局应用主题变量。请在应用入口引入一次；如需不同配色，覆盖对应的 CSS 变量。
- `AnimatedGradient` 需要 **WebGL2**，`LightRays` 与 `FallbackAvatar` 需要 **WebGL**。无 WebGL 时 `AnimatedGradient` 与 `LightRays` 保留容器背景，`FallbackAvatar` 降级为 2D 渐变头像，均不报错。
- **Tweet** 在运行时从公共接口 `react-tweet.vercel.app` 拉取帖子数据，需要网络访问，接口可用性由第三方服务决定。
- **SpotifyCard** 的 npm 包不内置后端或演示数据，默认请求 `apiBase`（`/api/spotify`），也可以传入自己的 `fetcher`；需要自行提供接口或数据加载函数。
- **安装体积**：运行时依赖包含 `three`、`opentype.js` 与 `qrcode`。ESM 产物保留模块结构，使用方的打包工具可以 tree-shake 未使用的组件与依赖。
- 本仓库不包含独立文档页面，画廊展示全部 33 个组件与 76 个示例。
- 画廊中的本地 API 中间件（`server/api.ts`）使用 `spotify-url-info` 实时查询，不会进入浏览器产物；线上静态站点只提供 4 个示例曲目的内置演示数据。

## 🙏 致谢与许可

- **组件与双语画廊**：[lincong1987](https://github.com/lincong1987)。
- Tweet 数据整理逻辑参考 MIT 许可的 `react-tweet` 工具函数；品牌图标来自 `simple-icons`。

以 [MIT License](./LICENSE) 发布，版权声明见许可文件。
