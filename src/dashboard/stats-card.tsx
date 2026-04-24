import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";

interface StatProps {
  label: string;
  value: string;
  isError?: boolean;
}

export function StatsCard() {
  return (
    <Card className="col-span-8 row-span-2 bg-surface-low border-white/5 shadow-2xl">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="space-y-1">
          <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">Priority Status</span>
          <CardTitle className="text-2xl font-bold">Active Surveillance</CardTitle>
        </div>
        <Activity className="text-primary opacity-80" size={28} />
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-6 mt-4">
        <StatItem label="Unread Mail" value="12" />
        <StatItem label="Emergencies" value="03" isError />
        <StatItem label="Pending Seal" value="08" />
      </CardContent>
    </Card>
  );
}

function StatItem({ label, value, isError }: StatProps) {
  return (
    <div className="bg-surface-high p-6 rounded-xl border border-white/[0.03]">
      <p className="text-[10px] text-on-surface-variant/60 uppercase font-bold tracking-wider">{label}</p>
      <p className={`text-4xl font-black mt-1 ${isError ? 'text-red-400' : 'text-primary'}`}>{value}</p>
    </div>
  );
}