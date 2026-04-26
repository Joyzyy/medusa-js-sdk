import { defineConfig } from "tsdown"

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/admin/index.ts",
    "src/auth/index.ts",
    "src/client.ts",
    "src/store/index.ts",
    "src/types.ts",
  ],
  format: ["esm"],
  dts: true,
  clean: true,
  unbundle: true,
  outDir: "dist",
  platform: "neutral",
  root: "src",
  sourcemap: true,
  target: "es2020",
  hash: false,
})
