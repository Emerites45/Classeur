import { Mail } from "../lib/mock-data-courrier";

export function PhysicalCabinet({ mail }: { mail: Mail }) {
  return (
    <div className="bg-surface-low p-8 rounded-xl border border-white/5">
      <h4 className="text-lg font-bold text-on-surface mb-6">Emplacement Physique</h4>
      <div className="relative w-full aspect-[4/3] bg-background/50 rounded-lg p-6 flex flex-col gap-3">
        {[1, 2, 3, 4].map((drawer) => {
          const isTarget = drawer === 2; // Simulation du tiroir ciblé
          return (
            <div 
              key={drawer}
              className={`h-12 w-full rounded-md border-b-4 transition-all ${
                isTarget 
                ? "bg-surface-high border-primary/40 shadow-[0_10px_20px_rgba(0,0,0,0.4)] -translate-y-1" 
                : "bg-surface-highest/40 border-black/40 opacity-40"
              }`}
            >
              {isTarget && (
                <div className="flex items-center justify-between px-4 h-full">
                   <div className="w-16 h-1.5 bg-primary rounded-full shadow-[0_0_8px_gold]" />
                   <span className="text-[10px] font-mono text-primary font-bold">CASE {mail.case}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-[10px] text-center uppercase tracking-widest text-on-surface-variant">
        Cabinet {mail.cabinet} — Rayon {mail.shelf} — Case {mail.case}
      </p>
    </div>
  );
}