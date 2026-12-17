import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BLOG_POSTS_DATA,
  getPost,
  type ContentBlock,
} from "@/lib/blog-data";

/* ── static params ── */

export function generateStaticParams() {
  return BLOG_POSTS_DATA.map((p) => ({ slug: p.slug }));
}

/* ── metadata ── */

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} — Neura Psicología`,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      images: ["/images/logo_sinFondo.png"],
      siteName: "Neura Psicología",
    },
  };
}

/* ── content block renderer ── */

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="mb-7 text-base leading-[1.85] text-ink-muted">
          {block.text}
        </p>
      );

    case "heading":
      return (
        <h2 className="mb-6 mt-12 font-serif text-3xl font-medium leading-tight text-ink">
          {block.text}
        </h2>
      );

    case "quote":
      return (
        <blockquote className="my-10 border-l-[3px] border-clay bg-stone py-4 pl-8 pr-6 font-serif text-xl italic leading-snug text-clay">
          {block.text}
        </blockquote>
      );

    case "steps":
      return (
        <div className="my-10 rounded bg-stone p-8">
          <h3 className="mb-5 text-xs uppercase tracking-[0.15em] text-clay">
            {block.title}
          </h3>
          <div className="space-y-4">
            {block.items.map((item, i) => (
              <div key={i} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-clay text-xs font-medium text-paper">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-ink-muted">{item}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "list":
      return (
        <div className="my-10 rounded bg-stone p-8">
          <h3 className="mb-5 text-xs uppercase tracking-[0.15em] text-clay">
            {block.title}
          </h3>
          <div className="space-y-3">
            {block.items.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
                <p className="text-sm leading-relaxed text-ink-muted">{item}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "thoughts":
      return (
        <div className="my-10 rounded bg-stone p-8">
          <h3 className="mb-5 text-xs uppercase tracking-[0.15em] text-clay">
            {block.title}
          </h3>
          <div className="space-y-3">
            {block.items.map((item, i) => (
              <p
                key={i}
                className="font-serif text-lg italic text-ink-muted"
              >
                <span className="mr-2 not-italic text-clay">&mdash;</span>
                {item}
              </p>
            ))}
          </div>
        </div>
      );

    case "comparison":
      return (
        <div className="my-10 grid gap-5 sm:grid-cols-2">
          {block.items.map((card, i) => (
            <div
              key={i}
              className={`rounded border-t-[3px] p-7 ${
                i === 0
                  ? "border-clay bg-stone"
                  : "border-ink bg-stone-dark/50"
              }`}
            >
              <h3 className={`mb-3 text-xs uppercase tracking-[0.15em] ${i === 0 ? "text-clay" : "text-ink"}`}>
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      );

    case "summary":
      return (
        <div className="my-10 rounded border border-stone-dark p-8">
          <h3 className="mb-5 text-xs uppercase tracking-[0.15em] text-clay">
            {block.title}
          </h3>
          <div className="space-y-3">
            {block.items.map((item, i) => (
              <p
                key={i}
                className="border-l-2 border-stone-dark pl-4 font-serif text-lg italic text-ink-muted"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      );

    case "cta":
      return (
        <div className="mt-16 rounded bg-night p-10 text-center">
          <h3 className="font-serif text-2xl font-medium text-paper">
            {block.title}
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-paper/60">
            {block.text}
          </p>
          <Link
            href="/#reserva"
            className="mt-6 inline-block cursor-pointer bg-clay px-8 py-3 text-sm font-medium text-paper transition-colors hover:bg-clay-dark"
          >
            Reservar primera sesión &rarr;
          </Link>
        </div>
      );
  }
}

/* ── page ── */

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-paper">
      {/* nav */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-stone-dark/50 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="cursor-pointer font-serif text-xl italic tracking-wider text-ink"
          >
            neura
          </Link>
          <Link
            href="/#blog"
            className="cursor-pointer text-sm text-clay transition-colors hover:text-clay-dark"
          >
            &larr; Volver al blog
          </Link>
        </div>
      </nav>

      {/* hero */}
      <header className="mx-auto max-w-3xl px-6 pb-10 pt-32 lg:pt-40">
        <span className="mb-6 block text-xs uppercase tracking-[0.2em] text-clay">
          {post.tag}
        </span>
        <h1 className="font-serif text-4xl font-medium leading-[1.15] text-ink lg:text-5xl">
          {post.title}
        </h1>

        <div className="mt-8 flex items-center gap-6 border-b border-t border-stone-dark py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone text-sm">
              LA
            </div>
            <div>
              <p className="text-sm font-medium text-ink">
                Laura Alonso Villanueva
              </p>
              <p className="text-xs text-ink-faint">
                Psicóloga General Sanitaria
              </p>
            </div>
          </div>
          <span className="ml-auto text-sm text-ink-faint">{post.date}</span>
        </div>
      </header>

      {/* content */}
      <article className="mx-auto max-w-2xl px-6 pb-20">
        {post.content.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </article>

      {/* footer */}
      <footer className="border-t border-stone-dark py-8 text-center text-xs text-ink-faint">
        &copy; 2026{" "}
        <Link href="/" className="cursor-pointer text-clay hover:text-clay-dark">
          Neura Psicología
        </Link>{" "}
        &middot; Laura Alonso Villanueva, Psicóloga General Sanitaria
      </footer>
    </div>
  );
}
