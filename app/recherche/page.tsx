import { SearchOverlay } from "@/search/search-overlay";

export default function RecherchePage() {
  return (
    <div className="relative min-h-screen">
      {/* L'arrière-plan Dashboard (Flouté) */}
      <main className="pt-16 p-8 opacity-20 pointer-events-none filter blur-xl select-none">
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="h-32 bg-surface-container-low rounded-xl"></div>
          <div className="h-32 bg-surface-container-low rounded-xl"></div>
          <div className="h-32 bg-surface-container-low rounded-xl"></div>
        </div>
        <div className="h-96 bg-surface-container-low rounded-xl mb-8"></div>
        <div className="grid grid-cols-2 gap-6">
          <div className="h-64 bg-surface-container-low rounded-xl"></div>
          <div className="h-64 bg-surface-container-low rounded-xl"></div>
        </div>
      </main>

      {/* L'interface de recherche réelle par-dessus */}
      <SearchOverlay />

      {/* Décorations lumineuses en arrière-plan */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-primary-container/5 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />
    </div>
  );
}