"use client";

import { Button } from "@/components/ui/button";
import { CompositionArea } from "@/redaction/composition-area";
import { DocumentViewer } from "@/redaction/document-viewer";
import { EditorToolbar } from "@/redaction/editor-toolbar";

export default function RedactionPage() {
  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* CÔTÉ GAUCHE : ÉDITEUR (FOCUS MODE) */}
      <section className="flex-1 bg-surface-low p-10 flex flex-col items-center">
        <div className="w-full max-w-2xl flex flex-col h-full space-y-8">
          
          <EditorToolbar />

          {/* Appel du composant isolé */}
          <CompositionArea />

          {/* Footer d'Actions */}
          <div className="flex items-center justify-between pb-4">
            <div className="flex gap-4">
              <Button variant="secondary" className="rounded-full px-6 text-[10px] uppercase tracking-widest font-bold">
                Enregistrer Brouillon
              </Button>
              <Button variant="outline" className="rounded-full px-6 text-[10px] uppercase tracking-widest font-bold border-white/10">
                Exporter PDF
              </Button>
            </div>
            <Button className="px-8 py-6 rounded-full bg-gradient-to-r from-primary to-primary-container text-black font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-primary/10">
              Expédier le Courrier
            </Button>
          </div>
        </div>
      </section>

      {/* CÔTÉ DROIT : VISUALISEUR DE DOCUMENTS */}
      <DocumentViewer />
    </div>
  );
}