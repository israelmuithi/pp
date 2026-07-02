import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  Briefcase,
  User,
  MessageSquare,
  X,
  Download,
  CheckCircle,
  FileText,
  Loader2
} from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import { TabType } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("theme") as "dark" | "light") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [theme]);

  const handleThemeToggle = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  };

  // Simulated resume download trigger
  const handleDownloadResume = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadSuccess(true);
      // Create a simulated PDF download
      const link = document.createElement("a");
      link.href = "#";
      link.setAttribute("download", "Israel_Muithi_Mutemwa_Resume.pdf");
      // Trigger simple toast confirmation
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 3000);
    }, 1500);
  };

  // Switch tabs using standard mapping
  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Hero setActiveTab={setActiveTab} />;
      case "projects":
        return <Projects />;
      case "experience":
        return <Experience />;
      case "contact":
        return <Contact />;
      default:
        return <Hero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-on-surface flex flex-col subtle-grid selection:bg-secondary/30 selection:text-secondary">
      
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] rounded-full bg-primary/10 bg-glow -z-10 pointer-events-none" />
      <div className="absolute top-[40%] left-0 w-[450px] h-[450px] rounded-full bg-secondary/10 bg-glow -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-tertiary/10 bg-glow -z-10 pointer-events-none" />

      {/* Premium Navbar Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onResumeClick={() => setIsResumeOpen(true)}
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 pt-24 pb-32 md:pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            id={`tab-pane-${activeTab}`}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Desktop Footer (hidden on mobile to make room for bottom nav bar) */}
      <footer className="hidden md:block py-8 border-t border-outline-variant/10 bg-surface-container-lowest/50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-mono text-[11px] text-on-surface-variant">
            © {new Date().getFullYear()} Israel Muithi Mutemwa. Engineered with precision.
          </div>
          <div className="flex gap-6">
            <span className="font-mono text-[10px] text-on-surface-variant hover:text-secondary cursor-pointer">
              PROTOCOL v4.0
            </span>
            <span className="font-mono text-[10px] text-on-surface-variant hover:text-secondary cursor-pointer">
              SECURE CONNECT
            </span>
          </div>
        </div>
      </footer>

      {/* Custom Mobile Bottom Navigation Bar (Mockup 5 layout) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-t border-outline-variant/20 md:hidden h-16 flex items-center justify-around px-2">
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer transition-colors ${
            activeTab === "home" ? "text-secondary" : "text-on-surface-variant hover:text-primary"
          }`}
          id="mobile-tab-home"
        >
          <Home size={20} />
          <span className="font-sans text-[10px] mt-1 font-semibold">Home</span>
        </button>
        <button
          onClick={() => setActiveTab("projects")}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer transition-colors ${
            activeTab === "projects" ? "text-secondary" : "text-on-surface-variant hover:text-primary"
          }`}
          id="mobile-tab-projects"
        >
          <Briefcase size={20} />
          <span className="font-sans text-[10px] mt-1 font-semibold">Work</span>
        </button>
        <button
          onClick={() => setActiveTab("experience")}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer transition-colors ${
            activeTab === "experience" ? "text-secondary" : "text-on-surface-variant hover:text-primary"
          }`}
          id="mobile-tab-experience"
        >
          <User size={20} />
          <span className="font-sans text-[10px] mt-1 font-semibold">Bio</span>
        </button>
        <button
          onClick={() => setActiveTab("contact")}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer transition-colors ${
            activeTab === "contact" ? "text-secondary" : "text-on-surface-variant hover:text-primary"
          }`}
          id="mobile-tab-contact"
        >
          <MessageSquare size={20} />
          <span className="font-sans text-[10px] mt-1 font-semibold">Inquiry</span>
        </button>
      </nav>

      {/* Gorgeous interactive Resume Dialog Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsResumeOpen(false)}
              className="absolute inset-0 bg-background/85 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card rounded-2xl w-full max-w-2xl border border-outline-variant overflow-hidden shadow-2xl relative z-10 flex flex-col max-h-[85vh] bg-background"
            >
              {/* Modal header */}
              <div className="flex items-center justify-between p-6 border-b border-outline-variant/20 bg-surface-container-high/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary border border-primary/20">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h3 className="font-sans text-lg font-bold text-on-surface">Israel Muithi Mutemwa Resume</h3>
                    <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">
                      Executive Portfolio Summary
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsResumeOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-surface-variant/30 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal content body with custom scrollbar */}
              <div className="p-6 overflow-y-auto space-y-6 flex-1 text-left">
                {/* Header info */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-outline-variant/10">
                  <div>
                    <h4 className="font-sans text-2xl font-black text-on-surface">Israel Muithi Mutemwa</h4>
                    <p className="font-mono text-xs text-secondary">Full-Stack Platform Architect</p>
                  </div>
                  <div className="text-left md:text-right font-mono text-[11px] text-on-surface-variant space-y-0.5">
                    <p>LOCATION: Remote / Global HQ</p>
                    <p>EMAIL: israelmuithi@gmail.com</p>
                    <p>PHONE: 0799815554</p>
                  </div>
                </div>

                {/* Profile summary */}
                <div className="space-y-2">
                  <h5 className="font-mono text-[11px] font-extrabold text-primary uppercase tracking-wider">
                    Executive Profile
                  </h5>
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    Systems-driven full-stack engineer with 10+ years of experience constructing microservice APIs, complex reactive client architectures, and scalable cloud networks. Passionate about performant user interfaces, robust database engines, and secure identity systems.
                  </p>
                </div>

                {/* Key Skills */}
                <div className="space-y-2">
                  <h5 className="font-mono text-[11px] font-extrabold text-primary uppercase tracking-wider">
                    Core Technical Domain
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {["React", "Node.js", "TypeScript", "PostgreSQL", "AWS Cloud", "Rust", "Go", "Docker", "Kubernetes", "gRPC", "D3.js", "Tailwind CSS"].map(s => (
                      <span key={s} className="font-mono text-[10px] bg-surface-container border border-outline-variant/30 text-on-surface px-2.5 py-1 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Selected Career Benchmarks */}
                <div className="space-y-4">
                  <h5 className="font-mono text-[11px] font-extrabold text-primary uppercase tracking-wider">
                    Selected Achievements
                  </h5>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <p className="font-sans font-bold text-sm text-on-surface">Quantum Systems — Senior Staff Engineer</p>
                      <p className="font-sans text-xs text-on-surface-variant">
                        • Formulated modular micro-frontend templates in React saving 40% team delivery times.
                      </p>
                      <p className="font-sans text-xs text-on-surface-variant">
                        • Re-indexed transactional datasets, enabling 150,000 requests/sec with low-latency indices.
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-sans font-bold text-sm text-on-surface">Nexus Solutions — Full-Stack Engineering Lead</p>
                      <p className="font-sans text-xs text-on-surface-variant">
                        • Transitioned legacy relational architectures into serverless pipelines, cutting runtime spend by $12,000 monthly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal footer / CTA */}
              <div className="p-6 border-t border-outline-variant/20 bg-surface-container-high/40 flex flex-col md:flex-row justify-between items-center gap-4">
                <span className="font-mono text-[10px] text-on-surface-variant">
                  SECURE VERIFICATION SHIELD ACTIVE
                </span>
                <button
                  onClick={handleDownloadResume}
                  disabled={isDownloading || downloadSuccess}
                  className={`w-full md:w-auto font-sans font-bold text-sm px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 border border-primary/20 cursor-pointer ${
                    downloadSuccess
                      ? "bg-green-600 text-white"
                      : "gradient-btn text-on-primary-container"
                  }`}
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="animate-spin" size={16} />
                      <span>Generating PDF...</span>
                    </>
                  ) : downloadSuccess ? (
                    <>
                      <CheckCircle size={16} />
                      <span>PDF Downloaded!</span>
                    </>
                  ) : (
                    <>
                      <Download size={16} />
                      <span>Download PDF Resume</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
