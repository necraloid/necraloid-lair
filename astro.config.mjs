import {defineConfig, memoryCache} from "astro/config";
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";
import node from "@astrojs/node";
import keystatic from "@keystatic/astro";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  cache: {
    provider: memoryCache(),
  },
  routeRules: {
    "/posts/*": { ssr: true },
    "/": { ssr: true },
    "/about": { ssr: false, maxAge: 60 * 10, swr: 60 },
    "/contact": { ssr: false, maxAge: 60 * 10, swr: 60 },
    "/projects": { ssr: false, maxAge: 60 * 10, swr: 60 },
  },
  integrations: [react(), markdoc(), keystatic()],
  vite: {
    plugins: [tailwindcss()],
  },
});
