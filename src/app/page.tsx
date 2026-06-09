import {
  BarChart3,
  Calculator,
  ClipboardCheck,
  Sun,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { ModuleCard } from "@/components/layout/module-card";

const modules = [
  {
    title: "Calculator",
    description: "Bereken rendement op thuisbatterijen",
    icon: Calculator,
  },
  {
    title: "Rapportages",
    description: "Verkoop-rapportages en leaderboards per adviseur",
    icon: BarChart3,
  },
  {
    title: "Schouwingen",
    description: "Schouwafspraken, formulier, meerwerk en interne beoordeling",
    icon: ClipboardCheck,
  },
  {
    title: "Zonnepanelen",
    description: "Bereken en verstuur zonnepanelenaanvragen",
    icon: Sun,
  },
] as const;

export default function HomePage() {
  return (
    <AppShell>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {modules.map((module) => (
          <ModuleCard key={module.title} {...module} />
        ))}
      </div>
    </AppShell>
  );
}
