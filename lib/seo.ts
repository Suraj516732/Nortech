import type { Metadata } from "next";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** True when the route has its own opengraph-image file. */
  ownImage?: boolean;
};

const defaultImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "NORTECH Ferro Alloys" };

export function pageMetadata({ title, description, path, type = "website", ownImage = false }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, title, description, url: path, siteName: "NORTECH Ferro Alloys Pvt. Ltd.", locale: "en_IN", ...(ownImage ? {} : { images: [defaultImage] }) },
    twitter: { card: "summary_large_image", title, description, ...(ownImage ? {} : { images: [defaultImage.url] }) },
  };
}
