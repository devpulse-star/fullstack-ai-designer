import { motion } from "framer-motion";

const focusTags = [
  "Frontend Development",
  "Backend & API Systems",
  "Cloud Infrastructure",
  "Mobile App Development",
  "LLM & AI Integration",
  "AI Agent Systems",
  "OpenAI & GPT APIs",
  "UX / UI Design",
];

const futureTech = [
  "Real-Time AI Chat Systems",
  "LLM-Powered Interfaces",
  "Edge AI & On-Device Inference",
  "Autonomous Agent Workflows",
  "WebAssembly High-Performance UI",
];

const stats = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "BASED IN",
    value: "Nagoya, Japan",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
    label: "EXPERIENCE",
    value: "7+ Years",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422A12.083 12.083 0 0121 13c0 3.866-4.03 7-9 7s-9-3.134-9-7c0-.538.09-1.06.254-1.558L12 14z" />
      </svg>
    ),
    label: "DEGREE",
    value: "B.E. Computer Science",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    label: "ACTIVE",
    value: "2022 — Present",
  },
];

const AboutMe = () => (
  <section id="about" className="py-20 px-4 relative">
    <div className="max-w-3xl mx-auto relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        className="text-4xl md:text-5xl section-title mb-8"
      >
        About
      </motion.h2>

      {/* Intro paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ delay: 0.1 }}
        className="text-base font-body leading-relaxed text-foreground/80 mb-6"
      >
        I'm a full-stack developer specialising in three interconnected domains:{" "}
        <strong className="text-foreground font-semibold">developer-focused design</strong>,{" "}
        <strong className="text-foreground font-semibold">modern web applications</strong>, and{" "}
        <strong className="text-foreground font-semibold">AI-powered products</strong>. I care deeply
        about building interfaces that developers love to use — clean, fast, and purposeful. From
        crafting polished UI systems to shipping production-ready AI chat applications, I bridge the
        gap between great design and intelligent engineering.
      </motion.p>

      {/* Currently focusing on */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ delay: 0.15 }}
        className="text-xs font-body text-muted-foreground mb-3 tracking-wide"
      >
        Currently focusing on:
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-2 mb-8"
      >
        {focusTags.map((tag, i) => (
          <span
            key={i}
            className="px-3 py-1.5 rounded-full border border-border bg-card text-foreground/80 font-body text-xs"
          >
            {tag}
          </span>
        ))}
      </motion.div>

      {/* Vision paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ delay: 0.25 }}
        className="text-base font-body leading-relaxed text-foreground/80 mb-8"
      >
        Looking ahead, I'm driven by the intersection of AI and developer experience. My goal is to
        build tools and applications where AI feels natural — not bolted on. Whether it's an
        intelligent chat interface, a design system for developers, or a full-stack platform with
        embedded AI, I want every product I ship to feel thoughtful and alive. 🚀
      </motion.p>

      {/* Future Technologies card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ delay: 0.3 }}
        className="spring-card p-5 mb-8"
      >
        <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          🚀 <span>Future Technologies</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {futureTech.map((t, i) => (
            <span
              key={i}
              className="px-3 py-1.5 rounded-full bg-primary/10 text-primary font-body text-xs"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ delay: 0.35 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {stats.map((s, i) => (
          <div
            key={i}
            className="spring-card p-4 flex flex-col items-center text-center gap-2"
          >
            <span className="text-primary">{s.icon}</span>
            <p className="text-[10px] font-body tracking-widest text-muted-foreground uppercase">{s.label}</p>
            <p className="text-sm font-semibold text-foreground leading-snug">{s.value}</p>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default AboutMe;
