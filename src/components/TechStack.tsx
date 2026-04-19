import { motion } from "framer-motion";
import { Code2, Layout, Database, Brain, Palette, Wrench } from "lucide-react";

// star = 5 for signed items, 4.5 for second-tier, 4 for rest
const skillCategories = [
  {
    category: "Languages & Core",
    icon: Code2,
    skills: [
      { name: "Python",     stars: 5   },  // signed
      { name: "TypeScript", stars: 5   },  // signed
      { name: "JavaScript", stars: 4   },
      { name: "C++",        stars: 4   },
      { name: "C#",         stars: 4   },
      { name: "HTML",       stars: 4   },
      { name: "CSS",        stars: 4   },
    ],
  },
  {
    category: "Frontend",
    icon: Layout,
    skills: [
      { name: "React",        stars: 5   },  // signed
      { name: "Next.js",      stars: 5   },  // signed
      { name: "React Native", stars: 5   },  // signed
      { name: "Nuxt",         stars: 4.5 },
      { name: "WordPress",    stars: 4   },
    ],
  },
  {
    category: "Backend & Database",
    icon: Database,
    skills: [
      { name: "Node.js",     stars: 5   },  // signed
      { name: "Express.js",  stars: 4.5 },
      { name: "Django",      stars: 4   },
      { name: "Nest.js",     stars: 4   },
      { name: "MongoDB",     stars: 4   },
      { name: "PostgreSQL",  stars: 5   },  // signed
      { name: "SQLite",      stars: 4   },
    ],
  },
  {
    category: "AI & Machine Learning",
    icon: Brain,
    skills: [
      { name: "OpenAI",      stars: 5   },  // signed
      { name: "TensorFlow",  stars: 4.5 },
      { name: "LangChain",   stars: 4   },
      { name: "RAG System",  stars: 4   },
    ],
  },
  {
    category: "Tools & Testing",
    icon: Wrench,
    skills: [
      { name: "Unit Testing",    stars: 5   },  // signed
      { name: "Test Integration",stars: 4.5 },
      { name: "Storybook",       stars: 4   },
    ],
  },
  {
    category: "UI / UX Design",
    icon: Palette,
    skills: [
      { name: "LP Design",      stars: 4.5 },
      { name: "Logo Design",    stars: 5   },  // signed
      { name: "Website Design", stars: 4.5 },
      { name: "Page Design",    stars: 4   },
    ],
  },
];

// Half-star blossom rating
const Blossom = ({ fill, isFive = false }: { fill: "full" | "half" | "empty"; isFive?: boolean }) => {
  const fullColor   = isFive ? "hsl(38, 95%, 52%)"  : "hsl(345, 70%, 84%)";
  const strokeColor = isFive ? "hsl(32, 90%, 42%)"  : "hsl(345, 55%, 65%)";
  const centreColor = isFive ? "hsl(15, 90%, 55%)"  : "hsl(48, 95%, 60%)";
  return (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
    <defs>
      <linearGradient id={`half-${isFive ? "five" : "normal"}`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="50%" stopColor={fullColor} />
        <stop offset="50%" stopColor="hsla(0,0%,60%,0.15)" />
      </linearGradient>
    </defs>
    <g transform="translate(12 12)">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-5.5"
          rx="3.2"
          ry="4.8"
          transform={`rotate(${a})`}
          fill={
            fill === "full"
              ? fullColor
              : fill === "half"
              ? `url(#half-${isFive ? "five" : "normal"})`
              : "hsla(0,0%,60%,0.15)"
          }
          stroke={fill !== "empty" ? strokeColor : "hsla(0,0%,50%,0.25)"}
          strokeWidth="0.5"
        />
      ))}
      <circle r="1.3" fill={fill !== "empty" ? centreColor : "hsla(0,0%,60%,0.2)"} />
    </g>
  </svg>
  );
};

const StarRating = ({ stars }: { stars: number }) => {
  const full   = Math.floor(stars);
  const half   = stars % 1 >= 0.5 ? 1 : 0;
  const empty  = 5 - full - half;
  const isFive = stars === 5;
  return (
    <div className="flex gap-0.5" aria-label={`${stars} out of 5`}>
      {Array.from({ length: full  }).map((_, i) => <Blossom key={`f${i}`} fill="full"  isFive={isFive} />)}
      {Array.from({ length: half  }).map((_, i) => <Blossom key={`h${i}`} fill="half"  isFive={isFive} />)}
      {Array.from({ length: empty }).map((_, i) => <Blossom key={`e${i}`} fill="empty" isFive={isFive} />)}
    </div>
  );
};

const TechStack = () => (
  <section id="techstack" className="py-20 px-4 relative">
    <div className="max-w-6xl mx-auto relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        className="text-4xl md:text-5xl section-title text-center mb-12"
      >
        Tech Stack
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat, ci) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ delay: ci * 0.08, type: "spring", stiffness: 100 }}
              className="spring-card p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-display font-semibold text-foreground">{cat.category}</h3>
              </div>
              <ul className="space-y-3">
                {cat.skills.map((skill) => (
                  <li key={skill.name} className="flex justify-between items-center">
                    <span className="text-xs font-body font-medium text-foreground">{skill.name}</span>
                    <StarRating stars={skill.stars} />
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default TechStack;
