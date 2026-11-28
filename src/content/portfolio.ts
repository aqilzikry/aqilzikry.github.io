export type Experience = {
  /** Key into `drawings` in ./drawings.ts */
  slug: string;
  company: string;
  role: string;
  period: string;
  location: string;
  status?: string;
  keyResult: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** What this role taught me to own. Shown as the revision's focus. */
  focus: string;
  /** The system drawn for this revision. */
  system: string;
  /** One-line description of the outlined scope on the drawing. */
  scopeSummary: string;
};

export type ProjectDiagram = {
  /** Three steps drawn left to right: [label, detail]. */
  nodes: [string, string][];
  /** Draw a return arrow from the last step back to the first. */
  loop?: boolean;
  foot: { label: string; text: string };
};

export type Project = {
  name: string;
  type: string;
  summary: string;
  impact: string;
  stack: string[];
  diagram: ProjectDiagram;
  links?: {
    label: string;
    href: string;
  }[];
};

export type BomPart = {
  part: string;
  layer: string;
  /** Experience slugs where this part was used. */
  usedAt: string[];
};

export const profile = {
  name: "Aqilzikry Arman",
  role: "Senior software engineer",
  roleFocus: "AI-augmented systems design",
  location: "Cyberjaya, Selangor",
  country: "Malaysia",
  email: "aqilzikry97@gmail.com",
  github: "https://github.com/aqilzikry",
  linkedin: "https://www.linkedin.com/in/aqilzikry-arman",
  resume: "/resume.pdf",
  // Optional: drop a square photo in /public (e.g. /profile.jpg) and set its path here.
  photo: "" as string,
  startedYear: 2021,
  status: "Open to architecture & lead roles",
  deepestIn: ".NET, C#, SQL Server",
  currently: "Architecting internal platforms for supervisors, workforce planning, and access control at RBC, delivered with agentic AI workflows.",
  headline: "I design and ship reliable enterprise systems, orchestrating AI coding agents to move from idea to production faster, without trading off quality.",
  summary:
    "Senior software engineer focused on system design and architecture for enterprise platforms, using AI agents to accelerate delivery across .NET, SQL Server, and full-stack web development. Experience spans banking dashboards, payroll platforms, government portals, DevOps workflows, and machine-learning enabled products.",
  about: [
    "I'm a full-stack engineer whose focus has shifted from writing every line by hand to designing the system around it. My work spans the whole stack, from APIs and databases to the interfaces people use every day: payroll engines, banking dashboards, government portals, and internal tools.",
    "Today I treat AI coding agents as part of the team. I set the architecture, define the contracts and constraints, and delegate implementation, test generation, and refactoring to agents, then review the output with the same rigor I'd apply to any pull request. The result is more time on the decisions that matter (data models, service boundaries, security, and performance) and faster, higher-quality delivery.",
    "Before that shift, I spent years in the details: tuning SQL Server queries, building CI/CD pipelines on Azure and AWS, and shipping production code across five teams. That hands-on depth is what lets me steer agents well and catch what they miss. Now a senior engineer, I'm growing toward architecture and technical leadership.",
  ],
  domains: ["Banking", "Payroll", "Government", "Education"],
  signals: [
    "AI agent-driven development workflows",
    "Payroll processing cut from hours to minutes",
    "15+ minute SQL queries tuned to sub-second response",
    "Banking and government systems experience",
  ],
  nextRole:
    "I'm a senior engineer growing toward architecture and technical leadership. If you're hiring for that kind of role, or have a system that needs designing, I'd like to hear about it.",
};

