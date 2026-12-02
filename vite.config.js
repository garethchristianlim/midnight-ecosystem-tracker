import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /<repo-name>/, so built asset paths
  // must be prefixed. The dev server ignores this for `npm run dev`.
  base: "/midnight-ecosystem-tracker/",
  plugins: [react()],
  server: {
    proxy: {
      // GitHub's code search endpoint sends no CORS headers, so it can't be
      // called from the browser. Proxy it through the dev server instead.
      "/gh-code": {
        target: "https://api.github.com",
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/gh-code/, "/search/code"),
      },
    },
  },
});
