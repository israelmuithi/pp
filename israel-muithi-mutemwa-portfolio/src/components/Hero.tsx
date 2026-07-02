import { motion } from "motion/react";
import { ArrowRight, Gauge, MessageSquare, Briefcase } from "lucide-react";
import { TECH_STACK, CODE_SNIPPETS } from "../data";
import { TabType } from "../types";

// Modular section imports
import AboutMe from "./AboutMe";
import Skills from "./Skills";
import Services from "./Services";
import WhyWorkWithMe from "./WhyWorkWithMe";
import Testimonials from "./Testimonials";
import Timeline from "./Timeline";
import Certifications from "./Certifications";

interface HeroProps {
  setActiveTab: (tab: TabType) => void;
}

export default function Hero({ setActiveTab }: HeroProps) {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  // Let's create syntax highlighting manually for the hello_world.ts snippet
  const renderCode = () => {
    return (
      <code className="font-mono text-[13px] md:text-sm text-secondary leading-relaxed block overflow-x-auto whitespace-pre">
        <span className="text-[#adc6ff] font-semibold">interface</span>{" "}
        <span className="text-[#4cd7f6]">Developer</span> {"{"}
        {"\n"}  name: <span className="text-[#ffb786]">string</span>;
        {"\n"}  role: <span className="text-[#ffb786]">string</span>;
        {"\n"}  passion: <span className="text-[#ffb786]">string[]</span>;
        {"\n"}{"}"}
        {"\n\n"}
        <span className="text-[#adc6ff] font-semibold">const</span> artisan:{" "}
        <span className="text-[#4cd7f6]">Developer</span> = {"{"}
        {"\n"}  name:{" "}
        <span className="text-[#ffb786]">
          &quot;Israel Muithi&quot;
        </span>
        ,{"\n"}  role:{" "}
        <span className="text-[#ffb786]">
          &quot;Full Stack&quot;
        </span>
        ,{"\n"}  passion: [
        <span className="text-[#ffb786]">
          &quot;Scale&quot;
        </span>
        ,{" "}
        <span className="text-[#ffb786]">
          &quot;UI&quot;
        </span>
        ]
        {"\n"}{"}"};{"\n\n"}
        <span className="text-[#adc6ff] font-semibold">function</span>{" "}
        <span className="text-[#4cd7f6]">initSystem</span>() {"{"}
        {"\n"}  console.log(
        <span className="text-[#ffb786]">
          &quot;Hello, World!&quot;
        </span>
        );{"\n"}  <span className="text-outline-variant">// Ready to build...</span>
        {"\n"}{"}"}
        {"\n\n"}
        initSystem();
      </code>
    );
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-24 pt-8"
    >
      {/* Hero grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-12rem)]">
        {/* Left column - Content */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/30 w-fit">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_#4cd7f6]"></span>
            <span className="font-mono text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
              Available for new projects & roles
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-[1.1] text-left">
            Building <span className="text-primary font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Scalable</span> <br />
            Digital Architecture
          </h1>

          {/* Description / Value Proposition */}
          <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed max-w-xl text-left">
            Hi, I&apos;m <strong>Israel Muithi</strong>. I am a software engineer dedicated to 
            transforming client requirements into secure, high-performance web applications. 
            I bridge the gap between stunning visual design and robust backend precision to help you 
            convert visitors into loyal customers and employers.
          </p>

          {/* Call to Actions - 'Hire Me' and 'View Projects' */}
          <div className="flex flex-wrap gap-4 mt-2 justify-start">
            <button
              onClick={() => setActiveTab("contact")}
              className="gradient-btn text-on-primary font-bold px-8 py-4 rounded-xl flex items-center gap-2 text-[15px] cursor-pointer transition-all active:scale-95 shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/30"
              id="hero-hire-me"
            >
              Hire Me
              <MessageSquare size={18} className="text-on-primary" />
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className="border border-outline-variant text-on-surface hover:bg-surface-container-high font-bold px-8 py-4 rounded-xl transition-all text-[15px] cursor-pointer active:scale-95 flex items-center gap-2"
              id="hero-view-projects"
            >
              View Projects
              <Briefcase size={18} className="text-on-surface-variant" />
            </button>
          </div>
        </motion.div>

        {/* Right column - Dual Frame Visual */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-6 flex flex-col sm:flex-row gap-6 relative"
        >
          {/* Portrait Image with Smooth Edge Frame */}
          <div className="flex-1 min-w-[200px] relative group overflow-hidden rounded-2xl border border-outline-variant/40 bg-surface-container shadow-xl hover:border-secondary/40 transition-all duration-500 hover:scale-[1.02]">
            <div className="h-full min-h-[300px] relative">
              <img
                src="/src/assets/images/israel_real_polished_1782988612021.jpg"
                alt="Israel Muithi"
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
              
              {/* Live status dot */}
              <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/80 backdrop-blur-md border border-outline-variant/30 font-mono text-[9px] font-bold text-on-surface">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                ONLINE
              </span>
            </div>
            {/* Label overlay */}
            <div className="absolute bottom-4 left-4 right-4 p-3 bg-surface/80 backdrop-blur-md rounded-xl border border-outline-variant/20 shadow-lg text-left">
              <p className="font-sans text-[13px] font-extrabold text-on-surface">Israel Muithi</p>
              <p className="font-mono text-[9px] text-secondary font-bold uppercase tracking-wider">Software Architect</p>
            </div>
          </div>

          {/* Code Window */}
          <div className="flex-1 bg-[#0b0e15] rounded-xl border border-outline-variant/40 overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:border-secondary/40 flex flex-col justify-between">
            {/* Terminal Top Window Bar */}
            <div className="bg-surface-container-high px-4 py-3 flex items-center gap-2 border-b border-outline-variant/30">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              <span className="ml-2 font-mono text-[11px] text-on-surface-variant/70 font-semibold">
                hello_world.ts
              </span>
            </div>
            {/* Code container */}
            <div className="p-5 bg-[#07090e] overflow-x-auto flex-1 flex items-center">
              {renderCode()}
            </div>
          </div>

          {/* Floating Performance Accent Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, type: "spring" }}
            className="absolute -bottom-6 -left-6 glass-surface px-5 py-4 rounded-xl border border-primary/30 shadow-xl hidden md:block z-10"
          >
            <div className="flex items-center gap-4">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Gauge className="text-primary" size={24} />
              </div>
              <div className="text-left">
                <div className="font-mono text-[11px] font-bold text-primary tracking-wider uppercase">
                  Performance Score
                </div>
                <div className="font-sans text-2xl font-extrabold text-on-surface">
                  99.8%
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* About Me Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={itemVariants}
      >
        <AboutMe />
      </motion.div>

      {/* Why Work With Me Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={itemVariants}
      >
        <WhyWorkWithMe />
      </motion.div>

      {/* Services Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={itemVariants}
      >
        <Services setActiveTab={setActiveTab} />
      </motion.div>

      {/* Skills Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={itemVariants}
      >
        <Skills />
      </motion.div>

      {/* Testimonials Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={itemVariants}
      >
        <Testimonials />
      </motion.div>

      {/* Learning Journey Timeline Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={itemVariants}
      >
        <Timeline />
      </motion.div>

      {/* Certifications Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        variants={itemVariants}
      >
        <Certifications />
      </motion.div>

      {/* Core Tech Stack Section */}
      <section id="tech-stack-section" className="border-t border-outline-variant/20 pt-16">
        <div className="space-y-12">
          <h2 className="font-mono text-[12px] text-on-surface-variant font-bold tracking-[0.25em] text-center uppercase">
            Additional Enterprise Technologies
          </h2>

          {/* Stagger grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TECH_STACK.map((tech) => (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                className="glowing-edge bg-surface-container rounded-xl p-6 flex flex-col items-center gap-4 group cursor-default text-center border border-outline-variant/20 shadow-lg"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-[#0b0e15] border border-outline-variant/20 group-hover:border-primary/30 p-2.5 transition-all">
                  <img
                    src={tech.imageUrl}
                    alt={tech.imageAlt}
                    className="w-11 h-11 object-contain group-hover:scale-110 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-sans text-[18px] font-bold text-on-surface group-hover:text-primary transition-colors">
                    {tech.name}
                  </h3>
                  <p className="font-mono text-[11px] text-on-surface-variant">
                    {tech.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
