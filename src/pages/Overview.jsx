import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Users, Zap, CheckCircle2, Cpu, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { sidebarItems } from '../components/Sidebar';
import { namingStrategy } from '../data/blueprint';

export default function Overview() {
  const { themeClasses } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="max-w-4xl">
        <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-widest mb-2">
          <Sparkles className="h-4 w-4" /> Strategic Manifesto
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
          Building the Global <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">Business Operating System</span>
        </h1>
        <p className="text-lg text-gray-300 leading-relaxed mb-6">
          This document serves as the foundational master blueprint for <strong className="text-white">{namingStrategy.companyName}</strong> (proposed company name), an intelligent, comprehensive cloud workspace designed to replace the fragmented, legacy systems run by small and medium-sized enterprises (SMEs) globally, starting with the GST-digitized Indian economy.
        </p>
      </div>

      {/* The Strategy Team Panel */}
      <div className="glass-panel rounded-xl p-6 border border-gray-800/60 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-2xl"></div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 font-mono mb-4 flex items-center gap-2">
          <Users className="h-4 w-4 text-indigo-400" /> Compiled by Strategy Advisory Council
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-gray-400">
          <div className="bg-[#0b0f19]/80 p-3 rounded-lg border border-gray-800">
            <span className="text-white font-medium block">McKinsey & Bain Partners</span>
            Market assessment & unit-economic logic
          </div>
          <div className="bg-[#0b0f19]/80 p-3 rounded-lg border border-gray-800">
            <span className="text-white font-medium block">YC & a16z Investors</span>
            SaaS compounding levers & scaling triggers
          </div>
          <div className="bg-[#0b0f19]/80 p-3 rounded-lg border border-gray-800">
            <span className="text-white font-medium block">Product Leaders</span>
            Microsoft, Salesforce & Stripe experience
          </div>
          <div className="bg-[#0b0f19]/80 p-3 rounded-lg border border-gray-800">
            <span className="text-white font-medium block">SME Founders ($100M+ ARR)</span>
            Real world operational failure mitigation
          </div>
        </div>
      </div>

      {/* Core Thesis Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 p-6 rounded-xl border border-gray-800/60">
          <div className="h-10 w-10 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center mb-4">
            <Zap className="h-5 w-5" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">The Unification Pivot</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            SMEs do not want more SaaS tools; they want fewer databases. {namingStrategy.companyName} integrates CRM, stock management, payroll, and ledger accounting into a single transactional register, eliminating costly integration consultants.
          </p>
        </div>

        <div className="bg-slate-900/50 p-6 rounded-xl border border-gray-800/60">
          <div className="h-10 w-10 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-4">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Compliance as a Wedge</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            With GST digitization, e-invoicing thresholds, and UPI rails, digital compliance is mandatory in India. {namingStrategy.companyName} uses zero-friction automated tax compliance to acquire and lock-in enterprise customers.
          </p>
        </div>

        <div className="bg-slate-900/50 p-6 rounded-xl border border-gray-800/60">
          <div className="h-10 w-10 rounded-lg bg-purple-500/15 text-purple-400 flex items-center justify-center mb-4">
            <Cpu className="h-5 w-5" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">Omnipresent AI Core</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Instead of a generic chatbot, Aether AI sits inside the database. It auto-scans vendor invoices via OCR, auto-reconciles bank statements, drafts customer replies, and alerts when inventory run-rates signal shortage.
          </p>
        </div>
      </div>

      {/* Document Map Callout */}
      <div className="bg-gradient-to-r from-gray-900 to-indigo-950/40 p-8 rounded-xl border border-gray-800/60 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-white font-bold text-xl mb-2">Explore the Blueprint</h3>
          <p className="text-gray-400 text-sm max-w-xl">
            Select tabs in the left sidebar (or use the main index below) to inspect deeper strategic breakdowns including customer workflows, API-first architecture, UI/UX tokens, and dynamic financial scaling modules.
          </p>
        </div>
        <button
          onClick={() => navigate('/market')}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-3 rounded-lg text-sm transition-all flex items-center gap-2 whitespace-nowrap shadow-lg shadow-indigo-600/20"
        >
          Start Market Analysis <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Fast Index */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 font-mono">Blueprint Index</h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {sidebarItems.slice(1).map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className="bg-slate-900/30 hover:bg-slate-900/80 p-3 rounded-lg border border-gray-800 text-left transition group"
              >
                <Icon className="h-4 w-4 text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-xs font-semibold text-white truncate">{item.label}</div>
                <div className="text-[10px] text-gray-500 uppercase font-mono">{item.category}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
