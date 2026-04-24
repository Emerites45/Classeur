// src/components/search/search-input.tsx
"use client";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";

export function SearchInput() {
  const router = useRouter();
  const filters = ["Tout", "Dernières 24h", "Urgent", "Signé", "En Attente"];

  const handleClose = () => {
    router.push("/dashboard"); // Ou router.back() selon ta préférence
  };

  return (
    <div className="p-6 border-b border-white/5">
      <div className="flex items-center gap-4 bg-white/5 px-6 py-4 rounded-full border border-white/10 focus-within:bg-white/10 transition-all duration-300">
        <Search className="text-primary" size={20} />
        
        <input 
          autoFocus 
          className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/30 text-lg font-medium outline-none" 
          placeholder="Rechercher dans l'Archive..." 
          type="text"
        />

        <div className="flex items-center gap-3">
          {/* Indicateur de touche ESC (optionnel, pour le style) */}
          <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-black/40 rounded-md border border-white/10">
            <span className="text-[9px] font-bold opacity-40 uppercase tracking-widest text-white">ESC</span>
          </div>

          {/* SÉPARATEUR */}
          <div className="w-px h-6 bg-white/10 mx-1" />

          {/* BOUTON DE SORTIE */}
          <button 
            onClick={handleClose}
            className="group p-2 hover:bg-white/10 rounded-full transition-all active:scale-95"
            title="Fermer la recherche"
          >
            <X size={20} className="text-on-surface-variant/50 group-hover:text-primary transition-colors" />
          </button>
        </div>
      </div>

      {/* Filtres Chips */}
      <div className="flex gap-2 mt-6 overflow-x-auto no-scrollbar pb-2">
        {filters.map((filter, index) => (
          <button 
            key={filter}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all whitespace-nowrap ${
              index === 0 
                ? "bg-primary/10 text-primary border-primary/20" 
                : "bg-white/5 text-on-surface-variant border-white/5 hover:bg-white/10"
            }`}
          >
            {filter === "Urgent" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-2" />}
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}