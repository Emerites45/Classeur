// src/components/search/search-overlay.tsx
import { SearchInput } from "./search-input";
import { SearchResults } from "./search-results";
import { Sparkles } from "lucide-react";

export function SearchOverlay() {
  return (
    /* Le conteneur qui floute TOUTE la page derrière */
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[102px] px-4 bg-black/40 backdrop-blur-md animate-in fade-in duration-300">
      
      {/* La boîte de dialogue (Palette) */}
      <div className="w-full max-w-3xl bg-[#131313]/90 backdrop-blur-2xl rounded-xl shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden border border-white/10">
        
        <SearchInput />
        
        {/* Zone de résultats scrollable */}
        <div className="max-h-[50vh] overflow-y-auto no-scrollbar p-4 space-y-8">
          <SearchResults />
        </div>

        {/* Pied de page informatif */}
        <div className="p-4 bg-black/20 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-bold text-on-surface-variant">↑↓</kbd>
              <span className="text-[10px] text-on-surface-variant/60 uppercase tracking-tighter">Naviguer</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] font-bold text-on-surface-variant">ENTER</kbd>
              <span className="text-[10px] text-on-surface-variant/60 uppercase tracking-tighter">Sélectionner</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-primary/60">
            <Sparkles size={14} className="animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest">IA Smart Search Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}