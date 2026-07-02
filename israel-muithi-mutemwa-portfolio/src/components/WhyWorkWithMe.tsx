import { motion } from "motion/react";
import { 
  FileCode2, 
  MonitorSmartphone, 
  Compass, 
  CalendarCheck, 
  MessageSquareDiff,
  Award
} from "lucide-react";

export default function WhyWorkWithMe() {
  const points = [
    {
      icon: FileCode2,
      title: "Clean, Standard-Compliant Code",
      desc: "Every line is written following the strict practices of standard syntax, modular typing, and rich self-documenting syntax. This guarantees long-term scalability and painless developer onboarding.",
      highlight: "ESLint Validated & Clean Types"
    },
    {
      icon: MonitorSmartphone,
      title: "Perfect Responsive Design",
      desc: "Using mobile-first styling principles with Tailwind CSS, I ensure that interfaces are exceptionally fluid, high contrast, and adaptive on screens from miniature smartphone displays to ultra-wide desktop monitors.",
      highlight: "Responsive Layout Frameworks"
    },
    {
      icon: Compass,
      title: "Advanced Problem-Solving",
      desc: "I specialize in identifying the root causes of system bottleneck failures. I deconstruct abstract customer requirements into clean algorithms and efficient execution routines.",
      highlight: "Algorithmic & Structural Thinking"
    },
    {
      icon: CalendarCheck,
      title: "On-Time Milestones",
      desc: "Using structured milestone planning, agile sprint patterns, and automated CI/CD checks, I deliver software on schedule. You will never experience delayed production releases.",
      highlight: "Reliable Scheduled Delivery"
    },
    {
      icon: MessageSquareDiff,
      title: "Transparent & Active Communication",
      desc: "No developer jargon. I communicate clearly, share regular visual updates, listen carefully to your constraints, and write detailed documentation and clean Git history.",
      highlight: "Direct Collaborative Partnership"
    }
  ];

  return (
    <section id="why-work-section" className="py-16 border-t border-outline-variant/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
        {/* Left Info Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffb786]/5 border border-[#ffb786]/20 w-fit">
            <Award size={12} className="text-tertiary animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-tertiary uppercase tracking-wider">
              The Professional Advantage
            </span>
          </div>

          <h2 className="font-sans text-3xl md:text-4xl font-black text-on-surface tracking-tight leading-tight">
            Why Work <br />With Me?
          </h2>

          <p className="font-sans text-base text-on-surface-variant leading-relaxed">
            Hiring a developer is more than just outsourcing code. It is about bringing on a reliable technical partner 
            committed to standard compliance, clear communication, and business goals.
          </p>

          <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
            I prioritize quality at every stage of the lifecycle. By combining strict architectural patterns with high 
            visual craft, I ensure that your investment in custom software yields lasting results.
          </p>

          <div className="p-5 bg-surface-container rounded-xl border border-outline-variant/20">
            <p className="font-sans text-xs italic text-on-surface-variant leading-relaxed">
              &quot;My absolute objective is standard-compliant excellence: building pristine layouts, ensuring maximum performance, and protecting client data with robust database layers.&quot;
            </p>
            <p className="font-mono text-[10px] text-primary font-bold uppercase tracking-wider mt-3">
              — Israel Muithi, Engineer
            </p>
          </div>
        </div>

        {/* Right Feature List Column */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="bg-surface-container-lowest border border-outline-variant/20 hover:border-[#ffb786]/30 p-6 rounded-xl space-y-3 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-[#ffb786]/10 flex items-center justify-center text-tertiary">
                  <Icon size={20} />
                </div>
                <h3 className="font-sans text-base font-extrabold text-on-surface">
                  {pt.title}
                </h3>
                <p className="font-sans text-[13px] text-on-surface-variant leading-relaxed">
                  {pt.desc}
                </p>
                <div className="pt-2">
                  <span className="font-mono text-[10px] text-secondary bg-secondary/5 px-2 py-0.5 rounded border border-secondary/10">
                    {pt.highlight}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
