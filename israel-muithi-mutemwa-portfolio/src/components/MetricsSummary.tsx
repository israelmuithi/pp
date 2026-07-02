import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
  Legend
} from "recharts";
import { PROJECTS } from "../data";
import { BarChart3, Layers, Cpu, Code2, Globe } from "lucide-react";

export default function MetricsSummary() {
  // 1. Process technologies dynamically from PROJECTS tags
  const techData = useMemo(() => {
    const counts: Record<string, number> = {};
    PROJECTS.forEach((project) => {
      project.tags.forEach((tag) => {
        counts[tag] = (counts[tag] || 0) + 1;
      });
    });

    return Object.entries(counts)
      .map(([name, count]) => ({
        name,
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, []);

  // 2. Process high-level category distribution dynamically
  // Each tag is mapped to an architectural layer: Frontend, Backend/Data, Systems/Core
  const layerData = useMemo(() => {
    const layers: Record<string, number> = {
      "Frontend & UI": 0,
      "Backend & Cloud": 0,
      "Systems & WASM": 0,
    };

    PROJECTS.forEach((project) => {
      project.tags.forEach((tag) => {
        const t = tag.toLowerCase();
        if (
          t.includes("react") ||
          t.includes("next.js") ||
          t.includes("tailwind") ||
          t.includes("d3") ||
          t.includes("three.js")
        ) {
          layers["Frontend & UI"] += 1;
        } else if (
          t.includes("supabase") ||
          t.includes("prisma") ||
          t.includes("postgresql")
        ) {
          layers["Backend & Cloud"] += 1;
        } else if (
          t.includes("rust") ||
          t.includes("wasm") ||
          t.includes("typescript")
        ) {
          layers["Systems & WASM"] += 1;
        } else {
          // fallback to Frontend
          layers["Frontend & UI"] += 1;
        }
      });
    });

    return Object.entries(layers)
      .map(([name, value]) => ({
        name,
        value,
      }))
      .filter((item) => item.value > 0);
  }, []);

  // Summary indicators
  const totalProjects = PROJECTS.length;
  const uniqueTechs = techData.length;
  const primaryStack = techData[0]?.name || "N/A";

  // Palette colors corresponding to our CSS custom variables
  const isLight = typeof document !== "undefined" && document.documentElement.classList.contains("light");

  const COLORS = {
    primary: isLight ? "#1946c5" : "#adc6ff",    // High-contrast deep blue vs pastel blue
    secondary: isLight ? "#006677" : "#4cd7f6",  // Deep teal vs electric cyan
    tertiary: isLight ? "#b05100" : "#ffb786",   // Deep orange vs glowing orange
    accent: isLight ? "#006677" : "#03b5d3",
    bgLowest: isLight ? "#ffffff" : "#0b0e15",
    outline: isLight ? "#ced2dd" : "#424754"
  };

  const LAYER_COLORS = [COLORS.secondary, COLORS.primary, COLORS.tertiary];

  // Custom polished tooltip for our charts
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-outline-variant p-3 rounded-xl shadow-xl text-left">
          <p className="font-mono text-[11px] font-bold text-primary uppercase tracking-wider">
            {payload[0].name}
          </p>
          <p className="font-sans text-[15px] font-extrabold text-on-surface mt-1">
            {payload[0].value} {payload[0].value === 1 ? "Occurrence" : "Occurrences"}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 bg-surface-container-low/40 border border-outline-variant/20 rounded-2xl p-6 md:p-8">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-outline-variant/15">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-[10px] font-bold uppercase tracking-wider">
            <BarChart3 size={12} />
            Telemetry Insight
          </div>
          <h2 className="font-sans text-2xl font-extrabold text-on-surface tracking-tight">
            Architectural Metrics & Distribution
          </h2>
          <p className="font-sans text-sm text-on-surface-variant">
            A real-time analysis of technology frequency and system layers across my development portfolio.
          </p>
        </div>
      </div>

      {/* Numerical Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total projects card */}
        <div className="bg-surface-container-lowest border border-outline-variant/20 p-5 rounded-xl flex items-center gap-4 transition-all hover:border-secondary/30">
          <div className="w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
            <Layers size={20} />
          </div>
          <div>
            <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
              Indexed Assets
            </p>
            <p className="font-sans text-2xl font-black text-on-surface">
              {totalProjects} <span className="text-xs font-normal text-on-surface-variant">Projects</span>
            </p>
          </div>
        </div>

        {/* Unique tech stack card */}
        <div className="bg-surface-container-lowest border border-outline-variant/20 p-5 rounded-xl flex items-center gap-4 transition-all hover:border-primary/30">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <Code2 size={20} />
          </div>
          <div>
            <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
              Total Techs
            </p>
            <p className="font-sans text-2xl font-black text-on-surface">
              {uniqueTechs} <span className="text-xs font-normal text-on-surface-variant">Libraries</span>
            </p>
          </div>
        </div>

        {/* Lead stack card */}
        <div className="bg-surface-container-lowest border border-outline-variant/20 p-5 rounded-xl flex items-center gap-4 transition-all hover:border-tertiary/30">
          <div className="w-10 h-10 rounded-lg bg-tertiary/10 border border-tertiary/20 flex items-center justify-center text-tertiary">
            <Cpu size={20} />
          </div>
          <div>
            <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest font-semibold">
              Primary Driver
            </p>
            <p className="font-sans text-xl font-black text-on-surface truncate max-w-[150px]">
              {primaryStack}
            </p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Technology Frequency Horizontal Bar Chart */}
        <div className="lg:col-span-7 bg-surface-container-low/60 border border-outline-variant/20 p-5 rounded-xl flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-sans text-base font-bold text-on-surface flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              Frequency by Technology
            </h3>
            <p className="font-sans text-xs text-on-surface-variant mt-0.5">
              Occurrence counts of modern developer frameworks across existing projects.
            </p>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={techData}
                layout="vertical"
                margin={{ top: 10, right: 15, left: 15, bottom: 5 }}
              >
                <XAxis
                  type="number"
                  stroke={isLight ? "#5c606b" : "#8c909f"}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke={isLight ? "#5c606b" : "#8c909f"}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={90}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255, 255, 255, 0.03)" }} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={12}>
                  {techData.map((entry, index) => {
                    // Alternate colors beautifully
                    const color = index % 2 === 0 ? COLORS.secondary : COLORS.primary;
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Side: Architectural Layer Distribution Pie Chart */}
        <div className="lg:col-span-5 bg-surface-container-low/60 border border-outline-variant/20 p-5 rounded-xl flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="font-sans text-base font-bold text-on-surface flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              System Architecture Layers
            </h3>
            <p className="font-sans text-xs text-on-surface-variant mt-0.5">
              Distribution of library dependencies categorized by logical layer.
            </p>
          </div>

          <div className="h-[220px] w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={layerData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {layerData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={LAYER_COLORS[index % LAYER_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Centered overall count display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-2">
              <span className="font-sans text-2xl font-black text-on-surface">
                {layerData.reduce((acc, curr) => acc + curr.value, 0)}
              </span>
              <span className="font-mono text-[9px] text-on-surface-variant uppercase tracking-widest font-semibold">
                Tech Knots
              </span>
            </div>
          </div>

          {/* Dedicated Custom Legend mapping */}
          <div className="grid grid-cols-3 gap-2 border-t border-outline-variant/15 pt-4">
            {layerData.map((item, index) => (
              <div key={item.name} className="text-center space-y-0.5">
                <div className="flex items-center justify-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: LAYER_COLORS[index % LAYER_COLORS.length] }}
                  />
                  <span className="font-mono text-[10px] text-on-surface font-semibold truncate max-w-[80px]">
                    {item.name.split(" ")[0]}
                  </span>
                </div>
                <p className="font-mono text-[10px] text-on-surface-variant">
                  {item.value} {item.value === 1 ? "tech" : "techs"}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
