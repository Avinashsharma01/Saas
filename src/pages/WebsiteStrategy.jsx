import React from 'react';
import { Network, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function WebsiteStrategy() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 5 — Website Strategy</span>
        <h1 className="text-3xl font-extrabold text-white">Sitemap & Page Conversion Goals</h1>
        <p className="text-gray-400 mt-2">
          Building a high-converting web interface that speaks to business owners, CAs, developers, and enterprise IT buyers simultaneously.
        </p>
      </div>

      {/* Visual Sitemap Structure */}
      <div className="glass-panel p-6 rounded-xl border border-gray-800 space-y-6">
        <h3 className="text-white font-bold flex items-center gap-2">
          <Network className="h-5 w-5 text-indigo-400" /> Souvina Core Web Sitemap
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="bg-[#0b0f19] p-4 rounded-lg border border-gray-800">
            <span className="text-white font-bold block mb-2 uppercase font-mono">1. Entry & Conversion</span>
            <ul className="space-y-1.5 text-gray-400">
              <li>• Home (Unified Value Prop)</li>
              <li>• Waitlist & Request Access</li>
              <li>• Pricing (Transparent/SME tiers)</li>
              <li>• Interactive Platform Demo</li>
            </ul>
          </div>

          <div className="bg-[#0b0f19] p-4 rounded-lg border border-gray-800">
            <span className="text-white font-bold block mb-2 uppercase font-mono">2. Product Core</span>
            <ul className="space-y-1.5 text-gray-400">
              <li>• Souvina Ledger (GST/Invoicing)</li>
              <li>• Souvina Omni (CRM/WhatsApp)</li>
              <li>• Souvina StockFlow (Inventory)</li>
              <li>• Aether AI (Copilot & OCR)</li>
            </ul>
          </div>

          <div className="bg-[#0b0f19] p-4 rounded-lg border border-gray-800">
            <span className="text-white font-bold block mb-2 uppercase font-mono">3. Ecosystem</span>
            <ul className="space-y-1.5 text-gray-400">
              <li>• Solutions by Industry</li>
              <li>• CA Partner Portal</li>
              <li>• Souvina Nexus (App Marketplace)</li>
              <li>• Developer Documentation</li>
            </ul>
          </div>

          <div className="bg-[#0b0f19] p-4 rounded-lg border border-gray-800">
            <span className="text-white font-bold block mb-2 uppercase font-mono">4. Corporate & Security</span>
            <ul className="space-y-1.5 text-gray-400">
              <li>• DPDP Compliance / Security</li>
              <li>• Cloud Infrastructure</li>
              <li>• Investor Relations</li>
              <li>• System Status</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Conversion Strategy */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
          <h4 className="text-white font-bold mb-3">Key Conversion Hooks</h4>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-1 shrink-0" />
              <span><strong>The Interactive TCO Calculator:</strong> Let owners check how much they spend on 5 separate SaaS subscriptions vs Souvina.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 mt-1 shrink-0" />
              <span><strong>Instant Sandbox:</strong> No credit card signup. A single click lands them in a mocked retail store dashboard so they can test barcode billing.</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
          <h4 className="text-white font-bold mb-3">CA Partnership Program</h4>
          <p className="text-sm text-gray-300 leading-relaxed mb-3">
            By offering Chartered Accountants a free audit platform, we bypass high advertising costs. The website will have a dedicated "Souvina for CAs" portal offering training, certifications, and client discount codes.
          </p>
        </div>
      </div>
    </div>
  );
}
