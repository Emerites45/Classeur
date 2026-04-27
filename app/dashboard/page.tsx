// PAS de "use client" ici !
import { StatsCard } from "@/dashboard/stats-card";
import { RegistryCard } from "@/dashboard/registry-card";
import { InstructionFeed } from "@/dashboard/instruction-feed";
import { VaultStatus } from "@/dashboard/vault-status";
import { DossierService } from "@/services/dossier.service";
import { DashboardActions } from "@/dashboard/dashboard-actions";
import { StorageService } from "@/services/storage.service";

export default async function DashboardPage() {
  // Récupération des données côté SERVEUR (OK !)
  const stats = await DossierService.getStats();
  const vaultData = await StorageService.getVaultStatus();
  return (
    <div className="max-w-[1600px] mx-auto animate-in fade-in duration-700 p-10">
      <header className="mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-on-surface">Secrétariat Particulier</h2>
      </header>

      <div className="grid grid-cols-12 grid-rows-6 gap-6 h-[850px]">
        <StatsCard 
           total={stats.total} 
           urgents={stats.urgents} 
           enCours={stats.enCours} 
        />
        <RegistryCard />
        <InstructionFeed />
        <VaultStatus data={vaultData} />
      </div>

      {/* Le bouton et la modale sont isolés dans un composant client */}
      <DashboardActions />
    </div>
  );
}