import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, Sparkles, Mail, Github, Linkedin, Pause, Play, Menu, X } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import p1 from "@/assets/project-1.webp";
import p2 from "@/assets/project-2-v2.webp";
import p3 from "@/assets/project-3-v3.webp";
import p4 from "@/assets/project-4.webp";
import aboutImg from "@/assets/about-v2.jpg";

const BehanceIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7.799 5.698c.589 0 1.12.051 1.606.156.482.102.894.273 1.241.507.344.235.612.546.804.938.189.387.281.871.281 1.443 0 .619-.141 1.137-.421 1.551-.284.413-.7.751-1.255 1.014.756.218 1.318.6 1.694 1.142.375.545.561 1.2.561 1.967 0 .619-.12 1.154-.359 1.604a3.184 3.184 0 0 1-.984 1.116 4.45 4.45 0 0 1-1.415.65c-.527.139-1.073.207-1.62.207H0V5.698h7.799zm-.448 4.911c.485 0 .883-.114 1.196-.345.312-.228.466-.6.466-1.122 0-.288-.052-.523-.155-.71a1.227 1.227 0 0 0-.42-.439 1.658 1.658 0 0 0-.601-.224 3.71 3.71 0 0 0-.706-.064H3.387v2.904h3.964zm.219 5.146c.267 0 .521-.025.762-.077.241-.052.453-.137.637-.261.18-.121.324-.288.435-.495.108-.21.162-.475.162-.798 0-.633-.179-1.085-.534-1.357-.358-.27-.831-.404-1.417-.404h-4.23v3.392h4.185zm10.117.04c.456.45 1.114.674 1.974.674.616 0 1.146-.155 1.59-.466.443-.309.717-.638.817-.985h2.736c-.439 1.357-1.111 2.328-2.011 2.917-.901.586-1.992.881-3.27.881-.888 0-1.687-.142-2.401-.426a5.157 5.157 0 0 1-1.823-1.211 5.485 5.485 0 0 1-1.157-1.886c-.273-.737-.408-1.548-.408-2.43 0-.853.142-1.65.421-2.39a5.604 5.604 0 0 1 1.197-1.916 5.563 5.563 0 0 1 1.84-1.281c.708-.314 1.502-.467 2.353-.467.953 0 1.788.184 2.502.557a5.084 5.084 0 0 1 1.755 1.486c.461.621.792 1.32.998 2.103.207.781.276 1.598.222 2.448h-7.749c0 .886.299 1.731.755 2.182zm3.491-5.812c-.36-.394-.96-.61-1.689-.61-.477 0-.872.082-1.184.246-.317.162-.567.367-.755.601a2.075 2.075 0 0 0-.391.745c-.064.249-.1.477-.117.674h4.806c-.066-.747-.305-1.255-.67-1.656zM15.105 6.929h6.011v1.46h-6.011v-1.46z"/>
  </svg>
);

export const Route = createFileRoute("/")({
  component: Index,
});

const projects = [
  {
    no: "01",
    slug: "component-system",
    title: "Optimización de onboarding educativo",
    category: "Sistemas de Diseño · Tokens",
    summary: "​Rediseño de la experiencia de trámites académicos para reducir fricción, facilitar el entendimiento del proceso y aumentar la autonomía en usuarios con baja experiencia digital.",
    img: p1,
  },
  {
    no: "02",
    slug: "product-growth",
    title: "Mailing performance & analytics",
    category: "Growth · CRM Systems",
    summary: "Estrategia de compatibilidad y escalabilidad para mejorar entregabilidad, estabilidad operativa y rendimiento en campañas masivas.",
    img: p2,
  },
  {
    no: "03",
    slug: "ui-component-structure",
    title: "Diseño estructural de componentes UI",
    category: "Component Architecture · UI Consistency",
    summary: "Lógica de componentes y patrones reutilizables para mejorar consistencia, escalabilidad y colaboración entre diseño y desarrollo.",
    img: p3,
  },
  {
    no: "04",
    slug: "rick-and-morty-api",
    title: "API Rick & Morty",
    category: "React · Tailwind CSS",
    summary: "Interfaz construida en React para explorar datos dinámicos mediante integración y consumo de APIs REST.",
    img: p4,
  },
];

