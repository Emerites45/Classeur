"use client";

import { createDossierAction } from "@/actions/dossier-actions";
import { X } from "lucide-react";
import { toast } from "sonner";

interface AddDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddDossierModal({ isOpen, onClose }: AddDossierModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-in fade-in zoom-in duration-200">
      <div className="w-full max-w-md bg-surface-container-low border border-white/10 rounded-2xl shadow-2xl overflow-hidden shadow-primary/5">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-xl font-bold text-on-surface">Enregistrer un Courrier</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

       <form 
  action={async (formData) => {
    const result = await createDossierAction(formData);
    
    if (result.success) {
      // 2. Affichage du pop-up de succès
      toast.success("Enregistrement réussi", {
        description: `Le dossier a été généré avec succès.`,
        duration: 4000,
      });
      onClose(); // Ferme la modale
    } else if (result.error) {
      // 3. Affichage en cas d'erreur
      toast.error("Erreur", {
        description: result.error,
      });
    }
  }} 
  className="p-6 space-y-5"
>
  
  {/* Champ Expéditeur */}
  <div>
    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Provenance / Expéditeur</label>
    <input name="expediteur" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-primary outline-none" placeholder="ex: Cabinet Civil" />
  </div>

  {/* Champ Priorité (Sélecteur) */}
  <div>
    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Degré d&apos;Urgence</label>
    <select name="priorite" className="w-full bg-[#1c1b1b] border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-primary outline-none appearance-none text-on-surface">
      <option value="NORMAL">Normal</option>
      <option value="URGENT">Urgent</option>
      <option value="BAS">Bas</option>
    </select>
  </div>

  {/* Champ Objet */}
  <div>
    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">Objet du Courrier</label>
    <textarea name="objet" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-primary outline-none h-28 resize-none" placeholder="Résumé succinct du contenu..." />
  </div>

  <div className="pt-2">
    <button type="submit" className="w-full py-4 bg-[#fabd00] text-black font-bold uppercase text-[10px] tracking-[0.2em] rounded-xl hover:bg-[#ffdf9e] transition-all shadow-lg shadow-yellow-900/10">
      Générer et Enregistrer
    </button>
  </div>
</form>
      </div>
    </div>
  );
}