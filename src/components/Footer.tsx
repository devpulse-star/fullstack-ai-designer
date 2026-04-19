import { motion } from "framer-motion";

const navLinks = [
  { label: "About",      href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects" },
  { label: "Tech Stack", href: "#techstack" },
  { label: "Education",  href: "#education" },
  { label: "Contact",    href: "#contact" },
];

const experiences = [
  { period: "2025",        role: "Full-Stack & AI Developer",          company: "Self-Employed" },
  { period: "2024",        role: "Game & Simulation Developer",        company: "Freelance" },
  { period: "2023 – 2024", role: "Mobile App & Full-Stack Developer",  company: "Freelance" },
  { period: "2022 – 2023", role: "Data Scraping & Automation",         company: "Freelance" },
];

const skills = [
  "React", "Next.js", "React Native", "Node.js", "Nest.js",
  "TypeScript", "Python", "OpenAI", "LangChain", "PostgreSQL",
  "MongoDB", "Unity 3D", "UI/UX Design", "AI Agents",
];

/* ── Icons ─────────────────────────────────────────────────────────────────── */
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M2 7l10 7 10-7" />
  </svg>
);

/* ── Logo (same as Navbar) ──────────────────────────────────────────────────── */
const FooterLogo = () => (
  <svg width="36" height="36" viewBox="0 0 38 38" fill="none" aria-label="Mizuki logo">
    <rect width="38" height="38" rx="11" fill="hsl(345,65%,55%)" />
    <path d="M8 27 L8 11 L14 20 L19 13 L24 20 L30 11 L30 27"
      stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <circle cx="19" cy="9" r="1.5" fill="white" opacity="0.9" />
    <line x1="19" y1="10.5" x2="19" y2="13" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    <circle cx="8"  cy="29.5" r="1.2" fill="white" opacity="0.55" />
    <circle cx="30" cy="29.5" r="1.2" fill="white" opacity="0.55" />
  </svg>
);

const socialLinks = [
  { icon: <GithubIcon />,   href: "https://github.com",            label: "GitHub" },
  { icon: <LinkedinIcon />, href: "https://linkedin.com",          label: "LinkedIn" },
  { icon: <MailIcon />,     href: "mailto:monsterai603@gmail.com", label: "Email" },
  { icon: <WhatsAppIcon />, href: "https://wa.me/817044851707",    label: "WhatsApp" },
  { icon: <TelegramIcon />, href: "https://t.me/sharpstack",       label: "Telegram" },
];

const Footer = () => (
  <footer className="relative bg-card/50 border-t border-border mt-0">
    {/* Top gradient fade */}
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

    <div className="max-w-6xl mx-auto px-6 pt-14 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12"
      >
        {/* ── Col 1: Brand ── */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <FooterLogo />
            <div>
              <p className="font-display text-lg font-semibold text-primary italic leading-none">Mizuki</p>
              <p className="text-xs text-muted-foreground font-body mt-0.5">Full-Stack & AI Developer</p>
            </div>
          </div>
          <p className="text-sm font-body text-muted-foreground leading-relaxed mb-5">
            7+ years building scalable web apps, AI-powered products, and developer-focused design systems from Nagoya, Japan.
          </p>
          {/* Social icons */}
          <div className="flex gap-2 flex-wrap">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* ── Col 2: Navigation ── */}
        <div>
          <p className="text-xs font-body font-semibold tracking-widest text-muted-foreground uppercase mb-4">Navigation</p>
          <ul className="space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm font-body text-muted-foreground hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 3: Experience timeline ── */}
        <div>
          <p className="text-xs font-body font-semibold tracking-widest text-muted-foreground uppercase mb-4">Experience</p>
          <ul className="space-y-3">
            {experiences.map((e, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <div>
                  <p className="text-sm font-body text-foreground leading-snug">{e.role}</p>
                  <p className="text-xs font-body text-muted-foreground">{e.company} · {e.period}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Col 4: Skills + Contact ── */}
        <div>
          <p className="text-xs font-body font-semibold tracking-widest text-muted-foreground uppercase mb-4">Core Skills</p>
          <div className="flex flex-wrap gap-1.5 mb-6">
            {skills.map((s) => (
              <span key={s} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-body text-xs">
                {s}
              </span>
            ))}
          </div>

        </div>
      </motion.div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs font-body text-muted-foreground">
          © 2025 Mizuki · Full-Stack & AI Developer · Nagoya, Japan
        </p>
        <p className="text-xs font-body text-muted-foreground">
          Built with React · TypeScript · Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
