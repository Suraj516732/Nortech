import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import { BlogCard } from "@/components/sections/BlogCard";
import { getPosts } from "@/lib/blog";

export async function BlogSection() {
  const posts = await getPosts();
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section aria-labelledby="blog-title" className="on-light section-y bg-tint">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="blog-title"
            eyebrow="Insights"
            title="From the plant and the market."
            lead="Short reads on ferro alloys, process and supply."
          />
          <Reveal className="shrink-0 lg:pb-3">
            <TextLink href="/blog">All articles</TextLink>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post, i) => (
            <Reveal as="li" key={post.slug} index={i}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
