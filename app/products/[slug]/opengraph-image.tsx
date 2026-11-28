import { products, getProduct } from "@/data/products";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "NORTECH Ferro Alloys product";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  return ogImage({
    eyebrow: product ? product.audience : "Products",
    title: product ? `${product.name}${product.symbol && product.symbol !== "NORMESH" ? ` (${product.symbol})` : ""}` : "NORTECH Ferro Alloys",
  });
}
