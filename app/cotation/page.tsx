/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { CotationStepper } from "@/cotation/cotation-stepper";
import { MOCK_COTATION } from "@/lib/cotation-data";
import { Printer, Forward, Archive, AlertCircle, PlusCircle } from "lucide-react";

export default function CotationPage() {
  return (
    // Utilisation de flex h-screen pour s'aligner sur ton modèle "Redaction"
    // On retire le ml-64 car le layout parent s'en occupe déjà
    <div className="flex flex-col h-[calc(100vh-4rem)] overflow-hidden">
      
      <main className="flex-1 overflow-y-auto p-8 lg:p-10">
        {/* HEADER : Aligné sur ton style épuré */}
        <header className="mb-10 flex justify-between items-end max-w-[1400px] mx-auto w-full">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">Module de Cotation</h1>
            <p className="text-on-surface-variant max-w-lg">
              Dossier <span className="text-primary font-mono bg-primary/10 px-2 py-0.5 rounded">{MOCK_COTATION.id}</span>
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface-container-high border border-white/5 hover:bg-surface-bright transition-all text-[10px] font-bold uppercase tracking-widest">
            <Printer size={16} /> Imprimer Bordereau
          </button>
        </header>

        {/* GRILLE BENTO : Centrée avec max-width */}
        <div className="grid grid-cols-12 gap-6 max-w-[1400px] mx-auto w-full">
          
          {/* Colonne Gauche : Preview & Actions */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-surface-container-low rounded-xl p-6 border border-white/5 glass-panel">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/50 mb-4">Document Source</h3>
               <div className="aspect-[3/4] rounded-lg bg-black overflow-hidden relative group border border-white/10">
                  <img src={MOCK_COTATION.document.image} alt="Dossier" className="w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm">
                     <button className="px-6 py-2 bg-white text-black text-[10px] font-bold uppercase rounded-full">Visualiser</button>
                  </div>
               </div>
               <div className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-white/5 font-medium"><span className="opacity-50 font-normal">Expéditeur</span> <span>{MOCK_COTATION.document.expediteur}</span></div>
                  <div className="flex justify-between py-2 font-medium"><span className="opacity-50 font-normal">Objet</span> <span className="text-right ml-4">{MOCK_COTATION.document.objet}</span></div>
               </div>
            </div>

            <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-4">Actions de Circuit</h3>
               <div className="grid grid-cols-2 gap-3">
                  <ActionButton icon={<Forward size={18}/>} label="Transmettre" />
                  <ActionButton icon={<Archive size={18}/>} label="Classer" />
                  <ActionButton icon={<AlertCircle size={18}/>} label="Urgent" color="text-red-400" />
                  <ActionButton icon={<PlusCircle size={18}/>} label="Annoter" />
               </div>
            </div>
          </div>

          {/* Colonne Droite : Workflow (Scrollable individuellement si besoin) */}
          <div className="col-span-12 lg:col-span-8">
            <div className="bg-surface-container-low rounded-xl p-8 border border-white/5 glass-panel h-full min-h-[600px]">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant/50 mb-8 flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                 Suivi du Circuit Administratif
               </h3>
               <CotationStepper />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

function ActionButton({ icon, label, color = "text-primary" }: { icon: any, label: string, color?: string }) {
  return (
    <button className="p-4 rounded-2xl bg-surface-container-high hover:bg-surface-bright transition-all flex flex-col items-center gap-3 border border-white/5 active:scale-95 group">
      <span className={`${color} group-hover:scale-110 transition-transform`}>{icon}</span>
      <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-on-surface/70 group-hover:text-on-surface transition-colors">{label}</span>
    </button>
  );
}