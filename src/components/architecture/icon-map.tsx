import {
  Activity,
  Box,
  ChartColumn,
  ChartNoAxesColumn,
  CodeXml,
  Container,
  Cuboid,
  Database,
  Infinity as InfinityIcon,
  Laptop,
  Layers,
  Link,
  Map as MapIcon,
  Monitor,
  RadioTower,
  Server,
  ShieldCheck,
  Smartphone,
  Store,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType } from "react";
import {
  AwsIcon,
  AzureIcon,
  DockerIcon,
  PostgresIcon,
  SqlServerIcon,
  VercelIcon,
} from "@/components/icons/brand-icons";
import type { LayerId } from "@/data/architecture";

type AnyIcon = LucideIcon | ComponentType<{ size?: number; className?: string }>;

export const diagramIcons: Record<string, AnyIcon> = {
  laptop: Laptop,
  smartphone: Smartphone,
  chart: ChartColumn,
  store: Store,
  box: Box,
  database: Database,
  link: Link,
  shield: ShieldCheck,
  activity: Activity,
  infinity: InfinityIcon,
  container: Container,
  map: MapIcon,
  radio: RadioTower,
  server: Server,
  docker: DockerIcon,
  azure: AzureIcon,
  aws: AwsIcon,
  vercel: VercelIcon,
};

/** Ikon tiap layer: di diagram & di kartu kanan. */
export const layerIcons: Record<LayerId, { diagram: LucideIcon; card: LucideIcon }> = {
  application: { diagram: Layers, card: Monitor },
  service: { diagram: CodeXml, card: CodeXml },
  domain: { diagram: Cuboid, card: Cuboid },
  data: { diagram: Database, card: Database },
};

/** Ikon tile di dalam Data & Analytics Layer. */
export const dataTileIcons: Record<string, AnyIcon> = {
  PostgreSQL: PostgresIcon,
  "SQL Server": SqlServerIcon,
  "Data Warehouse": Warehouse,
  "BI & Analytics": ChartNoAxesColumn,
};
