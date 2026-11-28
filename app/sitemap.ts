import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { productHref, products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/products", priority: 0.9 },
    { path: "/manufacturing", priority: 0.7 },
    { path: "/quality", priority: 0.7 },
    { path: "/about", priority: 0.7 },
    { path: "/industries", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy", priority: 0.2 },
    { path: "/disclaimer", priority: 0.2 },
  ];

  return [
    ...pages.map((page) => ({ url: url(page.path), priority: page.priority })),
    ...products.map((product) => ({ url: url(productHref(product)), priority: 0.9 })),
  ];
}
