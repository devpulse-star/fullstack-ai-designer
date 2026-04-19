import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Project image imports ─────────────────────────────────────────────────── */
// Project 1
import p1s1 from "../assets/1/2026-04-20_012115.png";
import p1s2 from "../assets/1/2026-04-20_012146.png";
import p1s3 from "../assets/1/2026-04-20_012221.png";
// Project 2
import p2s1 from "../assets/2/1.webp";
import p2s2 from "../assets/2/3.webp";
import p2s3 from "../assets/2/4.webp";
// Project 3
import p3s1 from "../assets/3/1.webp";
import p3s2 from "../assets/3/2.webp";
import p3s3 from "../assets/3/3.webp";
// Project 4
import p4s1 from "../assets/4/1.webp";
import p4s2 from "../assets/4/2.webp";
import p4s3 from "../assets/4/3.webp";
// Project 5
import p5s1 from "../assets/5/2026-04-20_011625.png";
import p5s2 from "../assets/5/2026-04-20_011744.png";
import p5s3 from "../assets/5/2026-04-20_011918.png";
// Project 6
import p6s1 from "../assets/6/1.webp";
import p6s2 from "../assets/6/2.webp";
import p6s3 from "../assets/6/3.webp";

/* ── Icons ─────────────────────────────────────────────────────────────────── */
const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

/* ── Data ──────────────────────────────────────────────────────────────────── */
type Project = {
  id: number;
  name: string;
  category: string;
  desc: string;
  tags: string[];
  slides: string[];
  github: string;
  demo: string;
};

const projects: Project[] = [
  {
    id: 1,
    name: "Project 1",
    category: "Web App",
    desc: "Full-stack web application. Description coming soon.",
    tags: ["React", "TypeScript", "Node.js"],
    slides: [p1s1, p1s2, p1s3],
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    name: "Project 2",
    category: "Frontend",
    desc: "Frontend project with modern UI design. Description coming soon.",
    tags: ["Next.js", "Tailwind CSS", "UI/UX"],
    slides: [p2s1, p2s2, p2s3],
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    name: "Project 3",
    category: "AI App",
    desc: "AI-powered application. Description coming soon.",
    tags: ["Python", "OpenAI", "LangChain"],
    slides: [p3s1, p3s2, p3s3],
    github: "#",
    demo: "#",
  },
  {
    id: 4,
    name: "Project 4",
    category: "Mobile",
    desc: "Mobile application built with React Native. Description coming soon.",
    tags: ["React Native", "TypeScript", "API"],
    slides: [p4s1, p4s2, p4s3],
    github: "#",
    demo: "#",
  },
  {
    id: 5,
    name: "Project 5",
    category: "Full-Stack",
    desc: "Full-stack platform with backend and frontend. Description coming soon.",
    tags: ["Nest.js", "PostgreSQL", "React"],
    slides: [p5s1, p5s2, p5s3],
    github: "#",
    demo: "#",
  },
  {
    id: 6,
    name: "Project 6",
    category: "Web Design",
    desc: "Web design and UI project. Description coming soon.",
    tags: ["Figma", "CSS", "Design System"],
    slides: [p6s1, p6s2, p6s3],
    github: "#",
    demo: "#",
  },
];

const INTERVAL = 3000;

/* ── Single project card with auto-sliding images ──────────────────────────── */
const ProjectCard = ({ project }: { project: Project }) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goNext = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % project.slides.length);
  };

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(goNext, INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [current, paused]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="spring-card overflow-hidden flex flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Image slider */}
      <div className="relative h-44 bg-secondary overflow-hidden flex-shrink-0">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.img
            key={`${project.id}-${current}`}
            src={project.slides[current]}
            alt={`${project.name} screenshot ${current + 1}`}
            className="absolute inset-0 w-full h-full object-cover object-top"
            custom={direction}
            initial={{ x: direction * 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction * -60, opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            width={480}
            height={176}
          />
        </AnimatePresence>

        {/* Category badge */}
        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-body text-[10px] font-semibold shadow">
          {project.category}
        </span>

        {/* GitHub + Demo overlay */}
        <div className="absolute top-2 right-2 flex gap-1.5 z-10">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => project.github === "#" && e.preventDefault()}
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-background/85 backdrop-blur-sm text-foreground font-body text-[10px] font-medium hover:bg-primary hover:text-primary-foreground transition-colors shadow"
            aria-label="GitHub"
          >
            <GithubIcon /> GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => project.demo === "#" && e.preventDefault()}
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-primary text-primary-foreground font-body text-[10px] font-medium hover:opacity-90 transition shadow"
            aria-label="Demo"
          >
            <ExternalIcon /> Demo
          </a>
        </div>

        {/* Progress bar */}
        {!paused && (
          <motion.div
            key={`bar-${project.id}-${current}`}
            className="absolute bottom-0 left-0 h-0.5 bg-primary z-10"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: INTERVAL / 1000, ease: "linear" }}
          />
        )}

        {/* Slide dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
          {project.slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              aria-label={`Slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current ? "w-4 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-base text-foreground font-semibold mb-1">{project.name}</h3>
        <p className="font-body text-xs text-muted-foreground leading-relaxed mb-3 flex-1">{project.desc}</p>
        <div className="flex flex-wrap gap-1">
          {project.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-body text-[10px]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/* ── Section ───────────────────────────────────────────────────────────────── */
const Projects = () => (
  <section id="projects" className="py-20 px-4 relative">
    <div className="max-w-6xl mx-auto relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        className="text-4xl md:text-5xl section-title text-center mb-12"
      >
        Projects
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
