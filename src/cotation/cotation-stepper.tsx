import { MOCK_COTATION } from "@/lib/cotation-data";
import { CheckCircle2, Clock, Calendar } from "lucide-react";

export function CotationStepper() {
  return (
    <div className="relative pl-8 space-y-12">
      {/* Ligne de connexion */}
      <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-primary/30 to-transparent" />

      {MOCK_COTATION.history.map((step, idx) => (
        <div key={idx} className={`relative group ${!step.isDone && !step.isUserStep ? 'opacity-50' : ''}`}>
          {/* Point du Stepper */}
          <div className={`absolute -left-[25px] w-4 h-4 rounded-full z-10 ring-4 ${
            step.isUserStep ? 'bg-primary ring-primary/20 animate-pulse' : 
            step.isDone ? 'bg-primary ring-primary/10' : 'bg-surface-container-highest border-2 border-outline-variant'
          }`} />

          <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 rounded-2xl border transition-all ${
            step.isUserStep ? 'bg-surface-container-highest border-primary/30 shadow-xl' : 'bg-surface-container-high/40 border-white/5'
          }`}>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-on-surface">{step.label}</h4>
                {step.isUserStep && (
                  <span className="px-2 py-0.5 bg-primary text-white text-[9px] font-black rounded uppercase">VOUS</span>
                )}
              </div>
              <p className="text-sm text-on-surface-variant">{step.desc}</p>
              <div className="flex items-center gap-3 mt-2 text-[11px] text-on-surface-variant">
                <span className="flex items-center gap-1"><Calendar size={12}/> {step.date}</span>
                <span className="flex items-center gap-1"><Clock size={12}/> {step.time}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-widest rounded-full border ${
                step.isUserStep ? 'bg-primary/20 text-primary border-primary/20' : 'bg-surface-container text-on-surface-variant/50 border-white/5'
              }`}>
                {step.status}
              </span>
              {step.isDone && <CheckCircle2 className="text-green-400" size={20} />}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}