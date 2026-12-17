const pillars = [
  {
    heading: "Raíces clásicas",
    text: "Psicoanálisis, teoría del apego y psicología humanista como base sólida de comprensión.",
  },
  {
    heading: "Ciencia actual",
    text: "Neurociencia afectiva, ACT, mindfulness basado en evidencia y terapia sistémica.",
  },
  {
    heading: "El vínculo",
    text: "El cambio real ocurre desde la relación terapéutica, no solo desde la técnica.",
  },
];

const details = [
  "Plan personalizado",
  "Sesiones de 50 min",
  "Recursos entre sesiones",
  "Seguimiento continuo",
];

export default function Approach() {
  return (
    <section id="enfoque" className="bg-night py-32 lg:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* label */}
        <p className="text-xs uppercase tracking-[0.3em] text-clay-light">
          Nuestro enfoque
        </p>

        {/* huge headline */}
        <h2 className="mt-6 font-serif text-6xl italic leading-none text-paper lg:text-8xl">
          Integrador
        </h2>

        {/* body paragraph */}
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/70">
          No nos limitamos a una sola corriente. Tomamos lo mejor de cada
          tradición y lo integramos según lo que cada persona necesita.
        </p>

        {/* three pillars */}
        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          {pillars.map((p) => (
            <div key={p.heading}>
              <div className="mb-5 border-t-2 border-clay" />
              <h3 className="font-serif text-xl text-paper">{p.heading}</h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/60">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        {/* detail strip */}
        <div className="mt-20 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-paper/50">
          {details.map((d, i) => (
            <span key={d} className="flex items-center gap-3">
              {d}
              {i < details.length - 1 && (
                <span className="text-paper/20" aria-hidden="true">
                  &middot;
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
