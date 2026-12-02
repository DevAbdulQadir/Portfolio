import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const base = "/Portfolio/";
const outDir = "build";

// GitHub Pages has no server-side routing. It serves /about from about.html,
// /about/ from about/index.html, and any unknown URL from 404.html, so give
// each route its own copy of the app.
const githubPagesRoutes = () => ({
  name: "github-pages-routes",
  apply: "build",
  writeBundle() {
    const index = resolve(outDir, "index.html");
    copyFileSync(index, resolve(outDir, "404.html"));
    for (const page of ["about", "portfolio", "contact"]) {
      copyFileSync(index, resolve(outDir, `${page}.html`));
      mkdirSync(resolve(outDir, page), { recursive: true });
      copyFileSync(index, resolve(outDir, page, "index.html"));
    }
  },
});

// Like GitHub Pages, send /Portfolio to /Portfolio/ instead of Vite's 404
const redirectToBase = () => {
  const addRedirect = (server) => {
    server.middlewares.use((req, res, next) => {
      const [path, query] = req.url.split("?");
      if (path !== base.slice(0, -1)) return next();
      res.writeHead(302, { Location: query ? `${base}?${query}` : base });
      res.end();
    });
  };
  return {
    name: "redirect-to-base",
    configureServer: addRedirect,
    configurePreviewServer: addRedirect,
  };
};

export default defineConfig({
  base,
  build: { outDir },
  plugins: [react(), githubPagesRoutes(), redirectToBase()],
});
