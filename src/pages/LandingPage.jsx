import React from 'react';
import { Code, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { landingPageContent } from '../data/blueprint';

export default function LandingPage() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 6 — Landing Page Content</span>
        <h1 className="text-3xl font-extrabold text-white">Stripe-Grade Copywriting Strategy</h1>
        <p className="text-gray-400 mt-2">
          Premium SaaS layouts require bold value propositions, minimalist design, interactive showcase panels, and strong customer validation.
        </p>
      </div>

      {/* Live Preview Block */}
      <div className="border border-indigo-500/20 bg-slate-950/80 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-slate-900 px-4 py-2 border-b border-gray-800 flex items-center gap-1.5 text-xs text-gray-500">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-green-500"></div>
          <span className="ml-3 font-mono tracking-tight text-gray-400">Souvina.com/preview</span>
        </div>

        <div className="p-8 md:p-16 text-center max-w-3xl mx-auto space-y-6">
          <span className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs px-3 py-1 rounded-full font-mono uppercase tracking-wider">
            {landingPageContent.hero.badge}
          </span>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {landingPageContent.hero.title}
          </h2>

          <p className="text-gray-400 text-md md:text-lg max-w-xl mx-auto leading-relaxed">
            {landingPageContent.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <button className="bg-indigo-600 text-white font-bold px-6 py-3 rounded-lg text-sm hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/30">
              {landingPageContent.hero.ctaPrimary}
            </button>
            <button className="bg-[#1e293b] text-gray-300 font-semibold px-6 py-3 rounded-lg text-sm hover:text-white border border-gray-800 transition">
              {landingPageContent.hero.ctaSecondary}
            </button>
          </div>

          {/* Micro Statistics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12 border-t border-gray-900 text-left">
            {landingPageContent.stats.map((stat, idx) => (
              <div key={idx}>
                <span className="text-xl md:text-2xl font-black text-white font-mono block">{stat.figure}</span>
                <span className="text-[10px] text-gray-400 uppercase font-semibold leading-relaxed mt-0.5 block">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* The Three Core Sins Souvina Addresses */}
      <div className="grid md:grid-cols-3 gap-6">
        {landingPageContent.problems.map((prob, idx) => (
          <div key={idx} className="bg-slate-900/30 p-6 rounded-xl border border-gray-800">
            <span className="text-xs text-red-400 uppercase font-mono font-bold block mb-2">Problem {idx + 1}</span>
            <h4 className="text-white font-bold text-md mb-2">{prob.title}</h4>
            <p className="text-xs text-gray-400 leading-relaxed">{prob.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
