import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  GitFork,
  Star,
  Eye,
  BookOpen,
  Terminal,
  Search,
  Sparkles,
  RefreshCw,
  ExternalLink,
  Info
} from "lucide-react";

interface RepoItem {
  name: string;
  description: string;
  stars: number;
  forks: number;
  watchers: number;
  language: string;
  url: string;
}

// Simulated High-Quality Showcase Data (Aligned with portfolio projects)
const ARTISAN_REPOS: RepoItem[] = [
  {
    name: "aether-analytics-engine",
    description: "High-performance data orchestration pipeline processing 1M+ event packets. Zero GC overhead and reactive stream rendering.",
    stars: 1240,
    forks: 382,
    watchers: 145,
    language: "TypeScript",
    url: "#"
  },
  {
    name: "titan-core",
    description: "Low-latency systems-level matching engine simulations. Built in Rust and compiled natively into WASM binaries.",
    stars: 843,
    forks: 129,
    watchers: 58,
    language: "Rust",
    url: "#"
  },
  {
    name: "vellum-mobile",
    description: "Personal finance client featuring hardware biometrics and client-side zero-knowledge sqlite database encryption.",
    stars: 531,
    forks: 74,
    watchers: 32,
    language: "TypeScript",
    url: "#"
  },
  {
    name: "lumina-3d-renderer",
    description: "Immersive WebGL catalog rendering engine for physically based environments and materials inside modern browsers.",
    stars: 412,
    forks: 55,
    watchers: 27,
    language: "JavaScript",
    url: "#"
  }
];

