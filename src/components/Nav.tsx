"use client";

import { useState, useEffect, useCallback } from "react";

const links = [
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre mí", href: "#sobre" },
  { label: "Tarifas", href: "#tarifas" },
  { label: "Blog", href: "#blog" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* lock body scroll when overlay open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = useCallback((href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-paper/90 backdrop-blur-md shadow-[0_1px_0_var(--stone-dark)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          {/* logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer font-serif text-xl italic tracking-wider text-ink select-none"
          >
            neura
          </a>

          {/* desktop links */}
          <ul className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => scrollTo(l.href)}
                  className="cursor-pointer relative text-sm text-ink-muted transition-colors hover:text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-ink after:transition-transform hover:after:scale-x-100"
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => scrollTo("#reserva")}
                className="cursor-pointer text-sm text-ink underline underline-offset-4 decoration-clay transition-colors hover:text-clay"
              >
                Reservar
              </button>
            </li>
          </ul>

          {/* mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="cursor-pointer relative z-60 flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
            aria-label={menuOpen ? "Cerrar menu" : "Abrir menu"}
          >
            <span
              className={`block h-px w-5 bg-ink transition-all duration-300 ${
                menuOpen ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-5 bg-ink transition-all duration-300 ${
                menuOpen ? "-translate-y-[2px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* full-screen mobile overlay */}
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper transition-all duration-500 md:pointer-events-none md:hidden ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* close btn lives inside the nav bar area, re-use the hamburger */}
        <ul className="flex flex-col items-center gap-8">
          {[...links, { label: "Reservar", href: "#reserva" }].map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
              className={`transition-all duration-500 ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              <button
                onClick={() => scrollTo(l.href)}
                className="cursor-pointer font-serif text-4xl text-ink transition-colors hover:text-clay"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* subtle bottom line */}
        <p className="absolute bottom-10 text-xs tracking-[0.25em] text-ink-faint uppercase">
          Psicología contemporánea
        </p>
      </div>
    </>
  );
}
