import type { ReactNode } from "react";
import {
  Blocks,
  Boxes,
  Braces,
  Database,
  Flame,
  KeyRound,
  Layers,
  ListFilter,
  MapPin,
  Network,
  Repeat,
  Split,
  Warehouse,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  siBlazor,
  siBootstrap,
  siCodeigniter,
  siCss,
  siCypress,
  siDjango,
  siDocker,
  siDotnet,
  siElasticsearch,
  siFastapi,
  siFigma,
  siGit,
  siGithub,
  siGithubactions,
  siGitlab,
  siGrafana,
  siHtml5,
  siJavascript,
  siJenkins,
  siJson,
  siJsonwebtokens,
  siKeycloak,
  siLaravel,
  siLinux,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPandas,
  siPhp,
  siPlotly,
  siPostgresql,
  siPostman,
  siPrometheus,
  siPython,
  siRabbitmq,
  siReact,
  siRedis,
  siSonarqubeserver,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siQgis,
  type SimpleIcon,
} from "simple-icons";

/**
 * Logo tiap tech stack, dicocokkan dengan nama chip di src/data/competencies.ts.
 * Semua ikon digambar dengan `currentColor` dan diwarnai sesuai warna brand (`hex`).
 *
 * Nama chip yang tidak ada di sini tetap tampil, hanya tanpa ikon.
 */
type TechIcon =
  | { kind: "brand"; icon: SimpleIcon }
  | { kind: "custom"; hex: string; svg: ReactNode }
  | { kind: "concept"; icon: LucideIcon };

