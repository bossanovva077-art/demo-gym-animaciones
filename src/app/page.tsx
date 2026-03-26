"use client";
import dynamic from "next/dynamic";
import AnimatedSection from "@/components/AnimatedSection";
import CursorGlow from "@/components/CursorGlow";
import ProgressBar from "@/components/ProgressBar";

const VantaBackground = dynamic(() => import("@/components/VantaBackground"), {
  ssr: false,
});

const activities = [
  {
    emoji: "🏋️",
    name: "Gym & Musculación",
    desc: "Equipos Technogym de última generación. Área de pesas libres, cardio y funcional.",
    tag: "Abierto 5am – 11pm",
    color: "from-orange-500 to-red-600",
  },
  {
    emoji: "🎾",
    name: "Padel",
    desc: "4 canchas panorámicas con iluminación LED. Clases particulares y grupales, torneos mensuales.",
    tag: "4 canchas disponibles",
    color: "from-yellow-500 to-orange-500",
  },
  {
    emoji: "🧘",
    name: "Yoga & Pilates",
    desc: "Clases de Hatha, Vinyasa, Power Yoga y Pilates Mat. Instructoras certificadas RYT-200.",
    tag: "15 clases / semana",
    color: "from-teal-500 to-blue-500",
  },
  {
    emoji: "🥊",
    name: "Box & MMA",
    desc: "Ring profesional, sacos, manoplas. Clases desde principiantes hasta competidores.",
    tag: "Nuevo",
    color: "from-red-500 to-pink-600",
  },
  {
    emoji: "🏊",
    name: "Natación",
    desc: "Alberca semiolímpica temperada. Clases para niños y adultos, natación terapéutica.",
    tag: "Temperada todo el año",
    color: "from-blue-500 to-cyan-500",
  },
  {
    emoji: "🚲",
    name: "Spinning",
    desc: "Sala con 30 bicicletas Peloton. Clases con música en vivo y proyección inmersiva.",
    tag: "Con DJ en vivo",
    color: "from-purple-500 to-pink-500",
  },
];

const planes = [
  {
    name: "Básico",
    price: "599",
    period: "/mes",
    features: [
      "Acceso a Gym",
      "Vestidores premium",
      "1 clase grupal/semana",
      "App de seguimiento",
    ],
    highlighted: false,
    cta: "Empezar",
  },
  {
    name: "Pro",
    price: "899",
    period: "/mes",
    features: [
      "Todo lo del Básico",
      "Clases ilimitadas",
      "2 canchas padel/semana",
      "Evaluación nutricional",
      "Acceso 24/7",
    ],
    highlighted: true,
    cta: "El más popular",
  },
  {
    name: "Élite",
    price: "1,299",
    period: "/mes",
    features: [
      "Todo lo del Pro",
      "Entrenador personal",
      "Padel ilimitado",
      "Nutriólogo incluido",
      "Acceso familiar (2 pers.)",
      "Estacionamiento gratis",
    ],
    highlighted: false,
    cta: "Experiencia total",
  },
];

const horarios = [
  { day: "Lunes – Viernes", time: "5:00 – 23:00" },
  { day: "Sábado", time: "6:00 – 22:00" },
  { day: "Domingo", time: "8:00 – 20:00" },
  { day: "Días festivos", time: "8:00 – 18:00" },
];

const testimonials = [
  {
    name: "Carlos V.",
    activity: "Padel",
    text: "Las canchas son increíbles. Vengo 4 veces por semana y el ambiente es top. Los torneos mensuales están excelentes.",
    stars: 5,
  },
  {
    name: "Fernanda R.",
    activity: "Yoga + Gym",
    text: "Encontré todo en un solo lugar. Las instructoras de yoga son increíbles y el gym tiene todo lo que necesito.",
    stars: 5,
  },
  {
    name: "Diego M.",
    activity: "Box",
    text: "El mejor ring de Xalapa. Empecé sin saber nada y ya entreno 5 días. Los coaches son muy profesionales.",
    stars: 5,
  },
];

