import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Sparkles, Mail, Github, Linkedin, Code2, Component, Smartphone, type LucideIcon } from "lucide-react";

const BehanceIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7.799 5.698c.589 0 1.12.051 1.606.156.482.102.894.273 1.241.507.344.235.612.546.804.938.189.387.281.871.281 1.443 0 .619-.141 1.137-.421 1.551-.284.413-.7.751-1.255 1.014.756.218 1.318.6 1.694 1.142.375.545.561 1.2.561 1.967 0 .619-.12 1.154-.359 1.604a3.184 3.184 0 0 1-.984 1.116 4.45 4.45 0 0 1-1.415.65c-.527.139-1.073.207-1.62.207H0V5.698h7.799zm-.448 4.911c.485 0 .883-.114 1.196-.345.312-.228.466-.6.466-1.122 0-.288-.052-.523-.155-.71a1.227 1.227 0 0 0-.42-.439 1.658 1.658 0 0 0-.601-.224 3.71 3.71 0 0 0-.706-.064H3.387v2.904h3.964zm.219 5.146c.267 0 .521-.025.762-.077.241-.052.453-.137.637-.261.18-.121.324-.288.435-.495.108-.21.162-.475.162-.798 0-.633-.179-1.085-.534-1.357-.358-.27-.831-.404-1.417-.404h-4.23v3.392h4.185zm10.117.04c.456.45 1.114.674 1.974.674.616 0 1.146-.155 1.59-.466.443-.309.717-.638.817-.985h2.736c-.439 1.357-1.111 2.328-2.011 2.917-.901.586-1.992.881-3.27.881-.888 0-1.687-.142-2.401-.426a5.157 5.157 0 0 1-1.823-1.211 5.485 5.485 0 0 1-1.157-1.886c-.273-.737-.408-1.548-.408-2.43 0-.853.142-1.65.421-2.39a5.604 5.604 0 0 1 1.197-1.916 5.563 5.563 0 0 1 1.84-1.281c.708-.314 1.502-.467 2.353-.467.953 0 1.788.184 2.502.557a5.084 5.084 0 0 1 1.755 1.486c.461.621.792 1.32.998 2.103.207.781.276 1.598.222 2.448h-7.749c0 .886.299 1.731.755 2.182zm3.491-5.812c-.36-.394-.96-.61-1.689-.61-.477 0-.872.082-1.184.246-.317.162-.567.367-.755.601a2.075 2.075 0 0 0-.391.745c-.064.249-.1.477-.117.674h4.806c-.066-.747-.305-1.255-.67-1.656zM15.105 6.929h6.011v1.46h-6.011v-1.46z"/>
  </svg>
);
// ============================================================
// ISOLATED CASE-STUDY ASSETS
// Each case study has its OWN folder under assets/case-studies/<slug>/.
// Replacing an image in one folder must NEVER affect another case study
// or the homepage thumbnails. Do not share variables between studies.
// ============================================================

// Onboarding educativo (SISE)
import onboardingHero from "@/assets/case-studies/onboarding/hero.webp";
import onboardingBlock1 from "@/assets/case-studies/onboarding/block-1.webp";
import onboardingBlock2 from "@/assets/case-studies/onboarding/block-2.webp";
import onboardingBlock3 from "@/assets/case-studies/onboarding/block-3.webp";
import onboardingBlock4 from "@/assets/case-studies/onboarding/block-4.webp";

// Mailing / CRM (RIMAC)
import mailingHero from "@/assets/case-studies/mailing/hero.webp";
import mailingBlock1 from "@/assets/case-studies/mailing-performance/rimac-slide-01.webp";
import mailingBlock2 from "@/assets/case-studies/mailing-performance/rimac-slide-02.webp";
import mailingBlock3 from "@/assets/case-studies/mailing-performance/rimac-slide-03.webp";
import mailingBlock4 from "@/assets/case-studies/mailing-performance/rimac-slide-04.webp";

// Dashboard (Meridian Ops)
import dashboardHero from "@/assets/case-studies/dashboard/hero.webp";
import dashboardBlock1 from "@/assets/case-studies/dashboard/block-1.webp";
import dashboardBlock2 from "@/assets/case-studies/dashboard/block-2.webp";
import dashboardBlock3 from "@/assets/case-studies/dashboard/block-3.webp";
import dashboardBlock4 from "@/assets/case-studies/dashboard/block-4.webp";

