import React from 'react';
import { Sparkles, Cpu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function AISuites() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 9 — AI Strategy</span>
        <h1 className="text-3xl font-extrabold text-white">AI-First Core Operations</h1>
        <p className="text-gray-400 mt-2">
          Building deep strategic AI capabilities directly into the core schema instead of simple chatbot interfaces.
        </p>
      </div>

      {/* AI Priority Matrix */}
      <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
        <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-400" /> Aether AI Capability Value Matrix
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-950 p-4 rounded border border-gray-850">
            <div>
              <span className="font-bold text-white block">1. OCR Invoice Parsing Engine</span>
              <span className="text-xs text-gray-400 mt-0.5 block">Let merchants take photos of physical supplier bills to automatically populate the stock ledger and draft double-entry compliance entries.</span>
            </div>
            <div className="text-right ml-4 shrink-0">
              <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2.5 py-1 rounded font-mono font-bold">PRIORITY: HIGH</span>
            </div>
          </div>

          <div className="flex items-center justify-between bg-slate-950 p-4 rounded border border-gray-850">
            <div>
              <span className="font-bold text-white block">2. Automated Collection Follow-ups</span>
              <span className="text-xs text-gray-400 mt-0.5 block">Aether AI drafts customized, polite WhatsApp/Email payment reminders to outstanding invoices based on the client relationship history.</span>
            </div>
            <div className="text-right ml-4 shrink-0">
              <span className="bg-emerald-500/10 text-emerald-400 text-xs px-2.5 py-1 rounded font-mono font-bold">PRIORITY: HIGH</span>
            </div>
          </div>

          <div className="flex items-center justify-between bg-slate-950 p-4 rounded border border-gray-850">
            <div>
              <span className="font-bold text-white block">3. Vernacular Voice Ledger Inputs</span>
              <span className="text-xs text-gray-400 mt-0.5 block">Speak into the phone ('sold 2 bags of wheat to Avinash on credit') to automatically book transactions in local languages.</span>
            </div>
            <div className="text-right ml-4 shrink-0">
              <span className="bg-yellow-500/10 text-yellow-400 text-xs px-2.5 py-1 rounded font-mono font-bold">PRIORITY: MEDIUM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
