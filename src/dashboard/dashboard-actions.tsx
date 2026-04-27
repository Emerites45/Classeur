"use client"; // Ici on peut utiliser le client

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { AddDossierModal } from "./add-dossier-modal";

export function DashboardActions() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Button 
        onClick={() => setIsModalOpen(true)}
        size="icon" 
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-br from-[#FFE2A9] to-[#FDC003] text-black shadow-[0_10px_30px_rgba(253,192,3,0.3)] hover:scale-110 transition-all z-50 group"
      >
        <Plus size={32} strokeWidth={3} />
        <span className="absolute right-full mr-4 bg-[#1c1b1b] text-[#fabd00] text-[10px] uppercase font-bold py-2 px-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 tracking-widest">
          Nouvelle Entrée
        </span>
      </Button>

      <AddDossierModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}