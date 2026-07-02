import { motion } from "motion/react";
import { 
  Braces, 
  Settings, 
  Terminal, 
  GitBranch, 
  CheckCircle,
  Code2
} from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Backend & Systems",
      icon: Terminal,
      color: "text-primary border-primary/20 bg-primary/5",
      skills: [
        { name: "Python", level: 92, desc: "Data processing, Flask/FastAPI backend, automation scripts" },
        { name: "PHP", level: 88, desc: "Server side templates, Laravel REST API, system integration" },
        { name: "Backend Development", level: 95, desc: "Architecting high-concurrency microservices, caching layer" },
        { name: "REST APIs", level: 96, desc: "Standardized routes, OAuth integration, JSON-serializations" },
        { name: "SQL", level: 90, desc: "Relational modeling, transaction indices, PostgreSQL tuning" },
      ]
    },
    {
      title: "Frontend & UI Design",
      icon: Braces,
      color: "text-secondary border-secondary/20 bg-secondary/5",
      skills: [
        { name: "JavaScript", level: 94, desc: "Asynchronous modules, modern ES6+, React Hooks" },
        { name: "HTML", level: 98, desc: "Semantic markup, strict accessibility, robust structure" },
        { name: "CSS", level: 95, desc: "Tailwind CSS layouts, custom animations, fluid grids" },
        { name: "Responsive Web Design", level: 97, desc: "Fluid design matching mobile targets to ultra-wide desk" },
      ]
    },
    {
      title: "DevOps & Collaboration",
      icon: Settings,
      color: "text-tertiary border-tertiary/20 bg-tertiary/5",
      skills: [
        { name: "Git", level: 92, desc: "Trunk-based branch strategy, rebases, secure commits" },
        { name: "GitHub", level: 94, desc: "GitHub Actions CI/CD workflows, pull-request peer reviews" },
      ]
    }
  ];

  return (
    <section id="skills-section" className="py-16 border-t border-outline-variant/10">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/5 border border-secondary/20 w-fit mx-auto">
            <Code2 size={12} className="text-secondary animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-secondary uppercase tracking-wider">
              Technical Domains
            </span>
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-black text-on-surface tracking-tight">
            Comprehensive Skills Directory
          </h2>
          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
            A precise layout of my engineering toolbox. Every technology listed represents high proficiency 
            and a record of production-grade implementations.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => {
            const CatIcon = cat.icon;
            return (
              <div 
                key={idx}
                className="glass-card bg-surface-container-low/40 border border-outline-variant/20 rounded-2xl p-6 flex flex-col justify-between hover:border-secondary/30 transition-all duration-300"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/10">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${cat.color}`}>
                      <CatIcon size={18} />
                    </div>
                    <h3 className="font-sans text-lg font-extrabold text-on-surface">{cat.title}</h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-5">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5 text-left group">
                        <div className="flex justify-between items-center">
                          <span className="font-sans text-sm font-bold text-on-surface flex items-center gap-2 group-hover:text-primary transition-colors">
                            <CheckCircle size={14} className="text-secondary opacity-60" />
                            {skill.name}
                          </span>
                          <span className="font-mono text-[11px] text-on-surface-variant group-hover:text-secondary font-bold">
                            {skill.level}%
                          </span>
                        </div>
                        
                        {/* Progress Bar */}
                        <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                          />
                        </div>
                        
                        {/* Skill description */}
                        <p className="font-sans text-[11px] text-on-surface-variant/80 group-hover:text-on-surface transition-colors leading-relaxed pl-5">
                          {skill.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer badge */}
                <div className="mt-8 pt-4 border-t border-outline-variant/10 flex items-center gap-2">
                  <GitBranch size={12} className="text-on-surface-variant" />
                  <span className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider">
                    PROVEN IN PRODUCTION LIFECYCLES
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
