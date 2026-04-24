// src/components/redaction/composition-area.tsx

export function CompositionArea() {
  return (
    <div className="flex-1 bg-surface p-12 rounded-xl overflow-y-auto custom-scrollbar border border-white/5">
      <div className="max-w-prose mx-auto">
        {/* Champ Titre */}
        <input 
          className="w-full bg-transparent border-none text-3xl font-extrabold tracking-tight focus:ring-0 placeholder:text-on-surface-variant/30 mb-8 text-on-surface outline-none" 
          placeholder="Titre de la note ou du courrier..." 
          type="text"
        />

        {/* Corps du texte - Mode Édition Libre */}
        <div 
          className="space-y-6 text-lg leading-relaxed text-on-surface-variant/90 font-light outline-none min-h-[400px]" 
          contentEditable="true"
          suppressContentEditableWarning={true}
        >
          <p className="font-semibold text-on-surface">Monsieur le Directeur Général,</p>
          <p>
            Suite à notre entretien relatif à la modernisation de l&apos;Espace de Rédaction, 
            j&apos;ai l&apos;honneur de vous soumettre les premières directives concernant le déploiement du système <b>Sovereign Archive</b>.
          </p>
          <p>
            Comme discuté, l&apos;accent doit être mis sur l&apos;autorité tonale et la discrétion des interfaces. 
            Chaque document émanant du Secrétariat Particulier doit refléter l&apos;excellence administrative qui nous définit.
          </p>
          <p className="italic opacity-50 text-sm">
            Cliquez ici pour continuer la rédaction...
          </p>
        </div>
      </div>
    </div>
  );
}