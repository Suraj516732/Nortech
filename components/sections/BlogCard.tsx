import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatDate, type BlogPost } from "@/data/blog";
import { DARK_IMAGE_BLUR } from "@/lib/image-blur";

type BlogCardProps = {
  post: BlogPost;
  priority?: boolean;
  /** Home lead story — wide image + copy side by side on desktop. */
  featured?: boolean;
  /** Compact card for the mobile insights marquee. */
  compact?: boolean;
};

export function BlogCard({ post, priority = false, featured = false, compact = false }: BlogCardProps) {
  if (compact) {
    return (
      <article className="group relative flex w-[220px] flex-col overflow-hidden rounded-[14px] bg-white shadow-[0_8px_24px_-16px_rgb(20_20_20/0.35)]">
        <div className="photo-overlay relative aspect-[16/10] overflow-hidden bg-charcoal">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority={priority}
            sizes="220px"
            quality={65}
            placeholder="blur"
            blurDataURL={DARK_IMAGE_BLUR}
            className="object-cover transition-transform duration-[1200ms] ease-precise group-hover:scale-[1.05]"
          />
          <span className="on-scarlet absolute top-2.5 left-2.5 z-10 bg-scarlet px-2 py-1 text-[10px] font-semibold tracking-[0.1em] text-white uppercase">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-3.5">
          <p className="text-[11px] text-charcoal/60">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true"> · </span>
            {post.readingMinutes} min
          </p>
          <h3 className="mt-1.5 font-display text-[15px] leading-snug font-bold">
            <Link
              href={`/blog/${post.slug}`}
              className="after:absolute after:inset-0 transition-colors duration-300 group-hover:text-scarlet"
            >
              <span className="line-clamp-2">{post.title}</span>
            </Link>
          </h3>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold" aria-hidden="true">
            Read
            <Icon name="arrow-right" className="size-3.5 text-scarlet transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    );
  }

  if (featured) {
    return (
      <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-white">
        <div className="photo-overlay relative aspect-[16/10] overflow-hidden bg-charcoal lg:aspect-[16/11] lg:min-h-[280px]">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 55vw, 100vw"
            quality={70}
            placeholder="blur"
            blurDataURL={DARK_IMAGE_BLUR}
            className="object-cover transition-transform duration-[1200ms] ease-precise group-hover:scale-[1.04]"
          />
          <span className="on-scarlet absolute top-4 left-4 z-10 bg-scarlet px-3 py-1.5 text-label font-semibold tracking-[0.12em] text-white uppercase">
            {post.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-7 md:p-8 lg:p-9">
          <p className="text-sm text-charcoal/65">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true"> · </span>
            {post.readingMinutes} min read
          </p>
          <h3 className="mt-3 font-display text-[clamp(24px,2.2vw,32px)] leading-[1.15] font-bold tracking-[-0.01em]">
            <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 transition-colors duration-300 group-hover:text-scarlet">
              {post.title}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-3 max-w-[46ch] flex-1 text-[16px] leading-relaxed text-charcoal/75 lg:text-[17px]">
            {post.excerpt}
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold" aria-hidden="true">
            Read article
            <Icon name="arrow-right" className="size-[18px] text-scarlet transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-white">
      <div className="photo-overlay relative aspect-[16/10] overflow-hidden bg-charcoal">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          quality={65}
          placeholder="blur"
          blurDataURL={DARK_IMAGE_BLUR}
          className="object-cover transition-transform duration-[1200ms] ease-precise group-hover:scale-[1.05]"
        />
        <span className="on-scarlet absolute top-4 left-4 z-10 bg-scarlet px-3 py-1.5 text-label font-semibold tracking-[0.12em] text-white uppercase">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-sm text-charcoal/65">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true"> · </span>
          {post.readingMinutes} min read
        </p>
        <h3 className="mt-3 font-display text-h4 font-bold">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 transition-colors duration-300 group-hover:text-scarlet"
          >
            <span className="line-clamp-3">{post.title}</span>
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-charcoal/75">{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold" aria-hidden="true">
          Read article
          <Icon name="arrow-right" className="size-[18px] text-scarlet transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