// Design system (UI components)
import designSystemHero from "@/assets/case-studies/design-system/hero.webp";
import uiComponentsBlock1 from "@/assets/case-study/ui-components/rimac-component-01.webp";
import uiComponentsBlock2 from "@/assets/case-study/ui-components/rimac-component-02.webp";
import uiComponentsBlock3 from "@/assets/case-study/ui-components/rimac-component-03.webp";
import uiComponentsBlock4 from "@/assets/case-study/ui-components/rimac-component-04.webp";

// Rick & Morty API
import rickMortyHero from "@/assets/case-studies/rick-morty/hero.webp";
import rickMortyBlock1 from "@/assets/case-studies/rick-morty/block-1.webp";
import rickAndMorty02 from "@/assets/case-study/rick-and-morty/rick-and-site-morty-02.webp";
import rickAndMorty03 from "@/assets/case-study/rick-and-morty/rick-and-site-morty-03.webp";
import rickAndMorty04 from "@/assets/case-study/rick-and-morty/rick-and-site-morty-04.webp";

// Checkout conversion (Atelier Goods)
import checkoutHero from "@/assets/case-studies/checkout/hero.webp";
import checkoutBlock1 from "@/assets/case-studies/checkout/block-1.webp";
import checkoutBlock2 from "@/assets/case-studies/checkout/block-2.webp";
import checkoutBlock3 from "@/assets/case-studies/checkout/block-3.webp";
import checkoutBlock4 from "@/assets/case-studies/checkout/block-4.webp";

type Block = { title: string; paragraph: string; bullets: string[]; img: string };
type Metric = { value?: string; icon?: LucideIcon; label: string; description?: string };
type CaseStudy = {
  slug: string;
  title: string;
  description: string;
  client: string;
  category: string;
  services: string;
  year: string;
  hero: string;
  figma: string;
  blocks: Block[];
  metrics: Metric[];
  metricsHeading?: { eyebrow: string; titleStart: string; titleAccent: string };
};

