import {
  Box,
  Cog,
  Handshake,
  Shield,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type ReporterUrgency =
  | "laag"
  | "normaal"
  | "hoog"
  | "urgent"
  | "kritiek";

export type MeldingType =
  | "klacht"
  | "incident"
  | "serviceverzoek"
  | "verbeteridee"
  | "risico"
  | "interne_melding";

export type MeldingStatus =
  | "nieuw"
  | "in_behandeling"
  | "wacht_op_klant"
  | "opgelost"
  | "gesloten";

export interface StatusOption {
  value: MeldingStatus;
  label: string;
  dotClass: string;
  badgeClass: string;
}

export interface UrgencyOption {
  value: ReporterUrgency;
  label: string;
  idleClass: string;
  selectedClass: string;
}

export interface DomainOption {
  id: string;
  label: string;
  icon: LucideIcon;
}

export interface TypeOption {
  value: MeldingType;
  label: string;
}

export const TITLE_MAX_LENGTH = 120;

export const URGENCY_OPTIONS: UrgencyOption[] = [
  {
    value: "laag",
    label: "Laag",
    idleClass:
      "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300",
    selectedClass: "border-slate-400 bg-slate-100 text-slate-900 ring-2 ring-slate-300",
  },
  {
    value: "normaal",
    label: "Normaal",
    idleClass:
      "border-slate-200 bg-white text-slate-800 hover:border-slate-300",
    selectedClass:
      "border-[var(--domogo-green)] bg-[var(--domogo-green-soft)] text-black ring-2 ring-[var(--domogo-green)]/40",
  },
  {
    value: "hoog",
    label: "Hoog",
    idleClass:
      "border-amber-200 bg-amber-50 text-amber-900 hover:border-amber-300",
    selectedClass:
      "border-amber-500 bg-amber-100 text-amber-950 ring-2 ring-amber-400",
  },
  {
    value: "urgent",
    label: "Urgent",
    idleClass:
      "border-orange-200 bg-orange-50 text-orange-900 hover:border-orange-300",
    selectedClass:
      "border-orange-500 bg-orange-100 text-orange-950 ring-2 ring-orange-400",
  },
  {
    value: "kritiek",
    label: "Kritiek",
    idleClass:
      "border-red-300 bg-red-50 text-red-900 hover:border-red-400",
    selectedClass:
      "border-red-600 bg-red-600 text-white ring-2 ring-red-500",
  },
];

export const DOMAIN_OPTIONS: DomainOption[] = [
  { id: "klant", label: "Klant", icon: Users },
  { id: "proces", label: "Proces", icon: Workflow },
  { id: "product", label: "Product", icon: Box },
  { id: "systeem", label: "Systeem", icon: Cog },
  { id: "partner", label: "Leverancier", icon: Handshake },
  { id: "veiligheid_compliance", label: "Veiligheid", icon: Shield },
];

export const TYPE_OPTIONS: TypeOption[] = [
  { value: "klacht", label: "Klacht" },
  { value: "incident", label: "Incident" },
  { value: "serviceverzoek", label: "Serviceverzoek" },
  { value: "verbeteridee", label: "Verbeteridee" },
  { value: "risico", label: "Risico" },
  { value: "interne_melding", label: "Interne melding" },
];

export const STATUS_OPTIONS: StatusOption[] = [
  {
    value: "nieuw",
    label: "Nieuw",
    dotClass: "bg-blue-500",
    badgeClass:
      "border-blue-200 bg-blue-50 text-blue-900",
  },
  {
    value: "in_behandeling",
    label: "In behandeling",
    dotClass: "bg-amber-500",
    badgeClass:
      "border-amber-200 bg-amber-50 text-amber-950",
  },
  {
    value: "wacht_op_klant",
    label: "Wacht op klant",
    dotClass: "bg-violet-500",
    badgeClass:
      "border-violet-200 bg-violet-50 text-violet-950",
  },
  {
    value: "opgelost",
    label: "Opgelost",
    dotClass: "bg-[var(--domogo-green)]",
    badgeClass:
      "border-[var(--domogo-green)]/30 bg-[var(--domogo-green-soft)] text-[var(--domogo-green-icon)]",
  },
  {
    value: "gesloten",
    label: "Gesloten",
    dotClass: "bg-slate-400",
    badgeClass:
      "border-slate-200 bg-slate-50 text-slate-600",
  },
];

export const DEFAULT_MELDING_STATUS: MeldingStatus = "nieuw";

export const DEFAULT_REPORTER_URGENCY: ReporterUrgency = "normaal";
export const DEFAULT_SOURCE = "intern";
export const MELDINGEN_PAGE_SIZE = 25;
