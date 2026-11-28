import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "NORTECH Ferro Alloys: ferro molybdenum, FeSiMg and NORMESH inoculants, manufactured in Kanpur since 1990";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Since 1990 · Kanpur, India", title: "Ferro alloys for steelmakers and foundries." });
}
