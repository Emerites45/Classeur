import { FileText, ZoomIn, Maximize2, X } from "lucide-react";

export function DocumentViewer() {
  return (
    <section className="w-[45%] bg-surface flex flex-col border-l border-white/5">
      <div className="h-16 px-6 flex items-center justify-between bg-surface-low/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <FileText className="text-primary" size={18} />
          <span className="text-sm font-semibold tracking-tight">REF-2024-0812-B.pdf</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-surface-high rounded-full"><ZoomIn size={16} /></button>
          <button className="p-2 hover:bg-surface-high rounded-full"><Maximize2 size={16} /></button>
          <button className="p-2 hover:bg-surface-high rounded-full"><X size={16} /></button>
        </div>
      </div>

      <div className="flex-1 p-8 overflow-y-auto bg-surface-container-lowest custom-scrollbar">
        {/* Scanned Document UI */}
        <div className="w-full bg-[#fdfcfb] text-[#1a1c1c] p-12 shadow-2xl rounded-sm min-h-[1000px] font-serif relative">
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none rotate-45 text-6xl font-black uppercase">
            Archive Classifiée
          </div>
          
          <div className="flex justify-between border-b-2 border-black/10 pb-8 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-tighter">République Souveraine</p>
              <p className="text-[10px] font-medium italic">Service des Archives Centrales</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase">Date: 12 Août 2024</p>
              <p className="text-[10px]">REF: AC-9912-PX</p>
            </div>
          </div>

          <h2 className="text-xl font-bold mb-6 underline decoration-1 underline-offset-4">NOTE DE SYNTHÈSE</h2>
          <div className="space-y-4 text-sm leading-relaxed text-black/80">
            <p><b>Objet :</b> Protocole de sécurité des communications inter-ministérielles.</p>
            <p>Le présent mémorandum a pour but d&apos;établir les nouvelles normes de chiffrement...</p>
            {/* Signature Area */}
            <div className="pt-12">
               <p className="text-xs font-bold italic opacity-70 italic">Signé électroniquement par le Chef de Cabinet</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}