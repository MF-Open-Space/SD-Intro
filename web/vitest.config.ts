import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { coursePlugin } from "./build/content.ts";
import { fileURLToPath } from "node:url";
export default defineConfig({
  plugins: [
    react(),
    coursePlugin(fileURLToPath(new URL("../", import.meta.url))),
  ],
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}", "build/**/*.test.ts"],
    setupFiles: ["./tests/setup.ts"],
  },
});
