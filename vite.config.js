import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const outDir = "build";

// GitHub Pages has no server-side routing. It serves /about from about.html,
// and any unknown URL from 404.html, so give each route its own copy of the app.
const githubPagesRoutes = () => ({
  name: "github-pages-routes",
  apply: "build",
  writeBundle() {
    for (const page of ["about", "portfolio", "contact", "404"]) {
      copyFileSync(
        resolve(outDir, "index.html"),
        resolve(outDir, `${page}.html`)
      );
    }
  },
});

export default defineConfig({
  base: "/Portfolio/",
  build: { outDir },
  plugins: [react(), githubPagesRoutes()],
});
