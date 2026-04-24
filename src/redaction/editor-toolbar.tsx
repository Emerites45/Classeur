import { Bold, Italic, List, Paperclip, Undo2, Redo2 } from "lucide-react";

export function EditorToolbar() {
  return (
    <div className="bg-surface-high/60 backdrop-blur-xl rounded-full px-6 py-3 flex items-center justify-between ring-1 ring-white/5">
      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-surface-bright rounded-full transition-colors text-on-surface-variant hover:text-on-surface"><Bold size={16} /></button>
        <button className="p-2 hover:bg-surface-bright rounded-full transition-colors text-on-surface-variant hover:text-on-surface"><Italic size={16} /></button>
        <button className="p-2 hover:bg-surface-bright rounded-full transition-colors text-on-surface-variant hover:text-on-surface"><List size={16} /></button>
        <div className="h-4 w-px bg-white/10 mx-2" />
        <button className="p-2 hover:bg-surface-bright rounded-full transition-colors text-on-surface-variant hover:text-on-surface"><Paperclip size={16} /></button>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary">Focus Mode Active</span>
        </div>
        <button className="p-2 text-on-surface-variant hover:text-on-surface"><Undo2 size={16}/></button>
        <button className="p-2 text-on-surface-variant hover:text-on-surface"><Redo2 size={16}/></button>
      </div>
    </div>
  );
}