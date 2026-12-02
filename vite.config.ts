import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** GitHub Pages project site: https://tellim-git.github.io/history/ */
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === "production" ? "/history/" : "/",
}));