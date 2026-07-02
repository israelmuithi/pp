import { motion } from "motion/react";
import { Milestone, BookOpen, Rocket, Shield, Server, Laptop } from "lucide-react";

export default function Timeline() {
  const steps = [
    {
      year: "2014",
      icon: BookOpen,
      title: "The Genesis of Logic",
      desc: "Discovered a passion for programming. Mastered semantic HTML, CSS styling paradigms, and core JavaScript fundamentals. Built interactive client layouts and established solid core coding standards.",
      techs: ["HTML5", "CSS3", "JavaScript ES5"]
    },
    {
      year: "2016",
      icon: Server,
      title: "Server-Side Mastery & Database Indexing",
      desc: "Delved into backend structures. Mastered PHP for dynamic script rendering and integrated relational databases using SQL. Focused on relational schemas and minimizing bottleneck queries.",
      techs: ["PHP", "SQL", "Relational Databases"]
    },
    {
      year: "2019",
      icon: Laptop,
      title: "Modular Single-Page Applications & REST APIs",
      desc: "Pivoted to advanced Javascript ecosystems and high-concurrency systems. Formulated modular REST APIs in Python. Built interactive reactive frontends using React.",
      techs: ["React.js", "Python (FastAPI)", "REST APIs", "Git & GitHub"]
    },
    {
      year: "2022",
      icon: Shield,
      title: "Architecting Cloud Infrastructure",
      desc: "Transitioned to senior deployment structures. Led migrations to cloud microservices, configured secure OAuth2 and JWT authorization schemes, and streamlined CI/CD pipelines.",
      techs: ["AWS", "Docker", "PostgreSQL", "OAuth2 / Auth"]
    },
    {
      year: "2026",
      icon: Rocket,
      title: "Platform Architecture & Performance Optimization",
      desc: "Focusing on converting visitors into clients through absolute engineering precision. Delivering clean code, flawless responsive designs, and robust database architectures globally.",
      techs: ["Next.js", "High Performance Systems", "Lighthouse 99%+ Score"]
    }
  ];

  return (
    <section id="timeline-section" className="py-16 border-t border-outline-variant/10">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/20 w-fit mx-auto">
            <Milestone size={12} className="text-primary animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-primary uppercase tracking-wider">
              Learning Journey & Evolution
            </span>
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-black text-on-surface tracking-tight">
            The Timeline of Mastery
          </h2>
          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
            A selective history of my continuous commitment to learning, adapting, and expanding my skill 
            directory to address real-world business constraints.
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative max-w-4xl mx-auto pl-6 md:pl-0">
          {/* Main vertical connector line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-px bg-outline-variant/30 -translate-x-1/2" />

          <div className="space-y-12 relative">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start text-left"
                >
                  {/* Central timeline indicator dot */}
                  <div className="absolute left-6 md:left-1/2 w-8 h-8 rounded-full -translate-x-1/2 z-10 bg-[#07090e] border border-outline-variant/50 flex items-center justify-center text-secondary shadow-lg">
                    <StepIcon size={14} className="text-secondary group-hover:text-primary transition-colors" />
                  </div>

                  {/* Left Column (Year for odd steps on md+, content for even steps) */}
                  <div className={`pl-12 md:pl-0 ${isEven ? "md:text-right md:pr-12" : "md:order-2 md:pl-12 md:text-left"}`}>
                    <div className="flex flex-col gap-2">
                      <div className={`flex items-center gap-2 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                        <span className="font-mono text-sm font-extrabold text-secondary tracking-widest bg-secondary/10 border border-secondary/20 px-3 py-1 rounded-full">
                          {step.year}
                        </span>
                      </div>
                      
                      <h3 className="font-sans text-lg font-extrabold text-on-surface group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                      
                      <p className="font-sans text-[13.5px] text-on-surface-variant leading-relaxed">
                        {step.desc}
                      </p>

                      {/* Tech stack badges */}
                      <div className={`flex flex-wrap gap-1.5 pt-3 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                        {step.techs.map((t, tIdx) => (
                          <span key={tIdx} className="font-mono text-[10px] bg-surface-container border border-outline-variant/30 text-on-surface px-2.5 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column (Empty spacing to balance out timeline grid layout on desktop) */}
                  <div className="hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
