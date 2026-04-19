import { motion } from "framer-motion";

const educations = [
  {
    degree: "Bachelor of Engineering in Computer Science",
    school: "Nagoya University",
    period: "2015 - 2020",
    duration: "5 years",
    location: "Japan",
    desc: "Studied core computer science fundamentals including algorithms, data structures, software engineering, and systems design. Gained hands-on experience through academic projects in web development and applied computing.",
  },
];

const Education = () => (
  <section id="education" className="py-20 px-4 relative">
    <div className="max-w-4xl mx-auto relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        className="text-4xl md:text-5xl section-title text-center mb-12"
      >
        Education
      </motion.h2>
      <div className="space-y-8">
        {educations.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ delay: i * 0.2 }}
            className="spring-card p-8"
          >
            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-orange-500 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422A12.083 12.083 0 0121 13c0 3.866-4.03 7-9 7s-9-3.134-9-7c0-.538.09-1.06.254-1.558L12 14z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                  <div>
                    <h3 className="text-xl font-display text-foreground">{edu.school}</h3>
                    <p className="text-base font-body text-muted-foreground mt-0.5">{edu.degree}</p>
                    <p className="text-sm font-body text-muted-foreground mt-1 flex items-center gap-1">
                      🇯🇵 {edu.location}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-body text-muted-foreground">{edu.period}</p>
                    <p className="text-sm font-body text-muted-foreground">{edu.duration}</p>
                  </div>
                </div>
                <p className="font-body text-foreground mt-3 text-sm">{edu.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
