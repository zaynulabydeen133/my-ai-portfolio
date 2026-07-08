import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Mic,
  Workflow,
  Brain,
  Database,
  Webhook,
  Calendar,
  Mail,
  Zap,
  Sparkles,
  ArrowRight,
  Check,
  Star,
  ChevronDown,
  MessageCircle,
  Send,
  Phone,
  Video,
  Smile,
  Paperclip,
  Github,
  Linkedin,
  Twitter,
  Globe,
  Rocket,
  Target,
  TrendingUp,
  Shield,
  Cpu,
  Cloud,
  Code2,
  GitBranch,
  Layers,
  Activity,
  DollarSign,
  Users,
  Clock,
  Award,
  X,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <TechMarquee />
      <WhyChooseMe />
      <Services />
      <Projects />
      <CaseStudies />
      <AlphaFramework />
      <TechnicalArsenal />
      <Experience />
      <Pricing />
      <Testimonials />
      <FAQs />
      <Contact />
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

/* -------------------- Cursor Glow -------------------- */
function CursorGlow() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div
      className="pointer-events-none fixed z-[1] h-[500px] w-[500px] rounded-full opacity-40 blur-3xl transition-transform"
      style={{
        transform: `translate(${pos.x - 250}px, ${pos.y - 250}px)`,
        background:
          "radial-gradient(circle, oklch(0.55 0.19 240 / 0.4), transparent 70%)",
      }}
    />
  );
}

/* -------------------- Navbar -------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Framework", href: "#alpha" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed left-1/2 top-4 z-50 w-[min(1200px,95vw)] -translate-x-1/2 rounded-2xl transition-all ${
        scrolled ? "glass-strong neon-glow" : "glass"
      }`}
    >
      <div className="flex items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2">
          <div className="relative">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary neon-glow">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div className="absolute inset-0 rounded-xl bg-gradient-primary opacity-50 blur-md animate-pulse-glow" />
          </div>
          <div className="font-display text-lg font-bold">
            Zain<span className="text-gradient">.AI</span>
          </div>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-white neon-glow transition-transform hover:scale-105 md:inline-flex items-center gap-2"
        >
          Book a Call <ArrowRight className="h-4 w-4" />
        </a>
        <button
          onClick={() => setOpen((s) => !s)}
          className="md:hidden rounded-lg p-2 glass"
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Layers className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-gradient-primary px-4 py-2 text-center text-sm font-medium text-white"
              >
                Book a Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* -------------------- Hero -------------------- */
const TYPING_WORDS = [
  "AI Agents",
  "Voice Automation",
  "Workflow Automation",
  "Business Automation",
  "Lead Generation",
];

