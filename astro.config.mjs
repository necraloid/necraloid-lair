import {defineConfig, memoryCache} from "astro/config";
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";
import node from "@astrojs/node";
import keystatic from "@keystatic/astro";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://necralo.id",
  output: "server",
  adapter: node({ mode: "standalone" }),
  cache: {
    provider: memoryCache(),
  },
  routeRules: {
    "/posts/*": { ssr: true },
    "/": { ssr: true },
    "/about": { ssr: false},
    "/contact": { ssr: false },
    "/projects": { ssr: false },
  },
  integrations: [react(), markdoc(), keystatic()],
  vite: {
    plugins: [tailwindcss()],
  },
});
