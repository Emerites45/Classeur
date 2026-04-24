"use client";
import { useState } from "react";
import { MOCK_MAILS, Mail } from "@/lib/mock-data-courrier";

import { Printer, Share2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { MailRow } from "@/courriers/mail-row";
import { PhysicalCabinet } from "@/courriers/physical-cabinet";

export default function CourriersPage() {
  const [selectedMail, setSelectedMail] = useState<Mail>(MOCK_MAILS[0]);

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Liste Gauche */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <p className="text-primary text-[10px] uppercase tracking-[0.2em] font-bold">Pan Ordinaire</p>
            <h1 className="text-4xl font-bold tracking-tight">Gestion des Courriers</h1>
          </div>
          <div className="flex gap-2">
             <Button variant="secondary" className="rounded-full">Filtrer</Button>
             <Button variant="secondary" className="rounded-full">Exporter PDF</Button>
          </div>
        </header>

        <div className="bg-surface-low rounded-xl border border-white/5 overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-8 py-4 bg-white/5 text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">
            <div className="col-span-2">ID</div>
            <div className="col-span-4">Objet</div>
            <div className="col-span-2">Expéditeur</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-2">Statut</div>
          </div>
          
          <div className="divide-y divide-white/5">
            {MOCK_MAILS.map(mail => (
              <MailRow 
                key={mail.id} 
                mail={mail} 
                isSelected={selectedMail.id === mail.id}
                onClick={() => setSelectedMail(mail)}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Side Panel Droite */}
      <aside className="w-[500px] border-l border-white/10 bg-surface-low/50 backdrop-blur-xl flex flex-col">
        <ScrollArea className="flex-1 p-8">
          <div className="mb-8 flex justify-between items-center">
            <span className="font-mono text-xs text-primary bg-primary/10 px-3 py-1 rounded-full">{selectedMail.id}</span>
          </div>

          <h2 className="text-2xl font-bold mb-6 leading-tight">{selectedMail.subject}</h2>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-surface-high rounded-lg border border-white/5">
              <p className="text-[10px] text-on-surface-variant uppercase font-bold mb-1">Expéditeur</p>
              <p className="text-sm font-semibold">{selectedMail.sender}</p>
            </div>
            <div className="p-4 bg-surface-high rounded-lg border border-white/5">
              <p className="text-[10px] text-on-surface-variant uppercase font-bold mb-1">Dépôt</p>
              <p className="text-sm font-semibold">{selectedMail.date}</p>
            </div>
          </div>

          <PhysicalCabinet mail={selectedMail} />
        </ScrollArea>

        {/* Footer Actions */}
        <div className="p-6 bg-surface-high border-t border-white/5 flex gap-3">
          <Button className="flex-1 bg-gradient-to-r from-primary to-primary-container text-black font-bold uppercase text-[10px] tracking-widest h-12">
            Consulter le Document
          </Button>
          <Button variant="outline" size="icon" className="h-12 w-12 border-white/10"><Printer size={18}/></Button>
          <Button variant="outline" size="icon" className="h-12 w-12 border-white/10"><Share2 size={18}/></Button>
        </div>
      </aside>
    </div>
  );
}