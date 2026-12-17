"use client";

import { useState } from "react";

/* ── data ── */

type ServiceRow = {
  name: string;
  desc: string;
  duration: string;
  price: string;
  unit: string;
  featured?: boolean;
};

const sessions: ServiceRow[] = [
  {
    name: "Terapia individual",
    desc: "Espacio privado para explorar patrones emocionales",
    duration: "50 min",
    price: "60",
    unit: "/sesi\u00f3n",
  },
  {
    name: "Terapia de pareja",
    desc: "Trabajo vincular, comunicaci\u00f3n y patrones relacionales",
    duration: "60 min",
    price: "75",
    unit: "/sesi\u00f3n",
    featured: true,
  },
  {
    name: "Crisis vital",
    desc: "Contenci\u00f3n r\u00e1pida y herramientas para momentos cr\u00edticos",
    duration: "50 min",
    price: "60",
    unit: "/sesi\u00f3n",
  },
];

type BonoRow = {
  name: string;
  price: string;
  savings: string;
  badge?: string;
};

const bonos: BonoRow[] = [
  {
    name: "Bono 5 sesiones",
    price: "270",
    savings: "Ahorras 30\u20ac",
  },
  {
    name: "Bono 10 sesiones",
    price: "500",
    savings: "Ahorras 100\u20ac",
    badge: "Mejor valor",
  },
];

/* ── component ── */

export default function Pricing() {
  const [tab, setTab] = useState<"sesion" | "bonos">("sesion");

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section id="tarifas" className="bg-stone px-6 py-32 lg:px-8 lg:py-40">
      <div className="mx-auto max-w-5xl">
        {/* header */}
        <p className="text-xs uppercase tracking-[0.3em] text-clay">
          Tarifas
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-tight font-medium tracking-tight text-ink lg:text-5xl">
          Inversi&oacute;n clara, sin sorpresas
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
          Sin letra peque&ntilde;a. Elige el formato que mejor encaja contigo.
        </p>

        {/* tab switcher */}
        <div className="mt-12 flex gap-8">
          <button
            onClick={() => setTab("sesion")}
            className={`cursor-pointer pb-2 text-sm transition-colors ${
              tab === "sesion"
                ? "border-b-2 border-ink text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Por sesi&oacute;n
          </button>
          <button
            onClick={() => setTab("bonos")}
            className={`cursor-pointer pb-2 text-sm transition-colors ${
              tab === "bonos"
                ? "border-b-2 border-ink text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Bonos
          </button>
        </div>

        {/* session tab */}
        {tab === "sesion" && (
          <div className="mt-10 overflow-hidden rounded-lg border border-stone-dark bg-stone">
            <div className="divide-y divide-stone-dark">
              {sessions.map((s) => (
                <div
                  key={s.name}
                  className={`grid grid-cols-1 gap-4 px-6 py-6 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-8 ${
                    s.featured ? "bg-paper" : ""
                  }`}
                >
                  {/* left: name + desc + optional badge */}
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-ink">{s.name}</span>
                      {s.featured && (
                        <span className="rounded-full bg-clay px-3 py-0.5 text-xs text-paper">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-ink-muted">{s.desc}</p>
                  </div>

                  {/* center: duration */}
                  <span className="hidden w-16 text-right text-sm text-ink-faint sm:block">
                    {s.duration}
                  </span>

                  {/* right: price */}
                  <div className="flex w-24 items-baseline justify-end gap-1">
                    <span className="font-serif text-2xl text-ink">
                      {s.price}&euro;
                    </span>
                    <span className="text-sm text-ink-faint">{s.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* bonos tab */}
        {tab === "bonos" && (
          <div className="mt-10 overflow-hidden rounded-lg border border-stone-dark bg-stone">
            <div className="divide-y divide-stone-dark">
              {bonos.map((b) => (
                <div
                  key={b.name}
                  className={`flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between ${
                    b.badge ? "bg-paper" : ""
                  }`}
                >
                  {/* left: name + badge */}
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-ink">{b.name}</span>
                      {b.badge && (
                        <span className="rounded-full bg-clay px-3 py-0.5 text-xs text-paper">
                          {b.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-clay">{b.savings}</p>
                  </div>

                  {/* right: price */}
                  <div className="flex items-baseline gap-1">
                    <span className="font-serif text-2xl text-ink">
                      {b.price}&euro;
                    </span>
                    <span className="text-sm text-ink-faint">/bono</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA below list */}
        <div className="mt-8 text-center">
          <button
            onClick={() => scrollTo("reserva")}
            className="cursor-pointer text-sm text-clay underline underline-offset-4 transition-colors hover:text-clay-dark"
          >
            Reservar sesi&oacute;n&nbsp;&rarr;
          </button>
        </div>

        {/* payment methods */}
        <p className="mt-10 text-center text-sm text-ink-faint">
          Tarjeta &middot; Apple Pay &middot; Transferencia &mdash; El pago se
          realiza antes de cada sesi&oacute;n.
        </p>
      </div>
    </section>
  );
}
