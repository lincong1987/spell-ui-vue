import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import { apiMiddleware } from "./server/api";

export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [
    tailwindcss(),
    vue(),
    vueJsx(),
    {
      name: "spell-local-api",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          void apiMiddleware(req, res, next);
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use((req, res, next) => {
          void apiMiddleware(req, res, next);
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: { host: "127.0.0.1", port: 9865, strictPort: true },
  preview: { host: "127.0.0.1", port: 9865, strictPort: true },
});
