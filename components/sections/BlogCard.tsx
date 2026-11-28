import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { formatDate, type BlogPost } from "@/data/blog";

export function BlogCard({ post, priority = false }: { post: BlogPost; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-white">
      <div className="photo-overlay relative aspect-[16/10] overflow-hidden bg-charcoal">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-precise group-hover:scale-[1.05]"
        />
        <span className="on-scarlet absolute top-4 left-4 z-10 bg-scarlet px-3 py-1.5 text-label font-semibold tracking-[0.12em] text-white uppercase">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-sm text-charcoal/70">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
        </p>
        <h3 className="mt-3 font-display text-h4 font-bold">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-charcoal/75">{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold" aria-hidden="true">
          Read article
          <Icon name="arrow-right" className="size-[18px] text-scarlet transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
