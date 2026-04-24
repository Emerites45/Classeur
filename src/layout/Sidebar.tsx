"use client";
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Mail, FileText, Search, Archive, LifeBuoy, Landmark, Route } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { label: 'Courriers', icon: Mail, href: '/courriers' },
  { label: 'Rédaction', icon: FileText, href: '/redaction' },
  { label: 'Recherche', icon: Search, href: '/recherche' },
  { label: 'Cotation', icon: Route, href: '/cotation' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 z-40 bg-[#131313] border-r border-white/10 flex flex-col py-10 font-medium uppercase tracking-[0.05em] text-[11px]">
      {/* Logo Section */}
      <div className="px-8 mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center text-primary">
             <Landmark size={20} strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-sm font-black text-[#FFE2A9] normal-case tracking-tight">The Archive</h1>
            <p className="text-[9px] text-[#E5E2E1]/40 tracking-widest">ADMINISTRATION</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`mx-4 px-6 py-3 rounded-full flex items-center gap-4 transition-all ${
                isActive 
                  ? 'bg-gradient-to-r from-[#FFE2A9] to-[#FDC003] text-[#131313]' 
                  : 'text-[#E5E2E1]/70 hover:bg-[#2A2A2A] hover:text-white'
              }`}
            >
              <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Nav */}
      <div className="mt-auto border-t border-white/5 pt-6 pb-4">
         <div className="flex flex-col gap-1">
            <button className="flex items-center gap-4 px-6 py-3 mx-4 text-[#E5E2E1]/70 hover:text-white transition-all">
                <Archive size={18} />
                <span>Archive</span>
            </button>
            <button className="flex items-center gap-4 px-6 py-3 mx-4 text-[#E5E2E1]/70 hover:text-white transition-all">
                <LifeBuoy size={18} />
                <span>Support</span>
            </button>
         </div>
      </div>
    </aside>
  );
}