function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState(TYPING_WORDS[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = TYPING_WORDS[wordIdx];
    const speed = deleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setWordIdx((i) => (i + 1) % TYPING_WORDS.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, wordIdx]);

  return (
    <section id="top" className="relative flex min-h-screen items-center pt-32 pb-20">
      <WorkflowBackground />
      <div className="relative z-10 mx-auto grid w-[min(1200px,92vw)] grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            AI Automation Engineer · Available for projects
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            I Build{" "}
            <span className="text-gradient">AI Employees</span>
            <br />
            That Work <span className="text-gradient">24/7</span>{" "}
            So Businesses Scale Without Hiring.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-2xl text-base text-muted-foreground md:text-lg"
          >
            I design AI Agents, Voice AI systems, Workflow Automations, and No-Code
            solutions using modern automation platforms — for founders, agencies, and
            enterprises replacing manual ops with intelligent systems.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 flex items-center gap-3 font-display text-2xl md:text-3xl"
          >
            <span className="text-muted-foreground">I build</span>
            <span className="rounded-lg glass px-3 py-1 neon-glow font-semibold">
              {/* <span className="rounded-lg glass px-3 py-1 text-gradient font-semibold"></span> */}
              {/* <span className="rounded-lg bg-red-500 text-white px-3 py-1 font-semibold"></span> */}
              {text}
              <span className="ml-0.5 inline-block h-6 w-[2px] bg-accent align-middle" style={{ animation: "typing-cursor 0.9s infinite" }} />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton href="#contact" variant="primary">
              Book Discovery Call <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#projects" variant="ghost">
              View Projects
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12 grid grid-cols-3 gap-4"
          >
            <Stat value={80} suffix="+" label="AI systems shipped" />
            <Stat value={12} suffix="M+" label="Tasks automated" />
            <Stat value={40} suffix="+" label="Enterprise clients" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <AIControlRoom />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const duration = 1400;
        const start = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.disconnect();
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);
  return (
    <div ref={ref} className="glass rounded-2xl p-4">
      <div className="font-display text-3xl font-bold text-gradient">
        {n}
        {suffix}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

function MagneticButton({
  children,
  href,
  variant = "primary",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "ghost";
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-medium transition-all duration-200 ${
        variant === "primary"
          ? "bg-gradient-primary text-white neon-glow hover:shadow-[0_0_60px_oklch(0.55_0.19_240/0.6)]"
          : "glass text-foreground hover:bg-white/10"
      }`}
    >
      {children}
    </a>
  );
}

/* -------------------- Workflow Background -------------------- */
function WorkflowBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="line-grad" x1="0" x2="1">
            <stop offset="0%" stopColor="#0077B6" stopOpacity="0" />
            <stop offset="50%" stopColor="#CAF0F8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0077B6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1={`${(i * 13) % 100}%`}
            y1={`${(i * 17) % 100}%`}
            x2={`${(i * 29 + 40) % 100}%`}
            y2={`${(i * 23 + 30) % 100}%`}
            stroke="url(#line-grad)"
            strokeWidth="1"
            strokeDasharray="6 8"
            className="animate-node-flow"
          />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <circle
            key={i}
            cx={`${(i * 37) % 100}%`}
            cy={`${(i * 43) % 100}%`}
            r="2.5"
            fill="#CAF0F8"
            opacity="0.6"
            className="animate-pulse-glow"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

/* -------------------- AI Control Room Illustration -------------------- */
function AIControlRoom() {
  const nodes = [
    { icon: Mic, label: "Voice", x: "10%", y: "20%" },
    { icon: Brain, label: "LLM", x: "50%", y: "10%" },
    { icon: Database, label: "CRM", x: "80%", y: "30%" },
    { icon: Calendar, label: "Book", x: "20%", y: "70%" },
    { icon: Mail, label: "Email", x: "70%", y: "75%" },
    { icon: Webhook, label: "API", x: "50%", y: "55%" },
  ];
  const connections = [
    [0, 1],
    [1, 2],
    [1, 5],
    [5, 3],
    [5, 4],
    [2, 4],
  ];
  return (
    <div className="relative aspect-square w-full max-w-[560px] mx-auto">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-primary opacity-30 blur-3xl animate-pulse-glow" />
      <div className="glass-strong relative h-full w-full rounded-[2rem] p-6 neon-glow overflow-hidden">
        {/* header */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="ml-2">automation.pipeline</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </div>
        </div>

        {/* canvas */}
        <div className="relative mt-4 h-[calc(100%-2rem)] rounded-2xl bg-black/30 grid-bg overflow-hidden">
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
            {connections.map(([a, b], i) => {
              const from = nodes[a];
              const to = nodes[b];
              return (
                <line
                  key={i}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#0077B6"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  className="animate-node-flow"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
              );
            })}
          </svg>
          {nodes.map((n, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.15, type: "spring" }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: n.x, top: n.y }}
            >
              <div className="relative">
                <div className="glass-strong flex flex-col items-center gap-1 rounded-2xl px-3 py-2 neon-glow">
                  <n.icon className="h-5 w-5 text-accent" />
                  <span className="text-[10px] text-muted-foreground">{n.label}</span>
                </div>
                <div
                  className="absolute inset-0 rounded-2xl animate-pulse-glow"
                  style={{
                    boxShadow: "0 0 20px oklch(0.75 0.18 220 / 0.6)",
                    animationDelay: `${i * 0.4}s`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* floating badges */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute -left-6 top-1/3 glass-strong rounded-xl px-3 py-2 text-xs neon-glow"
      >
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-400" />
          <div>
            <div className="font-semibold">1,284</div>
            <div className="text-muted-foreground text-[10px]">tasks/hour</div>
          </div>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute -right-4 bottom-1/4 glass-strong rounded-xl px-3 py-2 text-xs neon-glow"
      >
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-accent" />
          <div>
            <div className="font-semibold">+347% ROI</div>
            <div className="text-muted-foreground text-[10px]">last quarter</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------- About -------------------- */
function About() {
  return (
    <Section id="about" eyebrow="About" title="Turning manual chaos into intelligent systems.">
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] items-start">
        <div className="space-y-5 text-muted-foreground">
          <p className="text-lg">
            I'm <span className="text-foreground font-semibold">Zain Ul Abideen</span>, an
            AI Automation Engineer who builds digital workforces for companies that refuse
            to hire linearly. I design AI agents, voice systems, and end-to-end workflows
            that replace repetitive human labor with intelligent, always-on execution.
          </p>
          <p>
            Over the last 4 years I've shipped 80+ automations across healthcare, real
            estate, restaurants, agencies, and SaaS — automating everything from lead
            capture and CRM enrichment to voice-driven appointment booking and invoice
            processing.
          </p>
          <p>
            My approach is systems-first: I map the workflow, remove the bottleneck, then
            deploy the smallest agent that solves the biggest problem. No fluff. No AI
            for the sake of AI.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Rocket, k: "4+ yrs", v: "AI automation" },
            { icon: Users, k: "40+", v: "Happy clients" },
            { icon: Clock, k: "24/7", v: "Systems running" },
            { icon: Award, k: "12M+", v: "Automated tasks" },
          ].map((s) => (
            <div
              key={s.v}
              className="glass rounded-2xl p-5 transition-all hover:neon-glow hover:-translate-y-1"
            >
              <s.icon className="h-6 w-6 text-accent" />
              <div className="mt-3 font-display text-2xl font-bold">{s.k}</div>
              <div className="text-xs text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------- Tech Marquee -------------------- */
const TECH_LOGOS = [
  "OpenAI", "Anthropic", "n8n", "Make", "Zapier", "Vapi", "ElevenLabs",
  "Retell", "LangChain", "LangGraph", "Pinecone", "Supabase", "Airtable",
  "HubSpot", "Twilio", "Google Cloud", "AWS", "Cloudflare", "Stripe", "Notion",
];

function TechMarquee() {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="mx-auto mb-6 w-[min(1200px,92vw)] text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Powered by the modern AI stack
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee gap-4">
          {[...TECH_LOGOS, ...TECH_LOGOS].map((name, i) => (
            <div
              key={i}
              className="glass flex h-14 items-center gap-2 rounded-xl px-6 font-display text-sm text-muted-foreground whitespace-nowrap"
            >
              <div className="h-2 w-2 rounded-full bg-gradient-neon" />
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- Why Choose Me -------------------- */
function WhyChooseMe() {
  const items = [
    { icon: Target, title: "Outcome-driven", body: "Every automation ties to a measurable business KPI — leads, revenue, hours saved." },
    { icon: Zap, title: "Fast delivery", body: "Most agents ship in 7–14 days. I move at startup speed, without cutting corners." },
    { icon: Shield, title: "Production-ready", body: "Monitoring, retries, guardrails, and human-in-the-loop where it matters." },
    { icon: Brain, title: "Model-agnostic", body: "GPT, Claude, Gemini, open-source — I pick the right brain for the job." },
    { icon: GitBranch, title: "Own your stack", body: "You keep the workflows, keys, and docs. No lock-in, ever." },
    { icon: TrendingUp, title: "Scales with you", body: "Systems designed to survive 10× growth without a rewrite." },
  ];
  return (
    <Section eyebrow="Why me" title="Not another prompt-engineer. A systems builder.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.05 }}
            className="group glass rounded-2xl p-6 transition-all hover:-translate-y-2 hover:neon-glow relative overflow-hidden"
          >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-primary opacity-0 blur-3xl transition-opacity group-hover:opacity-40" />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary neon-glow">
                <it.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- Services -------------------- */
function Services() {
  const services = [
    {
      icon: Bot,
      title: "AI Agents",
      body: "Custom autonomous agents for research, outreach, support, and internal ops.",
      chips: ["LangGraph", "OpenAI", "Claude", "Tools + Memory"],
    },
    {
      icon: Mic,
      title: "Voice AI Systems",
      body: "Inbound & outbound voice assistants that book, qualify, and resolve — in real time.",
      chips: ["Vapi", "Retell", "ElevenLabs", "Twilio"],
    },
    {
      icon: Workflow,
      title: "Workflow Automation",
      body: "Complex multi-app workflows across CRMs, sheets, email, calendars, and APIs.",
      chips: ["n8n", "Make", "Zapier", "Webhooks"],
    },
    {
      icon: Cloud,
      title: "No-Code SaaS",
      body: "Full internal tools and MVPs powered by no-code + AI, ready in days not months.",
      chips: ["Supabase", "Airtable", "Retool", "Softr"],
    },
    {
      icon: Cpu,
      title: "RAG & Knowledge Bots",
      body: "Chatbots grounded in your docs, tickets, and product data — with citations.",
      chips: ["Pinecone", "Supabase Vector", "LlamaIndex"],
    },
    {
      icon: DollarSign,
      title: "Sales Automation",
      body: "Lead enrichment, personalized outreach, and pipeline autopilot for revenue teams.",
      chips: ["Apollo", "Clay", "HubSpot", "Instantly"],
    },
  ];
  return (
    <Section id="services" eyebrow="Services" title="A digital workforce for every part of the business.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.05 }}
            className="group relative glass rounded-2xl p-6 overflow-hidden hover:neon-glow transition-all"
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background:
                  "radial-gradient(circle at 30% 20%, oklch(0.55 0.19 240 / 0.25), transparent 60%)",
              }}
            />
            <div className="relative">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary">
                <s.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.chips.map((c) => (
                  <span
                    key={c}
                    className="rounded-full glass px-2.5 py-1 text-[10px] uppercase tracking-wider text-accent"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- Projects -------------------- */
type Project = {
  title: string;
  category: string;
  problem: string;
  solution: string;
  stack: string[];
  impact: string[];
  workflow: string[];
};

const PROJECTS: Project[] = [
  {
    title: "AI Receptionist for Dental Clinics",
    category: "Voice AI · Healthcare",
    problem: "Front desk missing 40% of after-hours calls, losing $18k/mo in bookings.",
    solution: "24/7 voice agent that qualifies patients, books, and syncs to EMR.",
    stack: ["Vapi", "ElevenLabs", "n8n", "Google Calendar", "Twilio"],
    impact: ["+63% bookings", "0 missed calls", "$22k/mo added revenue"],
    workflow: ["Inbound Call", "STT", "LLM Intent", "Calendar Slot", "Confirm SMS", "EMR Sync"],
  },
  {
    title: "Real Estate Lead Autopilot",
    category: "Workflow · Real Estate",
    problem: "Agents drowning in Zillow leads with no response SLA.",
    solution: "Enrichment + AI qualifier + WhatsApp follow-up in under 60 seconds.",
    stack: ["n8n", "Apollo", "OpenAI", "HubSpot", "WhatsApp API"],
    impact: ["58s avg response", "3.2× conversion", "12 hrs/week saved"],
    workflow: ["Zillow Lead", "Apollo Enrich", "AI Score", "CRM", "WhatsApp Drip"],
  },
  {
    title: "Restaurant Voice Ordering Agent",
    category: "Voice AI · F&B",
    problem: "Chain losing 22% of phone orders during dinner rush.",
    solution: "Voice AI handles orders, upsells, and pushes to POS instantly.",
    stack: ["Retell", "OpenAI", "Toast POS", "Twilio", "Make"],
    impact: ["+31% order value", "0 hold time", "3 FTE saved"],
    workflow: ["Voice Call", "Menu RAG", "Upsell", "POS Push", "SMS Receipt"],
  },
  {
    title: "Recruitment AI for Agencies",
    category: "AI Agent · HR",
    problem: "Sourcing 400 CVs per role manually, 6-day time-to-shortlist.",
    solution: "Multi-agent system that scrapes, scores, and interviews candidates.",
    stack: ["LangGraph", "Claude", "Supabase", "Cal.com", "Loom AI"],
    impact: ["6 days → 4 hours", "94% shortlist accuracy", "$8k/mo saved"],
    workflow: ["Job Post", "Multi-source Scrape", "AI Score", "Auto-schedule", "Report"],
  },
  {
    title: "Invoice Processing OCR + AI",
    category: "Automation · Finance",
    problem: "Ops team spending 30 hrs/wk on invoice data entry.",
    solution: "Email-triggered pipeline that OCRs, extracts, validates, and posts to ERP.",
    stack: ["n8n", "GPT-4 Vision", "Airtable", "QuickBooks", "Slack"],
    impact: ["30 → 2 hrs/wk", "99.4% accuracy", "$4.1k/mo saved"],
    workflow: ["Email Inbox", "OCR", "AI Extract", "Validate", "ERP Post", "Slack Notify"],
  },
  {
    title: "SaaS Support Copilot",
    category: "RAG · SaaS",
    problem: "L1 tickets flooding support, 12h response time.",
    solution: "RAG bot deflects 71% of tickets, drafts replies for the rest.",
    stack: ["LangChain", "Pinecone", "OpenAI", "Zendesk", "Slack"],
    impact: ["71% deflection", "1.2h response", "-$14k/mo cost"],
    workflow: ["Ticket In", "RAG Search", "AI Draft", "Human Review", "Send"],
  },
];

function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  return (
    <Section id="projects" eyebrow="Projects" title="Systems shipped. ROI delivered.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <motion.button
            key={p.title}
            onClick={() => setActive(p)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.05 }}
            className="group text-left glass rounded-2xl overflow-hidden hover:neon-glow transition-all hover:-translate-y-1"
          >
            <div className="relative h-40 overflow-hidden bg-gradient-primary">
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <MiniWorkflow steps={p.workflow.slice(0, 4)} />
              </div>
            </div>
            <div className="p-5">
              <div className="text-[10px] uppercase tracking-widest text-accent">
                {p.category}
              </div>
              <h3 className="mt-1 font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                {p.solution}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {p.impact.slice(0, 1).map((k) => (
                    <span key={k} className="rounded-full bg-emerald-500/15 text-emerald-300 px-2 py-0.5 text-[10px] font-medium">
                      {k}
                    </span>
                  ))}
                </div>
                <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </Section>
  );
}

function MiniWorkflow({ steps }: { steps: string[] }) {
  return (
    <div className="flex items-center gap-1.5 px-4">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <div className="glass-strong rounded-lg px-2 py-1 text-[9px] font-medium text-accent whitespace-nowrap">
            {s}
          </div>
          {i < steps.length - 1 && (
            <div className="h-[1.5px] w-3 bg-accent/60" />
          )}
        </div>
      ))}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-strong relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 neon-glow"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full glass p-2 hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="text-xs uppercase tracking-widest text-accent">
          {project.category}
        </div>
        <h3 className="mt-2 font-display text-3xl font-bold">{project.title}</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground">Problem</h4>
            <p className="mt-2 text-sm">{project.problem}</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-muted-foreground">Solution</h4>
            <p className="mt-2 text-sm">{project.solution}</p>
          </div>
        </div>
        <div className="mt-6">
          <h4 className="text-xs uppercase tracking-widest text-muted-foreground">
            Workflow
          </h4>
          <div className="mt-3 glass rounded-xl p-4 overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              {project.workflow.map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="glass-strong rounded-lg px-3 py-2 text-xs font-medium text-accent whitespace-nowrap">
                    {step}
                  </div>
                  {i < project.workflow.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-accent/60" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6">
          <h4 className="text-xs uppercase tracking-widest text-muted-foreground">
            Tech Stack
          </h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <span key={t} className="rounded-full glass px-3 py-1 text-xs text-accent">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {project.impact.map((k) => (
            <div key={k} className="glass rounded-xl p-3 text-center">
              <div className="text-sm font-semibold text-emerald-300">{k}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* -------------------- Case Studies -------------------- */
function CaseStudies() {
  const studies = [
    {
      metric: "347%",
      metricLabel: "ROI in 90 days",
      client: "SeriesA SaaS · New York",
      quote: "The support copilot deflected 71% of tickets in month one. We paused a $200k hire.",
    },
    {
      metric: "12h → 40s",
      metricLabel: "Lead response",
      client: "Real Estate Group · Dubai",
      quote: "Speed-to-lead went from hours to seconds. Conversion tripled.",
    },
    {
      metric: "$8.4k",
      metricLabel: "Saved / month",
      client: "Recruitment Agency · London",
      quote: "One AI agent replaced three sourcing contractors. Cleaner shortlist too.",
    },
  ];
  return (
    <Section eyebrow="Case Studies" title="Numbers, not slideware.">
      <div className="grid gap-5 md:grid-cols-3">
        {studies.map((s, i) => (
          <motion.div
            key={s.client}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 hover:neon-glow transition-all"
          >
            <div className="font-display text-4xl font-bold text-gradient">{s.metric}</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
              {s.metricLabel}
            </div>
            <p className="mt-5 text-sm text-foreground/90 italic">"{s.quote}"</p>
            <div className="mt-4 text-xs text-accent">— {s.client}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- ALPHA Framework -------------------- */
function AlphaFramework() {
  const steps = [
    { letter: "A", title: "Audit", body: "Map every workflow, bottleneck, and cost center." },
    { letter: "L", title: "Locate", body: "Pinpoint the 20% of tasks driving 80% of drag." },
    { letter: "P", title: "Plan", body: "Design the smallest agent that removes the biggest bottleneck." },
    { letter: "H", title: "Handoff", body: "Deploy with monitoring, guardrails, and human review points." },
    { letter: "A", title: "Amplify", body: "Iterate, expand, and scale automations across the org." },
  ];
  return (
    <Section id="alpha" eyebrow="Framework" title="The A.L.P.H.A framework.">
      <p className="mb-10 max-w-2xl text-muted-foreground">
        A repeatable 5-step system I use to take a business from manual chaos to a fully
        orchestrated AI workforce — without breaking what already works.
      </p>
      <div className="relative">
        <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent md:block" />
        <div className="grid gap-5 md:grid-cols-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-5 relative"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary font-display text-xl font-bold text-white neon-glow">
                {s.letter}
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold text-center">{s.title}</h3>
              <p className="mt-2 text-xs text-muted-foreground text-center">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------- Technical Arsenal -------------------- */
function TechnicalArsenal() {
  const categories = [
    { title: "LLMs", items: ["OpenAI GPT-4o", "Claude 3.5", "Gemini 1.5", "Llama 3", "Mistral"] },
    { title: "Agent Frameworks", items: ["LangGraph", "LangChain", "CrewAI", "AutoGen", "Vercel AI SDK"] },
    { title: "Voice AI", items: ["Vapi", "Retell", "ElevenLabs", "Deepgram", "Twilio"] },
    { title: "Automation", items: ["n8n", "Make", "Zapier", "Pipedream", "Windmill"] },
    { title: "Data & Vector", items: ["Supabase", "Pinecone", "Weaviate", "PostgreSQL", "Airtable"] },
    { title: "Cloud", items: ["AWS", "Google Cloud", "Cloudflare Workers", "Vercel", "Railway"] },
  ];
  return (
    <Section eyebrow="Arsenal" title="The technical stack behind every build.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 text-accent">
              <Code2 className="h-4 w-4" />
              <span className="text-xs uppercase tracking-widest">{c.title}</span>
            </div>
            <ul className="mt-3 space-y-2">
              {c.items.map((it) => (
                <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-neon" />
                  {it}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- Experience -------------------- */
function Experience() {
  const timeline = [
    { year: "2025", role: "Lead AI Automation Engineer", org: "Freelance / Contract", body: "Building voice agents & multi-agent systems for US and UAE clients." },
    { year: "2024", role: "Senior Automation Consultant", org: "GrowthLab AI", body: "Shipped 30+ n8n & Make automations across e-commerce & agencies." },
    { year: "2023", role: "AI Solutions Engineer", org: "Nexlify", body: "Built the first production LangChain RAG bot for a SaaS customer support desk." },
    { year: "2021", role: "Full-Stack Developer", org: "Independent", body: "Backend + integrations foundation that later evolved into AI automations." },
  ];
  return (
    <Section eyebrow="Experience" title="A track record of shipping.">
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-accent/60 via-primary/40 to-transparent md:left-1/2" />
        {timeline.map((t, i) => (
          <motion.div
            key={t.year}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`relative mb-10 md:w-1/2 ${i % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"} pl-12 md:pl-0`}
          >
            <div className={`absolute left-2 md:left-auto ${i % 2 === 0 ? "md:-right-3" : "md:-left-3"} top-2 h-5 w-5 rounded-full bg-gradient-primary neon-glow ring-4 ring-background`} />
            <div className="glass rounded-2xl p-5">
              <div className="text-xs uppercase tracking-widest text-accent">{t.year}</div>
              <div className="mt-1 font-display text-lg font-semibold">{t.role}</div>
              <div className="text-sm text-muted-foreground">{t.org}</div>
              <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- Pricing -------------------- */
function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$1,500",
      per: "one-off",
      body: "Single automation or agent, delivered end-to-end.",
      features: ["1 workflow / agent", "Up to 3 integrations", "Docs + Loom handover", "14-day support"],
      cta: "Start small",
      highlight: false,
    },
    {
      name: "Growth",
      price: "$3,900",
      per: "/month",
      body: "For teams scaling their AI ops with a fractional automation engineer.",
      features: ["Unlimited workflows", "Voice + Agent systems", "Weekly delivery cadence", "Monitoring + retries", "Slack channel access"],
      cta: "Most popular",
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      per: "",
      body: "Full digital workforce build-out with SLA and dedicated capacity.",
      features: ["Multi-agent architecture", "Custom infra + security", "SLA & audit logs", "Priority delivery", "On-site option"],
      cta: "Talk to me",
      highlight: false,
    },
  ];
  return (
    <Section id="pricing" eyebrow="Pricing" title="Priced to pay for itself.">
      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`relative rounded-3xl p-7 ${
              p.highlight
                ? "bg-gradient-primary neon-glow"
                : "glass hover:neon-glow transition-all"
            }`}
          >
            {p.highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full glass-strong px-3 py-1 text-[10px] uppercase tracking-widest text-accent">
                Most popular
              </div>
            )}
            <div className="font-display text-lg font-semibold">{p.name}</div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold">{p.price}</span>
              <span className="text-sm text-muted-foreground">{p.per}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            <ul className="mt-6 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className={`mt-6 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                p.highlight
                  ? "bg-white text-primary hover:scale-105"
                  : "glass-strong hover:bg-white/10"
              }`}
            >
              {p.cta} <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- Testimonials -------------------- */
function Testimonials() {
  const items = [
    { name: "Sarah Kim", role: "COO, MedFlow Clinics", body: "The AI receptionist paid for itself in 11 days. Front desk is now for humans that matter." },
    { name: "Ahmed Al-Rashid", role: "Founder, PropX Real Estate", body: "Zain built us a lead machine that responds in 40 seconds. Our closing rate literally tripled." },
    { name: "James O'Connor", role: "VP Ops, LaunchpadHR", body: "Multi-agent recruitment system replaced three sourcers. Cleaner shortlists, faster hires." },
    { name: "Priya Menon", role: "CTO, StackVerse SaaS", body: "Our RAG copilot is now the first line of support. Deflection is at 71% and rising." },
    { name: "Marco Silva", role: "Owner, Vila Bistro", body: "Voice ordering handles our dinner rush without a single hold. Order value up 31%." },
    { name: "Elena Rossi", role: "Head of Growth, ClayForge", body: "Zain thinks in systems, not scripts. Every workflow is bulletproof and documented." },
  ];
  return (
    <Section eyebrow="Testimonials" title="Trusted by operators who ship.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-6 hover:neon-glow transition-all"
          >
            <div className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-3 text-sm text-foreground/90">"{t.body}"</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary font-display font-bold text-white">
                {t.name.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- FAQs -------------------- */
function FAQs() {
  const faqs = [
    { q: "How fast can you deliver a working automation?", a: "Most single-purpose agents ship in 7–14 days. Complex multi-agent systems 3–6 weeks." },
    { q: "Do I own the workflows and code?", a: "Yes — 100%. You keep the accounts, workflows, keys, and documentation. No lock-in." },
    { q: "Which industries do you work with?", a: "Startups, SaaS, healthcare, real estate, restaurants, e-commerce, agencies, and enterprises." },
    { q: "What if the automation breaks?", a: "Every build ships with monitoring, retries, alerting, and a support window. Growth clients get ongoing coverage." },
    { q: "Do you replace jobs?", a: "I replace the boring parts of jobs so humans can focus on what only humans do — judgment, relationships, creativity." },
    { q: "Can you work with our existing stack?", a: "Absolutely. I integrate with whatever CRM, ERP, phone system, or database you already use." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section eyebrow="FAQs" title="Questions people ask before we start.">
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <motion.div
            key={f.q}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-display font-semibold">{f.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-accent transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-sm text-muted-foreground">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------- Contact -------------------- */
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Section id="contact" eyebrow="Contact" title="Let's automate something.">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <p className="text-muted-foreground">
            Book a free 20-minute discovery call. Come with the workflow that's costing
            you time and money — I'll come with a systems-level plan to automate it.
          </p>
          <div className="space-y-3">
            {[
              { icon: Mail, label: "zaynulabydeen133@gmail.com" },
              { icon: Phone, label: "+92 (333) 306-9422" },
              { icon: Globe, label: "Available worldwide · Remote" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-3 glass rounded-xl p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary">
                  <c.icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setTimeout(() => setSent(false), 4000);
          }}
          className="glass-strong rounded-3xl p-6 space-y-4 neon-glow"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" placeholder="Jane Doe" />
            <Field label="Email" type="email" placeholder="jane@company.com" />
          </div>
          <Field label="Company" placeholder="Acme Inc." />
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
              What do you want to automate?
            </label>
            <textarea
              rows={4}
              required
              placeholder="Tell me about the workflow, team, and the pain."
              className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:border-accent transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-primary py-3 font-medium text-white neon-glow transition-transform hover:scale-[1.02]"
          >
            {sent ? "Message sent ✓" : (<>Send message <Send className="h-4 w-4" /></>)}
          </button>
        </form>
      </div>
    </Section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        {...props}
        required
        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}

/* -------------------- Footer -------------------- */
function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 pt-12 pb-8">
      <div className="mx-auto grid w-[min(1200px,92vw)] gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary neon-glow">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div className="font-display text-lg font-bold">
              Zain<span className="text-gradient">.AI</span>
            </div>
          </div>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            AI Automation Engineer. Building digital workforces that ship revenue,
            not slideware.
          </p>
          <div className="mt-4 flex gap-2">
            {[Github, Linkedin, Twitter].map((I, i) => (
              <a
                key={i}
                href="#"
                className="glass rounded-xl p-2.5 hover:neon-glow transition-all"
              >
                <I className="h-4 w-4 text-accent" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Explore</div>
          <ul className="mt-3 space-y-2 text-sm">
            {["Services", "Projects", "Framework", "Pricing"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="text-muted-foreground hover:text-accent">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Contact</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>zaynulabydeen133@gmail.com</li>
            <li>Book discovery call</li>
            <li>Remote · Worldwide</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 w-[min(1200px,92vw)] flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Zain Ul Abideen. Built with intelligent systems.</div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          All systems operational
        </div>
      </div>
    </footer>
  );
}

/* -------------------- WhatsApp Widget -------------------- */
function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ from: "me" | "them"; text: string; time: string }[]>([
    { from: "them", text: "Hey! 👋 I'm Zain's AI assistant. What are you looking to automate?", time: "now" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const suggestions = ["Book a call", "Pricing", "See projects", "Voice AI demo"];

  const send = (text: string) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((m) => [...m, { from: "me", text, time: now }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          from: "them",
          text: "Great — Zain will reach out shortly. Meanwhile, feel free to book a slot at /contact 👇",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1400);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-[60] w-[min(360px,92vw)] rounded-3xl glass-strong overflow-hidden neon-glow flex flex-col"
            style={{ height: "min(520px, 78vh)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-primary px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-primary" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Zain · AI Assistant</div>
                  <div className="text-[10px] text-white/80">Online · Typically replies in 1 min</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="rounded-full p-1.5 hover:bg-white/10">
                  <Phone className="h-4 w-4 text-white" />
                </button>
                <button className="rounded-full p-1.5 hover:bg-white/10">
                  <Video className="h-4 w-4 text-white" />
                </button>
                <button onClick={() => setOpen(false)} className="rounded-full p-1.5 hover:bg-white/10">
                  <X className="h-4 w-4 text-white" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-2"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, oklch(0.55 0.19 240 / 0.12), transparent 60%), radial-gradient(circle at 80% 80%, oklch(0.75 0.15 210 / 0.1), transparent 60%)",
              }}
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${
                      m.from === "me"
                        ? "bg-gradient-primary text-white rounded-br-sm"
                        : "glass-strong rounded-bl-sm"
                    }`}
                  >
                    <div>{m.text}</div>
                    <div className={`mt-0.5 text-[9px] ${m.from === "me" ? "text-white/70" : "text-muted-foreground"} text-right`}>
                      {m.time}
                    </div>
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="glass-strong rounded-2xl rounded-bl-sm px-3 py-2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-accent animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Suggested replies */}
            {messages.length <= 1 && (
              <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="glass text-xs rounded-full px-3 py-1 text-accent hover:bg-white/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 p-3"
            >
              <button type="button" className="rounded-full p-2 hover:bg-white/10">
                <Smile className="h-4 w-4 text-muted-foreground" />
              </button>
              <button type="button" className="rounded-full p-2 hover:bg-white/10">
                <Paperclip className="h-4 w-4 text-muted-foreground" />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message"
                className="flex-1 rounded-full bg-white/5 border border-white/10 px-4 py-2 text-sm outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-primary text-white neon-glow"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-primary neon-glow"
      >
        <MessageCircle className="h-6 w-6 text-white" />
        <span className="absolute inset-0 rounded-full bg-gradient-primary opacity-60 blur-xl animate-pulse-glow -z-10" />
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[9px] font-bold text-primary">
            1
          </span>
        )}
      </motion.button>
    </>
  );
}

/* -------------------- Section wrapper -------------------- */
function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  return (
    <section id={id} ref={ref} className="relative py-24 md:py-32">
      <motion.div style={{ y }} className="mx-auto w-[min(1200px,92vw)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-accent">
            <Sparkles className="h-3 w-3" />
            {eyebrow}
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-5xl">
            {title}
          </h2>
        </motion.div>
        {children}
      </motion.div>
    </section>
  );
}
