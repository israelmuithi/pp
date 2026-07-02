import { TabType } from "../types";
import { Sun, Moon } from "lucide-react";

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onResumeClick: () => void;
  theme: "dark" | "light";
  onThemeToggle: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  onResumeClick,
  theme,
  onThemeToggle,
}: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-background/70 backdrop-blur-md border-b border-outline-variant/20 h-16 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-full">
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab("home")}
          className="font-sans font-bold text-2xl tracking-tight text-primary hover:opacity-80 transition-all cursor-pointer focus:outline-none"
          id="nav-logo"
        >
          Israel Muithi
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => setActiveTab("projects")}
            className={`font-sans font-medium text-[15px] relative py-1 transition-all cursor-pointer focus:outline-none ${
              activeTab === "projects"
                ? "text-secondary font-semibold"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Projects
            {activeTab === "projects" && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-secondary rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("experience")}
            className={`font-sans font-medium text-[15px] relative py-1 transition-all cursor-pointer focus:outline-none ${
              activeTab === "experience"
                ? "text-secondary font-semibold"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Experience
            {activeTab === "experience" && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-secondary rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("contact")}
            className={`font-sans font-medium text-[15px] relative py-1 transition-all cursor-pointer focus:outline-none ${
              activeTab === "contact"
                ? "text-secondary font-semibold"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Contact
            {activeTab === "contact" && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-secondary rounded-full" />
            )}
          </button>
        </div>

        {/* Theme Switcher & Resume Actions */}
        <div className="flex items-center gap-3">
          {/* Elegant Circular Theme Toggle Button */}
          <button
            onClick={onThemeToggle}
            className="w-10 h-10 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-on-surface hover:text-secondary hover:border-secondary/40 transition-all active:scale-95 cursor-pointer focus:outline-none flex items-center justify-center group"
            title={theme === "dark" ? "Activate high-contrast light mode" : "Activate default dark mode"}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun size={18} className="text-[#ffdcc6] group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon size={18} className="text-secondary group-hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>

          <button
            onClick={onResumeClick}
            className="bg-primary-container text-on-primary-container hover:bg-secondary-container hover:text-on-secondary-container font-sans font-bold text-[14px] px-5 py-2 rounded-lg transition-all active:scale-95 cursor-pointer focus:outline-none border border-primary/20 hover:border-secondary/35"
            id="nav-resume-btn"
          >
            Resume
          </button>
        </div>
      </div>
    </header>
  );
}