const studies: Record<string, CaseStudy> = {
  "component-system": {
    slug: "component-system",
    title: "Optimización de onboarding\neducativo",
    description:
      "Diseño de flujos académicos orientados a reducir fricción cognitiva y mejorar la continuidad de estudiantes con baja alfabetización digital.",
    client: "GRUPO EDUCA D — SISE",
    category: "UX STRATEGY / PRODUCT DESIGN",
    services: "UX RESEARCH, SERVICE FLOW, COGNITIVE UX, DESIGN SYSTEM",
    year: "2026",
    hero: onboardingHero,
    figma: "https://www.figma.com/design/wv5HDhFKA7iCvc0Vxa5R6k/Grupo-Educa-D-Project?node-id=74-12299&t=WOgV6LUxeAkxOQKl-1",
    blocks: [
      {
        title: "Contexto y problema",
        paragraph:
          "La plataforma de trámites académicos estaba diseñada desde la lógica institucional, no desde el comportamiento real del estudiante. Procesos como matrículas, pagos, reincorporaciones y constancias generaban fricción constante debido a lenguaje técnico, exceso de información y poca claridad sobre estados y requisitos.\n\nMuchos estudiantes presentaban baja alfabetización digital y dependían constantemente de soporte para completar tareas básicas. El problema no era únicamente visual: la complejidad cognitiva del flujo afectaba continuidad, comprensión y autonomía.",
        bullets: [
          "Fricción en procesos críticos",
          "Exceso de carga cognitiva",
          "Dependencia constante de soporte",
          "Abandono en pasos importantes",
        ],
        img: onboardingBlock1,
      },
      {
        title: "Investigación y comportamiento del usuario",
        paragraph:
          "Se realizaron auditorías UX, entrevistas, mapas de calor, análisis de interacción y pruebas exploratorias para entender cómo los estudiantes navegaban los flujos reales. Los hallazgos mostraron patrones repetitivos: usuarios escaneando compulsivamente, evitando leer bloques extensos y buscando validación externa antes de avanzar.\n\nEl insight principal fue claro: la mayor barrera no era tecnológica, sino de comprensión.",
        bullets: [
          "Auditoría UX y pruebas exploratorias",
          "Heatmaps y análisis de interacción",
          "Testing con estudiantes reales",
          "Identificación de fricción cognitiva",
        ],
        img: onboardingBlock2,
      },
      {
        title: "Decisión estratégica y validación",
        paragraph:
          "El enfoque no fue únicamente rediseñar pantallas, sino reducir fricción cognitiva sin afectar la operatividad institucional. Se priorizó lenguaje simple, progresión paso a paso, feedback constante y jerarquías visuales más claras.\n\nSe construyeron wireflows, escenarios de error y pruebas iterativas en Maze para validar comprensión antes de escalar el sistema. El objetivo era diseñar flujos entendibles, no solamente visualmente correctos.",
        bullets: [
          "Simplificación de decisiones",
          "Wireflows y escenarios reales",
          "Validaciones iterativas en Maze",
          "Optimización orientada a comprensión",
        ],
        img: onboardingBlock3,
      },
      {
        title: "Escalabilidad e implementación",
        paragraph:
          "La solución evolucionó desde un flujo puntual hacia una estructura reusable para futuros trámites académicos. Se documentaron componentes UI, estados, validaciones, microcopys y reglas de uso para acelerar adopción y reducir ambigüedad entre diseño y desarrollo.\n\nMás allá del rediseño visual, el proyecto permitió construir una base escalable enfocada en comprensión, consistencia y continuidad operativa.",
        bullets: [
          "Estructura reusable para nuevos flujos",
          "Documentación para handoff",
          "Consistencia entre diseño y desarrollo",
          "Base escalable para futuros procesos",
        ],
        img: onboardingBlock4,
      },
    ],
    metrics: [
      {
        value: "−52%",
        label: "Consultas repetitivas a soporte",
        description: "Mayor claridad en requisitos y estados del proceso.",
      },
      {
        value: "+68%",
        label: "Comprensión del flujo",
        description: "Usuarios identificaban mejor el siguiente paso.",
      },
      {
        value: "+41%",
        label: "Continuidad de procesos",
        description: "Menor abandono en tareas académicas críticas.",
      },
    ],
  },
  "product-growth": {
    slug: "product-growth",
    title: "Mailing performance & analytics",
    description:
      "Optimización estratégica de emails masivos en Salesforce Marketing Cloud para mejorar compatibilidad, entregabilidad y estabilidad entre distintos clientes de correo.",
    client: "RIMAC",
    category: "EMAIL DEVELOPMENT / CRM / UX ENGINEERING",
    services: "HTML EMAIL · COMPATIBILITY · CRM SYSTEMS · TECHNICAL STRATEGY",
    year: "2024-2025",
    hero: mailingHero,
    figma: "https://www.figma.com/design/igWfR0Txu5FENDTml8WEho/Mailing-Project?node-id=7-13&t=qrPeDK1X1iQBMVhU-1",
    blocks: [
      {
        title: "Contexto, problema e impacto",
        paragraph:
          "El equipo CRM realizaba envíos masivos desde Salesforce Marketing Cloud hacia Gmail, Outlook y Hotmail. A pesar del volumen, la experiencia no era consistente entre clientes de correo: layouts rotos, diferencias visuales, problemas responsive y render incorrecto en Outlook generaban retrabajo constante, baja confianza en el canal y una caída real de performance y entregabilidad. El problema no era visual — impactaba operación y negocio.",
        bullets: [
          "Incompatibilidad entre clientes de correo",
          "Layouts inconsistentes y problemas responsive",
          "Rebotes y baja entregabilidad",
          "Retrabajo operativo recurrente",
        ],
        img: mailingBlock1,
      },
      {
        title: "Investigación y hallazgo técnico",
        paragraph:
          "El análisis técnico evidenció que cada cliente interpreta HTML y CSS de forma distinta: Gmail reescribe el DOM, Outlook usa el motor de Word, y el CSS moderno rompe compatibilidad en entornos legacy. El problema no era solo visual, era estructural. Muchos emails dependían de estilos complejos y layouts modernos difíciles de mantener, generando rendering inconsistente en mobile y clientes legacy.",
        bullets: [
          "Incompatibilidad de CSS entre clientes",
          "Rendering inconsistente en mobile",
          "Estructuras HTML frágiles y complejas",
          "Dependencias visuales difíciles de escalar",
        ],
        img: mailingBlock2,
      },
      {
        title: "Decisión estratégica y solución",
        paragraph:
          "Rehacer toda la librería de emails implicaba alto costo, mucho tiempo y poco impacto inmediato. La decisión fue intervenir donde el problema era realmente crítico: el producto Corredores, principal punto de fricción. Se diseñó una versión alternativa compatible para entornos legacy, manteniendo la experiencia moderna para el resto. Una decisión de producto basada en costo vs impacto, no en perfección visual.",
        bullets: [
          "Priorización por impacto real",
          "Solución paralela para entornos legacy",
          "Compatibilidad cross-client asegurada",
          "Reducción de deuda técnica",
        ],
        img: mailingBlock3,
      },
      {
        title: "Implementación, impacto y aprendizaje",
        paragraph:
          "La solución se integró dentro de Salesforce Marketing Cloud como una estructura reutilizable y compatible entre clientes. Se documentaron buenas prácticas, se creó una base que el equipo CRM pudo adoptar y se redujo el retrabajo operativo. El resultado: una mejora técnica real sin reconstruir el sistema. El proyecto reforzó una idea clave — priorizar impacto real sobre perfección visual.",
        bullets: [
          "Mejora de compatibilidad cross-client",
          "Reducción de incidencias operativas",
          "Base reutilizable para el equipo CRM",
          "Balance entre negocio y viabilidad técnica",
        ],
        img: mailingBlock4,
      },
    ],
    metrics: [
      {
        value: "+22%",
        label: "Entregabilidad optimizada",
        description: "Mejor estabilidad entre dominios Outlook, Gmail y Hotmail.",
      },
      {
        value: "+18%",
        label: "Mejora en engagement",
        description: "Mayor consistencia visual en aperturas y lectura del mailing.",
      },
      {
        value: "−31%",
        label: "Reducción de rebotes",
        description: "Menos errores de render y fallos en clientes legacy.",
      },
    ],
  },
  "dashboard-redesign": {
    slug: "dashboard-redesign",
    title: "Enterprise Dashboard Reimagined",
    description:
      "Translating dense operational data into a calm, navigable surface for ops teams that live inside the product all day.",
    client: "MERIDIAN OPS",
    category: "ENTERPRISE UX",
    services: "UX STRATEGY, UI DESIGN, DATA-VIZ",
    year: "2024",
    hero: dashboardHero,
    figma: "https://figma.com",
    blocks: [
      {
        title: "Field Research",
        paragraph:
          "We sat with operators on real shifts, watching how decisions actually get made under pressure, ambiguity, and noise.",
        bullets: [
          "8 ride-along sessions",
          "Decision-mapping workshop",
          "Noise vs signal inventory",
          "Shift-handover patterns",
        ],
        img: dashboardBlock1,
      },
      {
        title: "Information Architecture",
        paragraph:
          "We restructured around the operator's mental model — not the org chart — surfacing what matters and quietly demoting the rest.",
        bullets: [
          "3-tier IA hierarchy",
          "Role-based defaults",
          "Saved views & presets",
          "Reduced cognitive load",
        ],
        img: dashboardBlock2,
      },
      {
        title: "Data Visualization Craft",
        paragraph:
          "Charts were redesigned for glanceability first, depth second — color carrying meaning, never decoration.",
        bullets: [
          "Color-as-signal system",
          "Sparkline-first density",
          "Anomaly highlighting",
          "Print & export parity",
        ],
        img: dashboardBlock3,
      },
      {
        title: "Rollout & Training",
        paragraph:
          "A phased rollout with embedded learning content meant operators trusted the new surface from day one — no productivity dip.",
        bullets: [
          "Phased dark-launch",
          "In-product coaching",
          "Zero productivity dip",
          "94% satisfaction score",
        ],
        img: dashboardBlock4,
      },
    ],
    metrics: [
      { value: "9m → 90s", label: "Time to Insight" },
      { value: "94%", label: "User Satisfaction" },
      { value: "−42%", label: "Support Tickets" },
    ],
  },
  "ui-component-structure": {
    slug: "ui-component-structure",
    title: "Diseño estructural de componentes UI",
    description:
      "Arquitectura reusable para reducir fricción entre diseño y desarrollo.",
    client: "RIMAC",
    category: "COMPONENT ARCHITECTURE / UI CONSISTENCY / DESIGN SYSTEMS",
    services: "COMPONENT THINKING · REUSABLE PATTERNS · SCALABLE STRUCTURE · HANDOFF",
    year: "2024-2025",
    hero: designSystemHero,
    figma: "https://www.figma.com/design/nlEWluO3Kg67nVJqtBkTwE/Componentes?node-id=0-1&t=NYQQbOgvkjCNxGYy-1",
    blocks: [
      {
        title: "Deuda técnica en el sistema de componentes",
        paragraph:
          "El sistema había perdido confiabilidad: componentes inconsistentes, variantes duplicadas y patrones difíciles de mantener. Diseño y desarrollo resolvían escenarios de forma aislada, generando fricción operativa y baja reutilización. La prioridad no era rediseñar visualmente, sino reconstruir una base estructural más clara, escalable y reutilizable.",
        bullets: [
          "Inconsistencias estructurales",
          "Duplicidad de variantes",
          "Ambigüedad entre diseño y código",
          "Baja reutilización entre flujos",
        ],
        img: uiComponentsBlock1,
      },
      {
        title: "Claridad como principio del sistema",
        paragraph:
          "El enfoque se centró en construir componentes más explícitos, entendibles y adaptables a distintos escenarios reales. La lógica del sistema debía reducir carga cognitiva, facilitar implementación y evitar interpretaciones ambiguas.",
        bullets: [
          "Estados y comportamientos explícitos",
          "Componentes parametrizados",
          "Criterios consistentes de uso",
          "Arquitectura reusable",
        ],
        img: uiComponentsBlock2,
      },
      {
        title: "Componentes construidos desde lógica reusable",
        paragraph:
          "El sistema evolucionó desde variantes manuales hacia componentes parametrizados capaces de cubrir múltiples escenarios desde una sola estructura. Las decisiones se validaron por viabilidad técnica, escalabilidad y compatibilidad con flujos existentes — varias soluciones visualmente correctas fueron descartadas por aumentar complejidad operacional.",
        bullets: [
          "Control mediante propiedades y estados",
          "Reducción de variantes redundantes",
          "Comportamiento consistente",
          "Reutilización entre productos",
        ],
        img: uiComponentsBlock3,
      },
      {
        title: "Impacto operacional del sistema",
        paragraph:
          "El sistema permitió reducir retrabajo, mejorar consistencia y acelerar la construcción de nuevos flujos. Se documentaron comportamientos, estados y reglas de uso para reducir interpretaciones durante implementación, convirtiendo el sistema en una base confiable para escalar productos.",
        bullets: [
          "Menor tiempo en tareas repetitivas",
          "Mayor reutilización entre productos",
          "Reducción de fricción operativa",
          "Menos dependencia de aclaraciones diseño-desarrollo",
        ],
        img: uiComponentsBlock4,
      },
    ],
    metrics: [
      {
        value: "−40%",
        label: "Tiempo de diseño repetitivo",
        description: "Menos decisiones rehechas en cada flujo nuevo.",
      },
      {
        value: "+65%",
        label: "Reutilización de componentes",
        description: "Patrones consistentes adoptados entre productos.",
      },
      {
        value: "+30%",
        label: "Velocidad de handoff",
        description: "Entregas más claras entre diseño y desarrollo.",
      },
    ],
  },
  "rick-and-morty-api": {
    slug: "rick-and-morty-api",
    title: "API Rick & Morty",
    description:
      "Exploración visual construida en React para consumir y organizar información dinámica desde una API pública. El proyecto fue desarrollado para practicar arquitectura frontend, componentes reutilizables y experiencias interactivas.",
    client: "CHALLENGE",
    category: "FRONTEND · REACT · API",
    services: "FRONTEND: REACT · UI: TAILWIND CSS · INTEGRACIÓN: RICK & MORTY API · ARQUITECTURA: HOOKS",
    year: "2023",
    hero: rickMortyHero,
    figma: "https://rick-and-morty-react-project.netlify.app/",
    blocks: [
      {
        title: "Construyendo una experiencia conectada a una API",
        paragraph:
          "El proyecto comenzó como un ejercicio para consumir información desde la API pública de Rick & Morty y transformarla en una experiencia visual clara y dinámica.\n\nEl verdadero desafío no era únicamente mostrar personajes, sino construir una interfaz capaz de manejar datos cambiantes, búsquedas, filtros y navegación sin romper la experiencia del usuario.\n\nLa meta fue desarrollar una aplicación frontend organizada, rápida y fácil de explorar.",
        bullets: [
          "Integración con API REST pública",
          "Renderizado dinámico de información",
          "Navegación entre múltiples vistas",
          "Experiencia responsive y fluida",
        ],
        img: rickMortyBlock1,
      },
      {
        title: "Organización de componentes y flujo de datos",
        paragraph:
          "A medida que la aplicación crecía, también aumentaba la necesidad de mantener una estructura frontend clara.\n\nPara evitar código repetido y facilitar futuras mejoras, la interfaz fue dividida en componentes reutilizables. Cada sección fue diseñada para tener una responsabilidad específica, permitiendo mantener el proyecto más ordenado y escalable.",
        bullets: [
          "Separación modular de componentes",
          "Reutilización de layouts y cards",
          "Estructura escalable para nuevas vistas",
          "Mantenimiento más simple del código",
        ],
        img: rickAndMorty02,
      },
      {
        title: "Manejo de estados y actualización dinámica",
        paragraph:
          "React Hooks fueron utilizados para manejar estados, navegación y actualización de contenido en tiempo real.\n\nHooks como useState y useEffect permitieron controlar la carga de información desde la API y actualizar automáticamente la interfaz según la interacción del usuario.\n\nEl objetivo fue mantener una experiencia rápida y fluida mientras los datos cambiaban constantemente.",
        bullets: [
          "Uso de useState y useEffect",
          "Actualización dinámica de contenido",
          "Manejo de estados de carga",
          "Renderizado reactivo de información",
        ],
        img: rickAndMorty03,
      },
      {
        title: "Construcción visual con React y Tailwind",
        paragraph:
          "La interfaz fue desarrollada utilizando React junto con Tailwind CSS para construir layouts modernos, reutilizables y responsive.\n\nTailwind permitió mantener velocidad de desarrollo y consistencia visual, mientras React facilitó la organización lógica de componentes y comportamiento dinámico de la aplicación.\n\nEl resultado fue una experiencia frontend más flexible, mantenible y preparada para escalar.",
        bullets: [
          "Estilos reutilizables con Tailwind CSS",
          "Componentes frontend organizados",
          "Diseño responsive adaptable",
          "Integración dinámica con API pública",
        ],
        img: rickAndMorty04,
      },
    ],
    metricsHeading: {
      eyebrow: "Implementación",
      titleStart: "Aprendizajes y",
      titleAccent: "capacidades frontend.",
    },
    metrics: [
      {
        icon: Code2,
        label: "Uso de hooks",
        description:
          "Se utilizaron hooks para gestionar estados, navegación y actualización dinámica del contenido.",
      },
      {
        icon: Component,
        label: "Componentes reutilizables",
        description:
          "La interfaz fue organizada mediante componentes reutilizables para mantener consistencia visual.",
      },
      {
        icon: Smartphone,
        label: "Implementación con Tailwind",
        description:
          "Tailwind permitió construir layouts flexibles, modernos y adaptables a distintas pantallas.",
      },
    ],
  },
  "checkout-conversion": {
    slug: "checkout-conversion",
    title: "Checkout UX Conversion Redesign",
    description:
      "Restructuring a six-step checkout into a frictionless two-step flow, recovering revenue lost to mobile abandonment.",
    client: "ATELIER GOODS",
    category: "E-COMMERCE",
    services: "UX RESEARCH, UI DESIGN, CONVERSION",
    year: "2024",
    hero: checkoutHero,
    figma: "https://figma.com",
    blocks: [
      {
        title: "Abandonment Forensics",
        paragraph:
          "We rebuilt the funnel telemetry, then ran moderated mobile sessions to see where intent silently dies between fields.",
        bullets: [
          "Session replays reviewed",
          "14 mobile usability tests",
          "Form-field heatmaps",
          "Drop-off attribution",
        ],
        img: checkoutBlock1,
      },
      {
        title: "Two-Step Architecture",
        paragraph:
          "Six steps collapsed into two — contact + delivery, then payment — with smart defaults removing every avoidable decision.",
        bullets: [
          "Single-page contact step",
          "Address autocomplete",
          "Wallet-first payment",
          "Guest-checkout default",
        ],
        img: checkoutBlock2,
      },
      {
        title: "Trust & Micro-copy",
        paragraph:
          "Every label, helper, and error was rewritten for human reassurance — small words doing heavy conversion work.",
        bullets: [
          "Inline validation",
          "Reassurance micro-copy",
          "Visible secure badges",
          "Order summary persistence",
        ],
        img: checkoutBlock3,
      },
      {
        title: "Launch & Lift",
        paragraph:
          "An A/B rollout against the legacy flow proved the new architecture wins on every cohort, especially first-time mobile buyers.",
        bullets: [
          "+31% mobile completion",
          "+19% revenue per session",
          "−44% form errors",
          "Wins across all cohorts",
        ],
        img: checkoutBlock4,
      },
    ],
    metrics: [
      { value: "+31%", label: "Mobile Completion" },
      { value: "+19%", label: "Revenue per Session" },
      { value: "−44%", label: "Form Errors" },
    ],
  },
};

