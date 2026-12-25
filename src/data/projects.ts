import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/types";
import erpCover from "../../public/project/cover/erp_warehouse.png";
import inametaCover from "../../public/project/cover/inameta_oil-pumpjack.png";
import ipmCover from "../../public/project/cover/integrated-planning_storage-tanks.png";
import remoteSensingCover from "../../public/project/cover/remote-sensing_terrain-waves.png";
import spbuCover from "../../public/project/cover/spbu-dashboard_geospatial-pin.png";

export type ProjectIcon = "satellite" | "layers" | "search" | "database" | "warehouse";

export type Project = {
  /** Ikon di kotak biru kiri atas kartu. */
  icon: ProjectIcon;
  /** Gambar cover (PNG transparan) di pojok kanan bawah kartu, dari public/project/cover. */
  cover: StaticImageData;
  /** Label kategori singkat di samping ikon (pengganti nomor urut). */
  category: Localized;
  title: string;
  tech: string[];
  description: Localized;
  /** Kosongkan dulu; nanti bisa diisi URL halaman detail atau link luar. */
  href?: string;
};

export const projects: Project[] = [
  {
    icon: "satellite",
    cover: remoteSensingCover,
    category: { id: "Keselamatan Operasi", en: "Operational Safety" },
    title: "Remote Sensing Platform",
    tech: [".NET", "PostGIS", "SQL Server"],
    description: {
      id: "Platform web untuk pengelolaan dan analisis data remote sensing, termasuk Flammable Gas Detection System.",
      en: "A web platform for remote sensing data management and analysis, including a Flammable Gas Detection System.",
    },
  },
  {
    icon: "layers",
    cover: ipmCover,
    category: { id: "Distribusi BBM", en: "Fuel Distribution" },
    title: "Integrated Planning & Monitoring (IPM)",
    tech: [".NET", "CQRS", "SQL Server"],
    description: {
      id: "Pemantauan distribusi BBM dari impor dan kilang hingga SPBU, termasuk simulasi rute distribusi.",
      en: "Monitoring fuel distribution from imports and refineries to gas stations (SPBU), including distribution route simulation.",
    },
  },
  {
    icon: "search",
    cover: spbuCover,
    category: { id: "Search & GIS", en: "Search & GIS" },
    title: "SPBU Dashboard & Search Engine",
    tech: ["Elasticsearch", ".NET", "Geospatial"],
    description: {
      id: "Sistem pencarian SPBU berbasis Elasticsearch dengan fuzzy search, filter, autocomplete, dan pencarian geospasial.",
      en: "An Elasticsearch-based gas station search system with fuzzy search, filtering, autocomplete, and geospatial.",
    },
  },
  {
    icon: "database",
    cover: inametaCover,
    category: { id: "Data Upstream", en: "Upstream Data" },
    title: "INAMETA & Integrated Data Management (MDT)",
    tech: [".NET", "Elasticsearch", "RabbitMQ"],
    description: {
      id: "Aplikasi pengelolaan dan visualisasi data upstream (Indonesia Metadata Base) yang mencakup data seismik, sumur, dan file proyek digital.",
      en: "Upstream data management and visualization applications (Indonesia Metadata Base) covering seismic, well, and digital project files.",
    },
  },
  {
    icon: "warehouse",
    cover: erpCover,
    category: { id: "ERP & Logistik", en: "ERP & Logistics" },
    title: "ERP & Warehouse Management System",
    tech: ["Laravel", "PostgreSQL", "Linux"],
    description: {
      id: "Sistem terintegrasi untuk operasional pelayaran, gudang, stock opname, dan manajemen inventori.",
      en: "An integrated system supporting shipping, warehouse operations, stock opname, and inventory management.",
    },
  },
];