export default function GymPage() {
  const whatsappUrl =
    "https://wa.me/522881234567?text=Hola%2C%20quiero%20informes%20sobre%20las%20membres%C3%ADas%20de%20%C3%89LITE%20Sport%20Club.";

  return (
    <main className="min-h-screen bg-gray-950 text-white font-sans overflow-x-hidden">
      <CursorGlow />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <VantaBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-gray-950" />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/40 rounded-full px-4 py-1.5 text-orange-400 text-sm font-semibold mb-6 tracking-wider uppercase">
            🔥 1er mes gratis para nuevos socios
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-4 tracking-tight">
            ÉLITE
            <span className="block text-orange-500">SPORT CLUB</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-3 font-light">
            Gym · Padel · Yoga · Box · Natación · Spinning
          </p>
          <p className="text-orange-400 font-semibold mb-10">
            📍 Xalapa, Veracruz — Abierto todos los días
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-lg shadow-lg shadow-orange-900/50 hover:shadow-orange-500/40 transition-all duration-300 hover:-translate-y-1"
            >
              🏆 Quiero mi membresía gratis
            </a>
            <a
              href="#actividades"
              className="px-8 py-4 bg-white/10 backdrop-blur text-white font-bold rounded-2xl text-lg border border-white/20 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              Ver actividades ↓
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-orange-500 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────────── */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <ProgressBar />
        </div>
      </section>

      {/* ── ACTIVITIES ──────────────────────────────────── */}
      <section id="actividades" className="py-24 px-6 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase">
              Lo que ofrecemos
            </span>
            <h2 className="text-4xl md:text-5xl font-black mt-2 text-white">
              Actividades
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
              Todo bajo un mismo techo. Sin excusas para no entrenar.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {activities.map((act, i) => (
              <AnimatedSection
                key={act.name}
                direction="scale"
                delay={i * 0.08}
                className="group"
              >
                <div className="h-full rounded-3xl bg-gray-900 border border-gray-800 hover:border-orange-500/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-900/20 overflow-hidden">
                  <div
                    className={`h-2 w-full bg-gradient-to-r ${act.color}`}
                  />
                  <div className="p-7">
                    <div className="text-4xl mb-3">{act.emoji}</div>
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-white">
                        {act.name}
                      </h3>
                      <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full font-medium whitespace-nowrap ml-2">
                        {act.tag}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {act.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLANS ───────────────────────────────────────── */}
      <section className="py-24 px-6 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase">
              Precios
            </span>
            <h2 className="text-4xl font-black mt-2 text-white">Membresías</h2>
            <p className="text-gray-400 mt-3">
              Sin contratos de permanencia. Cancela cuando quieras.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {planes.map((plan, i) => (
              <AnimatedSection
                key={plan.name}
                direction="scale"
                delay={i * 0.1}
              >
                <div
                  className={`h-full rounded-3xl p-8 flex flex-col ${
                    plan.highlighted
                      ? "bg-gradient-to-b from-orange-500 to-orange-700 text-white shadow-2xl shadow-orange-900/50 scale-105"
                      : "bg-gray-800 border border-gray-700 text-white"
                  }`}
                >
                  {plan.highlighted && (
                    <div className="text-center mb-4">
                      <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        ⭐ Más popular
                      </span>
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-4">{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-6">
                    <span className="text-sm opacity-70">$</span>
                    <span className="text-5xl font-black">{plan.price}</span>
                    <span className="text-sm opacity-70 pb-1">MXN{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <span className={plan.highlighted ? "text-white" : "text-orange-500"}>
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-center py-3 rounded-xl font-bold transition-all duration-200 hover:scale-105 ${
                      plan.highlighted
                        ? "bg-white text-orange-600"
                        : "bg-orange-500 text-white hover:bg-orange-600"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── HORARIOS ────────────────────────────────────── */}
      <section className="py-24 px-6 bg-gray-950">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase">
              Horarios
            </span>
            <h2 className="text-4xl font-black mt-2 text-white">
              Siempre abiertos para ti
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-4">
            {horarios.map((h, i) => (
              <AnimatedSection key={h.day} direction="up" delay={i * 0.1}>
                <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 flex justify-between items-center">
                  <p className="text-gray-300 font-medium">{h.day}</p>
                  <p className="text-orange-400 font-bold text-lg">{h.time}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────── */}
      <section className="py-24 px-6 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="text-orange-500 text-sm font-semibold tracking-widest uppercase">
              Comunidad
            </span>
            <h2 className="text-4xl font-black mt-2 text-white">
              Lo que dicen nuestros socios
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} direction="scale" delay={i * 0.12}>
                <div className="h-full bg-gray-800 rounded-3xl p-7 border border-gray-700 hover:border-orange-500/30 transition-colors duration-300">
                  <div className="flex gap-1 mb-3">
                    {"★".repeat(t.stars).split("").map((s, j) => (
                      <span key={j} className="text-orange-500 text-lg">{s}</span>
                    ))}
                  </div>
                  <p className="text-gray-300 italic mb-5 leading-relaxed text-sm">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">{t.name}</p>
                      <p className="text-orange-500 text-xs">{t.activity}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ───────────────────────────────────── */}
      <section className="py-24 px-6 bg-gradient-to-br from-orange-600 to-red-700 text-white text-center">
        <AnimatedSection direction="scale">
          <h2 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
            Tu mejor versión
            <br />
            empieza aquí
          </h2>
          <p className="text-orange-100 text-xl mb-10 max-w-xl mx-auto">
            1er mes completamente gratis. Sin letra pequeña. Sin compromiso.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-orange-600 font-black rounded-2xl text-xl shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <svg className="w-7 h-7 text-green-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.111 1.517 5.845L.057 23.5l5.81-1.524A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.89 0-3.663-.5-5.193-1.376l-.371-.22-3.448.904.92-3.353-.242-.385A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
            </svg>
            Quiero mi mes gratis
          </a>
          <p className="mt-6 text-orange-200 text-sm">
            Escríbenos por WhatsApp — respondemos en minutos
          </p>
        </AnimatedSection>
      </section>

      {/* ── FOOTER ──────────────────────────────────────── */}
      <footer className="py-8 px-6 bg-black text-gray-500 text-sm text-center">
        <p>© 2025 ÉLITE Sport Club — Todos los derechos reservados</p>
        <p className="mt-1">Xalapa, Veracruz · info@elitesportclub.mx</p>
      </footer>
    </main>
  );
}
