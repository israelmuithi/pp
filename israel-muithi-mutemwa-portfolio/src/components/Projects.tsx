import { motion } from "motion/react";
import { ArrowRight, Terminal, ExternalLink, Database, Shield, Cpu, Cloud, Globe, Github } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import MetricsSummary from "./MetricsSummary";
import GithubStats from "./GithubStats";

export default function Projects() {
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  // Dedicated "Tools of the Trade" definitions
  const TOOLS = [
    { name: "React", icon: Globe },
    { name: "Prisma", icon: Database },
    { name: "OAuth", icon: Shield },
    { name: "GraphQL", icon: Cpu },
    { name: "Vercel", icon: Cloud },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-20 pt-8"
    >
      {/* Portfolio Title Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="font-sans text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary leading-tight">
          Portfolio of Excellence
        </h1>
        <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
          Exploring the intersection of high-performance engineering and intuitive interface
          design. Each project represents a commitment to technical precision and user-centric
          problem solving.
        </p>
      </section>

      {/* Metrics Summary and Telemetry */}
      <motion.div variants={itemVariants}>
        <MetricsSummary />
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {PROJECTS.map((project, idx) => {
          // Project 1 (Aether Analytics) is the large featured item: spans 8 cols on md+
          const isLargeFeatured = idx === 0;
          const gridSpan = isLargeFeatured ? "md:col-span-8" : isLargeFeatured ? "md:col-span-4" : "md:col-span-4";

          return (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className={`${gridSpan} group`}
              whileHover={{
                y: -8,
                scale: 1.015,
                transition: { type: "spring", stiffness: 400, damping: 20 }
              }}
            >
              <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col border border-outline-variant/30 transition-all duration-300 hover:border-secondary/40 hover:shadow-[0_0_25px_rgba(76,215,246,0.18)]">
                {/* Image panel with code mockup feel */}
                <div className="relative overflow-hidden aspect-video border-b border-outline-variant/20 bg-[#07090e]">
                  {/* Mock Window Dots for the top featured project */}
                  {isLargeFeatured && (
                    <div className="absolute top-4 left-4 flex gap-1.5 z-20 bg-[#07090e]/60 px-3 py-1.5 rounded-full backdrop-blur-md border border-outline-variant/20">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]"></div>
                      <span className="font-mono text-[10px] text-on-surface-variant/70 ml-1.5">projects_gallery.ts</span>
                    </div>
                  )}

                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.06]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Info Container */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Tech tag list with subtle interactive hovers */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <motion.span
                          key={tag}
                          whileHover={{ scale: 1.05, y: -1 }}
                          className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/30 text-on-surface-variant hover:text-secondary hover:border-secondary/30 transition-colors cursor-default"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Headline */}
                    <h3 className="font-sans text-2xl font-bold text-primary group-hover:text-secondary transition-colors mb-2">
                      {project.title}
                    </h3>

                    {/* Body */}
                    <p className="font-sans text-[14px] md:text-[15px] text-on-surface-variant leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Actions / Links */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-outline-variant/10">
                    <a
                      href={project.caseStudyUrl}
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-1.5 text-secondary hover:text-primary font-sans font-bold text-[13px] group/link transition-all"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                      <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                    </a>
                    
                    <a
                      href={project.codeUrl}
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-secondary font-sans font-semibold text-[13px] group/link transition-all bg-surface-container/40 hover:bg-surface-container border border-outline-variant/20 px-3 py-1.5 rounded-lg"
                      title="View GitHub Repository"
                    >
                      <Github size={14} />
                      <span>GitHub Repo</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* GitHub Repository Stats */}
      <motion.div variants={itemVariants} className="mt-16">
        <GithubStats />
      </motion.div>

      {/* Tech Stack Callout Section */}
      <motion.section
        variants={itemVariants}
        className="mt-16 pt-12 border-t border-outline-variant/20"
      >
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 bg-surface-container-low/50 border border-outline-variant/20 p-8 rounded-2xl">
          <div className="space-y-1 text-center lg:text-left">
            <h2 className="font-sans text-2xl font-bold text-primary">
              Tools of the Trade
            </h2>
            <p className="font-sans text-sm md:text-base text-on-surface-variant">
              The modern stack I use to build robust digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {TOOLS.map((tool) => {
              const IconComponent = tool.icon;
              return (
                <div
                  key={tool.name}
                  className="flex items-center gap-2 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 bg-[#0b0e15] border border-outline-variant/20 px-4 py-2.5 rounded-xl cursor-default"
                >
                  <IconComponent size={18} className="text-secondary" />
                  <span className="font-sans text-sm font-semibold text-on-surface">
                    {tool.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