const skills = [
  "Diseño de Producto",
  "Growth Design",
  "Conversión",
  "Experimentación",
  "Sistemas de Diseño",
  "UX Research",
  "Behavioral UX",
  "Product Thinking",
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#work", label: "Proyectos" },
    { href: "#about", label: "Sobre mí" },
    { href: "#practice", label: "Enfoque" },
  ];
  return (
    <header className="fixed top-5 left-1/2 z-50 -translate-x-1/2 w-[min(94%,1100px)]">
      <nav className="glass-strong rounded-full flex items-center justify-between pl-6 pr-2 py-2">
        <a href="#top" className="font-display font-semibold tracking-tight text-foreground">
          ariel<span className="text-accent-foreground/60">.</span>design
        </a>
        <div className="hidden md:flex items-center gap-8 text-base font-bold">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-foreground hover:text-foreground/70 transition-colors">{l.label}</a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            className="md:hidden inline-flex items-center justify-center size-10 rounded-full border border-foreground/15 bg-foreground/5 text-foreground hover:bg-foreground/10 transition"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition shadow-soft ring-1 ring-foreground/20"
          >
            Conversemos <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </nav>
      <div
        className={`md:hidden mt-2 origin-top transition-all duration-300 ease-out ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="glass-strong rounded-3xl p-3 flex flex-col">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-2xl text-foreground font-medium hover:bg-foreground/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 px-4 py-3 rounded-2xl text-foreground font-medium hover:bg-foreground/5 transition-colors"
          >
            Conversemos
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative bg-hero overflow-hidden pt-40 pb-32 px-6 text-white">
      {/* atmospheric blobs */}
      <div aria-hidden className="absolute -top-24 -left-24 size-[480px] rounded-full bg-accent/40 blur-3xl animate-float" />
      <div aria-hidden className="absolute bottom-0 right-0 size-[520px] rounded-full bg-foreground/10 blur-3xl animate-float" style={{ animationDelay: "-6s" }} />

      <div className="relative mx-auto max-w-6xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-medium text-white/85 animate-rise">
          <Sparkles className="size-3.5" />
          Ariel Cuenca · Product & Growth
        </div>

        <h1 className="mt-8 font-display font-semibold text-balance text-[clamp(2.75rem,8vw,7rem)] leading-[0.95] tracking-tight text-white animate-rise">
          Diseñando productos
          <br />
          que <span className="italic font-light text-[oklch(0.85_0.09_295)]">escalen</span> con propósito.
        </h1>

        <div className="mt-10 grid md:grid-cols-12 gap-8 items-end">
           <div className="md:col-span-6 text-lg md:text-xl leading-relaxed text-white/75 max-w-xl animate-rise" style={{ animationDelay: "0.15s" }}>
             <p>Soy Ariel, Product Designer evolucionando hacia Product Growth, combinando diseño, comportamiento del usuario y estrategia para crear experiencias más escalables, medibles y orientadas a crecimiento.</p>
             <p className="mt-4">Me motiva transformar fricción en oportunidades de activación, engagement y mejora continua mediante decisiones guiadas por datos.</p>
           </div>
          <div className="md:col-span-6 flex flex-wrap gap-3 md:justify-end animate-rise" style={{ animationDelay: "0.3s" }}>
            <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-white text-[oklch(0.18_0.08_265)] px-7 py-4 font-medium hover:bg-white/90 transition shadow-soft">
              Ver proyectos <ArrowRight className="size-4" />
            </a>
            <a href="https://drive.google.com/uc?export=download&id=1plFvfOkUMISpzkiRKehvpJdL6noA8klN" target="_blank" rel="noopener noreferrer" download className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur px-7 py-4 font-medium text-white hover:bg-white/20 transition">
              Descargar CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metrics() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(true);

  const toggle = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ method: playing ? "pause" : "play" }), "*");
    setPlaying((p) => !p);
  };

  return (
    <section className="px-6 pb-32">
      <div className="mx-auto max-w-6xl">
        <div className="relative animate-rise w-full rounded-[28px] overflow-hidden ring-1 ring-foreground/5 h-[400px]">
          <iframe
            ref={iframeRef}
            src="https://player.vimeo.com/video/1129323969?background=1&autopause=0&muted=1&autoplay=1&loop=1&controls=0&title=0&byline=0&portrait=0"
            allow="autoplay; fullscreen"
            frameBorder={0}
            title="Showreel"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.77vh] h-[56.25vw] min-w-full min-h-full pointer-events-none"
          />
          <div aria-hidden className="absolute inset-0 bg-black/15 pointer-events-none" />
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pausar video" : "Reproducir video"}
            className="absolute bottom-4 right-4 inline-flex items-center justify-center size-10 rounded-full bg-black/40 backdrop-blur text-white hover:bg-black/60 transition"
          >
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {[
            ["Conversión", "+24%", "Conversión y activación"],
            ["Retención", "-18%", "Reducción de abandono"],
            ["Engagement", "+20%", "Interacción y engagement"],
            ["Optimización", "+28%", "Experiencias optimizadas"],
          ].map(([cat, n, l]) => (
            <div key={l} className="flex flex-col gap-3">
              <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/45 font-medium">
                {cat}
              </div>
              <div className="font-display text-3xl md:text-4xl font-semibold text-foreground leading-none tracking-tight">
                {n}
              </div>
              <div className="text-xs md:text-[13px] text-foreground/55 leading-relaxed font-light max-w-[18ch]">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <div className="text-xs uppercase tracking-[0.25em] text-foreground/50 mb-4">Proyectos seleccionados — 2024 / 2026</div>
          <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance">
            Proyectos diseñados <br />
            para optimizar e impactar.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-16 md:gap-x-14 md:gap-y-20">
          {projects.map((p) => {
            const tags = p.category.split("·").map((t) => t.trim());
            return (
              <article key={p.no} className="group flex flex-col">
                <Link to="/case-study/$slug" params={{ slug: p.slug }} className="relative block">
                  <div className="relative overflow-hidden rounded-[24px] bg-card-grad ring-1 ring-foreground/5">
                    <img
                      src={p.img}
                      alt={p.title}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover will-change-transform transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
                <div className="mt-7 px-1">
                  <Link to="/case-study/$slug" params={{ slug: p.slug }}>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-balance hover:opacity-80 transition">
                      {p.title}
                    </h3>
                  </Link>
                  <p className="mt-3 text-foreground/70 leading-relaxed">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="inline-flex items-center rounded-full border border-foreground/15 bg-foreground/5 px-4 py-1.5 text-xs font-medium text-foreground/70">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-6 py-32 relative overflow-hidden">
      <div aria-hidden className="absolute top-1/2 -left-32 size-[420px] rounded-full bg-accent/30 blur-3xl" />
      <div className="relative mx-auto max-w-6xl grid md:grid-cols-12 gap-14 items-center">
        <div className="md:col-span-5">
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-accent opacity-40 blur-3xl rounded-full" aria-hidden />
            <img
              src={aboutImg}
              alt="Portrait composition"
              width={1000}
              height={1200}
              loading="lazy"
              className="relative rounded-[36px] shadow-card object-cover w-full aspect-[4/5]"
            />
          </div>
        </div>
        <div className="md:col-span-7">
          <div className="text-xs uppercase tracking-[0.25em] text-foreground/50 mb-5">Sobre mí</div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance leading-[1.05]">
            ¿Cómo trabajo y qué <span className="italic font-light">me diferencia</span>?
          </h2>
          <div className="mt-8 space-y-5 text-lg text-foreground/75 leading-relaxed max-w-xl">
            <p>
              Cada decisión de diseño está respaldada por datos, comportamiento y objetivos de negocio. Trabajo desde la evidencia, no desde la intuición aislada.
            </p>
            <p>
              Me enfoco en detectar fricciones dentro de la experiencia, optimizar flujos clave y conectar UX con métricas reales como conversión, engagement y finalización de tareas.
            </p>
            <p>
              Mi experiencia combina diseño de producto, sistemas escalables y análisis del comportamiento del usuario para construir experiencias más claras, eficientes y medibles.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-foreground/60">
            <div><span className="text-foreground font-medium">Conversión</span></div>
            <div><span className="text-foreground font-medium">Experimentación</span></div>
            <div><span className="text-foreground font-medium">Sistemas</span></div>
            <div><span className="text-foreground font-medium">UX Research</span></div>
            <div><span className="text-foreground font-medium">Product Thinking</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Practice() {
  return (
    <section id="practice" className="px-6 py-32 bg-foreground text-primary-foreground rounded-t-[48px]">
      <div className="mx-auto max-w-6xl">
        <div className="text-xs uppercase tracking-[0.25em] text-primary-foreground/50 mb-5">Enfoque</div>
        <div className="grid md:grid-cols-12 gap-10 items-end">
          <h2 className="md:col-span-7 font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance">
            Diseño orientado a optimización, <br />producto y crecimiento.
          </h2>
          <p className="md:col-span-5 text-primary-foreground/70 text-lg leading-relaxed">
            Diseño experiencias orientadas a negocio, enfocadas en optimización continua, adopción y evolución del producto.
          </p>
        </div>

        <div className="mt-16 flex flex-wrap gap-3">
          {skills.map((s) => (
            <span
              key={s}
              className="inline-flex items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 text-base font-medium hover:bg-primary-foreground/15 hover:-translate-y-0.5 transition"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {[
            { t: "Identificar oportunidades", d: "Análisis de comportamiento, fricción y señales de abandono para detectar oportunidades de impacto en activación, conversión y adopción." },
            { t: "Validar y optimizar", d: "Experimentación, simplificación de flujos y decisiones orientadas a mejorar conversión, eficiencia y experiencia de producto." },
            { t: "Escalar soluciones", d: "Estructuras reutilizables y procesos consistentes para acelerar implementación, mantener calidad y sostener crecimiento." },
          ].map((c) => (
            <div key={c.t} className="rounded-[24px] border border-primary-foreground/15 bg-primary-foreground/5 p-8 hover:bg-primary-foreground/10 transition">
              <div className="font-display text-2xl font-semibold">{c.t}</div>
              <p className="mt-3 text-primary-foreground/65 leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-6 py-32 bg-background relative overflow-hidden">
      <div aria-hidden className="absolute -top-32 right-0 size-[600px] rounded-full bg-accent/40 blur-3xl" />
      <div aria-hidden className="absolute bottom-0 left-0 size-[400px] rounded-full bg-foreground/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="text-xs uppercase tracking-[0.25em] text-foreground/50 mb-6">Contacto</div>
        <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95] text-balance">
          Construyamos experiencias <br />
          <span className="italic font-light">con impacto medible.</span>
        </h2>
        <p className="mt-8 text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
          Si buscas mejorar conversión, optimizar experiencias o construir productos digitales más claros y eficientes, conversemos.
        </p>

        <form
          className="mt-14 mx-auto max-w-2xl glass shadow-card rounded-[28px] p-6 md:p-8 text-left space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-foreground/60">Nombre</label>
              <input className="mt-1.5 w-full rounded-[16px] border border-foreground/15 bg-background/60 px-4 py-3 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-foreground/40 transition" placeholder="Tu nombre" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground/60">Email</label>
              <input type="email" className="mt-1.5 w-full rounded-[16px] border border-foreground/15 bg-background/60 px-4 py-3 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-foreground/40 transition" placeholder="tu@empresa.com" />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-foreground/60">Proyecto</label>
            <textarea rows={4} className="mt-1.5 w-full rounded-[20px] border border-foreground/15 bg-background/60 px-4 py-3 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-foreground/40 transition resize-none" placeholder="Cuéntame brevemente qué estás construyendo…" />
          </div>
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-primary-foreground px-7 py-4 font-medium hover:opacity-90 transition shadow-soft">
            Enviar mensaje <ArrowUpRight className="size-4" />
          </button>
        </form>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {[
            { Icon: Mail, label: "mariones158@gmail.com", href: "mailto:mariones158@gmail.com?subject=Hola%20Mario" },
            { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/mario-ariel-castillo-cuenca-ux-ui-marketingdigital-design-product-design-growth-salesforce/" },
            { Icon: BehanceIcon, label: "Behance", href: "https://www.behance.net/mariocuenca" },
            { Icon: Github, label: "GitHub", href: "https://github.com/mariones158" },
          ].map(({ Icon, label, href }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/50 backdrop-blur px-5 py-2.5 text-sm text-foreground/80 hover:bg-background hover:text-foreground transition">
              <Icon className="size-4" /> {label}
            </a>
          ))}
        </div>
      </div>
    </section>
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

const marqueeItems = [
  "Experimentación",
  "Funnels",
  "React",
  "Product Analytics",
  "UX Strategy",
  "Growth Thinking",
  "Tailwind",
  "User Behavior",
  "Component Systems",
  "AI Workflow",
  "A/B Testing",
  "Frontend Collaboration",
  "Metrics",
  "Design Systems",
  "Product Optimization",
  "Conversion Thinking",
  "Behavior Analysis",
  "Scalable Systems",
];

function GrowthMarquee() {
  const loop = [...marqueeItems, ...marqueeItems];
  return (
    <section
      aria-label="Product Growth focus"
      className="relative bg-hero overflow-hidden py-14 border-t border-white/5"
    >
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-32 md:w-48 bg-gradient-to-r from-[oklch(0.18_0.08_265)] to-transparent z-10" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-32 md:w-48 bg-gradient-to-l from-[oklch(0.18_0.08_265)] to-transparent z-10" />
      <div className="flex w-max animate-marquee">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="px-10 font-display text-2xl md:text-3xl font-light tracking-tight text-white/70 whitespace-nowrap">
              {item}
            </span>
            <span aria-hidden className="size-1.5 rounded-full bg-white/25" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <GrowthMarquee />
        <About />
        <Work />
        <Metrics />
        <Practice />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
