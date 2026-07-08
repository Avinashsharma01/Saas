import React from 'react';
import { Database, Network, Zap, Layers } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function TechnicalArchitecture() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 8 — Technical Architecture</span>
        <h1 className="text-3xl font-extrabold text-white">System Design & Databases</h1>
        <p className="text-gray-400 mt-2">
          Building a reliable database kernel that isolates tenant data, integrates third-party tools, and keeps the POS operational offline.
        </p>
      </div>

      {/* Technologies */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-slate-900/40 p-5 rounded-xl border border-gray-800">
          <div className="flex items-center gap-2 mb-3">
            <Database className="h-5 w-5 text-indigo-400" />
            <h4 className="text-white font-bold">Relational Core</h4>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            <strong>PostgreSQL</strong> with Row Level Security (RLS). Every query is automatically scoped with <code>tenant_id</code> at the db engine level, eliminating cross-tenant leakage risk.
          </p>
        </div>

        <div className="bg-slate-900/40 p-5 rounded-xl border border-gray-800">
          <div className="flex items-center gap-2 mb-3">
            <Network className="h-5 w-5 text-emerald-400" />
            <h4 className="text-white font-bold">API Gateway</h4>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            REST & WebSockets gateways. Decoupled microservices for intensive tasks (GST compiling, AI OCR parsing) while core transactions run on a modular monolith.
          </p>
        </div>

        <div className="bg-slate-900/40 p-5 rounded-xl border border-gray-800">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="h-5 w-5 text-yellow-400" />
            <h4 className="text-white font-bold">Offline-First Engine</h4>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Browser-based <strong>IndexedDB</strong> sync. Retail checkout and inventory scanning continue running when connections fail, syncing once connection resolves.
          </p>
        </div>
      </div>

      {/* Architectural Block Flow Diagram */}
      <div className="glass-panel p-6 rounded-xl border border-gray-800">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <Layers className="h-5 w-5 text-indigo-400" /> Souvina Multi-Tenant Data Flow
        </h3>

        {/* Custom Node Diagram */}
        <div className="bg-[#0b0f19] p-6 rounded-lg border border-gray-800/80 overflow-x-auto">
          <div className="min-w-[650px] flex items-center justify-between text-xs font-mono py-4">

            {/* Node 1 */}
            <div className="bg-[#1e293b] p-3 rounded border border-gray-700 text-center w-36">
              <span className="text-white font-bold block mb-1">Web / Mobile Client</span>
              <span className="text-[10px] text-gray-500">React & IndexedDB</span>
            </div>

            <div className="h-0.5 bg-gray-800 flex-1 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-l-4 border-l-gray-400"></div>
            </div>

            {/* Node 2 */}
            <div className="bg-indigo-950/40 p-3 rounded border border-indigo-800 text-center w-40">
              <span className="text-indigo-300 font-bold block mb-1">API Gateway</span>
              <span className="text-[10px] text-gray-400">Auth / RBAC Filter</span>
            </div>

            <div className="h-0.5 bg-gray-800 flex-1 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-l-4 border-l-gray-400"></div>
            </div>

            {/* Node 3 */}
            <div className="bg-purple-950/40 p-3 rounded border border-purple-800 text-center w-44">
              <span className="text-purple-300 font-bold block mb-1">App Services</span>
              <span className="text-[10px] text-gray-400">Ledger, CRM, AI Worker</span>
            </div>

            <div className="h-0.5 bg-gray-800 flex-1 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 border-y-4 border-y-transparent border-l-4 border-l-gray-400"></div>
            </div>

            {/* Node 4 */}
            <div className="bg-slate-900 p-3 rounded border border-emerald-800 text-center w-40">
              <span className="text-emerald-300 font-bold block mb-1">DB Row Isolation</span>
              <span className="text-[10px] text-gray-400">PostgreSQL (RLS)</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