export default function GithubStats() {
  const [activeMode, setActiveMode] = useState<"showcase" | "live">("showcase");
  const [username, setUsername] = useState("octocat");
  const [liveRepos, setLiveRepos] = useState<RepoItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Simulated live fetch for Showcase mode
  const [showcaseLoading, setShowcaseLoading] = useState(false);
  const [showcaseRepos, setShowcaseRepos] = useState<RepoItem[]>(ARTISAN_REPOS);

  const triggerShowcaseSync = () => {
    setShowcaseLoading(true);
    setTimeout(() => {
      // Simulate real-time API jitter updates
      const updated = showcaseRepos.map(repo => ({
        ...repo,
        stars: repo.stars + Math.floor(Math.random() * 3),
        forks: repo.forks + Math.floor(Math.random() * 2),
      }));
      setShowcaseRepos(updated);
      setShowcaseLoading(false);
    }, 1200);
  };

  // Live fetch from Real GitHub API
  const fetchLiveStats = async (userToSearch: string) => {
    if (!userToSearch.trim()) return;
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://api.github.com/users/${userToSearch}/repos?sort=updated&per_page=6`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("GitHub profile target not found.");
        } else if (response.status === 403) {
          throw new Error("GitHub rate limit reached. Switch back to Showcase mode.");
        } else {
          throw new Error("Failed to connect to transmission relays.");
        }
      }
      const data = await response.json();
      
      if (!Array.isArray(data)) {
        throw new Error("Unexpected database protocol format.");
      }

      const formatted: RepoItem[] = data
        .map((repo: any) => ({
          name: repo.name,
          description: repo.description || "No registry metadata provided.",
          stars: repo.stargazers_count || 0,
          forks: repo.forks_count || 0,
          watchers: repo.watchers_count || 0,
          language: repo.language || "Shell",
          url: repo.html_url
        }))
        .sort((a, b) => b.stars - a.stars); // Sort by popularity

      setLiveRepos(formatted);
    } catch (err: any) {
      setError(err.message || "Unknown communication loss.");
    } finally {
      setIsLoading(false);
    }
  };

  // Perform a live search trigger
  const handleLiveSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLiveStats(username);
  };

  // Initial fetch for Live tab
  useEffect(() => {
    if (activeMode === "live" && liveRepos.length === 0) {
      fetchLiveStats("octocat");
    }
  }, [activeMode]);

  const currentRepos = activeMode === "showcase" ? showcaseRepos : liveRepos;
  const isCurrentlyLoading = activeMode === "showcase" ? showcaseLoading : isLoading;

  // Language badge color resolver
  const getLangColor = (lang: string) => {
    switch (lang.toLowerCase()) {
      case "rust": return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "typescript": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "javascript": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "go": return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
      case "python": return "bg-green-500/20 text-green-400 border-green-500/30";
      default: return "bg-[#32353c]/35 text-on-surface-variant border-outline-variant/30";
    }
  };

  return (
    <div className="bg-[#1d2027]/40 border border-outline-variant/20 rounded-2xl p-6 md:p-8 space-y-8">
      {/* Upper header action area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary font-mono text-[10px] font-bold uppercase tracking-wider">
            <Sparkles size={12} />
            Asset Metrics
          </div>
          <h2 className="font-sans text-2xl font-extrabold text-on-surface tracking-tight">
            GitHub Repository Sync
          </h2>
          <p className="font-sans text-sm text-on-surface-variant">
            Explore live parameters, popular contributions, fork distributions, and star metrics.
          </p>
        </div>

        {/* Mode Selector Toggle */}
        <div className="flex bg-[#0b0e15] border border-outline-variant/30 p-1.5 rounded-xl self-stretch md:self-auto justify-between">
          <button
            onClick={() => setActiveMode("showcase")}
            className={`font-sans font-bold text-xs px-5 py-2.5 rounded-lg transition-all focus:outline-none cursor-pointer ${
              activeMode === "showcase"
                ? "bg-secondary text-background shadow-[0_0_12px_rgba(76,215,246,0.25)]"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Showcase Sim
          </button>
          <button
            onClick={() => setActiveMode("live")}
            className={`font-sans font-bold text-xs px-5 py-2.5 rounded-lg transition-all focus:outline-none cursor-pointer ${
              activeMode === "live"
                ? "bg-secondary text-background shadow-[0_0_12px_rgba(76,215,246,0.25)]"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Live GitHub API
          </button>
        </div>
      </div>

      {/* Mode-specific context banner or Search Form */}
      <AnimatePresence mode="wait">
        {activeMode === "showcase" ? (
          <motion.div
            key="showcase-banner"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-[#0b0e15]/50 border border-outline-variant/20"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                <Info size={16} />
              </div>
              <p className="font-sans text-xs text-on-surface-variant max-w-xl">
                Currently displaying simulated repository data connected to my top portfolios. Keep track of continuous simulation cycles with immediate updates.
              </p>
            </div>
            <button
              onClick={triggerShowcaseSync}
              disabled={showcaseLoading}
              className="flex items-center gap-2 bg-surface-container-high border border-outline-variant/30 text-on-surface hover:text-secondary font-mono text-xs px-4 py-2.5 rounded-lg transition-all active:scale-95 cursor-pointer flex-shrink-0"
            >
              <RefreshCw size={12} className={showcaseLoading ? "animate-spin text-secondary" : ""} />
              Sync Simulated Stars
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="live-search"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            onSubmit={handleLiveSearchSubmit}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1 border border-outline-variant/30 focus-within:border-secondary rounded-xl bg-[#0b0e15] overflow-hidden transition-all flex items-center">
              <Search className="text-on-surface-variant ml-4 mr-2 flex-shrink-0" size={18} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter public GitHub handle (e.g. facebook, microsoft)..."
                className="w-full bg-transparent border-none outline-none ring-0 text-on-surface py-3.5 pr-4 font-mono text-sm placeholder:text-outline/40 focus:ring-0"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="gradient-btn text-on-primary-container font-bold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm cursor-pointer transition-all active:scale-95"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="animate-spin" size={16} />
                  <span>Relaying...</span>
                </>
              ) : (
                <>
                  <span>Fetch Live Profiles</span>
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Main Stats Card Grid */}
      <div className="relative">
        <AnimatePresence mode="wait">
          {error && activeMode === "live" ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 text-center bg-[#0b0e15]/40 border border-red-500/20 rounded-xl space-y-2"
            >
              <p className="font-mono text-xs text-red-400 font-bold uppercase tracking-wider">
                Transmission Error
              </p>
              <p className="font-sans text-sm text-on-surface-variant">
                {error}
              </p>
            </motion.div>
          ) : isCurrentlyLoading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-[#0b0e15] border border-outline-variant/20 rounded-xl p-5 h-[160px] animate-pulse flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="h-4 bg-surface-variant/30 rounded w-1/2"></div>
                    <div className="h-3 bg-surface-variant/30 rounded w-5/6"></div>
                    <div className="h-3 bg-surface-variant/30 rounded w-3/4"></div>
                  </div>
                  <div className="flex gap-4">
                    <div className="h-3 bg-surface-variant/30 rounded w-12"></div>
                    <div className="h-3 bg-surface-variant/30 rounded w-12"></div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`${activeMode}-${currentRepos.length}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {currentRepos.map((repo, idx) => (
                <motion.div
                  key={repo.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.012, y: -2 }}
                  className="bg-[#0b0e15] border border-outline-variant/20 rounded-xl p-5 flex flex-col justify-between h-full hover:border-secondary/30 transition-all text-left group"
                >
                  {/* Repo Title & Link */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <Terminal size={14} className="text-secondary" />
                        <h3 className="font-mono text-sm font-bold text-on-surface group-hover:text-primary transition-colors truncate max-w-[200px]">
                          {repo.name}
                        </h3>
                      </div>
                      
                      {repo.url !== "#" ? (
                        <a
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-on-surface-variant hover:text-secondary p-1 rounded hover:bg-surface-container transition-colors"
                        >
                          <ExternalLink size={12} />
                        </a>
                      ) : (
                        <span className="text-[10px] font-mono font-bold text-secondary/40">
                          Showcase
                        </span>
                      )}
                    </div>
                    
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                      {repo.description}
                    </p>
                  </div>

                  {/* Badges and Metrics */}
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-outline-variant/10">
                    <div className="flex items-center gap-4">
                      {/* Stars */}
                      <div className="flex items-center gap-1.5 text-on-surface-variant hover:text-amber-400 transition-colors" title="Stars">
                        <Star size={13} className="text-amber-400" />
                        <span className="font-mono text-xs font-semibold">
                          {repo.stars.toLocaleString()}
                        </span>
                      </div>
                      
                      {/* Forks */}
                      <div className="flex items-center gap-1.5 text-on-surface-variant hover:text-cyan-400 transition-colors" title="Forks">
                        <GitFork size={13} className="text-cyan-400" />
                        <span className="font-mono text-xs font-semibold">
                          {repo.forks.toLocaleString()}
                        </span>
                      </div>

                      {/* Watchers */}
                      <div className="flex items-center gap-1.5 text-on-surface-variant" title="Watchers">
                        <Eye size={13} className="text-[#adc6ff]" />
                        <span className="font-mono text-xs font-semibold">
                          {repo.watchers.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Language Badge */}
                    <span className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-full border ${getLangColor(repo.language)}`}>
                      {repo.language}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
