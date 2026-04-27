"use client";

import { useState } from "react";
import { toast } from "sonner";
import { X, Box } from "lucide-react";
import { createArmoireAction } from "@/actions/storage-actions";

export function AddArmoireModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-[#121212] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-3">
            <Box className="text-primary" size={20} />
            <h2 className="text-lg font-bold uppercase tracking-tighter">Nouvelle Armoire Physique</h2>
          </div>
          <button onClick={onClose} className="opacity-50 hover:opacity-100"><X size={20}/></button>
        </div>

        <form action={async (formData) => {
          const res = await createArmoireAction(formData);
          if (res.success) {
            toast.success("Armoire configurée avec ses tiroirs");
            onClose();
          }
        }} className="p-8 space-y-6">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 block mb-2">Nom de l&apos;Armoire</label>
            <input name="label" required placeholder="ex: Cabinet Civil - Archive A" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-primary/50" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 block mb-2">Code Unique</label>
              <input name="code" required placeholder="ARM-001" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60 block mb-2">Nombre de Tiroirs</label>
              <input name="drawers" type="number" defaultValue={5} min={1} max={20} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none" />
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-white text-black font-black uppercase text-[10px] tracking-[0.2em] rounded-xl hover:bg-primary transition-all">
            Initialiser l&apos;Espace
          </button>
        </form>
      </div>
    </div>
  );
}