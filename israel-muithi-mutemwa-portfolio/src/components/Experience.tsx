import { motion } from "motion/react";
import {
  Terminal,
  BarChart3,
  Users,
  CloudRain,
  ShieldAlert,
  Tv,
  Zap,
  CheckCircle2,
  Building,
  LayoutGrid,
  Code2,
  BrainCircuit
} from "lucide-react";
import { EXPERIENCE_ITEMS, COMPETENCIES } from "../data";
import { ExperienceItem, CompetencyItem } from "../types";

// Helper component to render job-specific bullet icons dynamically
function JobIcon({ name, className = "text-secondary" }: { name: string; className?: string }) {
  const iconMap: Record<string, any> = {
    Terminal: Terminal,
    BarChart3: BarChart3,
    Users2: Users,
    CloudRain: CloudRain,
    ShieldAlert: ShieldAlert,
    MonitorPlay: Tv,
    Zap: Zap,
    CheckCircle: CheckCircle2,
  };

  const IconComponent = iconMap[name] || CheckCircle2;
  return <IconComponent className={className} size={20} />;
}

// Helper to render competency icons
function CompetencyIcon({ name, className = "text-primary" }: { name: string; className?: string }) {
  const iconMap: Record<string, any> = {
    LayoutGrid: LayoutGrid,
    Code2: Code2,
    BrainCircuit: BrainCircuit,
  };

  const IconComponent = iconMap[name] || Code2;
  return <IconComponent className={className} size={24} />;
}

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-24 pt-8"
    >
      {/* Title Header */}
      <section className="max-w-2xl mx-auto text-center space-y-4">
        <h1 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-tight">
          Professional Experience
        </h1>
        <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
          A decade of engineering robust digital systems, leading cross-functional teams, and
          mastering the art of technical architecture.
        </p>
      </section>

      {/* Responsive Timeline Container */}
      <div className="relative">
        {/* Central timeline vertical line (hidden on small screen, visible on md+) */}
        <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-px bg-outline-variant/30 -translate-x-1/2 hidden md:block" />

        {/* Timeline Entries */}
        <div className="space-y-16 relative">
          {EXPERIENCE_ITEMS.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start"
              >
                {/* Connector point on vertical line */}
                <div
                  className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 mt-4 z-10 hidden md:block border-2 border-background ${
                    item.isCurrent
                      ? "bg-secondary shadow-[0_0_12px_rgba(76,215,246,0.8)]"
                      : "bg-outline-variant"
                  }`}
                />

                {/* Date & company label block (aligned right for first block, left for second) */}
                <div
                  className={`pl-12 md:pl-0 pt-1 flex flex-col gap-1 md:gap-2 ${
                    isEven ? "md:text-right md:pr-12" : "md:order-2 md:pl-12 md:text-left"
                  }`}
                >
                  <div className="flex items-center gap-2 md:justify-end md:even:justify-end md:odd:justify-start">
                    <span
                      className={`font-mono text-[11px] font-semibold px-3 py-1 rounded-full border ${
                        item.isCurrent
                          ? "text-secondary bg-secondary/10 border-secondary/20"
                          : "text-on-surface-variant bg-surface-container-low border-outline-variant/30"
                      }`}
                    >
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="font-sans text-2xl font-bold text-primary">
                    {item.company}
                  </h3>
                  <p className="font-sans text-base font-semibold text-on-surface-variant">
                    {item.role}
                  </p>
                </div>

                {/* Job card containing accomplishments */}
                <div
                  className={`pl-12 md:pl-0 ${
                    isEven ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <div className="glass-card p-6 md:p-8 rounded-2xl border border-outline-variant/30 space-y-6">
                    {/* List of achievements */}
                    <ul className="space-y-4 list-none">
                      {item.achievements.map((achievement, actIdx) => (
                        <li key={actIdx} className="flex gap-4 items-start">
                          <span className="flex-shrink-0 mt-1">
                            <JobIcon name={achievement.icon} />
                          </span>
                          <p className="font-sans text-sm md:text-[15px] text-on-surface leading-relaxed">
                            {achievement.text}
                          </p>
                        </li>
                      ))}
                    </ul>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-outline-variant/20">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-[11px] font-medium bg-surface-variant/30 border border-outline-variant/20 text-on-surface-variant px-3 py-1 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Core Competencies bento grid */}
      <section className="space-y-12">
        <h2 className="font-sans text-2xl font-extrabold text-on-surface text-center">
          Core Competencies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMPETENCIES.map((comp) => (
            <motion.div
              key={comp.id}
              variants={itemVariants}
              className="glass-card p-8 rounded-2xl flex flex-col items-center text-center space-y-4 border border-outline-variant/30"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                <CompetencyIcon name={comp.icon} />
              </div>
              <h3 className="font-sans text-xl font-bold text-on-surface">
                {comp.title}
              </h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {comp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
