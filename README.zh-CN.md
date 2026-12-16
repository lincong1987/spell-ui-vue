<div align="center">

# Spell UI · Vue 3

**面向 Vue 3 的 Spell UI 组件库 —— 33 个精修组件、76 个交互示例，复制即用的源码与中英双语画廊。**

[![在线体验](https://img.shields.io/badge/demo-lincong1987.github.io%2Fspell--ui--vue-blue)](https://lincong1987.github.io/spell-ui-vue/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883?logo=vue.js&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[English](./README.md) · [简体中文](./README.zh-CN.md) · [组件一览](#-组件一览)

![Spell UI Vue 中英双语画廊 —— Chart 组件](./.github/assets/gallery-chart-zh.png)

</div>

## ✨ 简介

一个面向 **Vue 3** 的组件库，包含 **33 个组件** 与 **76 个可交互示例**。组件是可直接复制进项目的 Vue 3 TSX 源码，不需要引入额外的运行时包。

- **33 个组件、76 个交互示例**：涵盖展示、文字动画、按钮、输入、反馈、背景与交互组件，属性、默认值与变体保持统一。
- **Vue 3 TSX + SFC**：组件使用 `defineComponent` + `setup` + render 函数；示例与画廊壳为 Vue 单文件组件。
- **Vue 原生依赖**：`motion` → `motion-v`，`@radix-ui/react-slot` → `reka-ui` 的 `Primitive`，`lucide-react` → `@lucide/vue`，`embla-carousel-react` → `embla-carousel-vue`，品牌图标使用 `simple-icons`；`three`、`qrcode`、`opentype.js` 直接沿用。
- **中英文双语画廊**：顶部可切换 中文 / EN。界面文案、组件描述、示例标题与示例内容同步切换，并持久化到 `localStorage`；组件源码保持英文，API 命名统一。
- **主题响应**：亮暗主题跟随 `html.dark` 并持久化到 `localStorage`；WebGL 组件会随主题更新配色。
- **优雅降级**：没有 WebGL/WebGL2 时背景组件保留容器底色且控制台无报错；`FallbackAvatar` 在无 WebGL 时降级为 2D 渐变头像。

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

属性、默认值与行为说明见各个[组件源码](./src/registry/spell-ui)，所有导出也集中在 [`src/registry/spell-ui/index.ts`](./src/registry/spell-ui/index.ts)。

### 画廊预览

| Chart | Animated Gradient |
| --- | --- |
| ![带悬停提示卡的 Chart](./.github/assets/gallery-chart-zh.png) | ![Animated Gradient 动态渐变背景](./.github/assets/gallery-gradient-zh.png) |

| Light Rays | Spotify Card |
| --- | --- |
| ![Light Rays WebGL 光线背景](./.github/assets/gallery-lightrays-zh.png) | ![带专辑封面与模糊背景的 Spotify Card](./.github/assets/gallery-spotify-zh.png) |

## 🚀 快速开始

```bash
git clone https://github.com/lincong1987/spell-ui-vue.git
cd spell-ui-vue
npm install
npm run dev       # http://127.0.0.1:9865
```

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动画廊，默认 `http://127.0.0.1:9865` |
| `npm run build` | 使用 `vue-tsc` 类型检查并构建到 `dist/` |
| `npm run preview` | 预览生产构建 |

GitHub Pages 部署由 workflow 以 `VITE_BASE=/spell-ui-vue/` 构建，并把 `dist/index.html` 复制为 `dist/404.html`。

### 在自己的项目中使用

组件是直接复制的源码，不是 npm 包。把以下目录复制到你的项目：

- `src/registry/spell-ui/` —— 全部 33 个组件
- `src/components/ui/` —— 共享的 `Avatar`、`Button`、`Carousel` 原语
- `src/components/brand-icons.tsx` —— `SiSpotify` / `SiX` 图标
- `src/lib/` —— `cn`、`asset`、`theme`、`tweet` 等辅助函数
- `public/LastoriaBoldRegular.otf` —— `Signature` 使用的字体

安装这些文件导入的依赖：

```bash
npm install vue motion-v @lucide/vue reka-ui class-variance-authority clsx tailwind-merge \
  embla-carousel-vue embla-carousel-autoplay simple-icons spotify-url-info \
  three qrcode opentype.js
npm install -D @types/three @types/qrcode @types/opentype.js
```

环境要求：**Vue 3.5+**、**Tailwind CSS v4**，TypeScript 开启 JSX 支持（`jsxImportSource: "vue"`）。主题变量与 Tailwind 配置可从 [`src/index.css`](./src/index.css) 引入或合并到自己的样式表。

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

组件引用的静态资源通过 `src/lib/asset.ts` 的 `asset()` 拼接 `BASE_URL`，可适配任意 Vite `base` 或 GitHub Pages 子路径。

## 🧱 技术栈

- **Vue 3.5** + TypeScript 5.9，**Vite 8** 构建
- **Tailwind CSS v4**（`@tailwindcss/vite`，主题位于 `src/index.css`）
- **motion-v** 动画、**reka-ui** 原语、**@lucide/vue** / **simple-icons** 图标
- **three.js**、**qrcode**、**opentype.js** 负责 WebGL、二维码与签名渲染
- **embla-carousel-vue** + **embla-carousel-autoplay** 轮播

## 📁 目录结构

```
src/
  registry/spell-ui/      # 33 个 Vue 3 组件（TSX）+ index.ts
  docs/<component>/       # 76 个交互示例（Vue SFC）
  components/ui/          # Avatar、Button、Carousel 原语
  components/brand-icons.tsx
  lib/                    # cn、theme、asset、tweet 与插槽工具
  gallery/catalog.json    # 组件与示例元数据
  i18n.ts                 # 语言状态与 choose(zh, en)
  i18n/catalog.zh.ts      # 中文描述与示例标题
  i18n/demo.ts            # 示例内容的 DOM 层本地化
  App.vue / DemoCard.vue  # 双语画廊壳
  index.css               # Tailwind v4 主题与变量
server/api.ts             # 开发/预览下的 Spotify 实时查询中间件
public/                   # 标志、封面、favicon、字体与静态 Spotify 演示数据
```

## 🌐 本地化

画廊默认显示中文，并在 `localStorage["spell-lang"]` 中记住上次选择；顶部切换 中文 / EN 会同步 `<html lang>`。导航、搜索、组件描述、示例标题与示例内容都会跟随切换，组件标题和 API 名称等技术名词保持英文原名。

示例内容使用 DOM 观察器（`src/i18n/demo.ts`）做本地化；逐字拆分的文字动画无法在 DOM 层逐字翻译，改由示例源码中的 `choose()` 提供当前语言文本。切换回英文会恢复原始英文。

## 🌗 浏览器支持与已知限制

- `AnimatedGradient` 需要 **WebGL2**，`LightRays` 与 `FallbackAvatar` 需要 **WebGL**。无 WebGL 时 `AnimatedGradient` 与 `LightRays` 保留容器背景，`FallbackAvatar` 降级为 2D 渐变头像，均不报错。
- **Tweet** 在运行时从公共接口 `react-tweet.vercel.app` 拉取帖子数据，需要网络访问，接口可用性可能随时间变化。
- **SpotifyCard** 请求 `${BASE_URL}api/spotify/<曲目 ID>.json`。线上静态站点只包含 4 个示例曲目的静态 fixture（标注为 "Spell UI Demo"）；任意 Spotify 链接的实时解析依赖 `server/api.ts` 中间件，仅在本地 `npm run dev` / `npm run preview` 下可用。
- 本仓库不包含独立文档页面，画廊展示全部 33 个组件与 76 个示例。
- 本地 API 中间件（`server/api.ts`）使用 `spotify-url-info` 实时查询，不会进入浏览器产物；纯静态部署只提供内置的演示 fixture。

## 🙏 致谢与许可

- **组件与双语画廊**：[lincong1987](https://github.com/lincong1987)。
- Tweet 数据整理逻辑参考 MIT 许可的 `react-tweet` 工具函数；品牌图标来自 `simple-icons`。

以 [MIT License](./LICENSE) 发布，版权声明见许可文件。
