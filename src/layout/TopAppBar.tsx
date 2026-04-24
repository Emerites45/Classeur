/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { Bell, Settings } from 'lucide-react';

export function TopAppBar() {
  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-[#131313]/70 backdrop-blur-3xl border-b border-white/5 flex justify-between items-center px-8 h-16 ml-64">
      <div className="flex items-center gap-12">
        <span className="text-xl font-bold tracking-tighter text-[#E5E2E1]">Sovereign Archive</span>
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-semibold">
          <a className="text-[#FFE2A9] font-bold border-b-2 border-[#FFE2A9] pb-1" href="#">Ordinaire</a>
          <a className="text-[#E5E2E1]/60 hover:text-[#E5E2E1] transition-colors" href="#">Secrétariat</a>
        </nav>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex gap-2">
          <button className="p-2 text-[#E5E2E1]/60 hover:text-[#E5E2E1] hover:bg-[#2A2A2A] rounded-full transition-all active:scale-90">
            <Bell size={20} />
          </button>
          <button className="p-2 text-[#E5E2E1]/60 hover:text-[#E5E2E1] hover:bg-[#2A2A2A] rounded-full transition-all active:scale-90">
            <Settings size={20} />
          </button>
        </div>
        
        <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 bg-surface-container-highest">
           <img 
            src="/api/placeholder/32/32" 
            alt="Admin" 
            className="w-full h-full object-cover"
           />
        </div>
      </div>
    </header>
  );
}