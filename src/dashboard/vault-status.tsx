// src/components/dashboard/vault-status.tsx

interface ArmoireStatus {
  id: string;
  label: string;
  code: string;
  occupation: number; // Pourcentage (0-100)
  count: number;      // Nombre de dossiers
}

interface VaultStatusProps {
  data: ArmoireStatus[];
}

export function VaultStatus({ data }: VaultStatusProps) {
  return (
    <div className="col-span-12 lg:col-span-3 row-span-4 bg-surface-container-low rounded-3xl border border-white/5 p-6 glass-panel flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/50">
          État des Armoires
        </h3>
        <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(253,192,3,0.5)]" />
      </div>

      <div className="flex-1 space-y-8 overflow-y-auto pr-2 custom-scrollbar">
        {data.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-20 py-10">
            <div className="w-12 h-12 border-2 border-dashed border-on-surface-variant rounded-full mb-4" />
            <p className="text-[10px] uppercase font-bold tracking-widest">Aucune armoire configurée</p>
          </div>
        ) : (
          data.map((armoire) => (
            <div key={armoire.id} className="group">
              <div className="flex justify-between items-end mb-3">
                <div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-tighter mb-0.5">
                    {armoire.code}
                  </p>
                  <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">
                    {armoire.label}
                  </p>
                </div>
                <p className="text-[10px] font-mono text-on-surface-variant">
                  {armoire.count} dossiers
                </p>
              </div>

              {/* Barre de progression custom */}
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${
                    armoire.occupation > 80 ? 'bg-red-400' : 'bg-primary'
                  }`}
                  style={{ width: `${armoire.occupation}%` }}
                />
              </div>
              
              <div className="flex justify-between mt-2">
                 <span className="text-[9px] uppercase font-bold text-on-surface-variant/40 tracking-widest">Capacité</span>
                 <span className={`text-[9px] font-bold ${armoire.occupation > 80 ? 'text-red-400' : 'text-on-surface-variant'}`}>
                    {armoire.occupation}%
                 </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Info bulle bas de carte */}
      <div className="mt-6 pt-6 border-t border-white/5">
        <p className="text-[9px] leading-relaxed text-on-surface-variant/60 italic">
          * Les taux d&apos;occupation sont calculés sur une base théorique de 50 dossiers par tiroir.
        </p>
      </div>
    </div>
  );
}