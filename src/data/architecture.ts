import type { Localized } from "@/i18n/types";

export type LayerId = "application" | "service" | "domain" | "data";
export type LayerTone = "blue" | "purple" | "orange" | "solid";

export type Layer = {
  id: LayerId;
  tone: LayerTone;
  title: string;
  /** Chip di dalam diagram. */
  chips: string[];
  /** Deskripsi singkat di kartu sebelah kanan diagram. */
  summary: string;
};

export const architectureHighlights: Localized[] = [
  { id: "Modular & Scalable", en: "Modular & Scalable" },
  { id: "Terintegrasi (API & Data)", en: "Integrated (API & Data)" },
  { id: "Siap untuk Analitik & AI", en: "Ready for Analytics & AI" },
];

export const channels = [
  { icon: "laptop", label: "Web App" },
  { icon: "smartphone", label: "Mobile App" },
  { icon: "chart", label: "Dashboard" },
  { icon: "admin", label: "Admin Portal" },
] as const;

export const layers: Layer[] = [
  {
    id: "application",
    tone: "blue",
    title: "Application Layer",
    chips: ["Web App", "Admin Portal", "Dashboard", "Mobile App"],
    summary: "Web App, Admin Portal, Dashboard, Mobile App",
  },
  {
    id: "service",
    tone: "purple",
    title: "Service & Integration Layer",
    chips: ["REST API", "Message Queue", "External Integration", "ETL / Data Pipeline"],
    summary: "REST API, Message Queue, External Integration, ETL / Data Pipeline",
  },
  {
    id: "domain",
    tone: "orange",
    title: "Domain & Business Layer",
    chips: ["Business Services", "Business Rules", "Workflow & Validation", "Domain Model"],
    summary: "Business Services, Business Rules, Domain Model, Workflow & Validation",
  },
  {
    id: "data",
    tone: "solid",
    title: "Data & Analytics Layer",
    chips: ["Database", "Data Warehouse", "Data Mart", "BI & Analytics"],
    summary: "Database, Data Warehouse, Data Mart, Reporting, BI & Analytics",
  },
];

export const integrations: { icon: string; label: string | Localized }[] = [
  { icon: "box", label: "ERP" },
  { icon: "database", label: "DWH" },
  { icon: "link", label: "API" },
  { icon: "radio", label: { id: "Sensor IoT", en: "IoT Sensor" } },
];

export const capabilities: { icon: string; label: string | Localized }[] = [
  { icon: "shield", label: "Auth (SSO, RBAC)" },
  { icon: "activity", label: "Monitoring" },
  { icon: "infinity", label: "CI/CD" },
  { icon: "map", label: { id: "Geospasial (GIS)", en: "Geospatial (GIS)" } },
];

export const infrastructure = [
  { icon: "docker", label: "Docker" },
  { icon: "azure", label: "Azure" },
  { icon: "aws", label: "AWS" },
  { icon: "vercel", label: "Vercel" },
  { icon: "server", label: "On-Premise" },
] as const;
