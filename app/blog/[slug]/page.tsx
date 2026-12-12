import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { BlogCard } from "@/components/sections/BlogCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { formatDate, getPost, getPosts, type BlogBlock } from "@/lib/blog";
import { productHref, products } from "@/data/products";
import { quoteHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, type: "article", ownImage: true });
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "h2":
      return <h2>{block.text}</h2>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="grid gap-5">
          {block.items.map((item, i) => (
            <li key={item.title} className="grid grid-cols-[auto_1fr] gap-5 border-t border-charcoal/10 pt-5">
              <span className="font-display text-h4 font-bold text-scarlet">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <strong className="block font-display text-h4 font-bold">{item.title}</strong>
                <span className="mt-1 block text-charcoal/75">{item.text}</span>
              </span>
            </li>
          ))}
        </ol>
      );
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const others = (await getPosts()).filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <PageTransition>
      <PageHero
        eyebrow={`${post.category} · ${formatDate(post.date)}`}
        title={post.title}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.category }]}
      />

      <article className="on-light bg-white">
        <div className="container-x -mt-px pt-8 sm:pt-12 md:pt-20">
          {/* Mobile 4:3 so product/event shots aren’t sliced by the desktop 21:9 crop. */}
          <Reveal className="photo-overlay relative aspect-[4/3] overflow-hidden rounded-[12px] bg-charcoal sm:aspect-[16/9] sm:rounded-none lg:aspect-[21/9]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(min-width: 1360px) 1264px, 100vw"
              quality={70}
              className="object-cover object-center"
            />
          </Reveal>
        </div>
        <div className="container-x grid gap-14 py-16 md:py-20 lg:grid-cols-[1fr_320px] lg:gap-20">
          <div className="prose-nortech max-w-[70ch] text-body text-charcoal/85">
            <p className="text-lead text-charcoal">{post.excerpt}</p>
            {post.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
          <aside className="grid content-start gap-6 lg:sticky lg:top-28 lg:self-start" aria-label="Related products and quote">
            <div className="border-t-2 border-scarlet bg-tint p-7">
              <p className="font-display text-h4 font-bold">Need ferro alloys?</p>
              <p className="mt-2 text-charcoal/75">Send your product, grade and quantity.</p>
              <ButtonLink href={quoteHref} className="mt-6 w-full">
                Request a Quote
              </ButtonLink>
            </div>
            <nav aria-label="Products" className="border border-charcoal/10 p-7">
              <p className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Products</p>
              <ul className="mt-4 grid gap-3">
                {products.map((product) => (
                  <li key={product.key}>
                    <Link href={productHref(product)} className="group flex items-center justify-between gap-3 font-semibold">
                      {product.name}
                      <Icon name="arrow-right" className="size-4 text-scarlet transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </article>

      <section aria-labelledby="more-title" className="on-light section-y bg-tint">
        <div className="container-x">
          <h2 id="more-title" className="text-h3 font-bold">
            More articles
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((item, i) => (
              <Reveal as="li" key={item.slug} index={i}>
                <BlogCard post={item} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand withForm={false} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: new URL(post.image, site.url).toString(),
          mainEntityOfPage: new URL(`/blog/${post.slug}`, site.url).toString(),
          author: { "@type": "Organization", name: site.legalName },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
    </PageTransition>
  );
}
