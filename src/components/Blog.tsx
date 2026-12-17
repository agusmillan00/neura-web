import Link from "next/link";
import { BLOG_POSTS } from "@/lib/constants";

export default function Blog() {
  return (
    <section id="blog" className="bg-paper py-32 lg:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* header */}
        <p className="text-xs uppercase tracking-[0.3em] text-clay">Blog</p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-ink lg:text-5xl">
          Últimas reflexiones
        </h2>

        {/* cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="cursor-pointer group flex min-h-[280px] flex-col justify-between rounded-lg bg-stone p-8 transition-all duration-300 hover:-translate-y-[2px] hover:shadow-lg"
            >
              {/* top: category label */}
              <span className="text-xs uppercase tracking-widest text-clay">
                Artículo
              </span>

              {/* middle: title */}
              <h3 className="my-6 font-serif text-xl leading-snug text-ink">
                {post.title}
              </h3>

              {/* bottom: read link */}
              <span className="inline-flex items-center gap-1 text-sm text-ink-muted">
                Leer
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M1 7h12M9 3l4 4-4 4" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
