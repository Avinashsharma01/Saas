import React, { useState, useMemo } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { risks } from '../data/blueprint';

export default function Risks() {
  const { themeClasses } = useTheme();
  const [riskCategoryFilter, setRiskCategoryFilter] = useState('all');

  // Unique categories of risks
  const riskCategories = useMemo(() => {
    const categories = risks.map(r => r.category);
    return ['all', ...new Set(categories)];
  }, []);

  const filteredRisks = useMemo(() => {
    if (riskCategoryFilter === 'all') return risks;
    return risks.filter(r => r.category === riskCategoryFilter);
  }, [riskCategoryFilter]);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 13 — Risk Analysis</span>
          <h1 className="text-3xl font-extrabold text-white">The Skeptical Investor Review</h1>
          <p className="text-gray-400 mt-2">
            Critical self-assessment detailing startup failure risks and mitigation systems.
          </p>
        </div>

        {/* Risk Category Filter */}
        <div className="flex flex-wrap gap-1 bg-[#1e293b] p-1 rounded-md border border-gray-800 text-xs">
          {riskCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setRiskCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded transition capitalize ${
                riskCategoryFilter === cat ? 'bg-indigo-600 text-white font-semibold' : 'text-gray-400'
              }`}
            >
              {cat === 'all' ? 'All Risks' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Risk Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredRisks.map((r, idx) => (
          <div key={idx} className="bg-slate-900/40 p-6 rounded-xl border border-gray-800 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[10px] text-red-400 uppercase font-mono font-bold block mb-1">
                {r.category}
              </span>
              <h4 className="text-white font-bold text-sm mb-2">{r.risk}</h4>
            </div>

            <div className="bg-green-500/5 p-4 rounded border border-green-500/20">
              <span className="text-[10px] text-green-400 font-bold uppercase block mb-1 font-mono">MITIGATION STRATEGY</span>
              <p className="text-xs text-gray-300 leading-relaxed">{r.mitigation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
