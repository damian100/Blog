import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "@consts";
import { entryPath, research } from "@lib/content";
import { withBase } from "@lib/paths";

export async function GET({ site }: APIContext) {
  const posts = await research();
  return rss({
    title: "Damian · Research",
    description: SITE.DESCRIPTION,
    site: new URL(withBase(), site),
    items: posts.map((post) => ({
      title: post.data.title, description: post.data.description,
      pubDate: post.data.date, link: new URL(entryPath(post), site).href,
      categories: [post.data.category],
    })),
    customData: "<language>ko</language>",
  });
}
