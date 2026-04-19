import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { label: "About",      href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects" },
  { label: "Tech Stack", href: "#techstack" },
  { label: "Education",  href: "#education" },
  { label: "Contact",    href: "#contact" },
];

/* ── Logo — stylised M with neural/circuit accent ────────────────────────── */
const Logo = () => (
  <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-label="Mizuki logo">
    {/* Background pill */}
    <rect width="38" height="38" rx="11" fill="hsl(345,65%,55%)"/>

    {/* Stylised M shape */}
    <path
      d="M8 27 L8 11 L14 20 L19 13 L24 20 L30 11 L30 27"
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    {/* Neural dot — top centre (AI accent) */}
    <circle cx="19" cy="9" r="1.5" fill="white" opacity="0.9"/>

    {/* Connecting line from dot to M peak */}
    <line x1="19" y1="10.5" x2="19" y2="13" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.6"/>

    {/* Small accent dots — bottom corners */}
    <circle cx="8"  cy="29.5" r="1.2" fill="white" opacity="0.55"/>
    <circle cx="30" cy="29.5" r="1.2" fill="white" opacity="0.55"/>
  </svg>
);

/* ── Hamburger / Close ────────────────────────────────────────────────────── */
const MenuIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
    <line x1="3" y1="6"  x2="21" y2="6"  />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
    <line x1="18" y1="6"  x2="6"  y2="18" />
    <line x1="6"  y1="6"  x2="18" y2="18" />
  </svg>
);

/* ── Theme toggle ─────────────────────────────────────────────────────────── */
const ThemeToggleBtn = () => {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="w-9 h-9 rounded-full flex items-center justify-center border border-border bg-card/60 backdrop-blur-sm text-foreground hover:bg-secondary transition-colors flex-shrink-0"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0,   opacity: 1, scale: 1   }}
          exit={{   rotate:  90,  opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.22 }}
          className="inline-flex"
        >
          {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

/* ── Navbar ───────────────────────────────────────────────────────────────── */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active,   setActive]   = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleClick = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">

        {/* ── Left: logo + name ── */}
        <motion.a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleClick("#hero"); }}
          whileHover={{ scale: 1.06 }}
          className="flex items-center select-none flex-shrink-0"
        >
          <Logo />
        </motion.a>

        {/* ── Centre: nav links (desktop) ── */}
        <nav className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                whileHover={{ y: -1 }}
                className={`relative px-4 py-2 rounded-full font-body text-sm transition-colors ${
                  isActive
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-primary/10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.a>
            );
          })}
        </nav>

        {/* ── Right: theme toggle (desktop) ── */}
        <div className="hidden md:flex items-center flex-shrink-0">
          <ThemeToggleBtn />
        </div>

        {/* ── Mobile: theme toggle + hamburger ── */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggleBtn />
          <button
            className="p-2 rounded-lg text-foreground hover:bg-secondary transition"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-background/95 backdrop-blur-md border-b border-border px-6 pb-5"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                className={`block py-3 font-body text-sm border-b border-border/50 last:border-0 transition-colors ${
                  active === link.href.slice(1)
                    ? "text-primary font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
