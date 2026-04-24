import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, ArrowRight, Archive } from "lucide-react";

export function RegistryCard() {
  return (
    <Card className="col-span-4 row-span-3 bg-surface-low border-white/5 relative overflow-hidden group shadow-2xl">
      <CardContent className="pt-8 h-full flex flex-col">
        <div className="relative z-10">
          <h3 className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">
            Physical Registry
          </h3>
          <p className="text-xl font-bold mt-2 text-on-surface leading-tight">
            Locate Physical<br/>Cabinet Entries
          </p>
        </div>

        {/* Barre de recherche style "Shadcn Custom" */}
        <div className="mt-8 relative z-10">
          <div className="flex items-center gap-3 bg-surface-highest rounded-full px-6 py-4 border border-white/5 group-hover:border-primary/30 transition-all cursor-text">
            <Search className="text-primary w-5 h-5" />
            <span className="text-on-surface-variant/40 text-sm italic">
              Reference ID or Drawer...
            </span>
          </div>
        </div>

        {/* Bouton d'action principal */}
        <div className="mt-auto relative z-10 flex justify-end">
          <Button 
            size="icon" 
            className="w-14 h-14 rounded-full bg-primary text-black hover:bg-primary-container hover:shadow-[0_0_20px_rgba(255,226,169,0.3)] transition-all"
          >
            <ArrowRight size={24} strokeWidth={3} />
          </Button>
        </div>

        {/* L'icône fantôme en arrière-plan */}
        <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
          <Archive size={240} className="text-primary" />
        </div>
      </CardContent>
    </Card>
  );
}