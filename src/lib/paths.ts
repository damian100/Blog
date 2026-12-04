import type { Category } from "@consts";

export function withBase(path = "") {
  return `${import.meta.env.BASE_URL.replace(/\/$/, "")}/${path.replace(/^\/+/, "")}`;
}

export function categorySlug(category: Category) {
  return category.toLowerCase().replaceAll(" ", "-");
}

export function categoryPath(category: Category) {
  return withBase(`research/category/${categorySlug(category)}/`);
}
