// Collect actual anchors after Markdown reference links have been resolved.
// The same plugin runs on Markdown and MDX. Code samples are plain text nodes.
export default function collectLinks({ base = "/" } = {}) {
  const prefix = base.replace(/\/+$/, "");
  return (tree, file) => {
    const links = new Set();
    function record(href) {
      if (typeof href !== "string") return href;
      let url = href;
      if (/^\/(?!\/)/.test(url) && prefix && url !== prefix && !url.startsWith(prefix + "/")) {
        url = prefix + url;
      }
      if (url && !url.startsWith("#")) links.add(url);
      return url;
    }
    function walk(node) {
      if (node.type === "element" && node.tagName === "a" && node.properties.href) {
        node.properties.href = record(node.properties.href);
      }
      if (node.name === "a" && node.attributes) {
        const href = node.attributes.find((attr) => attr.name === "href");
        if (href && typeof href.value === "string") href.value = record(href.value);
      }
      node.children?.forEach(walk);
    }
    walk(tree);
    file.data.astro.frontmatter.archiveLinks = [...links];
  };
}
