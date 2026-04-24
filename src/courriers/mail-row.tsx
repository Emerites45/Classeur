import { Mail } from "@/lib/mock-data-courrier";
import { Badge } from "@/components/ui/badge";

export function MailRow({ mail, isSelected, onClick }: { mail: Mail, isSelected?: boolean, onClick: () => void }) {
  const statusColors: Record<string, string> = {
    Traitement: "bg-primary/10 text-primary border-primary/20",
    Archivé: "bg-surface-highest text-on-surface-variant border-white/5",
    Urgent: "bg-red-500/10 text-red-400 border-red-500/20",
    Validé: "bg-green-500/10 text-green-400 border-green-500/20",
  };

  return (
    <div 
      onClick={onClick}
      className={`grid grid-cols-12 gap-4 px-8 py-6 items-center transition-all cursor-pointer border-l-4 ${
        isSelected ? "bg-surface-high/40 border-primary" : "border-transparent hover:bg-surface-high/20"
      }`}
    >
      <div className="col-span-2 font-mono text-sm text-primary/80">{mail.id}</div>
      <div className="col-span-4 font-bold text-on-surface">{mail.subject}</div>
      <div className="col-span-2 text-sm text-on-surface-variant">{mail.sender}</div>
      <div className="col-span-2 text-sm text-on-surface-variant">{mail.date}</div>
      <div className="col-span-2">
        <Badge variant="outline" className={`${statusColors[mail.status]} uppercase text-[10px] tracking-widest`}>
          {mail.status}
        </Badge>
      </div>
    </div>
  );
}