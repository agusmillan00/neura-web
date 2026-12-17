"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES, STRIPE_LINKS } from "@/lib/constants";

/* ------------------------------------------------------------------ */
/*  Service detail modal                                               */
/* ------------------------------------------------------------------ */

function ServiceModal({
  service,
  onClose,
}: {
  service: (typeof SERVICES)[number];
  onClose: () => void;
}) {
  /* close on Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  /* lock body scroll */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* overlay */}
      <div
        className="absolute inset-0 cursor-pointer bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* panel */}
      <motion.div
        className="relative z-10 w-full max-w-lg rounded-lg bg-paper p-10 shadow-xl"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        {/* close button */}
        <button
          onClick={onClose}
          className="cursor-pointer absolute right-5 top-5 flex h-8 w-8 items-center justify-center text-ink-muted transition-colors hover:text-ink"
          aria-label="Cerrar"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M4 4l10 10M14 4L4 14" />
          </svg>
        </button>

        {/* header */}
        <div className="mb-8">
          <h3 className="font-serif text-2xl text-ink">{service.name}</h3>
        </div>

        {/* description */}
        <p className="mb-6 max-w-md text-sm leading-relaxed text-ink-muted">
          {service.desc}
        </p>

        <hr className="mb-6 border-stone-dark" />

        {/* duration & frequency */}
        <div className="mb-6 grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs uppercase tracking-widest text-ink-faint">
              Duración
            </span>
            <p className="mt-1 text-ink">{service.duration}</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-ink-faint">
              Frecuencia
            </span>
            <p className="mt-1 text-ink">{service.frequency}</p>
          </div>
        </div>

        <hr className="mb-6 border-stone-dark" />

        {/* session description */}
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest text-ink-faint">
            La sesión
          </span>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {service.sesion}
          </p>
        </div>

        <hr className="mb-6 border-stone-dark" />

        {/* indicaciones */}
        <div className="mb-6">
          <span className="text-xs uppercase tracking-widest text-ink-faint">
            Indicaciones
          </span>
          <ul className="mt-3 space-y-2">
            {service.indicaciones.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-ink-muted"
              >
                <span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-clay" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <hr className="mb-6 border-stone-dark" />

        {/* features */}
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest text-ink-faint">
            Incluido
          </span>
          <ul className="mt-3 space-y-2">
            {service.features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-2 text-sm text-ink-muted"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-clay"
                >
                  <path d="M3 7.5l3 3 5-6" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* price + CTA */}
        <div className="flex items-center justify-between rounded-lg bg-stone p-5">
          <div>
            <span className="font-serif text-3xl text-ink">
              {service.price}&euro;
            </span>
            <span className="ml-1 text-sm text-ink-faint">/ sesión</span>
          </div>
          <a
            href={STRIPE_LINKS[service.name] ?? "#reserva"}
            className="cursor-pointer rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
          >
            Reservar sesión&nbsp;&rarr;
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Privacy modal (dispatched via window "open-privacy" event)         */
/* ------------------------------------------------------------------ */

export function PrivacyModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-privacy", handler);
    return () => window.removeEventListener("open-privacy", handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 cursor-pointer bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-lg bg-paper p-10 shadow-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <button
              onClick={() => setOpen(false)}
              className="cursor-pointer absolute right-5 top-5 flex h-8 w-8 items-center justify-center text-ink-muted transition-colors hover:text-ink"
              aria-label="Cerrar"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M4 4l10 10M14 4L4 14" />
              </svg>
            </button>

            <h3 className="mb-6 font-serif text-2xl text-ink">
              Política de Privacidad
            </h3>

            <div className="space-y-5 text-sm leading-relaxed text-ink-muted">
              <div>
                <h4 className="mb-1 text-xs uppercase tracking-widest text-ink-faint">
                  Responsable del tratamiento
                </h4>
                <p>
                  Laura Alonso Villanueva, con domicilio profesional en Madrid
                  (España). Contacto:{" "}
                  <span className="text-ink">info@neurapsicologia.com</span>.
                </p>
              </div>

              <hr className="border-stone-dark" />

              <div>
                <h4 className="mb-1 text-xs uppercase tracking-widest text-ink-faint">
                  Datos recogidos
                </h4>
                <p>
                  Nombre, correo electrónico, teléfono y los datos que el
                  usuario facilite voluntariamente a través del formulario de
                  contacto o durante el proceso terapéutico.
                </p>
              </div>

              <hr className="border-stone-dark" />

              <div>
                <h4 className="mb-1 text-xs uppercase tracking-widest text-ink-faint">
                  Finalidad
                </h4>
                <p>
                  Gestionar las solicitudes de cita, prestar el servicio de
                  psicoterapia, enviar comunicaciones relacionadas con el
                  tratamiento y cumplir con las obligaciones legales aplicables.
                </p>
              </div>

              <hr className="border-stone-dark" />

              <div>
                <h4 className="mb-1 text-xs uppercase tracking-widest text-ink-faint">
                  Uso y confidencialidad
                </h4>
                <p>
                  Toda la información proporcionada será tratada de forma
                  estrictamente confidencial. Los datos clínicos están
                  protegidos por el secreto profesional y no serán cedidos a
                  terceros sin consentimiento expreso, salvo obligación legal.
                </p>
              </div>

              <hr className="border-stone-dark" />

              <div>
                <h4 className="mb-1 text-xs uppercase tracking-widest text-ink-faint">
                  Base legal
                </h4>
                <p>
                  El consentimiento del interesado y la ejecución de un
                  contrato de prestación de servicios (artículos 6.1.a y 6.1.b
                  del RGPD).
                </p>
              </div>

              <hr className="border-stone-dark" />

              <div>
                <h4 className="mb-1 text-xs uppercase tracking-widest text-ink-faint">
                  Conservación
                </h4>
                <p>
                  Los datos se conservarán mientras dure la relación
                  terapéutica y, posteriormente, durante los plazos legalmente
                  establecidos.
                </p>
              </div>

              <hr className="border-stone-dark" />

              <div>
                <h4 className="mb-1 text-xs uppercase tracking-widest text-ink-faint">
                  Derechos RGPD
                </h4>
                <p>
                  Puedes ejercer tus derechos de acceso, rectificación,
                  supresión, oposición, limitación del tratamiento y
                  portabilidad dirigiéndote a{" "}
                  <span className="text-ink">info@neurapsicologia.com</span>.
                  También tienes derecho a presentar una reclamación ante la
                  Agencia Española de Protección de Datos (AEPD).
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  Services section                                                    */
/* ------------------------------------------------------------------ */

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  return (
    <section id="servicios" className="bg-paper py-32 lg:py-40">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* header */}
        <p className="text-xs uppercase tracking-[0.3em] text-clay">
          Servicios
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-tight text-ink lg:text-5xl">
          Tres caminos, un mismo objetivo
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
          Cada proceso es único. Nuestras modalidades se adaptan a lo que
          necesitas.
        </p>

        {/* service rows */}
        <div className="mt-16">
          {SERVICES.map((service, i) => (
            <div
              key={service.id}
              className="group border-t border-stone-dark transition-colors duration-300 hover:bg-stone/50"
            >
              <div className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                {/* left: name + desc */}
                <div className="flex-1 max-w-md">
                  <h3 className="font-serif text-2xl text-ink">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {service.desc}
                  </p>
                </div>

                {/* right: price + link */}
                <div className="flex items-center gap-6 sm:flex-col sm:items-end sm:gap-2 lg:flex-row lg:items-center lg:gap-8">
                  <span className="font-serif text-3xl text-ink">
                    {service.price}&euro;
                  </span>
                  <button
                    onClick={() => setActiveIndex(i)}
                    className="cursor-pointer whitespace-nowrap text-sm text-clay transition-colors hover:text-clay-dark"
                  >
                    Ver detalles&nbsp;&rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
          {/* closing border */}
          <div className="border-t border-stone-dark" />
        </div>
      </div>

      {/* modal */}
      <AnimatePresence>
        {activeIndex !== null && (
          <ServiceModal
            service={SERVICES[activeIndex]}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
