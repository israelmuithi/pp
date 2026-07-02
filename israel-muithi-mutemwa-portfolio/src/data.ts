import { TechItem, Project, ExperienceItem, CompetencyItem } from "./types";

export const TECH_STACK: TechItem[] = [
  {
    name: "React",
    category: "Frontend Architecture",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5iUi0OmOc0Q7YrvcqeFhf3mUV6TtRYZzw7V76IEPA3O7IKXXjB-NUbpPHkLTPaQ5nL30bTPcxMOiDAmoNal1aGMhNJIAvt9s2cAX5r3zsrPhGLAcH2HLu3BR_5gV6KC9YnpHt4RZ0PgVQ5hHXPgpedmhX9D6AMUOT3AP_fxYWWZKRTl5HCq2NbpdA3AmbFkUVhJHy4rB2P_KZxYZXNzHBX0S5ttjMm94Qo0nsPgDkCRsv2IMh3zlFOQ",
    imageAlt: "React logo icon in vibrant electric blue glowing with neon aura",
  },
  {
    name: "Node.js",
    category: "Backend Systems",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7vZCcoA_50JuAUuz3KKNteRp7ezY6F6HH1sYhcS2FxhiZkVNiLwRp5pQzVKe67nLh_NTssDmwr9F1SInM5pW1zsBHRNbfhv9N8X5PKRCeWGYtXmohmsK3xF7Zah-DQPMkhEeSa0C4Qh8ceNpruURsIEruwFo7QOwxFXDZFLLdfs3uHHnJq_D468wUJBJsaXOtSME0lpTuQF70WNspffxVH1A30Uigt9IwJfz6dxGVAFlJPHQqkRgE7Q",
    imageAlt: "Node.js logo green emerald hexagonal crystal",
  },
  {
    name: "PostgreSQL",
    category: "Data Persistence",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzpNNa0Wia7yk7eqVlo0PKr_RsGV-AeUQvJXuoQb7u6752V1ch2-XVzr70SoB6bB10k2S6k_sde0p-5zvSpXjrRb45ggtKMH0sbCfW6Gi8v9qBOMNAx1Ee-ECulkeYdXOV0OjA9hllLtvGh1m2b81GTAqXEE0xT-8zMPDI2Kokg1PeVT_D1gNORfwPQY_3a-az0dobJZNv1zjrauukfwcUIInHLtv4skkxCV1G0IJXwWWWRDV0ttfh5g",
    imageAlt: "Metallic blue elephant database management icon",
  },
  {
    name: "AWS",
    category: "Cloud Infrastructure",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMuwtjpeo5EIvKPjQh6Ng169jJhazUm-kcWS8lwEgaZ_7KwJ32UrLz15CqUbBOzTXqrTO69xWzS761JkXj6z7KBAMjfzGcrNkzdPqEyXNciI-1s88SPypCG4TzlK0vbqZ9Bx_O_H8_zY6EvMXMTioWNUY5JemG5AkS4K4iZ0RJ4zpPeRoqL7rb61IdPmXwu2mcggkHO-DoLaSgBucrvSQOf_TDl6IFljEGmKTcIkmFAU68hTXR2lVwOA",
    imageAlt: "Cloud computing icon orange-to-white gradient with golden halo",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "aether",
    title: "Aether Analytics Platform",
    description: "A real-time data orchestration engine processing over 1M events per second. Features a custom-built WebGL visualization layer and a distributed architecture for global latency consistency.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzt1QZs59lPaXG1tWU53Lsu4eeswnqT5c_x0G8Ac9BLyyW27Z7beKbtSSqM9PSq6qGwFko59ForYnoiKtKcGoQ0omXzJ19qKW2TD6Kkh6TaUKCnuUvBzSOS9qQNyTzToUD_VJAqi3oZRF-XFn5mCC_mP1phWeLFWnoLriQe8STe8mv9kXevzb744mIQJV9BZOZe8k2v8ofLJJ_lR9wGsuuQEzEpXZ9SC1jWl-Ykq6Q6ud8M65v0ETKEA",
    tags: ["Next.js 14", "TypeScript", "D3.js", "Tailwind"],
    caseStudyUrl: "#",
    codeUrl: "#",
    category: "featured",
    imageAlt: "High-fidelity user interface screenshot of a sophisticated analytics dashboard in dark mode"
  },
  {
    id: "vellum",
    title: "Vellum Mobile",
    description: "A high-performance personal finance tracker with biometric security and zero-knowledge encryption.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAo4nPOYtupj_TmtzCiFi_tKJaZ9tgO72rvV6zGygYrEjl4J18z4glwupBXqd4WUSFAXGtvDZKsd2nge3D0FWouCNhzaF1BNAkS88aI00SKHLkI96mXiKW692wxtWCQQG68rHycLgEPoDT7E49zeWmatfvY5xcs8AqZEKTnZ0vsUMflU-G4i37K3FVEbsydmTEqU4Al95TkQrPOOgRvTRpfp6ldM--3bwBwAfxpiJB63zWB1IdgQVoV0g",
    tags: ["React Native", "Supabase"],
    caseStudyUrl: "#",
    codeUrl: "#",
    category: "mobile",
    imageAlt: "Minimalist mobile application interface displayed on a futuristic smartphone mockup"
  },
  {
    id: "titan",
    title: "Titan Core Engine",
    description: "A low-latency systems-level processing engine designed for high-frequency trading simulations.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKkCf7IrMHx-Ai55EFajv9n8_GJQeiWfQDm9nXN-_7R7IIcgCI6qmVY5lllAhPBPi51wOv8QW47wVW7KdWWgXk-UnhA3oPyy9UIKjGOkLL65Bhe7TggZl6lQjkx35G72DKT52qCXfq6W1zXkM9V6USdq_rsh43aFUqOXYSWTSlrvhqqhXDRki6nsBH1cJfArGZpwEW7EMaLYh9IIRIFv2jGyAKuFLrWsUjpHph3eyetrsPILhSttgQgQ",
    tags: ["Rust", "WASM"],
    caseStudyUrl: "#",
    codeUrl: "#",
    category: "systems",
    imageAlt: "High-tech terminal interface showing complex lines of code and real-time logs in electric blue"
  },
  {
    id: "lumina",
    title: "Lumina 3D Commerce",
    description: "Immersive 3D shopping experience with real-time lighting and physically-based rendering in the browser.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuABF5KigsI3p4h4hFApKJCMuVMHskS8BupnEIv8DssJdwJTbn4Ln9K-HU_WEasaAnGajKq-mC2T5e8BM8Xfgh2TfgRO-_oIrC1nom0dXn1TMHotYiVv7fjMit-2OzESp8jC_IKV2e0fPe6f_b951F__9_BQVSStPonRBpfGMWb9GHslnxpgiryQkinc3wrC7Jg3ZoLtGxxrQqwOHVLs4olxQa0o4yUtNYSPDtokyKHbBJcdDJXFKWKbDg",
    tags: ["Three.js", "Next.js"],
    caseStudyUrl: "#",
    codeUrl: "#",
    category: "web3d",
    imageAlt: "Artistic 3D e-commerce storefront for luxury goods with fluid transitions and gold accents"
  },
  {
    id: "nexus",
    title: "Nexus Collab",
    description: "Enterprise-grade collaboration suite with real-time syncing and robust version control systems.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhPEuAMLJNjmAf_ZoRZ5vMYsplX01SQy8o1VJEmAVYD61a6oqKDi3wNsS34ztJEkW4dlW5P_zDdmEivqMpGvby2QwXAlQd9WzQejERDDdcA-_ABRt37LKsk9eBezZBeqWCKqSWUhgWjj18oUXCrqA3hlI4W6lnniPQqL462kP_sMzAVtw11sH2MjMgrHzNl-PXXRKGMop5rNhLjIufD2vCgflEKLBiPSLUCsfjIzek7Hp_yTfzuTAkmQ",
    tags: ["Prisma", "PostgreSQL"],
    caseStudyUrl: "#",
    codeUrl: "#",
    category: "collaboration",
    imageAlt: "Stylized digital workspace collaboration tool with floating avatars and live cursor tracking"
  }
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "quantum",
    company: "Quantum Systems",
    role: "Senior Staff Engineer",
    duration: "2022 — Present",
    achievements: [
      {
        icon: "Terminal",
        text: "Architected a micro-frontend architecture using React and Module Federation, reducing deployment lead times by 40%."
      },
      {
        icon: "BarChart3",
        text: "Optimized PostgreSQL query execution plans, scaling the platform to handle 150k concurrent users during peak cycles."
      },
      {
        icon: "Users2",
        text: "Mentored a core team of 12 developers, implementing TDD practices and CI/CD pipelines via GitHub Actions."
      }
    ],
    skills: ["Kubernetes", "Go", "gRPC", "React"],
    isCurrent: true
  },
  {
    id: "nexus-solutions",
    company: "Nexus Solutions",
    role: "Full-Stack Engineering Lead",
    duration: "2019 — 2022",
    achievements: [
      {
        icon: "CloudRain",
        text: "Led migration of legacy monolithic services to AWS Lambda and DynamoDB, saving $12k/month in infrastructure costs."
      },
      {
        icon: "ShieldAlert",
        text: "Implemented OAuth2 and RBAC security layers, achieving SOC2 compliance for the organization."
      }
    ],
    skills: ["React", "Node.js", "PostgreSQL", "AWS"]
  },
  {
    id: "starlight",
    company: "Starlight Labs",
    role: "Senior Web Developer",
    duration: "2016 — 2019",
    achievements: [
      {
        icon: "MonitorPlay",
        text: "Built highly-performant interactive dashboards using D3.js and Vue.js for real-time sensor monitoring."
      },
      {
        icon: "Zap",
        text: "Improved LCP (Largest Contentful Paint) metrics by 60% through aggressive caching and Service Workers."
      }
    ],
    skills: ["Tailwind", "Figma", "GSAP"]
  }
];

export const COMPETENCIES: CompetencyItem[] = [
  {
    id: "architecture",
    icon: "LayoutGrid",
    title: "Architecture",
    description: "Distributed systems, Microservices, Event-driven designs."
  },
  {
    id: "tech-stack",
    icon: "Code2",
    title: "Tech Stack",
    description: "Typescript, Go, Rust, React, GraphQL, K8s."
  },
  {
    id: "leadership",
    icon: "BrainCircuit",
    title: "Leadership",
    description: "Scrum Master, Technical Hiring, Mentorship Programs."
  }
];

export const CODE_SNIPPETS = {
  desktop: `interface Developer {
  name: string;
  role: string;
  passion: string[];
}

const artisan: Developer = {
  name: "Israel Muithi",
  role: "Full Stack",
  passion: ["Scale", "UI"]
};

function initSystem() {
  console.log("Hello, World!");
  // Ready to build...
}

initSystem();`,

  mobile: `interface System {
  scale: 'Infinite';
  reliability: '99.99%';
  stack: string[];
}

const artisan = (ops: System) => {
  // Deploying excellence...
  return ops.stack.map(tech => {
    deploy(tech);
  });
};`
};
