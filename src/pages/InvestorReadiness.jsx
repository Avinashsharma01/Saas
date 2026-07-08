import React from 'react';
import { Star, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function InvestorReadiness() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 14 — Investor Readiness</span>
        <h1 className="text-3xl font-extrabold text-white">Investor Perspectives & Verdict</h1>
        <p className="text-gray-400 mt-2">
          Evaluating the Souvina model from Seed, Angel, and Series-A Venture Capitalist angles.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
          <h4 className="text-white font-bold mb-3 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-400" /> Angel & Seed Investor Perspective
          </h4>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            <strong>Verdict: INVEST</strong>
            <br /><br />
            Seed groups view Souvina as highly investable due to clear localization wedges (GST and WhatsApp CRM integrations). Early capital should focus on completing the CoreOS foundation and recruiting local wholesaler hubs.
          </p>
          <span className="text-xs text-indigo-400 block font-mono">Suggested Ticket: ₹2.5 Cr - ₹4 Cr seed round</span>
        </div>

        <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
          <h4 className="text-white font-bold mb-3 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-400" /> Tier-1 VC & Growth Fund Perspective
          </h4>
          <p className="text-sm text-gray-300 leading-relaxed mb-4">
            <strong>Verdict: MONITOR / RE-EVALUATE</strong>
            <br /><br />
            Growth VCs require evidence of negative net-revenue expansion (clients adding CRM/HR modules over time) and low acquisition costs before deploying large checks. They want to verify that Souvina can scale past Tier-1 cities to Tier-2/3 distribution chains.
          </p>
          <span className="text-xs text-indigo-400 block font-mono">Suggested Target: Reach ₹5 Cr ARR before raising Series A</span>
        </div>
      </div>

      {/* Milestone confidence board */}
      <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
        <h3 className="text-white font-bold mb-3">Confidence Building Milestones</h3>
        <div className="grid sm:grid-cols-3 gap-4 text-xs">
          <div className="bg-[#0b0f19] p-4 rounded border border-gray-850">
            <span className="text-indigo-400 font-bold block mb-1">Month 0 - 6</span>
            Launch waitlist, build POS beta, secure 10 wholesale design partners.
          </div>
          <div className="bg-[#0b0f19] p-4 rounded border border-gray-850">
            <span className="text-indigo-400 font-bold block mb-1">Month 6 - 12</span>
            Integrate GST e-invoicing API, sign 50 CA partner networks.
          </div>
          <div className="bg-[#0b0f19] p-4 rounded border border-gray-850">
            <span className="text-indigo-400 font-bold block mb-1">Month 12 - 24</span>
            Open self-serve portal (PLG loop), cross-sell Aether AI scanning modules.
          </div>
        </div>
      </div>
    </div>
  );
}
