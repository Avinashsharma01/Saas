import React, { useState, useMemo } from 'react';
import { AlertTriangle, ShieldAlert, Cpu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { customerResearch } from '../data/blueprint';

export default function CustomerWorkflows() {
  const { themeClasses } = useTheme();
  const [selectedIndustry, setSelectedIndustry] = useState(customerResearch.industries[0].id);

  const activeIndustryData = useMemo(() => {
    return customerResearch.industries.find(ind => ind.id === selectedIndustry);
  }, [selectedIndustry]);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 2 — Ground-Level Customer Research</span>
        <h1 className="text-3xl font-extrabold text-white">Daily Workflows & Frustrations</h1>
        <p className="text-gray-400 mt-2">
          Deep analysis of the operational bottlenecks, legacy technology systems, and manual overhead of core SME industries in India. Ranked by business opportunity.
        </p>
      </div>

      {/* Interactive Industry Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {customerResearch.industries.map((ind) => (
          <button
            key={ind.id}
            onClick={() => setSelectedIndustry(ind.id)}
            className={`p-3 rounded-lg border text-left transition-all ${selectedIndustry === ind.id
                ? `${themeClasses.border} ${themeClasses.bg} shadow-inner`
                : 'border-gray-800 hover:border-gray-700 bg-slate-900/30'
              }`}
          >
            <span className="text-[10px] text-gray-500 font-bold block uppercase font-mono">Rank #{ind.rank}</span>
            <span className="text-sm font-bold text-white block truncate">{ind.name}</span>
            <span className="text-xs text-indigo-400 font-mono mt-1 block">Score: {ind.opportunityScore}</span>
          </button>
        ))}
      </div>

      {/* Active Industry Detail Card */}
      {activeIndustryData && (
        <div className="glass-panel rounded-xl p-8 border border-gray-800 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-800 pb-6 mb-6">
            <div>
              <span className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full font-mono font-semibold uppercase tracking-wider border border-indigo-500/30">
                OPPORTUNITY RANK #{activeIndustryData.rank}
              </span>
              <h2 className="text-2xl font-bold text-white mt-2">{activeIndustryData.name} Workspace</h2>
            </div>
            <div className="text-right">
              <span className="text-xs text-gray-500 block font-mono">VIABILITY INDEX</span>
              <span className="text-3xl font-black text-green-400 font-mono">{activeIndustryData.opportunityScore}/10</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="text-xs uppercase text-gray-500 tracking-wider font-mono mb-2">Operational Workflow</h4>
                <p className="text-sm text-gray-200 leading-relaxed bg-[#0b0f19]/70 p-4 rounded-lg border border-gray-800 font-mono">
                  {activeIndustryData.workflow}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase text-gray-500 tracking-wider font-mono mb-2">Current Legacy Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {activeIndustryData.currentStack.split(',').map((stack, i) => (
                    <span key={i} className="bg-gray-800/80 text-gray-300 text-xs px-3 py-1 rounded border border-gray-700">
                      {stack.trim()}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs uppercase text-red-400 tracking-wider font-mono mb-2 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> Core Frustrations
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed pl-3 border-l-2 border-red-500">
                  {activeIndustryData.frustrations}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-orange-500/5 p-5 rounded-xl border border-orange-500/20">
                <h4 className="text-xs uppercase text-orange-400 tracking-wider font-mono mb-2 flex items-center gap-1">
                  <ShieldAlert className="h-3.5 w-3.5" /> High-Cost Manual Tasks
                </h4>
                <p className="text-sm text-orange-100/90 leading-relaxed">
                  {activeIndustryData.manualWork}
                </p>
              </div>

              <div className="bg-purple-500/5 p-5 rounded-xl border border-purple-500/20">
                <h4 className="text-xs uppercase text-purple-400 tracking-wider font-mono mb-2 flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5" /> Aether AI Automation Target
                </h4>
                <p className="text-sm text-purple-100/90 leading-relaxed">
                  {activeIndustryData.aiOpportunity}
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-lg border border-gray-800 text-xs text-gray-400">
                <span className="text-white font-semibold block mb-1">Deep Research Recommendation:</span>
                Targeting this segment with unified databases allows Souvina to replace {activeIndustryData.currentStack.split(',')[0]} and reduce operational overhead by up to 40%.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Extended Industry List Callout */}
      <div className="bg-slate-900/30 p-5 rounded-xl border border-gray-800">
        <h4 className="text-sm font-semibold text-white mb-2">Analysis Scope (24 Sectors Audited)</h4>
        <p className="text-xs text-gray-400 leading-relaxed">
          Our comprehensive ground-level research covers: Coaching Institutes, Schools, Hospitals, Gyms, Salons, Automobile Dealers, Warehouses, Logistics, Hotels, and 15 other localized verticals. Each sector follows a custom modular preset mapping back to the **Souvina CoreOS** data kernel.
        </p>
      </div>
    </div>
  );
}
