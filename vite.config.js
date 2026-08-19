import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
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
