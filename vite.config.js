import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/MEN-watches-website-in-React/",
  build: { outDir: "docs" },
});