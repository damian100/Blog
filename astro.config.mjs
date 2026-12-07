import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import pagefind from "astro-pagefind";
import tailwindcss from "@tailwindcss/vite";
import windbg from "./src/lib/windbg.mjs";
import collectLinks from "./src/lib/collect-links.mjs";

const base = process.env.SITE_BASE ?? "/Blog";

export default defineConfig({
  site: process.env.SITE_URL || "https://damian100.github.io",
  base,
  trailingSlash: "always",
  devToolbar: { enabled: false },
  integrations: [sitemap(), mdx(), pagefind()],
  vite: { plugins: [tailwindcss()] },
  markdown: {
    rehypePlugins: [[collectLinks, { base }]],
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
      langs: [windbg],
      langAlias: { assembly: "asm", nasm: "asm", x86asm: "asm", "c++": "cpp" },
      transformers: [{
        pre(node) {
          node.properties["data-language"] = this.options.lang;
        },
      }],
    },
  },
});
