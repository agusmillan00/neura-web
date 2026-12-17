"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fade = (delay: number) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay },
  },
});

const photoVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 },
  },
};

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center bg-stone px-6 pb-24 pt-32 lg:pt-40">
      <motion.div
        className="mx-auto flex max-w-4xl flex-col items-center text-center"
        initial="hidden"
        animate="visible"
        viewport={{ once: true }}
      >
        {/* portrait */}
        <motion.div variants={photoVariant} className="mb-10">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-paper shadow-2xl">
            <Image
              src="/images/laura-portrait.jpeg"
              alt="Laura Alonso Villanueva, psicóloga"
              fill
              className="object-cover"
              sizes="160px"
              priority
            />
          </div>
        </motion.div>

        {/* tag */}
        <motion.p
          variants={fade(0.35)}
          className="mb-6 text-xs tracking-[0.3em] text-clay uppercase"
        >
          Psicología contemporánea · Online
        </motion.p>

        {/* headline */}
        <motion.h1
          variants={fade(0.5)}
          className="font-serif text-5xl leading-[1.1] font-medium tracking-tight text-ink md:text-7xl lg:text-8xl"
        >
          Tu bienestar emocional
          <br />
          <em className="text-clay">merece</em> un espacio
          <br className="hidden sm:block" />
          {" "}propio
        </motion.h1>

        {/* subtitle */}
        <motion.p
          variants={fade(0.65)}
          className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-ink-muted md:text-lg"
        >
          Terapia online con enfoque integrador. Un proceso profundo,
          personalizado y basado en evidencia.
        </motion.p>

        {/* ctas */}
        <motion.div
          variants={fade(0.8)}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
        >
          <button
            onClick={() => scrollTo("reserva")}
            className="cursor-pointer rounded-full bg-ink px-8 py-4 text-sm font-medium text-paper transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Reservar sesión
          </button>
          <button
            onClick={() => scrollTo("sobre")}
            className="cursor-pointer rounded-full border border-ink px-8 py-4 text-sm font-medium text-ink transition-all hover:bg-ink hover:text-paper"
          >
            Conocer más
          </button>
        </motion.div>
      </motion.div>

      {/* subtle bottom fade to paper */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-paper to-transparent" />
    </section>
  );
}
