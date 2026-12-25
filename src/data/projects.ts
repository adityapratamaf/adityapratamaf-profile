import type { Localized } from "@/i18n/types";

export type Project = {
  title: string;
  tech: string[];
  description: Localized;
  /** Kosongkan dulu; nanti bisa diisi URL halaman detail atau link luar. */
  href?: string;
};

export const projects: Project[] = [
  {
    title: "Remote Sensing Platform",
    tech: [".NET", "PostGIS", "SQL Server"],
    description: {
      id: "Platform web untuk pengelolaan dan analisis data remote sensing, termasuk Flammable Gas Detection System untuk mendukung keselamatan operasional.",
      en: "A web platform for remote sensing data management and analysis, including a Flammable Gas Detection System to support operational safety.",
    },
  },
  {
    title: "Integrated Planning & Monitoring (IPM)",
    tech: [".NET", "CQRS", "SQL Server"],
    description: {
      id: "Aplikasi pemantauan distribusi BBM dari impor dan kilang hingga SPBU, dilengkapi simulasi rute distribusi.",
      en: "An application for monitoring fuel distribution from imports and refineries to gas stations (SPBU), including distribution route simulation.",
    },
  },
  {
    title: "SPBU Dashboard & Search Engine",
    tech: ["Elasticsearch", ".NET", "Geospatial"],
    description: {
      id: "Sistem pencarian SPBU berbasis Elasticsearch dengan fuzzy search, filter, autocomplete, dan pencarian geospasial.",
      en: "An Elasticsearch-based gas station search system featuring fuzzy search, filtering, autocomplete, and geospatial search.",
    },
  },
  {
    title: "INAMETA & Integrated Data Management (MDT)",
    tech: [".NET", "Elasticsearch", "RabbitMQ"],
    description: {
      id: "Aplikasi pengelolaan dan visualisasi data upstream (Indonesia Metadata Base) yang mencakup data seismik, sumur, dan file proyek digital.",
      en: "Upstream data management and visualization applications (Indonesia Metadata Base) covering seismic, well, and digital project files.",
    },
  },
  {
    title: "ERP & Warehouse Management System",
    tech: ["Laravel", "PostgreSQL", "Linux"],
    description: {
      id: "Sistem terintegrasi untuk operasional pelayaran, gudang, stock opname, dan manajemen inventori, termasuk penerimaan, penyimpanan, dan distribusi barang.",
      en: "An integrated system supporting shipping, warehouse operations, stock opname, and inventory management, including goods receiving, storage, and distribution.",
    },
  },
];
