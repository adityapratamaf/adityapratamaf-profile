import type { Localized } from "@/i18n/types";

export type CompetencyIcon = "code" | "monitor" | "layers" | "database" | "cloud" | "shield";

export type Competency = {
  icon: CompetencyIcon;
  title: string;
  description: Localized;
  /**
   * Nama tech stack. Logonya diambil otomatis dari
   * src/components/icons/tech-icons.tsx berdasarkan nama ini
   * (nama baru yang belum terdaftar tetap tampil, hanya tanpa logo).
   * Kartu otomatis menampilkan chip sebanyak 4 baris; sisanya lewat tombol "+N more".
   */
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
    tools: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Blazor",
      "EF Core",
      "LINQ",
      "PHP",
      "Laravel",
      "CodeIgniter",
      "Python",
      "Django",
      "FastAPI",
      "Node.js / Express",
    ],
  },
  {
    icon: "monitor",
    title: "Frontend & Experience",
    description: {
      id: "Membangun antarmuka yang modern, responsif, dan berfokus pada pengalaman pengguna.",
      en: "Building modern, responsive interfaces focused on user experience.",
    },
    tools: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Bootstrap", "Vite", "HTML & CSS", "Figma"],
  },
  {
    icon: "layers",
    title: "Architecture & Practices",
    description: {
      id: "Pola arsitektur dan praktik pengembangan untuk sistem yang skalabel dan mudah dipelihara.",
      en: "Architecture patterns and development practices for scalable, maintainable systems.",
    },
    tools: ["Clean Architecture", "DDD", "Modular Monolith", "Microservices", "CQRS", "MediatR", "Agile / Scrum"],
  },
  {
    icon: "database",
    title: "Data Storage & Spatial",
    description: {
      id: "Pengelolaan data, data spasial, pencarian, dan analitik untuk mendukung pengambilan keputusan.",
      en: "Data management, spatial data, search, and analytics to support decision-making.",
    },
    tools: [
      "SQL Server",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Elasticsearch",
      "QGIS",
      "GeoJSON",
      "Pandas",
      "Plotly",
      "Data Warehouse",
      "Power BI",
    ],
  },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    description: {
      id: "Deployment, otomasi, monitoring, dan pengelolaan infrastruktur yang andal dan efisien.",
      en: "Reliable and efficient deployment, automation, monitoring, and infrastructure management.",
    },
    tools: [
      "Docker",
      "Linux Server",
      "AWS",
      "Azure DevOps",
      "Git",
      "GitHub",
      "GitLab",
      "GitHub Actions",
      "Jenkins",
      "RabbitMQ",
      "Grafana",
      "Hangfire",
      "Prometheus",
      "SonarQube",
      "Vercel",
    ],
  },
  {
    icon: "shield",
    title: "Security, Integration & Testing",
    description: {
      id: "Autentikasi, otorisasi, integrasi API, dan pengujian untuk menjaga kualitas sistem.",
      en: "Authentication, authorization, API integration, and testing to keep systems reliable.",
    },
    tools: ["Keycloak", "JWT", "OAuth 2.0", "REST API", "JSON", "Postman", "Cypress", "Swagger"],
  },
];
