import type { Drawing } from "../lib/drawing";

/**
 * One architecture drawing per role, keyed by experience slug.
 *
 * Every drawing uses the same template: a delivery lane on the left ("L"), then four layers
 * (rows 0-3: clients, edge/identity, services, data) across columns 1-4 (fractions allowed).
 * `scope` lists the nodes I owned; the outline is drawn around them.
 * Nodes with `f: true` are context: part of the system, outside my role.
 */
export const drawings: Record<string, Drawing> = {
  silverlake: {
    nodes: [
      { id: "ui", c: 2, r: 0, l: "Branch & ops UI", s: "JSP", f: true },
      { id: "uif", c: 3, r: 0, l: "Feature screens", s: "JSP" },
      { id: "app", c: 2, r: 2, l: "Banking platform", s: "Spring Boot", f: true },
      { id: "feat", c: 3, r: 2, l: "Feature modules", s: "Java · Hibernate" },
      { id: "db", c: 3, r: 3, t: "db", l: "Core database", s: "MSSQL" },
      { id: "ci", c: "L", r: 2, l: "Jenkins", s: "build", f: true },
    ],
    edges: [
      { a: "ui", b: "app", f: true },
      { a: "uif", b: "feat" },
      { a: "app", b: "db", tx: -6, f: true },
      { a: "feat", b: "db" },
      { a: "ci", b: "app", f: true },
    ],
    scope: ["uif", "feat", "db"],
    callouts: [{ ax: 152, ay: 61.5, lead: 157, tx: 158, ty: 60.2, k: "Deployed for", v: "a public bank, Brunei" }],
  },
  wph: {
    nodes: [
      { id: "portal", c: 2, r: 0, l: "Public portals", s: "Vue · TypeScript" },
      { id: "sites", c: 3, r: 0, l: "Agency sites", s: "JSP · Sass" },
      { id: "sec", c: 2.5, r: 1, t: "lock", l: "Security controls", s: "sensitive data" },
      { id: "net", c: 2, r: 2, l: "Portal backends", s: "C# · .NET" },
      { id: "java", c: 3, r: 2, l: "Site backends", s: "Java" },
      { id: "db", c: 2.5, r: 3, t: "db", l: "Agency databases", s: "MSSQL · admin" },
      { id: "repo", c: "L", r: 0, l: "Repository", s: "git" },
      { id: "build", c: "L", r: 1, l: "Build", s: "pipeline" },
      { id: "deploy", c: "L", r: 2, l: "Release", s: "deploy" },
    ],
    edges: [
      { a: "portal", b: "sec", tx: -6 },
      { a: "sites", b: "sec", tx: 6 },
      { a: "sec", b: "net", sx: -6 },
      { a: "sec", b: "java", sx: 6 },
      { a: "net", b: "db", tx: -6 },
      { a: "java", b: "db", tx: 6 },
      { a: "repo", b: "build" },
      { a: "build", b: "deploy" },
      { a: "deploy", b: "net" },
    ],
    scope: ["portal", "sites", "sec", "net", "java", "db", "repo", "build", "deploy"],
    callouts: [{ ax: 35, ay: 38.5, lead: 40, tx: 41, ty: 37.3, k: "Set up for the team", v: "DevOps workflow" }],
  },
  fpt: {
    nodes: [
      { id: "ng", c: 2, r: 0, l: "Angular app", s: "front end" },
      { id: "react", c: 3, r: 0, l: "React app", s: "front end" },
      { id: "auth", c: 2.5, r: 1, t: "lock", l: "Auth gateway", s: "Auth0 · custom JWT" },
      { id: "netapi", c: 2, r: 2, l: "REST API", s: "ASP.NET Core · EF" },
      { id: "nodeapi", c: 3, r: 2, l: "REST API", s: "Node.js · Sequelize" },
      { id: "mssql", c: 2, r: 3, t: "db", l: "MSSQL", s: "relational" },
      { id: "mongo", c: 3, r: 3, t: "db", l: "MongoDB", s: "documents" },
    ],
    edges: [
      { a: "ng", b: "auth", tx: -6 },
      { a: "react", b: "auth", tx: 6 },
      { a: "auth", b: "netapi", sx: -6 },
      { a: "auth", b: "nodeapi", sx: 6 },
      { a: "netapi", b: "mssql" },
      { a: "nodeapi", b: "mongo" },
    ],
    scope: ["auth", "netapi", "nodeapi", "mssql", "mongo"],
    callouts: [{ ax: 133, ay: 38.5, lead: 158, tx: 159, ty: 37.3, k: "Token auth across", v: "production APIs" }],
  },
  activpayroll: {
    nodes: [
      { id: "payui", c: 2, r: 0, l: "Payroll app", s: "Angular · TS" },
      { id: "reports", c: 3, r: 0, l: "Client reporting", s: "real-time" },
      { id: "payapi", c: 2, r: 2, l: "Payroll APIs", s: "ASP.NET · EF" },
      { id: "paydb", c: 2, r: 3, t: "db", l: "Payroll DB", s: "MSSQL · procs" },
      { id: "ado", c: "L", r: 1, l: "Azure DevOps", s: "CI/CD" },
      { id: "docker", c: "L", r: 2, l: "Containers", s: "Docker" },
    ],
    edges: [
      { a: "payui", b: "payapi" },
      { a: "reports", b: "payapi", tx: 6 },
      { a: "payapi", b: "paydb" },
      { a: "ado", b: "docker" },
      { a: "docker", b: "payapi" },
    ],
    scope: ["payapi", "paydb", "ado", "docker"],
    callouts: [
      { ax: 98, ay: 71.6, tx: 95, ty: 69.9, anchor: "end", k: "Month-end queries", v: "15+ min → under 1 s" },
      { ax: 114, ay: 61.5, lead: 121, tx: 122, ty: 60.3, k: "Payroll runs", v: "hours → minutes" },
    ],
  },
  rbc: {
    nodes: [
      { id: "sup", c: 1, r: 0, l: "Supervisor dashboard", s: "tasks, training, leave" },
      { id: "acc", c: 2, r: 0, l: "Access control", s: "permissions" },
      { id: "cap", c: 3, r: 0, l: "Capital management", s: "workforce · cost" },
      { id: "api", c: 2, r: 2, l: "Platform services", s: ".NET" },
      { id: "integ", c: 3, r: 2, l: "Integration layer", s: "contracts" },
      { id: "workday", c: 4, r: 2, t: "ext", l: "Workday", s: "HR system" },
      { id: "abs", c: 4, r: 3, t: "ext", l: "Absence platforms", s: "leave data" },
      { id: "sql", c: 2, r: 3, t: "db", l: "SQL Server", s: "data models" },
      { id: "agents", c: "L", r: 0, t: "agent", l: "AI coding agents", s: "code · tests" },
      { id: "review", c: "L", r: 1, l: "My review", s: "arch · security" },
      { id: "ci", c: "L", r: 2, l: "CI/CD", s: "ship" },
    ],
    edges: [
      { a: "sup", b: "api", tx: -6 },
      { a: "acc", b: "api" },
      { a: "cap", b: "api", tx: 6 },
      { a: "api", b: "integ" },
      { a: "integ", b: "workday" },
      { a: "integ", b: "abs" },
      { a: "api", b: "sql" },
      { a: "agents", b: "review" },
      { a: "review", b: "ci" },
      { a: "ci", b: "api" },
    ],
    scope: ["sup", "acc", "cap", "api", "integ", "sql", "agents", "review", "ci"],
    callouts: [{ ax: 35, ay: 38.5, lead: 42, tx: 43, ty: 37.3, k: "Every agent change", v: "reviewed against standards" }],
  },
};
