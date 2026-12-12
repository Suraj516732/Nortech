import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { BlogCard } from "@/components/sections/BlogCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { getPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog and insights",
  description: "Ferro alloy market notes, foundry practice and steel industry insights from NORTECH Ferro Alloys.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <PageTransition>
      <PageHero
        eyebrow="Insights"
        title="From the plant and the market."
        lead="Notes on ferro alloys, foundry practice and the steel industry."
        image={{ src: "/images/hero/normesh.webp", alt: "Molten metal pouring in a dark foundry" }}
        crumbs={[{ label: "Blog" }]}
      />
      <section aria-label="Articles" className="on-light section-y bg-tint">
        <ul className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((post, i) => (
            <Reveal as="li" key={post.slug} index={i}>
              <BlogCard post={post} priority={i === 0} />
            </Reveal>
          ))}
        </ul>
      </section>
      <CtaBand withForm={false} />
    </PageTransition>
  );
}