export const Route = createFileRoute("/case-study/$slug")({
  loader: ({ params }) => {
    const study = studies[params.slug];
    if (!study) throw notFound();
    return study;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — Ariel Castillo Cuenca` },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: `${loaderData.title} — Ariel Castillo Cuenca` },
          { property: "og:description", content: loaderData.description },
        ]
      : [],
  }),
  component: CaseStudyPage,
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="font-display text-5xl font-semibold">Case study not found</h1>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 text-foreground/70 hover:text-foreground">
          <ArrowLeft className="size-4" /> Back home
        </Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen flex items-center justify-center bg-background p-6 text-center">
      <div>
        <h1 className="font-display text-3xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-foreground/60">{error.message}</p>
      </div>
    </div>
  ),
});

function Navbar() {
  return (
    <header className="fixed top-5 left-1/2 z-50 -translate-x-1/2 w-[min(94%,1100px)]">
      <nav className="glass shadow-soft rounded-full flex items-center justify-between pl-6 pr-2 py-2">
        <Link to="/" className="font-display font-semibold tracking-tight text-foreground">
          aria<span className="text-accent-foreground/60">.</span>lin
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <Link to="/" hash="work" className="text-foreground/70 hover:text-foreground transition-colors">Work</Link>
          <Link to="/" hash="about" className="text-foreground/70 hover:text-foreground transition-colors">About</Link>
          <Link to="/" hash="practice" className="text-foreground/70 hover:text-foreground transition-colors">Practice</Link>
        </div>
        <Link
          to="/"
          hash="contact"
          className="inline-flex items-center gap-1.5 rounded-full bg-foreground text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition"
        >
          Let's talk <ArrowUpRight className="size-3.5" />
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="px-6 pb-10 pt-6 text-sm text-foreground/50">
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-8">
        <div>© 2026 Ariel.Design · Diseñado con intención.</div>
        <div>Lima ⟶ Perú</div>
      </div>
    </footer>
  );
}

function CaseStudyPage() {
  const study = Route.useLoaderData() as CaseStudy;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main>
        {/* Hero header */}
        <section className="relative bg-hero overflow-hidden pt-32 md:pt-40 pb-32 px-6 text-white">
          <div aria-hidden className="absolute -top-24 -left-24 size-[480px] rounded-full bg-accent/40 blur-3xl animate-float" />
          <div aria-hidden className="absolute bottom-0 right-0 size-[520px] rounded-full bg-foreground/10 blur-3xl animate-float" style={{ animationDelay: "-6s" }} />

          <div className="relative mx-auto max-w-6xl">
            <Link to="/" hash="work" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition animate-rise">
              <ArrowLeft className="size-4" /> Volver a inicio
            </Link>

            <div className="mt-8 grid md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-7 animate-rise">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-medium text-white/90">
                  <Sparkles className="size-3.5" /> Case Study
                </div>
                <h1 className="mt-8 font-display font-semibold text-balance text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight text-white animate-rise">
                  {study.title}
                </h1>
                <p className="mt-8 text-lg md:text-xl leading-relaxed text-white/85 max-w-xl animate-rise" style={{ animationDelay: "0.15s" }}>
                  {study.description}
                </p>

                <div className="mt-10 flex flex-wrap gap-3 animate-rise" style={{ animationDelay: "0.3s" }}>
                  <a
                    href={study.figma}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full bg-white text-[oklch(0.18_0.08_265)] px-7 py-4 font-medium hover:bg-white/90 transition shadow-soft"
                  >
                    {study.slug === "rick-and-morty-api" ? "VER SITIO" : "Ver proyecto en Figma"} <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              <aside className="md:col-span-5 md:pl-10 md:border-l md:border-white/15 animate-rise" style={{ animationDelay: "0.15s" }}>
                <dl className="space-y-7">
                  {[
                    ["Cliente", study.client],
                    ["Categoría", study.category],
                    [study.slug === "rick-and-morty-api" ? "Stack tecnológico" : "Servicios", study.services],
                    ["Año", study.year],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs uppercase tracking-[0.25em] text-white/60">{k}</dt>
                      <dd className="mt-2 font-display text-lg font-medium text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* Storytelling blocks */}
        <section className="px-6 pt-24 pb-24">
          <div className="mx-auto max-w-3xl space-y-32">
            {study.blocks.map((b, i) => (
              <article key={b.title} className="animate-rise" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="relative overflow-hidden rounded-[28px] shadow-card bg-card-grad">
                  <img
                    src={b.img}
                    alt={b.title}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
                <div className="mt-14">
                  <div className="text-xs uppercase tracking-[0.25em] text-foreground/55 font-mono">
                    {String(i + 1).padStart(2, "0")} / 0{study.blocks.length}
                  </div>
                  <h2 className="mt-5 font-display text-3xl md:text-[2.6rem] font-semibold tracking-tight text-balance text-foreground leading-[1.1]">
                    {b.title}
                  </h2>
                  <p className="mt-6 text-lg text-foreground/85 leading-[1.75] max-w-2xl">
                    {b.paragraph}
                  </p>
                  <ul className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-4">
                    {b.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-foreground/80 leading-relaxed">
                        <span className="mt-2 size-1.5 rounded-full bg-foreground/70 shrink-0" aria-hidden />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Impact metrics */}
        <section className="px-6 py-32 relative overflow-hidden">
          <div className="relative mx-auto max-w-6xl text-center">
            <div className="text-xs uppercase tracking-[0.25em] text-foreground/50 mb-6">
              {study.metricsHeading?.eyebrow ?? "Impacto"}
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              {study.metricsHeading?.titleStart ?? "Resultados"}{" "}
              <span className="italic font-light">
                {study.metricsHeading?.titleAccent ?? "e impacto."}
              </span>
            </h2>
            <div className="mt-20 grid md:grid-cols-3 gap-12 md:gap-16 text-left md:text-center">
              {study.metrics.map((m) => (
                <div key={m.label} className="flex flex-col items-start md:items-center">
                  {m.icon ? (
                    <m.icon className="size-16 md:size-20 text-primary" strokeWidth={1.25} />
                  ) : (
                    <div className="font-display text-[clamp(4.5rem,8vw,7.5rem)] font-semibold tracking-tight text-primary leading-none tabular-nums">
                      {m.value}
                    </div>
                  )}
                  <div className="mt-6 text-sm uppercase tracking-[0.2em] text-foreground/75">
                    {m.label}
                  </div>
                  {m.description && (
                    <p className="mt-3 text-sm text-foreground/55 leading-relaxed max-w-[26ch]">
                      {m.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-6 py-32 bg-foreground text-primary-foreground rounded-t-[48px] relative overflow-hidden">
          <div aria-hidden className="absolute -top-32 right-0 size-[600px] rounded-full bg-accent/20 blur-3xl" />
          <div className="relative mx-auto max-w-5xl text-center">
            <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95] text-balance">
              Construyamos algo <br />
              <span className="italic font-light">con impacto.</span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto leading-relaxed">
              Trabajo junto a equipos y productos que buscan construir experiencias más claras, escalables y orientadas a resultados.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:mariones158@gmail.com?subject=Hola%20Mario"
                className="inline-flex items-center gap-2 rounded-full bg-primary-foreground text-foreground px-7 py-4 font-medium hover:opacity-90 transition shadow-soft"
              >
                <Mail className="size-4" /> Iniciar conversación
              </a>
              <Link
                to="/"
                hash="work"
                className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/5 backdrop-blur px-7 py-4 font-medium text-primary-foreground hover:bg-primary-foreground/15 transition"
              >
                <ArrowLeft className="size-4" /> Volver a inicio
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm text-primary-foreground/60">
              {[
                { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/mario-ariel-castillo-cuenca-ux-ui-marketingdigital-design-product-design-growth-salesforce/" },
                { Icon: BehanceIcon, label: "Behance", href: "https://www.behance.net/mariocuenca" },
                { Icon: Github, label: "GitHub", href: "https://github.com/mariones158" },
              ].map(({ Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 px-5 py-2.5 hover:bg-primary-foreground/10 transition">
                  <Icon className="size-4" /> {label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}