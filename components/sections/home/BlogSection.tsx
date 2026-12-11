import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import { BlogCard } from "@/components/sections/BlogCard";
import { BlogMobileStrip } from "@/components/sections/home/BlogMobileStrip";
import { getPosts } from "@/lib/blog";

export async function BlogSection() {
  const posts = await getPosts();
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  if (latest.length === 0) return null;

  const [lead, ...rest] = latest;

  return (
    <section aria-labelledby="blog-title" className="on-light section-y bg-tint">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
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
      </div>

      <BlogMobileStrip posts={latest} />

      {/* Desktop / tablet: lead + supporting column (fills width; no lone narrow card) */}
      <div className="container-x mt-14 hidden md:block">
        {rest.length === 0 ? (
          <Reveal>
            <BlogCard post={lead} featured priority />
          </Reveal>
        ) : (
          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <BlogCard post={lead} featured priority />
            </Reveal>
            <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:content-stretch">
              {rest.map((post, i) => (
                <Reveal as="li" key={post.slug} index={i + 1} className="min-h-0 lg:flex lg:h-full">
                  <BlogCard post={post} />
                </Reveal>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
