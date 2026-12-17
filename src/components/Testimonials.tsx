import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="bg-paper px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl">
        {/* large decorative quote mark */}
        <span
          className="block font-serif text-[8rem] leading-none text-clay/15 select-none"
          aria-hidden="true"
        >
          &ldquo;
        </span>

        {/* testimonials stacked */}
        <div className="-mt-12">
          {TESTIMONIALS.map((t, i) => (
            <div key={i}>
              {/* divider between items (not before first) */}
              {i > 0 && <div className="my-10 border-t border-stone-dark" />}

              {/* quote */}
              <blockquote className="font-serif text-xl italic leading-relaxed text-ink lg:text-2xl">
                {t.text}
              </blockquote>

              {/* attribution */}
              <div className="mt-4">
                <p className="text-sm text-ink-muted">
                  &mdash; {t.author}
                </p>
                <p className="mt-0.5 text-xs text-ink-faint">
                  {t.service} &middot; {t.duration}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