// Logo yang tidak tersedia di simple-icons, digambar sederhana (satu warna).
const custom = {
  csharp: {
    hex: "#512BD4",
    svg: (
      <>
        <path d="M12 1.5 21.5 7v10L12 22.5 2.5 17V7L12 1.5Z" />
        <text
          x="12"
          y="15.6"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="9.5"
          fontWeight="700"
          fill="#fff"
        >
          C#
        </text>
      </>
    ),
  },
  sqlserver: {
    hex: "#CC2927",
    svg: (
      <path d="M5 2.5c4.3 1.7 9.8.9 14-.9-1.7 3.4-5.8 5.8-9.9 6.6 5 0 9.9-.8 13.4.9-5 1.7-10.8 2.5-15.9 2.5 4.2.8 8.4 2.5 10.9 5-4.2-.8-9.2-1.7-13.4-.8 2.5 1.7 5 4.2 5.9 7.5-3.4-3.4-7.6-5-10.9-5.9 1.7-1.7 3.4-3.4 4.2-5C2.5 11.6 1.7 10 .8 8.3c2.5 0 4.2 0 5.9-.9C5.9 5.8 5 4.1 5 2.5Z" />
    ),
  },
  powerbi: {
    hex: "#F2C811",
    svg: (
      <>
        <rect x="3" y="12" width="4.5" height="9.5" rx="1.2" />
        <rect x="9.75" y="7.5" width="4.5" height="14" rx="1.2" />
        <rect x="16.5" y="2.5" width="4.5" height="19" rx="1.2" />
      </>
    ),
  },
  aws: {
    hex: "#FF9900",
    svg: (
      <>
        <text
          x="12"
          y="12.5"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="10.5"
          fontWeight="700"
          letterSpacing="-0.4"
        >
          aws
        </text>
        <path d="M3 15.6c5.2 3.2 12.8 3.4 18 .3" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" />
        <path d="M18.8 14.7l2.6.8-.8 2.5" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  azuredevops: {
    hex: "#0078D7",
    svg: (
      <path d="M22.5 5.6v12.2l-5 4.1-7.8-2.8v2.8L5.3 16.2l12.8 1V6.3L22.5 5.6ZM18.2 6.2 11 1.7v2.9L4.4 6.6 2.5 9v5.5l2.8 1.3V8.6l12.9-2.4Z" />
    ),
  },
} satisfies Record<string, { hex: string; svg: ReactNode }>;

const registry: Record<string, TechIcon> = {
  // Backend
  "C#": { kind: "custom", ...custom.csharp },
  ".NET": { kind: "brand", icon: siDotnet },
  "ASP.NET Core": { kind: "brand", icon: siDotnet },
  Blazor: { kind: "brand", icon: siBlazor },
  "EF Core": { kind: "concept", icon: Database },
  LINQ: { kind: "concept", icon: ListFilter },
  PHP: { kind: "brand", icon: siPhp },
  Laravel: { kind: "brand", icon: siLaravel },
  CodeIgniter: { kind: "brand", icon: siCodeigniter },
  Python: { kind: "brand", icon: siPython },
  Django: { kind: "brand", icon: siDjango },
  FastAPI: { kind: "brand", icon: siFastapi },
  "Node.js / Express": { kind: "brand", icon: siNodedotjs },

  // Frontend
  "Next.js": { kind: "brand", icon: siNextdotjs },
  React: { kind: "brand", icon: siReact },
  TypeScript: { kind: "brand", icon: siTypescript },
  JavaScript: { kind: "brand", icon: siJavascript },
  "Tailwind CSS": { kind: "brand", icon: siTailwindcss },
  Bootstrap: { kind: "brand", icon: siBootstrap },
  Vite: { kind: "brand", icon: siVite },
  "HTML & CSS": { kind: "brand", icon: siHtml5 },
  CSS: { kind: "brand", icon: siCss },
  Figma: { kind: "brand", icon: siFigma },

  // Architecture & practices
  "Clean Architecture": { kind: "concept", icon: Layers },
  DDD: { kind: "concept", icon: Boxes },
  "Modular Monolith": { kind: "concept", icon: Blocks },
  Microservices: { kind: "concept", icon: Network },
  CQRS: { kind: "concept", icon: Split },
  MediatR: { kind: "concept", icon: Workflow },
  "Agile / Scrum": { kind: "concept", icon: Repeat },

  // Data & spatial
  "SQL Server": { kind: "custom", ...custom.sqlserver },
  PostgreSQL: { kind: "brand", icon: siPostgresql },
  MySQL: { kind: "brand", icon: siMysql },
  Redis: { kind: "brand", icon: siRedis },
  Elasticsearch: { kind: "brand", icon: siElasticsearch },
  QGIS: { kind: "brand", icon: siQgis },
  Pandas: { kind: "brand", icon: siPandas },
  Plotly: { kind: "brand", icon: siPlotly },
  "Data Warehouse": { kind: "concept", icon: Warehouse },
  "Power BI": { kind: "custom", ...custom.powerbi },

  // Cloud & DevOps
  Docker: { kind: "brand", icon: siDocker },
  "Linux Server": { kind: "brand", icon: siLinux },
  Linux: { kind: "brand", icon: siLinux },
  AWS: { kind: "custom", ...custom.aws },
  "Azure DevOps": { kind: "custom", ...custom.azuredevops },
  Git: { kind: "brand", icon: siGit },
  GitHub: { kind: "brand", icon: siGithub },
  GitLab: { kind: "brand", icon: siGitlab },
  "GitHub Actions": { kind: "brand", icon: siGithubactions },
  Jenkins: { kind: "brand", icon: siJenkins },
  RabbitMQ: { kind: "brand", icon: siRabbitmq },
  Hangfire: { kind: "concept", icon: Flame },
  Grafana: { kind: "brand", icon: siGrafana },
  Prometheus: { kind: "brand", icon: siPrometheus },
  SonarQube: { kind: "brand", icon: siSonarqubeserver },
  Vercel: { kind: "brand", icon: siVercel },

  // Security, integration & testing
  Keycloak: { kind: "brand", icon: siKeycloak },
  JWT: { kind: "brand", icon: siJsonwebtokens },
  "OAuth 2.0": { kind: "concept", icon: KeyRound },
  "REST API": { kind: "concept", icon: Braces },
  JSON: { kind: "brand", icon: siJson },
  GeoJSON: { kind: "concept", icon: MapPin },
  Postman: { kind: "brand", icon: siPostman },
  Cypress: { kind: "brand", icon: siCypress },
  Swagger: { kind: "brand", icon: siSwagger },
};

/**
 * Ikon kecil di kiri nama tech stack, selalu tampil dengan warna brand-nya.
 */
export function TechIcon({ name }: { name: string }) {
  const entry = registry[name];
  if (!entry) return null;

  const base = "size-4 shrink-0 text-[color:var(--brand)]";

  if (entry.kind === "concept") {
    const Icon = entry.icon;
    // Ikon konsep tidak punya warna brand: tampil gelap seperti teks.
    return (
      <Icon
        aria-hidden
        strokeWidth={2.2}
        className={base}
        style={{ "--brand": "var(--ink)" } as React.CSSProperties}
      />
    );
  }

  const hex = entry.kind === "brand" ? `#${entry.icon.hex}` : entry.hex;
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
      className={base}
      style={{ "--brand": hex } as React.CSSProperties}
    >
      {entry.kind === "brand" ? <path d={entry.icon.path} /> : entry.svg}
    </svg>
  );
}
