import { motion } from "framer-motion";

const experiences = [
  {
    period: "Feb, 2025 — Sep, 2025",
    location: "Remote, Japan",
    title: "Full-Stack and AI Developer",
    company: "Self-Employed",
    bullets: [
      "Delivering advanced full-stack platforms integrated with AI. Building scalable applications with Next.js, Nest.js, React Native, and TypeScript on serverless cloud architectures.",
      "Creating AI-powered chatbots, recommendation engines, and automation systems with Python and NLP frameworks.",
      "Helping businesses deploy practical AI solutions that improve user experience and efficiency.",
    ],
  },
  {
    period: "Feb, 2024 — Oct, 2024",
    location: "Remote, Japan",
    title: "Game and Simulation Developer",
    company: "Freelance",
    bullets: [
      "Designed interactive simulations and training modules with Unity 3D.",
      "Delivered gamified educational tools for e-learning clients, making lessons more engaging and effective.",
      "Worked with professional organizations to create immersive training scenarios, balancing creativity with technical precision.",
    ],
  },
  {
    period: "Apr, 2023 — Aug, 2024",
    location: "Remote, Japan",
    title: "Mobile App and Full-Stack Developer",
    company: "Freelance",
    bullets: [
      "Built mobile apps with React Native for startups and enterprises.",
      "Developed a fitness tracker app that earned strong user feedback for its smooth UX and motivational notifications.",
      "Combined frontend and backend expertise using Next.js and Nest.js to deliver scalable e-commerce platforms capable of handling thousands of daily users.",
    ],
  },
  {
    period: "Sep, 2022 — Jan, 2023",
    location: "Remote, Japan",
    title: "Data Scraping and Automation Specialist",
    company: "Freelance",
    bullets: [
      "Created advanced data extraction pipelines with Python and Node.js.",
      "Developed tools to collect real-time sports statistics, e-commerce prices, and competitor insights.",
      "Automated client reporting systems, reducing manual workloads and providing faster, data-driven decision-making.",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="py-20 px-4 relative">
    <div className="max-w-3xl mx-auto relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        className="text-4xl md:text-5xl section-title text-center mb-14"
      >
        Experience
      </motion.h2>

      {/* Timeline */}
      <div className="relative pl-6">
        {/* vertical line */}
        <motion.div
          className="absolute left-[3px] top-2 bottom-2 w-px bg-border"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 1.4 }}
          style={{ transformOrigin: "top" }}
        />

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="relative"
            >
              {/* dot */}
              <span className="absolute -left-[21px] top-5 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background" />

              <div className="spring-card p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                  <div>
                    <h3 className="text-base font-bold text-foreground leading-snug">{exp.title}</h3>
                    <p className="text-sm text-primary font-medium mt-0.5">{exp.company}</p>
                  </div>
                  <div className="text-right flex-shrink-0 text-sm text-muted-foreground leading-snug">
                    <p>{exp.period}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-foreground/80">
                      <span className="mt-1 text-primary flex-shrink-0">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
