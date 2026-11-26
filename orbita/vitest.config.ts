import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    isolate: false,
    environment: "happy-dom",
    setupFiles: "./vitest.setup.ts",
  },
});
