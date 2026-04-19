import * as React from "react";
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import springHero from "../assets/spring-hero.jpg";
import springHeroNight from "../assets/spring-hero-night.jpg";
import { useTheme } from "./ThemeProvider";

// ─── Pink smoke spreading behind "Mizuno" ─────────────────────────────────────
// Each puff is a blurred ellipse that spawns at the word center,
// drifts outward in a random direction, expands, and fades out.
function sr(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

interface Puff { id: number; dx: number; dy: number; dur: number; delay: number; scale: number; hue: number }

const PUFFS: Puff[] = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  dx: (sr(i * 7) - 0.5) * 260,
  dy: (sr(i * 3) - 0.5) * 120,
  dur: 3.5 + sr(i * 11) * 2.5,
  delay: sr(i * 5) * 2.2,
  scale: 1.6 + sr(i * 13) * 1.8,
  hue: 335 + sr(i * 17) * 25,
}));

const MizunoSmoke = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute"
    style={{ inset: "-60% -40%", zIndex: 0 }}
  >
    {PUFFS.map((p) => (
      <motion.span
        key={p.id}
        className="absolute rounded-full"
        style={{
          top: "50%",
          left: "50%",
          width: 80,
          height: 50,
          marginLeft: -40,
          marginTop: -25,
          background: `radial-gradient(ellipse at center,
            hsla(${p.hue}, 70%, 82%, 0.55) 0%,
            hsla(${p.hue}, 60%, 78%, 0.25) 45%,
            transparent 75%)`,
          filter: "blur(18px)",
        }}
        animate={{
          x: [0, p.dx * 0.4, p.dx],
          y: [0, p.dy * 0.4, p.dy],
          scale: [0.3, p.scale * 0.7, p.scale],
          opacity: [0, 0.75, 0],
        }}
        transition={{
          duration: p.dur,
          delay: p.delay,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
    ))}
  </span>
);

const PHRASES = ["AI Engineer", "Full-Stack Developer"];

const SlideRole = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % PHRASES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block overflow-hidden h-[1.4em] align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          className="hero-typing-text inline-block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
        >
          {PHRASES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/* Sakura petals floating */

const SakuraPetals = () => {
  const petals = useMemo(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: sr(i * 7) * 100,
      size: 8 + sr(i * 3) * 12,
      dur: 12 + sr(i * 5) * 16,
      del: sr(i * 11) * 12,
      drift: (sr(i * 13) - 0.5) * 120,
    })), []);

  return (
    <>
      {petals.map((p) => (
        <div
          key={p.id}
          className="sakura-petal"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 0.7,
            borderRadius: "50% 0 50% 0",
            background: `radial-gradient(ellipse at 30% 30%, hsla(345, 60%, 88%, 0.9), hsla(345, 50%, 80%, 0.5))`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.del}s`,
          }}
        />
      ))}
    </>
  );
};

const Hero = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
  <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
    {/* Spring background image — smooth cross-fade between day & night */}
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <AnimatePresence mode="sync">
        <motion.img
          key={isDark ? "night" : "day"}
          src={isDark ? springHeroNight : springHero}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
          initial={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(6px)" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 transition-colors duration-700" style={{
        background: isDark
          ? "linear-gradient(180deg, hsla(230,25%,8%,0.3) 0%, hsla(230,25%,8%,0.5) 40%, hsla(230,25%,8%,0.85) 100%)"
          : "linear-gradient(180deg, hsla(0,0%,100%,0.3) 0%, hsla(0,0%,100%,0.5) 40%, hsla(0,0%,100%,0.7) 100%)"
      }} />
      <div className="absolute bottom-0 left-0 right-0 h-40"
        style={{ background: `linear-gradient(to bottom, transparent, hsl(var(--background)))` }} />
    </div>

    {/* Floating sakura petals */}
    <SakuraPetals />

    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative z-10 text-center px-4"
    >
      {/* Name */}
      <motion.div
        className="text-[10px] font-body font-medium tracking-[0.4em] uppercase text-muted-foreground mb-6 flex items-center justify-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <span className="w-8 h-px bg-muted-foreground/30" />
        Nagoya, Japan
        <span className="w-8 h-px bg-muted-foreground/30" />
      </motion.div>

      <motion.h1
        className="text-6xl md:text-8xl lg:text-[120px] font-display font-light leading-[0.85] tracking-tight text-foreground"
        initial={{ opacity: 0, y: 80, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
      >
        <span className="relative inline-block">
          <MizunoSmoke />
          <span className="relative italic text-primary" style={{ zIndex: 1 }}>Mizuki</span>
        </span>
      </motion.h1>

      <motion.div
        className="text-xl md:text-2xl font-body font-light mb-10 min-h-[2.4rem] flex items-center justify-center mt-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
      >
        <SlideRole />
      </motion.div>
    </motion.div>

    {/* Scroll indicator */}
    <motion.a
      href="#about"
      className="absolute bottom-8 z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 10, 0] }}
      transition={{ opacity: { delay: 2 }, y: { duration: 2, repeat: Infinity } }}
      aria-label="Scroll to About Me"
    >
      <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex justify-center pt-2">
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-primary/70"
          animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.a>
  </section>
  );
};

export default Hero;
