import { motion } from "motion/react";
import { 
  Laptop, 
  Layers, 
  Cpu, 
  Database, 
  HeartHandshake, 
  Gauge, 
  ArrowRight,
  Sparkles
} from "lucide-react";
import { TabType } from "../types";

interface ServicesProps {
  setActiveTab: (tab: TabType) => void;
}

export default function Services({ setActiveTab }: ServicesProps) {
  const services = [
    {
      icon: Laptop,
      title: "Custom Website Development",
      desc: "Creating visually spectacular, responsive websites tailored to represent your brand, drive customer engagement, and load instantly on all screen sizes.",
      bullet: "Responsive Layouts & Dynamic Assets",
      color: "text-[#adc6ff] bg-[#adc6ff]/5",
    },
    {
      icon: Layers,
      title: "Web Application Development",
      desc: "Building rich interactive client applications utilizing React, modern state architectures, and stateful real-time data flow for perfect workspace usability.",
      bullet: "React, Custom Hooks & Global State",
      color: "text-[#4cd7f6] bg-[#4cd7f6]/5",
    },
    {
      icon: Cpu,
      title: "Backend API Development",
      desc: "Constructing robust, secure, and low-latency RESTful microservices. Leveraging solid Python and PHP server setups with standard-compliant routers.",
      bullet: "Secure Endpoints, JWT & Middleware",
      color: "text-[#ffb786] bg-[#ffb786]/5",
    },
    {
      icon: Database,
      title: "Database Design",
      desc: "Modeling performant schema hierarchies, transactional structures, and complex indices. Expert indexing in SQL and PostgreSQL to eliminate read/write bottlenecks.",
      bullet: "NoSQL/SQL, Relational Indexes & Queries",
      color: "text-[#03b5d3] bg-[#03b5d3]/5",
    },
    {
      icon: HeartHandshake,
      title: "Website Maintenance",
      desc: "Proactive version monitoring, automated backups, and software updates. Keeping your operational software safe, secure, and accessible 24 hours a day.",
      bullet: "Uptime Audits, Library Patches & Backups",
      color: "text-[#adc6ff] bg-[#adc6ff]/5",
    },
    {
      icon: Gauge,
      title: "Performance Optimization & Bug Fixing",
      desc: "In-depth profiling to track down memory leaks, slow loading times, or platform failures. Elevating Lighthouse scores to 99%+ with optimized code assets.",
      bullet: "Memory Leaks, Code-Splitting & Assets",
      color: "text-[#4cd7f6] bg-[#4cd7f6]/5",
    },
  ];

  return (
    <section id="services-section" className="py-16 border-t border-outline-variant/10">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/20 w-fit mx-auto">
            <Sparkles size={12} className="text-primary animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-primary uppercase tracking-wider">
              Core Services Offered
            </span>
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-black text-on-surface tracking-tight">
            High-Performance Web Solutions
          </h2>
          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
            I offer reliable engineering services designed to translate your operational constraints into 
            scalable, secure, and conversion-optimized software platforms.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="group bg-surface-container-lowest border border-outline-variant/20 hover:border-secondary/35 rounded-xl p-6 shadow-md transition-all duration-300 hover:shadow-lg flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Service Icon */}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center border border-outline-variant/30 ${srv.color} group-hover:scale-105 transition-transform duration-300`}>
                    <Icon size={22} className="text-secondary group-hover:text-primary transition-colors" />
                  </div>

                  {/* Service Details */}
                  <div className="space-y-2">
                    <h3 className="font-sans text-base font-bold text-on-surface group-hover:text-secondary transition-colors">
                      {srv.title}
                    </h3>
                    <p className="font-sans text-[13px] text-on-surface-variant leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>
                </div>

                {/* Bullet & Contact link */}
                <div className="mt-6 pt-4 border-t border-outline-variant/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="font-mono text-[10px] text-primary font-bold uppercase tracking-wider">
                    {srv.bullet}
                  </span>
                  
                  <button
                    onClick={() => setActiveTab("contact")}
                    className="inline-flex items-center gap-1 text-[12px] font-sans font-bold text-secondary group-hover:text-primary transition-colors cursor-pointer hover:underline text-left"
                  >
                    <span>Hire Me</span>
                    <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
