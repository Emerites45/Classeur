/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MoreVertical } from "lucide-react";

export function InstructionFeed() {
  return (
    <Card className="col-span-4 row-span-4 bg-surface-low border-white/5">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">Latest Instructions</CardTitle>
        <MoreVertical className="text-on-surface-variant/40" size={18} />
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[450px] pr-4">
          <div className="space-y-8">
            <TimelineItem time="10:45 AM" title="Archive Seal Update" desc="Update all diplomatic correspondence." color="bg-primary" />
            <TimelineItem time="09:12 AM" title="Immediate Rectification" desc="Correct classification error." color="bg-red-400" />
            <TimelineItem time="Yesterday" title="Audit Prep" desc="Collate all secondary logs." color="bg-on-surface-variant" />
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function TimelineItem({ time, title, desc, color }: any) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className={`w-2 h-2 rounded-full mt-2 ${color}`} />
        <div className="w-[1px] flex-1 bg-white/10 my-2" />
      </div>
      <div>
        <p className="text-[10px] uppercase font-black text-on-surface-variant/50">{time}</p>
        <p className="text-sm font-bold text-on-surface">{title}</p>
        <p className="text-xs text-on-surface-variant/70 mt-1 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}