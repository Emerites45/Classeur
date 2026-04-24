import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";

export function VaultStatus() {
  return (
    <>
      {/* 1. Carte Visuelle (Sector 7-G) */}
      <Card className="col-span-8 row-span-2 bg-surface-low border-white/5 overflow-hidden relative group">
        {/* Simule l'image de fond avec un overlay */}
        <div className="absolute inset-0 bg-[url('/api/placeholder/800/400')] bg-cover bg-center opacity-40 mix-blend-overlay group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />
        
        <CardContent className="absolute bottom-8 left-8 right-8 flex justify-between items-end p-0">
          <div>
            <p className="text-primary font-bold tracking-[0.2em] text-[10px] uppercase mb-2">Vault Location</p>
            <h4 className="text-2xl font-black text-white">Sector 7-G: Restricted Records</h4>
          </div>
          
          <Badge className="bg-background/60 backdrop-blur-md border-primary/20 text-primary flex items-center gap-2 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold uppercase">Live Monitor</span>
          </Badge>
        </CardContent>
      </Card>

      {/* 2. Petit Widget d'Accréditation */}
      <Card className="col-span-4 row-span-2 bg-surface-low border-white/5 p-8 flex flex-col justify-between shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-widest">Clearance Level</p>
            <p className="text-lg font-bold text-on-surface">Secretariat Omega</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-tight">
            <span className="text-on-surface-variant/60">Active Session</span>
            <span className="text-primary">04h 22m remaining</span>
          </div>
          {/* Barre de progression style Shadcn (ou custom) */}
          <div className="w-full bg-surface-high h-1.5 rounded-full overflow-hidden border border-white/5">
            <div className="bg-primary h-full w-[66%] shadow-[0_0_10px_rgba(255,226,169,0.5)]" />
          </div>
        </div>
      </Card>
    </>
  );
}