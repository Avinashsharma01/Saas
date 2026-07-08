import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { namingStrategy } from '../data/blueprint';

export default function NamingStrategy() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 4 — Product Naming Strategy</span>
        <h1 className="text-3xl font-extrabold text-white">The Souvina Brand Architecture</h1>
        <p className="text-gray-400 mt-2">
          Naming conventions must sound premium, remain globally trademarkable, maintain domain availability, and clearly explain service utility.
        </p>
      </div>

      {/* Master Brand Card */}
      <div className="glass-panel p-8 rounded-xl border border-gray-800/80 relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-indigo-500/5 to-transparent pointer-events-none"></div>
        <div className="max-w-2xl">
          <span className="text-xs uppercase text-indigo-400 font-bold tracking-widest font-mono">Proposed Master Brand</span>
          <h2 className="text-5xl font-black text-white tracking-tight mt-1 mb-3">
            {namingStrategy.companyName}
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            {namingStrategy.companyDescription}
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-gray-400 font-mono">
            <span className="bg-[#0b0f19]/80 px-3 py-1.5 rounded border border-gray-800">Souvina.com (Tier 1 Acquisition)</span>
            <span className="bg-[#0b0f19]/80 px-3 py-1.5 rounded border border-gray-800">Souvina.in (Local Wedge)</span>
            <span className="bg-[#0b0f19]/80 px-3 py-1.5 rounded border border-gray-800">Souvina.dev (Developer Forge)</span>
          </div>
        </div>
      </div>

      {/* Product Naming Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {namingStrategy.products.map((prod, idx) => (
          <div key={idx} className="bg-slate-900/40 p-5 rounded-lg border border-gray-800 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] text-gray-500 uppercase font-mono block">{prod.module}</span>
              <span className="text-md font-bold text-white block mt-0.5">{prod.name}</span>
              <span className="text-xs text-gray-400 mt-1 block leading-relaxed">{prod.reasoning}</span>
            </div>
            <ArrowUpRight className="h-4 w-4 text-gray-600 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
