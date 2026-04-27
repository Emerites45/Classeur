interface StatsCardProps {
  total: number;
  urgents: number;
  enCours: number;
}

export function StatsCard({ total, urgents, enCours }: StatsCardProps) {
  return (
    <div className="col-span-12 lg:col-span-4 row-span-2 bg-surface-container-low rounded-3xl border border-white/5 p-6 glass-panel">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/50 mb-6">
        Vue d&apos;ensemble
      </h3>
      
      <div className="grid grid-cols-1 gap-4">
        {/* Total des courriers */}
        <div className="flex justify-between items-end p-4 bg-white/5 rounded-2xl border border-white/5">
          <div>
            <p className="text-xs text-on-surface-variant">Total Courriers</p>
            <p className="text-3xl font-extrabold mt-1">{total}</p>
          </div>
          <div className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded">
            REGISTRE
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Urgents */}
          <div className="p-4 bg-red-500/10 rounded-2xl border border-red-500/20">
            <p className="text-[10px] font-bold text-red-400 uppercase">Urgents</p>
            <p className="text-2xl font-bold mt-1 text-red-50">{urgents}</p>
          </div>

          {/* En attente */}
          <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
            <p className="text-[10px] font-bold text-blue-400 uppercase">À Coter</p>
            <p className="text-2xl font-bold mt-1 text-blue-50">{enCours}</p>
          </div>
        </div>
      </div>
    </div>
  );
}