/** Most recent first. The experience section reads it oldest first, as revisions 1 to N. */
export const experience: Experience[] = [
  {
    slug: "rbc",
    company: "RBC",
    role: "Senior Software Engineer",
    period: "Nov 2025 - Present",
    location: "Putrajaya, Malaysia",
    status: "Current",
    keyResult: "Supervisory dashboard unifying absence platforms and Workday, delivered with an AI-augmented workflow",
    summary:
      "Designing and delivering internal enterprise web applications for employees across the banking organization, pairing hands-on architecture with agentic AI development.",
    highlights: [
      "Architect and maintain a supervisory dashboard integrating absence management platforms and Workday to track tasks, training, and leave.",
      "Contribute to the design of a capital management system for workforce deployment and cost tracking.",
      "Build an access control dashboard for user permissions across internal systems.",
      "Lead with system design, defining service boundaries, data models, and integration contracts, while delegating implementation, test generation, and refactoring to AI coding agents.",
      "Use AI agents to raise delivery velocity and code quality through broader test coverage, faster reviews, and quicker turnaround on features and fixes, with every change reviewed against architectural and security standards.",
    ],
    stack: [".NET", "SQL Server", "System design", "AI coding agents", "Enterprise dashboards", "Access control"],
    focus: "Architecture",
    system: "Internal workforce platforms",
    scopeSummary: "Boundaries, data models, contracts",
  },
  {
    slug: "activpayroll",
    company: "activpayroll",
    role: "Software Engineer",
    period: "May 2024 - Nov 2025",
    keyResult: "Month-end SQL queries cut from 15+ minutes to under a second",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Built payroll APIs, optimized database-heavy workflows, and improved delivery through Azure DevOps.",
    highlights: [
      "Developed RESTful APIs using .NET and Entity Framework, cutting payroll processing from hours to minutes.",
      "Optimized MSSQL workloads from 15+ minute query responses to sub-second results during month-end peaks.",
      "Designed stored procedures for client-specific reporting and real-time financial insights.",
      "Used Azure DevOps CI/CD and Agile delivery to reduce production defects and meet delivery deadlines.",
    ],
    stack: ["ASP.NET", "C#", "Angular", "TypeScript", "MSSQL", "Docker", "Azure DevOps"],
    focus: "Performance",
    system: "Payroll platform",
    scopeSummary: "Payroll APIs, database and pipeline",
  },
  {
    slug: "fpt",
    company: "FPT Software Malaysia",
    role: "Software Developer",
    period: "Aug 2023 - May 2024",
    keyResult: "Auth0 and custom JWT authentication across production APIs",
    location: "Kuala Lumpur, Malaysia",
    summary:
      "Delivered APIs, database integrations, and secure front-end connections for production systems.",
    highlights: [
      "Developed REST APIs with ASP.NET Core, Entity Framework, Node.js, and Sequelize.",
      "Maintained MSSQL and MongoDB databases for data integrity, security, and production performance.",
      "Integrated API endpoints with Angular and React front ends for more responsive user interfaces.",
      "Implemented Auth0 and custom JWT authentication to strengthen API security.",
    ],
    stack: ["ASP.NET Core", "Node.js", "React", "Angular", "MSSQL", "MongoDB", "Auth0"],
    focus: "Security & integration",
    system: "Production APIs for client apps",
    scopeSummary: "Auth, APIs and data stores",
  },
  {
    slug: "wph",
    company: "WPH Digital Ltd",
    role: "Full Stack Developer",
    period: "May 2022 - Aug 2023",
    keyResult: "Set up the DevOps workflow for the internal team's government projects",
    location: "Cyberjaya / Singapore HQ",
    summary:
      "Developed and maintained production systems for government agencies with security and delivery discipline.",
    highlights: [
      "Built and managed C# .NET and JSP websites for government agency workflows.",
      "Administered MSSQL databases with a focus on integrity, security, and performance.",
      "Configured DevOps workflows for the internal team to streamline releases.",
      "Implemented security measures for sensitive data and compliance requirements.",
    ],
    stack: ["C#", ".NET", "Java", "JSP", "Vue", "TypeScript", "MSSQL", "Sass"],
    focus: "Delivery",
    system: "Government agency portals",
    scopeSummary: "Full stack, plus the release workflow",
  },
  {
    slug: "silverlake",
    company: "Silverlake Axis",
    role: "Java Programmer",
    period: "Dec 2021 - Apr 2022",
    keyResult: "Built features for a public-bank platform deployed in Brunei",
    location: "Malaysia",
    summary:
      "Contributed to the full software development life cycle of a public-bank solution in Brunei.",
    highlights: [
      "Built features with Java, Spring Boot, Hibernate, and JSP for a scalable banking platform.",
      "Provided MSSQL support and troubleshooting through development and deployment.",
      "Collaborated with stakeholders on requirements and banking-system architecture.",
    ],
    stack: ["Java", "Spring Boot", "Hibernate", "JSP", "MSSQL", "Jenkins"],
    focus: "Features",
    system: "Public-bank platform",
    scopeSummary: "Feature slices, screen to database",
  },
];

