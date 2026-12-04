import mermaid from "mermaid";

export function enhanceDiagrams(blocks: HTMLPreElement[]) {
  const items = blocks.map((source) => {
    const figure = document.createElement("figure");
    figure.className = "diagram";
    source.before(figure);
    return { source, figure, text: source.textContent ?? "" };
  });
  let revision = 0;
  async function draw() {
    const version = ++revision;
    mermaid.initialize({
      startOnLoad: false, securityLevel: "strict", suppressErrorRendering: true,
      theme: document.documentElement.classList.contains("dark") ? "dark" : "neutral",
      flowchart: { htmlLabels: false }, fontFamily: "Geist Sans, sans-serif",
    });
    for (const [index, { source, figure, text }] of items.entries()) {
      try {
        const { svg } = await mermaid.render(`diagram-${version}-${index}`, text);
        if (version !== revision) return;
        figure.innerHTML = svg;
        source.hidden = true;
      } catch {
        if (version !== revision) return;
        figure.replaceChildren();
        source.hidden = false;
      }
    }
  }
  void draw();
  document.addEventListener("theme-change", draw);
}
