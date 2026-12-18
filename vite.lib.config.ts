import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";

const externalPackages = [
  "vue",
  "@lucide/vue",
  "class-variance-authority",
  "clsx",
  "motion-v",
  "opentype.js",
  "qrcode",
  "reka-ui",
  "simple-icons",
  "tailwind-merge",
  "three",
];

const isExternal = (id: string) =>
  externalPackages.some((pkg) => id === pkg || id.startsWith(`${pkg}/`));

export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [tailwindcss(), vue(), vueJsx()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    outDir: "dist-lib",
    emptyOutDir: true,
    cssCodeSplit: false,
    minify: false,
    rollupOptions: {
      preserveEntrySignatures: "strict",
      input: {
        index: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
        style: fileURLToPath(new URL("./src/styles/library.ts", import.meta.url)),
      },
      external: isExternal,
      output: {
        format: "es",
        preserveModules: true,
        preserveModulesRoot: fileURLToPath(new URL("./src", import.meta.url)),
        entryFileNames: "[name].js",
        chunkFileNames: "chunks/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? assetInfo.name ?? "";
          if (name.endsWith(".css")) return "style.css";
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
});