export const projects: Project[] = [
  {
    name: "MyEasyProg",
    type: "Education platform",
    summary:
      "AI-powered Python tutoring system for students and teachers in Malaysian secondary public schools.",
    impact:
      "Built as a grant-backed learning platform with custom content flows, self-managed hosting, and machine-learning integration.",
    stack: ["React", "Mantine UI", "Python", "Flask", "Laravel", "InertiaJS", "GitHub Actions"],
    diagram: {
      nodes: [
        ["Student & teacher UI", "React · Mantine"],
        ["Web app", "Laravel · Inertia"],
        ["Tutor service", "Python · Flask · ML"],
      ],
      foot: { label: "Delivery", text: "GitHub Actions → self-hosted server" },
    },
  },
  {
    name: "SmartAlgebra",
    type: "Learning product",
    summary:
      "Interactive learning experience designed to make algebra practice more approachable and useful.",
    impact:
      "Highlights the product side of development: clear flows, helpful feedback, and purposeful interface design.",
    stack: ["Web app", "Learning UX", "Frontend engineering"],
    diagram: {
      nodes: [
        ["Practice problem", "guided"],
        ["Student attempt", "step by step"],
        ["Feedback", "what to try next"],
      ],
      loop: true,
      foot: { label: "Loop", text: "every attempt gets useful feedback" },
    },
  },
  {
    name: "TNB Switch Gear Monitoring",
    type: "Monitoring dashboard",
    summary:
      "Preventative and corrective maintenance dashboard for TNB switch gears using machine-learning assisted insights.",
    impact:
      "Transforms maintenance planning into a clearer operational view with dashboard-first reporting.",
    stack: ["Python", "FastAPI", "React", "Tremor UI", "GitLab", "Docker"],
    diagram: {
      nodes: [
        ["Maintenance dashboard", "React · Tremor"],
        ["API", "FastAPI"],
        ["Insight model", "Python · ML"],
      ],
      foot: { label: "Delivery", text: "GitLab CI → Docker" },
    },
  },
];

/** Parts list: which roles used each part. Sorted by how long it has been in use. */
export const bom: BomPart[] = [
  { part: "SQL Server", layer: "Data", usedAt: ["silverlake", "wph", "fpt", "activpayroll", "rbc"] },
  { part: ".NET · C#", layer: "Services", usedAt: ["wph", "fpt", "activpayroll", "rbc"] },
  { part: "Java · JSP", layer: "Services", usedAt: ["silverlake", "wph"] },
  { part: "Angular", layer: "Clients", usedAt: ["fpt", "activpayroll"] },
  { part: "TypeScript", layer: "Clients", usedAt: ["wph", "activpayroll"] },
  { part: "React", layer: "Clients", usedAt: ["fpt"] },
  { part: "Vue", layer: "Clients", usedAt: ["wph"] },
  { part: "Node.js", layer: "Services", usedAt: ["fpt"] },
  { part: "Spring Boot · Hibernate", layer: "Services", usedAt: ["silverlake"] },
  { part: "MongoDB", layer: "Data", usedAt: ["fpt"] },
  { part: "Auth0 · JWT", layer: "Edge", usedAt: ["fpt"] },
  { part: "Azure DevOps", layer: "Delivery", usedAt: ["activpayroll"] },
  { part: "Docker", layer: "Delivery", usedAt: ["activpayroll"] },
  { part: "Jenkins", layer: "Delivery", usedAt: ["silverlake"] },
  { part: "System design", layer: "Architecture", usedAt: ["rbc"] },
  { part: "AI coding agents", layer: "Delivery", usedAt: ["rbc"] },
];

export const alsoUsed = [
  "Python Flask",
  "FastAPI",
  "Laravel",
  "Fastify",
  "Next.js",
  "Tailwind CSS",
  "Astro",
  "PostgreSQL",
  "MySQL",
  "GitHub Actions",
  "GitLab CI",
  "AWS",
  "Linux",
  "VPS hosting",
];

export const tools = [
  { id: "color", name: "Color converter" },
  { id: "validator", name: "JSON/XML validator" },
  { id: "jwt", name: "JWT decoder" },
  { id: "base64", name: "Base64 encoder" },
  { id: "url", name: "URL encoder" },
  { id: "timezone", name: "Timezone converter" },
  { id: "budget", name: "Budget calculator" },
  { id: "deadline", name: "Deadline countdown" },
];

/** Experience oldest first, numbered as revisions. */
export const revisions = [...experience].reverse().map((item, index) => ({ ...item, rev: index + 1 }));

export const formatPeriod = (period: string) => period.replace(" - ", " – ");
export const periodStart = (period: string) => period.split(" - ")[0];
