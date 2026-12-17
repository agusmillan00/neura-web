export const EMAILJS_PUBLIC_KEY = "1VdCI2eX6dJpfj7OY";
export const EMAILJS_SERVICE = "service_xpj7a6k";
export const EMAILJS_TEMPLATE = "template_eoe10gs";
export const EMAILJS_CONFIRM_TEMPLATE = "template_n8k06yi";

export const SUPABASE_URL = "https://aedawlevhihohowfhevm.supabase.co";
export const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFlZGF3bGV2aGlob2hvd2ZoZXZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3NDI2NjAsImV4cCI6MjA4ODMxODY2MH0.GBmEPmyyz2Odb_JgU9bhwXeYTGDVpHi2B-wIItMGD2c";

export const RECAPTCHA_SITE_KEY = "6Lf2BIQsAAAAAP1Z_cSm7eaBLrLLG1pZLt0QYtLj";

export const HORAS_DISPONIBLES = [
  "09:00",
  "10:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];

export const STRIPE_LINKS: Record<string, string> = {
  "Terapia individual":
    "https://buy.stripe.com/5kQ6oI87NboqdngeJ06c003",
  "Terapia de pareja":
    "https://buy.stripe.com/7sYbJ25ZFakm4QK6cu6c002",
  "Crisis vital":
    "https://buy.stripe.com/5kQ6oI87NboqdngeJ06c003",
  "Bono 5 sesiones":
    "https://buy.stripe.com/fZu9AU3Rx78acjceJ06c004",
  "Bono 10 sesiones":
    "https://buy.stripe.com/bJecN673J6466YS7gy6c001",
};

export const SERVICES = [
  {
    id: "individual",
    name: "Terapia Individual",
    desc: "Un espacio privado y seguro para explorar patrones emocionales, gestionar la ansiedad o la depresion, y desarrollar recursos internos duraderos.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
    price: "60",
    duration: "50 minutos",
    frequency: "Semanal o quincenal",
    indicaciones: [
      "Ansiedad, estrés o agotamiento emocional",
      "Depresión o estado de ánimo bajo persistente",
      "Baja autoestima o dificultad para tomar decisiones",
      "Duelos, pérdidas o cambios vitales importantes",
      "Dificultades en relaciones personales o laborales",
      "Deseo de autoconocimiento y crecimiento personal",
    ],
    sesion:
      "Cada sesión es un espacio confidencial donde explores lo que te ocupa. Comenzamos revisando cómo ha ido la semana, trabajamos sobre los temas que emergen —con técnicas de TCC, ACT o mindfulness según el momento— y cerramos con algo concreto que llevarte.",
    features: [
      "50 minutos de sesión",
      "Videollamada segura",
      "Resumen y recursos post-sesión",
      "Cancelación con 24h de antelación",
    ],
  },
  {
    id: "parejas",
    name: "Terapia de Parejas",
    desc: "Trabajamos los vínculos afectivos, los patrones de comunicación y los conflictos relacionales para que la relación florezca desde un lugar más honesto.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    price: "75",
    duration: "60 minutos",
    frequency: "Semanal, luego quincenal",
    featured: true,
    indicaciones: [
      "Conflictos repetitivos sin resolución",
      "Dificultades en la comunicación o la escucha",
      "Crisis de pareja tras infidelidad o ruptura de confianza",
      "Distanciamiento emocional o afectivo",
      "Parejas que quieren crecer juntas de forma consciente",
      "Transiciones vitales: hijos, cambios laborales, convivencia",
    ],
    sesion:
      "Las sesiones de pareja crean un espacio seguro donde ambos puedan ser escuchados sin juicio. Se trabajan los patrones de comunicación, las necesidades no expresadas y las dinámicas relacionales que generan conflicto, con herramientas de terapia sistémica y Gottman.",
    features: [
      "60 minutos de sesión",
      "Videollamada segura",
      "Plan de trabajo conjunto",
      "Cancelación con 24h de antelación",
    ],
  },
  {
    id: "crisis",
    name: "Orientación en Crisis",
    desc: "Cuando la vida cambia de golpe —duelo, separación, burnout, cambio vital— ofrecemos contención rápida y herramientas concretas para atravesar la tormenta.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    price: "60",
    duration: "50 minutos",
    frequency: "Intensiva al inicio, luego semanal",
    indicaciones: [
      "Duelo reciente por pérdida de un ser querido",
      "Separación o divorcio",
      "Burnout o colapso por estrés laboral",
      "Crisis de identidad o etapa vital de cambio",
      "Diagnóstico médico propio o de un familiar",
      "Situaciones de emergencia emocional",
    ],
    sesion:
      "Las primeras sesiones se centran en la contención y estabilización emocional. A partir de ahí trabajamos con herramientas concretas para recuperar el equilibrio: técnicas de regulación emocional, reestructuración cognitiva y plan de acción adaptado al momento.",
    features: [
      "50 minutos de sesión",
      "Disponibilidad preferente",
      "Plan de contención inmediata",
      "Seguimiento post-sesión",
    ],
  },
];

export const TESTIMONIALS = [
  {
    text: "Empecé con mucho escepticismo y poca esperanza. La terapia individual con Neura me ha dado herramientas que siguen funcionando mucho después de cada sesión.",
    author: "Laura M.",
    service: "Terapia individual",
    duration: "8 meses",
  },
  {
    text: "Llegamos como pareja al límite. Lo que más valoramos es que el proceso fue honesto, sin rodeos, y con espacio real para escucharnos el uno al otro.",
    author: "Carlos y Marta R.",
    service: "Terapia de parejas",
    duration: "5 meses",
  },
  {
    text: "Pedí ayuda en un momento de crisis laboral y personal. El acompañamiento fue inmediato, cálido y muy profesional. Sentí que no estaba sola.",
    author: "Sofía T.",
    service: "Orientación en crisis",
    duration: "3 sesiones",
  },
];

export const BLOG_POSTS = [
  {
    slug: "ansiedad-cerebro",
    title: "¿Cómo controla nuestro cerebro la ansiedad?",
    excerpt:
      "La ansiedad no es un error del sistema nervioso. Descubre los mecanismos neurobiológicos detrás de la respuesta ansiosa y cómo tratarla.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
        <path d="M9 21h6M10 17v4M14 17v4" />
      </svg>
    ),
  },
  {
    slug: "culpa-emocion",
    title: "La culpa: cuando una emoción necesaria se convierte en un problema",
    excerpt:
      "La culpa tiene una función importante, pero cuando se vuelve excesiva deja de ayudarnos. Aprende a reconocerla y relacionarte con ella de otra manera.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    slug: "vacio-emocional",
    title: "El vacío emocional: No sentir nada... también tiene un significado",
    excerpt:
      "El vacío emocional no es simplemente no sentir. Es una señal de desconexión interna que tiene solución cuando se entiende su origen.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
  },
];
