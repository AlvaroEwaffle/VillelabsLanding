'use client';

import { useState, useMemo, useCallback, useRef, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Users,
  Globe,
  Wrench,
  MessageSquare,
  Bot,
  DollarSign,
  Clock,
  Target,
  ArrowLeft,
  Calendar,
  MessageCircle,
  Sparkles,
  Lightbulb,
  Heart,
  Monitor,
  BarChart3,
  Mail,
  User,
  Phone,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { registrarLead } from '@/lib/productos/leads';
import { leerUtm } from '@/lib/productos/utm';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type Category = 'ai_agents' | 'custom_software' | 'loyalty_program' | 'website' | 'consulting';

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const EASE_SMOOTH = [0.6, -0.05, 0.01, 0.99] as const;

/*
 * 24-nov-2026 (Álvaro: «son 10 preguntas, deben ser máx 3»): el diagnóstico pregunta solo estas tres, en este orden:
 * tipo de negocio, mayor dolor y tamaño del equipo. Los números son la posición de cada una en la lista original de 10
 * (t.pages.diagnostic.questions y SCORING_MAP), que queda intacta por si se quiere volver a sumar alguna.
 * El cierre lleva a /agendar?ref=diagnostico (agendador embebido), ya no sale a Capu.
 */
const PREGUNTAS = [1, 0, 2];

/*
 * 24-nov-2026 · el contacto del diagnóstico ya no se pierde. Antes «Ver mi diagnóstico» mandaba nombre, correo y teléfono
 * solo al dataLayer. Ahora, además, pasa por el mismo camino que /esqueleto, /lista y el blog (lib/productos/leads.ts →
 * registrarLead): contacto en Fidelidapp (cuenta «Alvaro Villena», etiquetas villelab-productos, producto:diagnostico,
 * negocio:…, dolor:…, equipo:…, recomendado:…, ref:… y los UTM) y aviso «🎯 Nuevo registro en diagnostico» en el Slack de
 * eventos, en el hilo de la visita. Si la persona salta el paso de datos, no se registra nada.
 * Pruebas (?qa, ?src=qa…, utm_source=qa… o navegador automatizado): no registra ni avisa, igual que el blog.
 * Una vez por correo y por sesión: si vuelve atrás o repite el diagnóstico con el mismo correo, no se duplica.
 *
 * 25-nov-2026 14:40 (Álvaro: «vamos a entregar el resultado y luego pedir los datos mejor»): se sacó el modal-muro que
 * pedía nombre, correo y teléfono antes del resultado. Ahora el resultado sale apenas termina la tercera pregunta y los
 * datos se piden en un bloque bajo los botones del resultado: nombre opcional y basta con correo o WhatsApp (uno de los
 * dos). El envío no cambió: mismo evento `diagnostic_lead_capture` al dataLayer y mismo registrarLead (Fidelidapp con las
 * mismas etiquetas, aviso a Slack y Lead de Meta). Si deja solo WhatsApp, Fidelidapp no lo recibe (la API exige correo),
 * pero el aviso de Slack y el Lead de Meta sí salen (ver lib/productos/leads.ts).
 * 14:45: bajo el formulario, «Otros servicios que podrían ayudarte más adelante» con las categorías no recomendadas.
 */
// Etiqueta corta de cada alternativa, por posición original de la pregunta (0 = dolor, 1 = tipo de negocio, 2 = equipo).
const ETIQUETAS: Record<number, { clave: string; valores: string[] }> = {
  0: { clave: 'dolor', valores: ['pocos-clientes-nuevos', 'no-retengo-clientes', 'tareas-manuales', 'sin-metricas'] },
  1: { clave: 'negocio', valores: ['comercio-retail', 'servicios-profesionales', 'empresa-b2b', 'startup'] },
  2: { clave: 'equipo', valores: ['solo-yo', '2-5', '6-20', 'mas-de-20'] },
};
const CLAVE_ENVIADOS = 'vl_diagnostico_enviados';

function esPrueba(): boolean {
  try {
    const q = new URLSearchParams(window.location.search);
    return (
      Boolean((navigator as Navigator & { webdriver?: boolean }).webdriver) ||
      /^qa/i.test(q.get('src') ?? '') ||
      /^qa/i.test(q.get('utm_source') ?? '') ||
      /^qa/i.test(leerUtm().utm_source ?? '') ||
      q.has('qa')
    );
  } catch {
    return false;
  }
}

/** true la primera vez que se ve este correo en la sesión; después false (no se registra dos veces). */
function primeraVez(correo: string): boolean {
  const c = correo.trim().toLowerCase();
  try {
    const vistos = JSON.parse(window.sessionStorage.getItem(CLAVE_ENVIADOS) ?? '[]') as string[];
    if (vistos.includes(c)) return false;
    window.sessionStorage.setItem(CLAVE_ENVIADOS, JSON.stringify([...vistos, c].slice(-10)));
  } catch {
    /* sin almacenamiento manda el candado en memoria de abajo */
  }
  return true;
}

const QUESTION_ICONS = [
  Briefcase,     // Q1: mayor dolor
  Building2,     // Q2: tipo de negocio
  Users,         // Q3: equipo
  Globe,         // Q4: sitio web
  Wrench,        // Q5: herramientas
  MessageSquare, // Q6: comunicación
  Bot,           // Q7: automatización/IA
  DollarSign,    // Q8: presupuesto
  Clock,         // Q9: urgencia
  Target,        // Q10: resultado esperado
];

const CATEGORY_ICONS: Record<Category, React.ElementType> = {
  ai_agents: Sparkles,
  custom_software: Wrench,
  loyalty_program: Heart,
  website: Monitor,
  consulting: Lightbulb,
};

/**
 * Scoring matrix: each question maps to an array of category weights per answer option.
 * Format: SCORING_MAP[questionIndex][answerIndex] = { category: weight }
 */
const SCORING_MAP: Record<Category, number>[][] = [
  // Q1: Mayor dolor
  [
    { ai_agents: 1, website: 2, consulting: 1, custom_software: 0, loyalty_program: 0 },   // No llegan clientes
    { loyalty_program: 3, ai_agents: 1, website: 0, consulting: 0, custom_software: 0 },    // Pierdo clientes
    { ai_agents: 2, custom_software: 2, consulting: 0, website: 0, loyalty_program: 0 },    // Tareas manuales
    { consulting: 2, custom_software: 1, ai_agents: 0, website: 0, loyalty_program: 0 },    // Sin métricas
  ],
  // Q2: Tipo de negocio
  [
    { loyalty_program: 2, website: 1, ai_agents: 0, custom_software: 0, consulting: 0 },    // Comercio/Retail
    { website: 1, consulting: 1, ai_agents: 0, custom_software: 0, loyalty_program: 0 },    // Servicios profesionales
    { custom_software: 2, consulting: 1, ai_agents: 0, website: 0, loyalty_program: 0 },    // B2B
    { website: 2, ai_agents: 1, custom_software: 0, loyalty_program: 0, consulting: 0 },    // Startup
  ],
  // Q3: Tamaño equipo
  [
    { website: 2, consulting: 1, ai_agents: 0, custom_software: 0, loyalty_program: 0 },    // Solo yo
    { ai_agents: 1, website: 1, custom_software: 0, loyalty_program: 0, consulting: 0 },    // 2-5
    { custom_software: 2, ai_agents: 1, website: 0, loyalty_program: 0, consulting: 0 },    // 6-20
    { custom_software: 3, consulting: 1, ai_agents: 0, website: 0, loyalty_program: 0 },    // >20
  ],
  // Q4: Sitio web
  [
    { website: 3, consulting: 1, ai_agents: 0, custom_software: 0, loyalty_program: 0 },    // Sí pero no genera
    { ai_agents: 1, consulting: 1, website: 0, custom_software: 0, loyalty_program: 0 },    // Sí y funciona
    { website: 3, consulting: 0, ai_agents: 0, custom_software: 0, loyalty_program: 0 },    // No tengo
    { website: 3, consulting: 0, ai_agents: 0, custom_software: 0, loyalty_program: 0 },    // Desactualizado
  ],
  // Q5: Herramientas
  [
    { custom_software: 3, consulting: 1, ai_agents: 0, website: 0, loyalty_program: 0 },    // Excel
    { ai_agents: 1, consulting: 1, custom_software: 0, website: 0, loyalty_program: 0 },    // CRM
    { ai_agents: 1, consulting: 0, custom_software: 0, website: 0, loyalty_program: 0 },    // Software a medida
    { custom_software: 2, website: 1, ai_agents: 0, loyalty_program: 0, consulting: 0 },    // Casi nada
  ],
  // Q6: Comunicación con clientes
  [
    { ai_agents: 2, loyalty_program: 1, custom_software: 0, website: 0, consulting: 0 },    // WhatsApp personal
    { ai_agents: 1, custom_software: 1, website: 0, loyalty_program: 0, consulting: 0 },    // Email/teléfono
    { ai_agents: 2, website: 1, custom_software: 0, loyalty_program: 0, consulting: 0 },    // Redes sociales
    { consulting: 1, ai_agents: 0, custom_software: 0, website: 0, loyalty_program: 0 },    // Tickets/chat
  ],
  // Q7: Automatización/IA
  [
    { ai_agents: 3, consulting: 1, custom_software: 0, website: 0, loyalty_program: 0 },    // Nunca
    { ai_agents: 2, consulting: 2, custom_software: 0, website: 0, loyalty_program: 0 },    // Sí pero no funcionó
    { ai_agents: 2, consulting: 1, custom_software: 0, website: 0, loyalty_program: 0 },    // Evaluando
    { consulting: 1, ai_agents: 1, custom_software: 0, website: 0, loyalty_program: 0 },    // Ya usan algo
  ],
  // Q8: Presupuesto
  [
    { website: 1, ai_agents: 0, custom_software: 0, loyalty_program: 0, consulting: 0 },    // <$100
    { ai_agents: 1, loyalty_program: 1, website: 0, custom_software: 0, consulting: 0 },    // $100-500
    { consulting: 2, custom_software: 1, ai_agents: 0, website: 0, loyalty_program: 0 },    // $500-2000
    { consulting: 3, custom_software: 2, ai_agents: 0, website: 0, loyalty_program: 0 },    // >$2000
  ],
  // Q9: Urgencia
  [
    { ai_agents: 1, website: 1, custom_software: 0, loyalty_program: 0, consulting: 0 },    // Crítico
    { consulting: 1, ai_agents: 0, custom_software: 0, website: 0, loyalty_program: 0 },    // Importante
    { consulting: 1, ai_agents: 0, custom_software: 0, website: 0, loyalty_program: 0 },    // Explorando
    { consulting: 1, ai_agents: 0, custom_software: 0, website: 0, loyalty_program: 0 },    // Informarme
  ],
  // Q10: Resultado esperado
  [
    { website: 2, ai_agents: 1, custom_software: 0, loyalty_program: 0, consulting: 0 },    // Más clientes/ventas
    { ai_agents: 2, custom_software: 2, website: 0, loyalty_program: 0, consulting: 0 },    // Menos trabajo manual
    { loyalty_program: 3, ai_agents: 1, website: 0, custom_software: 0, consulting: 0 },    // Mejor retención
    { consulting: 2, custom_software: 1, ai_agents: 0, website: 0, loyalty_program: 0 },    // Datos claros
  ],
];

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_SMOOTH },
  },
};

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function DiagnosticContent() {
  const { t } = useTranslation();

  const questions = useMemo(
    () =>
      PREGUNTAS.map((orig, i) => {
        const q = t.pages.diagnostic.questions[orig];
        return { id: i + 1, orig, text: q.text, icon: QUESTION_ICONS[orig], answers: q.answers };
      }),
    [t],
  );

  /* ---- State ---- */

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    () => new Array(questions.length).fill(null),
  );
  const [showResults, setShowResults] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [direction, setDirection] = useState(1);

  /* ---- Lead form state ---- */
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadFormTouched, setLeadFormTouched] = useState(false);
  // Correos ya registrados en esta carga (respaldo de sessionStorage).
  const registrados = useRef<Set<string>>(new Set());

  /* ---- Compute category scores ---- */

  const categoryScores = useMemo(() => {
    const scores: Record<Category, number> = {
      ai_agents: 0,
      custom_software: 0,
      loyalty_program: 0,
      website: 0,
      consulting: 0,
    };

    selectedAnswers.forEach((answerIdx, questionIdx) => {
      if (answerIdx === null) return;
      const weights = SCORING_MAP[PREGUNTAS[questionIdx]]?.[answerIdx];
      if (!weights) return;
      for (const [cat, weight] of Object.entries(weights)) {
        scores[cat as Category] += weight;
      }
    });

    return scores;
  }, [selectedAnswers]);

  const topCategories = useMemo(() => {
    const entries = Object.entries(categoryScores) as [Category, number][];
    entries.sort((a, b) => b[1] - a[1]);
    // Return top 2 categories (or 1 if scores are very lopsided)
    const top = entries.filter((e) => e[1] > 0).slice(0, 2);
    return top.map((e) => e[0]);
  }, [categoryScores]);

  // Las categorías que el diagnóstico no recomendó, en el orden de su puntaje.
  const otherCategories = useMemo(() => {
    const entries = Object.entries(categoryScores) as [Category, number][];
    entries.sort((a, b) => b[1] - a[1]);
    return entries.map((e) => e[0]).filter((c) => !topCategories.includes(c));
  }, [categoryScores, topCategories]);

  /* ---- Handlers ---- */

  const selectAnswer = useCallback(
    (answerIndex: number) => {
      setSelectedAnswers((prev) => {
        const next = [...prev];
        next[currentIndex] = answerIndex;
        return next;
      });

      // Auto-advance after brief highlight delay
      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          setDirection(1);
          setCurrentIndex((i) => i + 1);
        } else {
          setShowResults(true);
          try {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } catch {
            /* sin scroll */
          }
        }
      }, 300);
    },
    [currentIndex, questions.length],
  );

  const goBack = useCallback(() => {
    if (showResults) {
      setShowResults(false);
      return;
    }
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex, showResults]);

  const resetQuiz = useCallback(() => {
    setCurrentIndex(0);
    setSelectedAnswers(new Array(questions.length).fill(null));
    setShowResults(false);
    setLeadSent(false);
    setDirection(1);
    setLeadName('');
    setLeadEmail('');
    setLeadPhone('');
    setLeadFormTouched(false);
  }, [questions.length]);

  /* ---- Lead form (bajo el resultado) ---- */

  const isEmailValid = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneDigits = leadPhone.replace(/\D/g, '');
  const isPhoneValid = phoneDigits.length >= 8 && phoneDigits.length <= 15;
  const emailTrim = leadEmail.trim();
  const hasEmail = emailTrim.length > 0;
  const hasPhone = leadPhone.trim().length > 0;
  const emailError = hasEmail && !isEmailValid(emailTrim);
  const phoneError = hasPhone && !isPhoneValid;
  const missingContact = !hasEmail && !hasPhone;
  const isLeadFormValid = !missingContact && !emailError && !phoneError;

  const handleLeadSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      setLeadFormTouched(true);

      if (!isLeadFormValid) return;

      // Push GTM dataLayer event (mismo evento y campos que antes)
      const w = window as typeof window & { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: 'diagnostic_lead_capture',
        lead_name: leadName.trim(),
        lead_email: leadEmail.trim(),
        lead_phone: leadPhone.trim(),
        diagnostic_top_categories: topCategories.join(','),
        // posición original de cada pregunta = alternativa elegida (0-3)
        diagnostic_answers: PREGUNTAS.map((orig, i) => `${orig + 1}:${selectedAnswers[i] ?? ''}`).join(','),
      });

      // Contacto a Fidelidapp + aviso a Slack (ver la nota de arriba). No se espera la respuesta.
      const correo = leadEmail.trim().toLowerCase();
      const clave = correo || `tel:${leadPhone.replace(/[^\d+]/g, '')}`;
      if (!esPrueba() && !registrados.current.has(clave) && primeraVez(clave)) {
        registrados.current.add(clave);
        const respuestas: Record<string, string | undefined> = {};
        PREGUNTAS.forEach((orig, i) => {
          const a = selectedAnswers[i];
          const e = ETIQUETAS[orig];
          if (e && a !== null && a !== undefined) respuestas[e.clave] = e.valores[a];
        });
        let ref: string | undefined;
        try {
          ref = (new URLSearchParams(window.location.search).get('ref') ?? '').slice(0, 40) || undefined;
        } catch {
          /* sin ref */
        }
        void registrarLead({
          nombre: leadName.trim() || 'Sin nombre',
          correo,
          whatsapp: leadPhone.trim(),
          producto: 'diagnostico',
          detalles: { ...respuestas, recomendado: topCategories[0], ref },
          avisoDetallesPrimero: true,
        });
      }

      setLeadSent(true);
    },
    [leadName, leadEmail, leadPhone, topCategories, selectedAnswers, isLeadFormValid],
  );

  /* ---- Current question data ---- */

  const question = questions[currentIndex];
  const currentAnswer = selectedAnswers[currentIndex];
  const progressPercent = showResults
    ? 100
    : ((currentIndex + (currentAnswer !== null ? 1 : 0)) / questions.length) * 100;

  /* ================================================================ */
  /*  RENDER                                                           */
  /* ================================================================ */

  return (
    <main className="pt-24 md:pt-32 pb-16 md:pb-24 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* ---- Header ---- */}
        <motion.div
          className="text-center mb-10"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.p
            variants={itemVariants}
            className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-4"
          >
            {t.pages.diagnostic.label}
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4"
          >
            {t.pages.diagnostic.heading}
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-base text-white/50 font-light max-w-lg mx-auto"
          >
            {t.pages.diagnostic.description}
          </motion.p>
        </motion.div>

        {/* ---- Progress bar ---- */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between text-xs text-white/30 font-light mb-2">
            <span>
              {showResults
                ? t.pages.diagnostic.complete
                : t.pages.diagnostic.questionOf
                    .replace('{current}', String(currentIndex + 1))
                    .replace('{total}', String(questions.length))}
            </span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-1 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4, ease: EASE_SMOOTH }}
            />
          </div>
        </motion.div>

        {/* ---- Quiz / Results ---- */}
        <AnimatePresence mode="wait" custom={direction}>
          {!showResults ? (
            /* ============== QUESTION VIEW ============== */
            <motion.div
              key={`question-${currentIndex}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: EASE_SMOOTH }}
            >
              {/* Question card */}
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-10">
                {/* Icon + question */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <question.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h2 className="text-lg md:text-xl text-white font-medium leading-snug">
                    {question.text}
                  </h2>
                </div>

                {/* Answers */}
                <div className="space-y-3">
                  {question.answers.map((answer, idx) => {
                    const isSelected = currentAnswer === idx;
                    return (
                      <button
                        key={answer}
                        onClick={() => selectAnswer(idx)}
                        className={`
                          w-full text-left px-5 py-4 rounded-lg border transition-all duration-200
                          cursor-pointer
                          ${
                            isSelected
                              ? 'border-accent/40 bg-accent/10 text-white'
                              : 'border-white/[0.06] bg-white/[0.02] text-white/70 hover:border-accent/20 hover:bg-white/[0.04] hover:text-white'
                          }
                        `}
                      >
                        <span className="text-base font-light">{answer}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Back button */}
              {currentIndex > 0 && (
                <button
                  onClick={goBack}
                  className="mt-4 flex items-center gap-2 text-white/40 hover:text-white/70 text-sm font-light transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.pages.diagnostic.previousQuestion}
                </button>
              )}
            </motion.div>
          ) : (
            /* ============== RESULTS VIEW ============== */
            <motion.div
              key="results"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: EASE_SMOOTH }}
            >
              <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                {/* Result heading */}
                <motion.div
                  variants={itemVariants}
                  className="text-center mb-8"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-6">
                    <BarChart3 className="w-8 h-8 text-accent" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-light text-white mb-3">
                    {t.pages.diagnostic.resultHeading}
                  </h2>
                  <p className="text-white/40 text-base font-light max-w-md mx-auto">
                    {t.pages.diagnostic.resultIntro}
                  </p>
                </motion.div>

                {/* Recommended categories */}
                <motion.div variants={itemVariants} className="space-y-4 mb-10">
                  {topCategories.map((cat, idx) => {
                    const catData = t.pages.diagnostic.categories[cat];
                    const CatIcon = CATEGORY_ICONS[cat];
                    return (
                      <motion.div
                        key={cat}
                        variants={itemVariants}
                        className="rounded-xl border border-accent/20 bg-accent/5 p-6 md:p-8"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-11 h-11 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 mt-0.5">
                            <CatIcon className="w-5 h-5 text-accent" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-accent text-xs font-medium uppercase tracking-wider">
                                #{idx + 1}
                              </span>
                              <h3 className="text-white text-lg font-medium">
                                {catData.title}
                              </h3>
                            </div>
                            <p className="text-white/50 text-base font-light leading-relaxed">
                              {catData.description}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>

                {/* CTAs */}
                <motion.div
                  variants={itemVariants}
                  className="flex flex-col sm:flex-row gap-3 mb-10"
                >
                  <a
                    href="/agendar?ref=diagnostico"
                    data-track-location="diagnostico_resultado"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-rosa text-white font-semibold text-base hover:bg-[#ff5c9f] transition-all duration-300 shadow-rosa"
                  >
                    <Calendar className="w-4 h-4" />
                    {t.pages.diagnostic.bookDiscoveryCall}
                  </a>
                  <a
                    href="https://wa.me/56936642308?text=Hola%2C%20acabo%20de%20hacer%20el%20diagn%C3%B3stico%20en%20villelab.com%20y%20me%20gustar%C3%ADa%20conversar."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-accent/30 bg-accent/10 text-accent font-medium text-base hover:bg-accent/20 transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {t.pages.diagnostic.talkOnWhatsApp}
                  </a>
                </motion.div>

                {/* Datos, después del resultado (25-nov-2026): sin muro, basta correo o WhatsApp */}
                <motion.div
                  variants={itemVariants}
                  id="recibir-diagnostico"
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-8 mb-10"
                >
                  {leadSent ? (
                    <div className="flex items-start gap-3" role="status" aria-live="polite">
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" aria-hidden />
                      <div>
                        <p className="text-white text-lg font-medium">
                          {leadName.trim() ? `Listo, ${leadName.trim().split(' ')[0]}.` : 'Listo.'} Recibimos tus datos.
                        </p>
                        <p className="text-white/60 text-base font-light mt-1 leading-relaxed">
                          Te vamos a escribir {leadEmail.trim() ? 'a tu correo' : 'por WhatsApp'} con este diagnóstico y los pasos recomendados.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="text-white text-lg md:text-xl font-medium leading-snug">
                        ¿Quieres que te mandemos este diagnóstico con las recomendaciones paso a paso?
                      </h3>
                      <p className="text-white/50 text-base font-light mt-2 mb-5">
                        Déjanos tu correo o tu WhatsApp. Con uno de los dos basta.
                      </p>
                      <form onSubmit={handleLeadSubmit} noValidate className="space-y-3">
                        <div>
                          <label htmlFor="lead-name" className="block text-sm text-white/60 mb-1">Nombre (opcional)</label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                            <input
                              id="lead-name"
                              type="text"
                              autoComplete="given-name"
                              placeholder="Tu nombre"
                              value={leadName}
                              onChange={(e) => setLeadName(e.target.value)}
                              className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white text-base font-light placeholder:text-white/30 outline-none transition-colors focus:border-accent/40 focus:bg-white/[0.06]"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="lead-email" className="block text-sm text-white/60 mb-1">Correo</label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                            <input
                              id="lead-email"
                              type="email"
                              inputMode="email"
                              autoComplete="email"
                              placeholder="tu@correo.cl"
                              value={leadEmail}
                              onChange={(e) => setLeadEmail(e.target.value)}
                              aria-invalid={leadFormTouched && (emailError || missingContact)}
                              className={`w-full min-h-[48px] pl-10 pr-4 py-3 rounded-lg bg-white/[0.04] border text-white text-base font-light placeholder:text-white/30 outline-none transition-colors focus:border-accent/40 focus:bg-white/[0.06] ${leadFormTouched && (emailError || missingContact) ? 'border-red-500/50' : 'border-white/[0.08]'}`}
                            />
                          </div>
                          {leadFormTouched && emailError && (
                            <p className="text-red-400/90 text-sm mt-1 ml-1">Revisa el correo, parece que le falta algo.</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="lead-phone" className="block text-sm text-white/60 mb-1">WhatsApp</label>
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                            <input
                              id="lead-phone"
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel"
                              placeholder="+56 9 1234 5678"
                              value={leadPhone}
                              onChange={(e) => setLeadPhone(e.target.value)}
                              aria-invalid={leadFormTouched && (phoneError || missingContact)}
                              className={`w-full min-h-[48px] pl-10 pr-4 py-3 rounded-lg bg-white/[0.04] border text-white text-base font-light placeholder:text-white/30 outline-none transition-colors focus:border-accent/40 focus:bg-white/[0.06] ${leadFormTouched && (phoneError || missingContact) ? 'border-red-500/50' : 'border-white/[0.08]'}`}
                            />
                          </div>
                          {leadFormTouched && phoneError && (
                            <p className="text-red-400/90 text-sm mt-1 ml-1">Revisa el número, con código de país si puedes.</p>
                          )}
                        </div>
                        {leadFormTouched && missingContact && (
                          <p className="text-red-400/90 text-sm ml-1" role="alert">Escribe tu correo o tu WhatsApp para poder mandártelo.</p>
                        )}
                        <button
                          type="submit"
                          className="w-full min-h-[52px] py-3.5 rounded-full bg-rosa text-[#0f172a] font-bold text-base hover:bg-[#ff5c9f] transition-all duration-300 cursor-pointer shadow-rosa"
                        >
                          Mándame el diagnóstico
                        </button>
                      </form>
                    </>
                  )}
                </motion.div>

                {/* Otros servicios (25-nov-2026 14:45): las categorías no recomendadas, en tono secundario */}
                {otherCategories.length > 0 && (
                  <motion.div variants={itemVariants} className="mb-10">
                    <h3 className="text-white/70 text-base font-medium mb-3">
                      {t.pages.diagnostic.otherServicesHeading}
                    </h3>
                    <ul className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.06]">
                      {otherCategories.map((cat) => {
                        const catData = t.pages.diagnostic.categories[cat];
                        const CatIcon = CATEGORY_ICONS[cat];
                        return (
                          <li key={cat}>
                            <a
                              href={catData.href}
                              data-track-location="diagnostico_otros"
                              className="flex items-center gap-3 px-4 py-3 min-h-[56px] text-white/60 hover:text-white hover:bg-white/[0.03] transition-colors"
                            >
                              <CatIcon className="w-4 h-4 text-white/40 shrink-0" aria-hidden />
                              <span className="min-w-0 flex-1">
                                <span className="block text-base text-white/80">{catData.title}</span>
                                <span className="block text-sm font-light text-white/50 leading-snug">{catData.resumen}</span>
                              </span>
                              <span className="sr-only">{t.pages.diagnostic.otherServicesLink}</span>
                              <ArrowRight className="w-4 h-4 text-white/30 shrink-0" aria-hidden />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}

                {/* Retake */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center justify-center text-sm"
                >
                  <button
                    onClick={resetQuiz}
                    className="text-accent/70 hover:text-accent font-light transition-colors cursor-pointer"
                  >
                    {t.pages.diagnostic.retakeDiagnostic}
                  </button>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </main>
  );
}
