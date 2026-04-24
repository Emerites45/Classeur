
import { Button } from "@/components/ui/button";
import { InstructionFeed } from "@/dashboard/instruction-feed";
import { RegistryCard } from "@/dashboard/registry-card";
import { StatsCard } from "@/dashboard/stats-card";
import { VaultStatus } from "@/dashboard/vault-status";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="max-w-[1600px] mx-auto animate-in fade-in duration-700 p-10">
      <header className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-on-surface">Secrétariat Particulier</h2>
        <p className="text-on-surface-variant/70 mt-1 italic">
        </p>
      </header>

      {/* Le Bento Grid Layout */}
      <div className="grid grid-cols-12 grid-rows-6 gap-6 h-[850px]">
        {/* Assure-toi que les composants ont bien les classes col-span et row-span définies à l'intérieur */}
        <StatsCard />
        <RegistryCard />
        <InstructionFeed />
        <VaultStatus />
      </div>

      {/* Bouton d'action flottant (FAB) */}
      <Button 
        size="icon" 
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-[#FFE2A9] to-[#FDC003] text-black shadow-[0_10px_30px_rgba(253,192,3,0.3)] hover:scale-110 transition-all z-50 group"
      >
        <Plus size={32} strokeWidth={3} />
        <span className="absolute right-full mr-4 bg-surface-highest text-primary text-[10px] uppercase font-bold py-2 px-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 tracking-widest">
          Nouvelle Entrée
        </span>
      </Button>
    </div>
  );
}