import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works both on GitHub Pages (/Portfolio/) and any root host.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
