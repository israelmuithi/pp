import { motion } from "motion/react";
import { Heart, Target, Sparkles, Code2 } from "lucide-react";

export default function AboutMe() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  const highLights = [
    {
      icon: Target,
      title: "Problem Solver First",
      desc: "I don't just write code; I design systems that resolve critical bottleneck operations and deliver concrete commercial outcomes.",
      color: "text-secondary bg-secondary/10 border-secondary/20",
    },
    {
      icon: Heart,
      title: "Craftsmanship & Passion",
      desc: "Dedicated to elegant typography, flawless spacing, fast performance, and maintainable architectures that scale organically.",
      color: "text-primary bg-primary/10 border-primary/20",
    },
    {
      icon: Sparkles,
      title: "Client-Centric Mindset",
      desc: "I bridge complex tech concepts with business targets, ensuring a friction-free development lifecycle and clean documentation.",
      color: "text-tertiary bg-tertiary/10 border-tertiary/20",
    },
  ];

  return (
    <section id="about-section" className="py-16 border-t border-outline-variant/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column - Content */}
        <div className="lg:col-span-6 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/20 w-fit">
            <Code2 size={12} className="text-primary animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-primary uppercase tracking-wider">
              About Israel
            </span>
          </div>
          
          <h2 className="font-sans text-3xl md:text-4xl font-black text-on-surface tracking-tight">
            Engineering Software to Solve <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Real-World Problems
            </span>
          </h2>
          
          <p className="font-sans text-base text-on-surface-variant leading-relaxed">
            I am a results-oriented software engineer driven by a fundamental passion: 
            <strong> transforming complex operational challenges into sleek, high-converting digital realities</strong>. 
            Whether you are an enterprise seeking to build scalable API backends, or an employer looking for a dedicated 
            architect, my focus is always on performance, durability, and standard compliance.
          </p>

          <p className="font-sans text-base text-on-surface-variant leading-relaxed">
            With solid expertise across frontend interfaces and optimized backend systems, I build software that not only 
            performs flawlessly under pressure but is engineered with clean, self-documenting code. I focus on creating 
            immediate business value, ensuring your platform is fast, responsive, and ready for global delivery.
          </p>

          <div className="pt-4 flex items-center gap-6">
            <div>
              <div className="font-sans text-3xl font-extrabold text-primary">50+</div>
              <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Projects Completed</div>
            </div>
            <div className="w-px h-10 bg-outline-variant/30" />
            <div>
              <div className="font-sans text-3xl font-extrabold text-secondary">99%</div>
              <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Client Satisfaction</div>
            </div>
            <div className="w-px h-10 bg-outline-variant/30" />
            <div>
              <div className="font-sans text-3xl font-extrabold text-tertiary">24/7</div>
              <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Reliable Support</div>
            </div>
          </div>
        </div>

        {/* Right column - Highlights Card List */}
        <div className="lg:col-span-6 space-y-4">
          {highLights.map((h, idx) => {
            const Icon = h.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ x: 6, transition: { type: "spring", stiffness: 300 } }}
                className="bg-surface-container-lowest/70 border border-outline-variant/20 p-5 rounded-xl flex gap-4 text-left shadow-md hover:border-secondary/30 transition-all"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${h.color}`}>
                  <Icon size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-sans text-base font-bold text-on-surface">{h.title}</h4>
                  <p className="font-sans text-[13px] text-on-surface-variant leading-relaxed">{h.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
