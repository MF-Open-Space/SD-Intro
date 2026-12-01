import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { coursePlugin } from "./build/content.ts";

export default defineConfig({
  base: process.env.PAGES_BASE_PATH || "/SD-Intro/",
  plugins: [
    react(),
    tailwind(),
    coursePlugin(fileURLToPath(new URL("../", import.meta.url))),
  ],
  build: { outDir: "dist" },
});
