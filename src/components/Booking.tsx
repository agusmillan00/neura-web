"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  STRIPE_LINKS,
  HORAS_DISPONIBLES,
  SUPABASE_URL,
  SUPABASE_KEY,
  RECAPTCHA_SITE_KEY,
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE,
  EMAILJS_TEMPLATE,
  EMAILJS_CONFIRM_TEMPLATE,
} from "@/lib/constants";

declare global {
  interface Window {
    flatpickr: any;
    emailjs: any;
    grecaptcha: any;
  }
}

/* ── types ── */

type Reserva = { fecha: string; hora: string };

type FormData = {
  nombre: string;
  apellidos: string;
  email: string;
  telefono: string;
  servicio: string;
  fecha: string;
  hora: string;
  mensaje: string;
};

const servicios = [
  "Terapia individual",
  "Terapia de pareja",
  "Crisis vital",
  "Bono 5 sesiones",
  "Bono 10 sesiones",
];

const initialForm: FormData = {
  nombre: "",
  apellidos: "",
  email: "",
  telefono: "",
  servicio: "Terapia individual",
  fecha: "",
  hora: "",
  mensaje: "",
};

/* ── component ── */

export default function Booking() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [horasOcupadas, setHorasOcupadas] = useState<string[]>([]);
  const [showHoras, setShowHoras] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const dateInputRef = useRef<HTMLInputElement>(null);
  const fpInstance = useRef<any>(null);

  /* ── flatpickr init ── */
  useEffect(() => {
    let attempts = 0;
    const poll = setInterval(() => {
      attempts++;
      if (window.flatpickr && dateInputRef.current) {
        clearInterval(poll);
        fpInstance.current = window.flatpickr(dateInputRef.current, {
          locale: "es",
          minDate: "today",
          dateFormat: "d/m/Y",
          disable: [
            (date: Date) => date.getDay() === 0, // disable Sundays
          ],
          onChange: (_: any, dateStr: string) => {
            setForm((prev) => ({ ...prev, fecha: dateStr, hora: "" }));
            setShowHoras(true);

            // find occupied hours for this date
            const occupied = reservas
              .filter((r) => r.fecha === dateStr)
              .map((r) => r.hora);
            setHorasOcupadas(occupied);
          },
        });
      }
      if (attempts > 100) clearInterval(poll);
    }, 200);

    return () => clearInterval(poll);
  }, [reservas]);

  /* ── load reservas from Supabase ── */
  useEffect(() => {
    const loadReservas = async () => {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/reservas?select=fecha,hora`,
          {
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
            },
          }
        );
        if (res.ok) {
          const data: Reserva[] = await res.json();
          setReservas(data);
        }
      } catch {
        // silent fail — slots will all show as available
      }
    };
    loadReservas();
  }, []);

  /* ── handle ?pago=ok on mount ── */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("pago") !== "ok") return;

    const stored = sessionStorage.getItem("neura_booking");
    if (!stored) return;

    const booking = JSON.parse(stored) as FormData;

    const finalize = async () => {
      try {
        // POST reservation to Supabase
        await fetch(`${SUPABASE_URL}/rest/v1/reservas`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            nombre: booking.nombre,
            apellidos: booking.apellidos,
            email: booking.email,
            telefono: booking.telefono,
            servicio: booking.servicio,
            fecha: booking.fecha,
            hora: booking.hora,
            mensaje: booking.mensaje,
          }),
        });

        // Email to Laura
        if (window.emailjs) {
          window.emailjs.init(EMAILJS_PUBLIC_KEY);
          await window.emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, {
            nombre: booking.nombre,
            apellidos: booking.apellidos,
            email: booking.email,
            telefono: booking.telefono,
            servicio: booking.servicio,
            fecha: booking.fecha,
            hora: booking.hora,
            mensaje: booking.mensaje,
          });

          // Confirmation email to client
          await window.emailjs.send(
            EMAILJS_SERVICE,
            EMAILJS_CONFIRM_TEMPLATE,
            {
              nombre: booking.nombre,
              email: booking.email,
              servicio: booking.servicio,
              fecha: booking.fecha,
              hora: booking.hora,
            }
          );
        }

        sessionStorage.removeItem("neura_booking");
        setStatus("success");
      } catch {
        setStatus("error");
        setErrorMsg(
          "Hubo un problema al confirmar tu reserva. Cont\u00e1ctanos directamente."
        );
      }

      // clean URL
      window.history.replaceState({}, "", window.location.pathname);
    };

    finalize();
  }, []);

  /* ── form handlers ── */
  const updateField = useCallback(
    (field: keyof FormData, value: string) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.nombre.trim()) {
      setErrorMsg("El nombre es obligatorio.");
      return;
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      setErrorMsg("Introduce un email v\u00e1lido.");
      return;
    }
    if (!form.hora) {
      setErrorMsg("Selecciona una hora para tu cita.");
      return;
    }

    setSending(true);

    try {
      // reCAPTCHA
      let token = "";
      if (window.grecaptcha) {
        token = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, {
          action: "booking",
        });
      }

      // Store in sessionStorage for post-payment flow
      sessionStorage.setItem(
        "neura_booking",
        JSON.stringify({ ...form, recaptchaToken: token })
      );

      // Redirect to Stripe
      const link = STRIPE_LINKS[form.servicio];
      if (link) {
        window.location.href = link;
      } else {
        setErrorMsg("Servicio no disponible para pago online.");
        setSending(false);
      }
    } catch {
      setErrorMsg("Error al procesar. Int\u00e9ntalo de nuevo.");
      setSending(false);
    }
  };

  /* ── input class ── */
  const inputClass =
    "w-full border-b border-stone-dark bg-transparent py-3 text-base text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-clay";

  /* ── success state ── */
  if (status === "success") {
    return (
      <section id="reserva" className="bg-paper px-6 py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-xl text-center">
          <span className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-stone">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-clay"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          </span>
          <h2 className="mt-4 font-serif text-3xl text-ink lg:text-4xl">
            Reserva confirmada
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Hemos recibido tu solicitud y te hemos enviado un email de
            confirmaci&oacute;n. Nos pondremos en contacto contigo en menos de
            24 horas.
          </p>
        </div>
      </section>
    );
  }

  /* ── main render ── */
  return (
    <section id="reserva" className="bg-paper px-6 py-32 lg:px-8 lg:py-40">
      <div className="mx-auto max-w-4xl">
        {/* header */}
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-clay">
            Reservar
          </p>
          <h2 className="mt-4 font-serif text-4xl leading-tight font-medium tracking-tight text-ink lg:text-5xl">
            El primer paso es decidirlo
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
            Rellena el formulario y confirmamos tu cita en menos de 24 horas.
          </p>
        </div>

        {/* form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-16 max-w-xl space-y-8"
        >
          {/* nombre + apellidos */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-ink-muted">
                Nombre
              </label>
              <input
                type="text"
                placeholder="Tu nombre"
                value={form.nombre}
                onChange={(e) => updateField("nombre", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-ink-muted">
                Apellidos
              </label>
              <input
                type="text"
                placeholder="Tus apellidos"
                value={form.apellidos}
                onChange={(e) => updateField("apellidos", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* email + telefono */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-ink-muted">
                Email
              </label>
              <input
                type="email"
                placeholder="tu@email.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-2 block text-xs uppercase tracking-widest text-ink-muted">
                Tel&eacute;fono
              </label>
              <input
                type="tel"
                placeholder="+34 600 000 000"
                value={form.telefono}
                onChange={(e) => updateField("telefono", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* servicio chips */}
          <div>
            <label className="mb-3 block text-xs uppercase tracking-widest text-ink-muted">
              Servicio
            </label>
            <div className="flex flex-wrap gap-2">
              {servicios.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => updateField("servicio", s)}
                  className={`cursor-pointer border px-4 py-2 text-sm transition-all ${
                    form.servicio === s
                      ? "border-ink bg-ink text-paper"
                      : "border-stone-dark text-ink-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* date picker */}
          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest text-ink-muted">
              Fecha preferida
            </label>
            <input
              ref={dateInputRef}
              type="text"
              placeholder="Selecciona una fecha"
              readOnly
              className={`${inputClass} cursor-pointer`}
            />
          </div>

          {/* time slots */}
          {showHoras && (
            <div>
              <label className="mb-3 block text-xs uppercase tracking-widest text-ink-muted">
                Hora disponible
              </label>
              <div className="flex flex-wrap gap-2">
                {HORAS_DISPONIBLES.map((h) => {
                  const occupied = horasOcupadas.includes(h);
                  const selected = form.hora === h;
                  return (
                    <button
                      key={h}
                      type="button"
                      disabled={occupied}
                      onClick={() => updateField("hora", h)}
                      className={`px-4 py-2 text-sm transition-all ${
                        occupied
                          ? "cursor-not-allowed border border-stone-dark text-ink-faint line-through opacity-50"
                          : selected
                          ? "cursor-pointer bg-clay text-paper"
                          : "cursor-pointer border border-stone-dark text-ink-muted hover:border-clay hover:text-clay"
                      }`}
                    >
                      {h}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* mensaje */}
          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest text-ink-muted">
              Mensaje (opcional)
            </label>
            <textarea
              placeholder="Cu&eacute;ntanos brevemente qu&eacute; te trae aqu&iacute;..."
              value={form.mensaje}
              onChange={(e) => updateField("mensaje", e.target.value)}
              className={`${inputClass} min-h-24 resize-none`}
            />
          </div>

          {/* error */}
          {(errorMsg || status === "error") && (
            <p className="text-sm text-clay">
              {errorMsg ||
                "Hubo un error al procesar tu reserva. Int\u00e9ntalo de nuevo."}
            </p>
          )}

          {/* submit */}
          <button
            type="submit"
            disabled={sending}
            className="cursor-pointer w-full bg-ink py-4 text-center text-sm font-medium text-paper transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none"
          >
            {sending ? "Procesando..." : "Continuar al pago \u2192"}
          </button>

          {/* stripe note */}
          <p className="text-center text-xs text-ink-faint">
            Ser&aacute;s redirigido a Stripe para completar el pago.
          </p>

          {/* trust signals */}
          <p className="text-center text-xs text-ink-faint">
            Confidencial &middot; 100% online &middot; Horario flexible
          </p>
        </form>
      </div>
    </section>
  );
}
