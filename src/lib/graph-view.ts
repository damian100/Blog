import type { GraphEdge, GraphNode, KnowledgeGraph } from "./knowledge";

type Point = { x: number; y: number };
type Positioned = Point & { node: GraphNode; lines: string[] };
type Group = { title: string; nodes: GraphNode[] };

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, String(value));
  return el;
}

function wrapLabel(text: string, maxChars: number) {
  const lines = [""];
  for (const word of text.split(/\s+/)) {
    const last = lines.length - 1;
    if (lines[last] && lines[last].length + word.length + 1 > maxChars) lines.push(word);
    else lines[last] = (lines[last] + " " + word).trim();
  }
  return lines;
}

function groupsFor(nodes: GraphNode[], edges: GraphEdge[], focus?: GraphNode): Group[] {
  if (focus) {
    const targets = new Set(edges.filter((edge) => edge.from === focus.path).map((edge) => edge.to));
    return [
      { title: "Links here", nodes: nodes.filter((n) => n !== focus && !targets.has(n.path)) },
      { title: "Current document", nodes: [focus] },
      { title: "Links from here", nodes: nodes.filter((n) => targets.has(n.path)) },
    ];
  }
  return [...new Set(nodes.map((node) => node.group))].sort().map((title) => ({
    title, nodes: nodes.filter((node) => node.group === title),
  }));
}

function draw(container: HTMLElement, nodes: GraphNode[], edges: GraphEdge[], focus?: GraphNode) {
  const width = Math.max(240, Math.floor(container.clientWidth));
  const columns = focus ? (width >= 750 ? 3 : 1) : Math.max(1, Math.min(3, Math.floor(width / 270)));
  const columnWidth = width / columns;
  const heights = Array<number>(columns).fill(24);
  const positions = new Map<string, Positioned>();
  const headings: (Point & { title: string })[] = [];
  groupsFor(nodes, edges, focus).forEach((group, i) => {
    if (!group.nodes.length) return;
    const column = focus && columns === 3 ? i : heights.indexOf(Math.min(...heights));
    const x = column * columnWidth + 32;
    let y = heights[column];
    headings.push({ x, y, title: group.title });
    y += 29;
    for (const node of group.nodes) {
      const lines = wrapLabel(node.title, Math.max(20, Math.floor((columnWidth - 65) / 7.2)));
      positions.set(node.path, { node, x, y, lines });
      y += 31 + (lines.length - 1) * 17;
    }
    heights[column] = y + 22;
  });
  if (focus && columns === 3) {
    const current = positions.get(focus.path)!;
    current.y += (Math.max(...heights) - heights[1]) / 2;
  }
  const diagram = svg("svg", { viewBox: `0 0 ${width} ${Math.max(...heights)}`, role: "group", "aria-label": focus ? "Connections for " + focus.title : "All document connections" });
  const defs = svg("defs");
  const marker = svg("marker", { id: "edge-tip", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 5, markerHeight: 5, orient: "auto" });
  marker.append(svg("path", { d: "M0 0 L8 4 L0 8 Z", fill: "currentColor" }));
  defs.append(marker);
  diagram.append(defs);
  const strokes: { edge: GraphEdge; path: SVGPathElement }[] = [];
  for (const edge of edges) {
    const a = positions.get(edge.from)!;
    const b = positions.get(edge.to)!;
    const bend = Math.min(a.x, b.x) - (a.y < b.y ? 18 : 29);
    const d = a.x === b.x
      ? `M${a.x} ${a.y} C${bend} ${a.y},${bend} ${b.y},${b.x - 5} ${b.y}`
      : `M${a.x} ${a.y} C${(a.x + b.x) / 2} ${a.y},${(a.x + b.x) / 2} ${b.y},${b.x + (a.x < b.x ? -5 : 5)} ${b.y}`;
    const path = svg("path", { d, class: "graph-edge", "marker-end": "url(#edge-tip)" });
    if (edge.prerequisite) path.setAttribute("stroke-dasharray", "4 4");
    strokes.push({ edge, path });
    diagram.append(path);
  }
  for (const heading of headings) {
    const text = svg("text", { x: heading.x, y: heading.y, class: "graph-group" });
    text.textContent = heading.title;
    diagram.append(text);
  }
  function highlight(path?: string) {
    for (const { edge, path: line } of strokes) line.classList.toggle("incident", edge.from === path || edge.to === path);
  }
  for (const { node, x, y, lines } of positions.values()) {
    const a = svg("a", { href: node.path, tabindex: 0, "aria-label": node.title, class: node === focus ? "graph-node selected" : "graph-node" });
    const label = svg("text", { x: x + 11, y: y + 4 });
    lines.forEach((line, i) => {
      const span = svg("tspan", { x: x + 11, dy: i ? 17 : 0 });
      span.textContent = line;
      label.append(span);
    });
    a.append(svg("circle", { cx: x, cy: y, r: node === focus ? 5 : 3.6 }), label);
    a.addEventListener("mouseenter", () => highlight(node.path));
    a.addEventListener("mouseleave", () => highlight());
    a.addEventListener("focus", () => highlight(node.path));
    a.addEventListener("blur", () => highlight());
    diagram.append(a);
  }
  container.replaceChildren(diagram);
}

export function initGraph(page: HTMLElement) {
  const graph: KnowledgeGraph = JSON.parse(page.dataset.graph!);
  const base = page.dataset.base!;
  const viewport = page.querySelector<HTMLElement>(".graph-viewport")!;
  const focusSelect = page.querySelector<HTMLSelectElement>("#graph-focus")!;
  const status = page.querySelector<HTMLElement>(".graph-status")!;
  const list = page.querySelector<HTMLUListElement>(".graph-list ul")!;
  const byPath = new Map(graph.nodes.map((node) => [node.path, node]));
  function link(path: string) {
    const a = document.createElement("a");
    a.href = path;
    a.textContent = byPath.get(path)!.title;
    return a;
  }
  function update() {
    const focus = byPath.get(base + focusSelect.value + "/");
    const edges = focus ? graph.edges.filter((edge) => edge.from === focus.path || edge.to === focus.path) : graph.edges;
    const included = new Set(edges.flatMap((edge) => [edge.from, edge.to]));
    const nodes = focus ? graph.nodes.filter((node) => node === focus || included.has(node.path)) : graph.nodes;
    draw(viewport, nodes, edges, focus);
    status.textContent = `${nodes.length} documents · ${edges.length} links`;
    list.replaceChildren(...edges.map((edge) => {
      const li = document.createElement("li");
      li.append(link(edge.from), " → ", link(edge.to));
      if (edge.prerequisite) li.append(" (prerequisite)");
      return li;
    }));
  }
  function readLocation() {
    const key = new URL(location.href).searchParams.get("focus") ?? "";
    focusSelect.value = byPath.has(base + key + "/") ? key : "";
    update();
  }
  focusSelect.addEventListener("change", () => {
    const url = new URL(location.href);
    if (focusSelect.value) url.searchParams.set("focus", focusSelect.value);
    else url.searchParams.delete("focus");
    history.pushState(null, "", url);
    update();
  });
  window.addEventListener("popstate", readLocation);
  readLocation();
  let width = viewport.clientWidth;
  new ResizeObserver(() => {
    if (viewport.clientWidth !== width) { width = viewport.clientWidth; update(); }
  }).observe(viewport);
}
