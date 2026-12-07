import { getCollection, type CollectionEntry } from "astro:content";
import { withBase } from "./paths";

export type Entry = CollectionEntry<"blog"> | CollectionEntry<"projects">;
export type ArchiveEntry = Entry | CollectionEntry<"knowledge">;

function newestFirst(a: Entry, b: Entry) {
  return b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id, "en");
}

export async function research() {
  return (await getCollection("blog", ({ data }) => !data.draft)).sort(newestFirst);
}

export async function projects() {
  return (await getCollection("projects", ({ data }) => !data.draft)).sort(newestFirst);
}

export function selectedProjects(entries: CollectionEntry<"projects">[]) {
  return entries.filter((entry) => entry.data.featuredOrder !== undefined)
    .sort((a, b) => a.data.featuredOrder! - b.data.featuredOrder! || newestFirst(a, b));
}

export function entryPath(entry: ArchiveEntry) {
  const section = entry.collection === "blog" ? "research" : entry.collection;
  return withBase(`${section}/${entry.id}/`);
}
