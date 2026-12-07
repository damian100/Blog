import { getCollection, render, type CollectionEntry } from "astro:content";
import { CATEGORIES, type Category } from "@consts";
import { entryPath, projects, research, type ArchiveEntry } from "./content";
import { categoryPath, categorySlug, withBase } from "./paths";

export type Document = CollectionEntry<"knowledge">;
export type Topic = { title: string; id: string; docs: Document[] };
export type Branch = { title: Category; id: string; topics: Topic[] };
export type GraphNode = { path: string; title: string; group: string };
export type GraphEdge = { from: string; to: string; prerequisite: boolean };
export type KnowledgeGraph = { nodes: GraphNode[]; edges: GraphEdge[] };

export function knowledgePath(id = "") {
  return withBase(id ? `knowledge/${id}/` : "knowledge/");
}

function directory(documents: Document[]) {
  const branches: Branch[] = [];
  for (const category of CATEGORIES) {
    const branch: Branch = { title: category, id: categorySlug(category), topics: [] };
    for (const doc of documents.filter((entry) => entry.data.category === category)) {
      const parts = doc.id.split("/");
      if (parts.length !== 3 || parts[0] !== branch.id || !parts.every((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) {
        throw new Error(`Knowledge path must be ${branch.id}/<topic>/<document>: ${doc.id}`);
      }
      const id = parts.slice(0, 2).join("/");
      let topic = branch.topics.find((item) => item.id === id);
      if (!topic) {
        topic = { title: doc.data.topic, id, docs: [] };
        branch.topics.push(topic);
      } else if (topic.title !== doc.data.topic) {
        throw new Error(`Conflicting topic labels for ${id}: ${topic.title} / ${doc.data.topic}`);
      }
      topic.docs.push(doc);
    }
    if (!branch.topics.length) continue;
    for (const topic of branch.topics) {
      topic.docs.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, "en") || a.id.localeCompare(b.id, "en"));
    }
    branch.topics.sort((a, b) => a.title.localeCompare(b.title, "en"));
    branches.push(branch);
  }
  return branches.sort((a, b) => a.title.localeCompare(b.title, "en"));
}

async function buildIndex() {
  const [documents, posts, portfolios] = await Promise.all([
    getCollection("knowledge", ({ data }) => !data.draft), research(), projects(),
  ]);
  const branches = directory(documents);
  const entries: ArchiveEntry[] = [...documents, ...posts, ...portfolios];
  const byPath = new Map(entries.map((entry) => [entryPath(entry), entry]));
  const prerequisites = new Map<string, Set<string>>();
  const outgoing = new Map<string, Set<string>>();
  const incoming = new Map<string, Set<string>>();
  const directories = new Set([knowledgePath(), knowledgePath("graph"), withBase("research/"), withBase("projects/"),
    ...CATEGORIES.map(categoryPath), ...branches.flatMap((branch) => [knowledgePath(branch.id), ...branch.topics.map((topic) => knowledgePath(topic.id))])]);
  const sections = ["knowledge/", "research/", "projects/"].map(withBase);
  const origin = new URL(import.meta.env.SITE || "http://localhost").origin;

  await Promise.all(entries.map(async (entry) => {
    const path = entryPath(entry);
    const links = new Set<string>();
    const required = new Set<string>();
    const { remarkPluginFrontmatter } = await render(entry);
    for (const href of (remarkPluginFrontmatter.archiveLinks ?? []) as string[]) {
      const url = new URL(href, origin + path);
      if (url.origin !== origin) continue;
      const target = decodeURI(url.pathname).replace(/\/?$/, "/");
      if (byPath.has(target)) {
        if (target !== path) links.add(target);
      } else if (sections.some((section) => target.startsWith(section)) && !directories.has(target) && !/\.[\w-]+\/$/.test(target)) {
        throw new Error(`${path} links to an unknown or unpublished page: ${href}`);
      }
    }
    if (entry.collection === "knowledge") {
      for (const id of [...entry.data.prerequisites, ...entry.data.related]) {
        const target = knowledgePath(id);
        if (path === target || !byPath.has(target)) throw new Error(`Invalid knowledge reference from ${entry.id} to ${id}`);
        links.add(target);
      }
      entry.data.prerequisites.forEach((id) => required.add(knowledgePath(id)));
    }
    outgoing.set(path, links);
    prerequisites.set(path, required);
    for (const target of links) {
      if (!incoming.has(target)) incoming.set(target, new Set());
      incoming.get(target)!.add(path);
    }
  }));

  const checked = new Set<string>();
  function checkPrerequisites(path: string, visiting: Set<string>) {
    if (checked.has(path)) return;
    if (visiting.has(path)) throw new Error(`Circular prerequisites: ${[...visiting, path].join(" → ")}`);
    visiting.add(path);
    for (const next of prerequisites.get(path) ?? []) checkPrerequisites(next, visiting);
    visiting.delete(path);
    checked.add(path);
  }
  for (const doc of documents) checkPrerequisites(entryPath(doc), new Set());

  function entriesFor(paths: Iterable<string>) {
    return Array.from(paths, (path) => byPath.get(path)!).sort((a, b) => a.data.title.localeCompare(b.data.title, "en"));
  }
  function relations(entry: ArchiveEntry) {
    const path = entryPath(entry);
    const required = prerequisites.get(path)!;
    return {
      prerequisites: [...required].map((ref) => byPath.get(ref)!),
      related: entriesFor(outgoing.get(path)!).filter((item) => item.collection === "knowledge" && !required.has(entryPath(item))),
      backlinks: entriesFor(incoming.get(path) ?? []),
    };
  }
  const graph: KnowledgeGraph = {
    nodes: entries.map((entry) => ({
      path: entryPath(entry), title: entry.data.title,
      group: entry.collection === "knowledge" ? entry.data.category : entry.collection === "blog" ? "Research" : "Projects",
    })).sort((a, b) => a.title.localeCompare(b.title, "en")),
    edges: [...outgoing].flatMap(([from, targets]) => [...targets].map((to) => ({
      from, to, prerequisite: prerequisites.get(from)!.has(to),
    }))).sort((a, b) => a.from.localeCompare(b.from, "en") || a.to.localeCompare(b.to, "en")),
  };
  return { branches, relations, graph };
}

export type ArchiveIndex = Awaited<ReturnType<typeof buildIndex>>;
let built: Promise<ArchiveIndex> | undefined;
export function getArchiveIndex() {
  // A production build has immutable content. Development must see edits immediately.
  if (import.meta.env.DEV) return buildIndex();
  return built ??= buildIndex();
}

export function localGraphPath(entry: ArchiveEntry) {
  const focus = entryPath(entry).slice(withBase().length).replace(/\/$/, "");
  return knowledgePath("graph") + "?focus=" + encodeURIComponent(focus);
}
