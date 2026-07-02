import { motion } from "motion/react";
import { Award, ShieldCheck, ArrowUpRight, GraduationCap } from "lucide-react";

export default function Certifications() {
  const certs = [
    {
      title: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "Issued Dec 2024 • Active",
      badgeColor: "border-orange-500/20 text-orange-500 bg-orange-500/5",
      desc: "Validates in-depth technical expertise in building and deploying secure, high-concurrency cloud applications utilizing AWS serverless microservices and storage nodes.",
      id: "AWS-DEV-88912"
    },
    {
      title: "Meta Front-End Developer Professional Certificate",
      issuer: "Meta (Coursera Verification)",
      date: "Issued Aug 2023 • Lifetime",
      badgeColor: "border-blue-500/20 text-blue-500 bg-blue-500/5",
      desc: "Rigorous certification covering standard React web development, advanced state management, asynchronous data routing, standard responsive grids, and UX design paradigms.",
      id: "META-FED-33421"
    },
    {
      title: "Advanced SQL Optimization & Relational Design",
      issuer: "PostgreSQL Global Development Group",
      date: "Issued Mar 2022 • Lifetime",
      badgeColor: "border-teal-500/20 text-teal-500 bg-teal-500/5",
      desc: "Comprehensive certification verifying expertise in query execution plans, indexes, transaction isolations, and database tuning to remove high-concurrency database bottlenecks.",
      id: "PG-OPT-77123"
    },
    {
      title: "Python & PHP Advanced Application Architectures",
      issuer: "Software Engineers Guild Alliance",
      date: "Issued Jun 2021 • Lifetime",
      badgeColor: "border-purple-500/20 text-purple-500 bg-purple-500/5",
      desc: "Mastery credentials in building production-ready server side microservices, secure RESTful APIs, OOP patterns, routing middlewares, and standard modular libraries.",
      id: "SEGA-ARCH-9901"
    }
  ];

  return (
    <section id="certifications-section" className="py-16 border-t border-outline-variant/10">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/5 border border-secondary/20 w-fit mx-auto">
            <GraduationCap size={12} className="text-secondary animate-pulse" />
            <span className="font-mono text-[10px] font-bold text-secondary uppercase tracking-wider">
              Verified Credentials
            </span>
          </div>
          <h2 className="font-sans text-3xl md:text-4xl font-black text-on-surface tracking-tight">
            Professional Certifications
          </h2>
          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
            These verified certifications represent my commitment to standard compliance, industry best practices, 
            and continuous architectural improvement.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="bg-surface-container-lowest border border-outline-variant/20 hover:border-secondary/35 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex gap-4"
            >
              {/* Badge Icon column */}
              <div className="shrink-0">
                <div className="w-12 h-12 rounded-xl border border-outline-variant/30 flex items-center justify-center bg-surface-container text-primary">
                  <Award size={22} className="text-secondary" />
                </div>
              </div>

              {/* Certificate details column */}
              <div className="space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-[15px] font-extrabold text-on-surface hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <span className="font-mono text-[9px] text-on-surface-variant bg-surface-container border border-outline-variant/20 px-2 py-0.5 rounded">
                      ID: {cert.id}
                    </span>
                  </div>
                  
                  <p className="font-mono text-[11px] text-secondary font-bold uppercase tracking-wider">
                    {cert.issuer}
                  </p>
                  
                  <p className="font-sans text-[13px] text-on-surface-variant/95 leading-relaxed pt-1">
                    {cert.desc}
                  </p>
                </div>

                {/* Date stamp & Verify line */}
                <div className="pt-2 border-t border-outline-variant/10 flex items-center justify-between">
                  <span className="font-sans text-[11px] text-on-surface-variant">
                    {cert.date}
                  </span>
                  
                  <span className="inline-flex items-center gap-1 font-mono text-[9px] text-primary hover:text-secondary cursor-default font-extrabold uppercase tracking-wider">
                    <ShieldCheck size={12} className="text-green-500" />
                    VERIFIED SECURE
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
