import type { Localized } from "@/i18n/types";

export type CompetencyIcon = "code" | "monitor" | "database" | "cloud";

export type Competency = {
  icon: CompetencyIcon;
  title: string;
  description: Localized;
  tools: string[];
};

export const competencies: Competency[] = [
  {
    icon: "code",
    title: "Backend & Application",
    description: {
      id: "Pengembangan aplikasi enterprise yang modular, aman, dan terstruktur.",
      en: "Building enterprise applications that are modular, secure, and well-structured.",
    },
    tools: ["Laravel", ".NET", "CQRS", "MediatR", "Clean Architecture"],
  },
  {
    icon: "monitor",
    title: "Frontend & Experience",
    description: {
      id: "Membangun antarmuka yang modern, responsif, dan berfokus pada pengalaman pengguna.",
      en: "Building modern, responsive interfaces focused on user experience.",
    },
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    icon: "database",
    title: "Data & Analytics",
    description: {
      id: "Pengelolaan data, pipeline, dan analitik untuk mendukung pengambilan keputusan.",
      en: "Data management, pipelines, and analytics to support decision-making.",
    },
    tools: ["PostgreSQL", "SQL Server", "Data Warehouse", "Power BI"],
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    description: {
      id: "Deployment, otomasi, dan pengelolaan infrastruktur yang andal dan efisien.",
      en: "Reliable and efficient deployment, automation, and infrastructure management.",
    },
    tools: ["Docker", "Azure DevOps", "AWS", "Git", "CI/CD", "Vercel"],
  },
];
