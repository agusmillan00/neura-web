"use client";

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre m\u00ed", href: "#sobre" },
  { label: "Tarifas", href: "#tarifas" },
  { label: "Blog", href: "#blog" },
  { label: "Reservar", href: "#reserva" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-night text-paper">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        {/* top line */}
        <div className="border-t border-white/10" />

        {/* main row */}
        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* left: brand */}
          <div>
            <span className="font-serif text-2xl italic text-paper">
              neura
            </span>
            <p className="mt-2 text-sm text-paper/40">
              Psicolog&iacute;a contempor&aacute;nea online
            </p>
          </div>

          {/* right: links + contact */}
          <div className="flex flex-col items-start gap-6 lg:items-end">
            {/* nav links */}
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="cursor-pointer text-sm text-paper/50 transition-colors hover:text-paper"
                >
                  {l.label}
                </button>
              ))}
            </nav>

            {/* contact */}
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-paper/40">
              <a
                href="mailto:laura@neurapsicologia.com"
                className="cursor-pointer transition-colors hover:text-paper"
              >
                laura@neurapsicologia.com
              </a>
              <a
                href="tel:+34616472470"
                className="cursor-pointer transition-colors hover:text-paper"
              >
                +34 616 472 470
              </a>
            </div>
          </div>
        </div>

        {/* bottom row */}
        <div className="mt-16 flex flex-col items-center gap-4 text-xs text-paper/25 sm:flex-row sm:justify-between">
          <span>&copy; 2026 Neura Psicolog&iacute;a</span>
          <span>Colegiados COP</span>
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent("open-privacy"))
            }
            className="cursor-pointer transition-colors hover:text-paper/50"
          >
            Pol&iacute;tica de privacidad
          </button>
        </div>
      </div>
    </footer>
  );
}
