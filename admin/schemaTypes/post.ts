import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Matches the public site's BlogPost shape in data/blog.ts so the website
 * can render CMS posts with the same Block component as the static fallback.
 */
export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      type: "text",
      rows: 3,
      description: "Shown on the blog list and as the article lead. Keep it to 1–2 sentences.",
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Industry", value: "Industry" },
          { title: "Foundry", value: "Foundry" },
          { title: "Steel", value: "Steel" },
          { title: "Company", value: "Company" },
        ],
        layout: "radio",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Publish date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "readingMinutes",
      title: "Reading time (minutes)",
      type: "number",
      initialValue: 4,
      validation: (rule) => rule.required().min(1).max(60),
    }),
    defineField({
      name: "image",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image for accessibility and SEO.",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Article body",
      type: "array",
      of: [
        defineArrayMember({
          name: "paragraph",
          title: "Paragraph",
          type: "object",
          fields: [defineField({ name: "text", type: "text", rows: 4, validation: (rule) => rule.required() })],
          preview: { select: { title: "text" }, prepare: ({ title }) => ({ title: title?.slice(0, 80) || "Paragraph" }) },
        }),
        defineArrayMember({
          name: "heading",
          title: "Heading",
          type: "object",
          fields: [defineField({ name: "text", type: "string", validation: (rule) => rule.required() })],
          preview: { select: { title: "text" }, prepare: ({ title }) => ({ title: title || "Heading" }) },
        }),
        defineArrayMember({
          name: "bullets",
          title: "Bullet list",
          type: "object",
          fields: [
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: {
            select: { items: "items" },
            prepare: ({ items }) => ({ title: `Bullets (${items?.length ?? 0})` }),
          },
        }),
        defineArrayMember({
          name: "steps",
          title: "Numbered steps",
          type: "object",
          fields: [
            defineField({
              name: "items",
              type: "array",
              of: [
                {
                  type: "object",
                  fields: [
                    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
                    defineField({ name: "text", type: "text", rows: 2, validation: (rule) => rule.required() }),
                  ],
                  preview: { select: { title: "title" } },
                },
              ],
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: {
            select: { items: "items" },
            prepare: ({ items }) => ({ title: `Steps (${items?.length ?? 0})` }),
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "published",
      title: "Published on the website",
      type: "boolean",
      description: "Turn off to keep a draft. Only published posts appear on nortech’s public site.",
      initialValue: true,
    }),
  ],
  orderings: [
    {
      title: "Publish date, newest",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", media: "image", date: "date", published: "published" },
    prepare: ({ title, media, date, published }) => ({
      title,
      media,
      subtitle: `${published === false ? "Draft · " : ""}${date || "No date"}`,
    }),
  },
});
