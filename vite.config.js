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

// Vite answers 404 for pages opened without the base path, so send
// /Portfolio to /Portfolio/ and, for example, /about to /Portfolio/about
const redirectToBase = () => {
  const addRedirect = (server) => {
    server.middlewares.use((req, res, next) => {
      const isPage = req.headers.accept?.includes("text/html");
      if (!isPage || req.url.startsWith(base)) return next();
      const { pathname, search } = new URL(req.url, "http://localhost");
      const page = pathname === base.slice(0, -1) ? "" : pathname.replace(/^\/+/, "");
      res.writeHead(302, { Location: base + page + search });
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
