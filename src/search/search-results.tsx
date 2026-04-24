// src/components/search/search-results.tsx
import { FileText, ChevronRight, MapPin } from "lucide-react";

export function SearchResults() {
  return (
    <div className="space-y-8 p-2">
      
      {/* Catégorie: Fichiers Récents */}
      <section>
        <h3 className="px-4 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mb-4">
          Fichiers Récents
        </h3>
        <div className="space-y-1">
          <ResultItem 
            title="Décret N°2024-081-PR" 
            subtitle="Modifié il y a 2h • Secrétariat Général" 
          />
          <ResultItem 
            title="Note de Service - RH/2024" 
            subtitle="Hier • Direction des Affaires" 
          />
        </div>
      </section>

      {/* Catégorie: Signataires */}
      <section>
        <h3 className="px-4 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mb-4">
          Signataires
        </h3>
        <div className="grid grid-cols-2 gap-2 px-2">
          <SignatoryItem name="Jean-Pierre Durand" role="Secrétaire d'État" />
          <SignatoryItem name="Marie Laurent" role="Directrice Cabinet" />
        </div>
      </section>

      {/* Catégorie: Emplacements Physiques */}
      <section>
        <h3 className="px-4 text-[10px] font-black text-on-surface-variant/40 uppercase tracking-[0.2em] mb-4">
          Localisation Physique
        </h3>
        <div className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all cursor-pointer group border border-transparent hover:border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-on-surface">Coffre A-12 • Aile Ouest</p>
              <p className="text-[11px] text-on-surface-variant">Archive Centrale • Étage 3</p>
            </div>
          </div>
          <div className="px-3 py-1 bg-white/5 text-[10px] font-bold rounded-md text-on-surface-variant/80 border border-white/10 uppercase tracking-widest">
            Salle 402
          </div>
        </div>
      </section>

    </div>
  );
}

// Petit sous-composant pour les fichiers
function ResultItem({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="group flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/5">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-primary/80">
          <FileText size={20} />
        </div>
        <div>
          <p className="text-sm font-semibold text-on-surface">{title}</p>
          <p className="text-[11px] text-on-surface-variant">{subtitle}</p>
        </div>
      </div>
      <ChevronRight size={16} className="text-on-surface-variant/20 group-hover:text-primary transition-colors" />
    </div>
  );
}

// Petit sous-composant pour les signataires
function SignatoryItem({ name, role }: { name: string; role: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-white/10">
      <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-[10px] font-bold">
        {name.split(' ').map(n => n[0]).join('')}
      </div>
      <div>
        <p className="text-xs font-bold text-on-surface">{name}</p>
        <p className="text-[10px] text-on-surface-variant">{role}</p>
      </div>
    </div>
  );
}