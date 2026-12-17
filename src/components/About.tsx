"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ── data ── */

const specialties = [
  "TCC",
  "ACT",
  "Terapia Sistémica",
  "Mindfulness",
  "Neuropsicología",
  "Intervención con TEA",
  "Violencia de género",
];

const experience = [
  {
    place: "Hospital Virgen de la Luz",
    period: "2023, 2025",
    desc: "Rotación clínica en salud mental adulta e infanto-juvenil",
  },
  {
    place: "Colegio Villamadrid",
    period: "2022, 2024",
    desc: "Orientación educativa, intervención en dificultades de aprendizaje y conducta",
  },
  {
    place: "Ayuntamiento de Cuenca",
    period: "",
    desc: "Servicios sociales comunitarios y atención a población vulnerable",
  },
];

const formation =
  "Máster Psicología General Sanitaria · UNIR  ·  Mención Psicología Clínica · UAX  ·  Grado en Psicología · UAX";

/* ── animation helpers ── */

const fade = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay },
  },
});

/* ── component ── */

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="sobre"
      ref={ref}
      className="bg-paper px-6 py-32 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-6xl">
        {/* section label */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fade(0)}
          className="mb-16 border-t border-stone-dark pt-6"
        >
          <span className="text-xs tracking-[0.3em] text-clay uppercase">
            Sobre Laura
          </span>
        </motion.div>

        {/* editorial headline */}
        <motion.h2
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fade(0.1)}
          className="mb-16 max-w-2xl font-serif text-4xl leading-[1.15] font-medium tracking-tight text-ink lg:text-5xl"
        >
          La psicología como herramienta de transformación
        </motion.h2>

        {/* two-column bio */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fade(0.2)}
          className="mb-20 grid gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <p className="text-base leading-[1.8] text-ink-muted">
              Soy psicóloga especializada en terapia cognitivo-conductual,
              Terapia de Aceptación y Compromiso (ACT), Terapia Sistémica,
              Mindfulness y terapias de cuarta generación. Mi formación también
              incluye Neuropsicología y Coaching, lo que me permite ofrecer un
              acompañamiento integral, riguroso y profundamente humano.
            </p>
            <p className="mt-6 text-xs tracking-[0.15em] text-clay uppercase">
              Psicóloga General Sanitaria · Colegiada
            </p>
          </div>
          <div>
            <p className="text-base leading-[1.8] text-ink-muted">
              He trabajado en entornos clínicos hospitalarios, centros educativos
              y servicios sociales, con población adulta, infanto-juvenil y
              personas con trastornos del desarrollo. Creo que el cambio real
              ocurre desde el vínculo terapéutico, no solo desde la técnica.
            </p>
          </div>
        </motion.div>

        {/* scrollable specialty pills */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fade(0.3)}
          className="mb-20 -mx-6 lg:-mx-10"
        >
          <div className="flex gap-3 overflow-x-auto px-6 pb-2 lg:px-10 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {specialties.map((s) => (
              <span
                key={s}
                className="shrink-0 rounded-full border border-stone-dark bg-stone px-5 py-2 text-xs tracking-wide text-ink-muted transition-colors hover:border-clay hover:text-clay"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        {/* experience list */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fade(0.4)}
          className="mb-16"
        >
          {experience.map((e, i) => (
            <div
              key={i}
              className="border-t border-stone-dark py-5"
            >
              <p className="text-sm font-medium text-ink">
                {e.place}
                {e.period && (
                  <span className="ml-2 text-ink-faint">· {e.period}</span>
                )}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{e.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* formation */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fade(0.5)}
        >
          <p className="text-sm leading-relaxed text-ink-faint">{formation}</p>
        </motion.div>
      </div>
    </section>
  );
}
