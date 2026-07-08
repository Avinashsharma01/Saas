import React from 'react';
import { Globe, BarChart3, TrendingUp, Star } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { marketResearch } from '../data/blueprint';

export default function MarketResearch() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 1 — Market Research</span>
        <h1 className="text-3xl font-extrabold text-white">TAM, SAM, SOM & Macro Opportunities</h1>
        <p className="text-gray-400 mt-2">{marketResearch.summary}</p>
      </div>

      {/* Financial Gauges */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(marketResearch.metrics).map(([key, metric]) => (
          <div key={key} className="bg-slate-900/70 p-5 rounded-xl border border-gray-800">
            <span className="text-xs uppercase text-gray-500 font-mono block mb-1">{key}</span>
            <span className="text-2xl font-black text-white font-mono block">{metric.value}</span>
            <span className="text-xs text-gray-400 mt-2 block leading-relaxed">{metric.desc}</span>
          </div>
        ))}
      </div>

      {/* Interactive Sizing Graphic Chart */}
      <div className="glass-panel p-6 rounded-xl border border-gray-800">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-indigo-400" /> Market Capture Target Visualizer
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>TAM (Total Indian & Global Mid-Market Target - 2030)</span>
              <span className="font-mono text-white">$18.5 B</span>
            </div>
            <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600" style={{ width: '100%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>SAM (GST-registered Compliant SMEs in India)</span>
              <span className="font-mono text-white">$5.2 B (28.1% of TAM)</span>
            </div>
            <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-400" style={{ width: '28.1%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>SOM (Souvina target market capture at year 5 scale)</span>
              <span className="font-mono text-white">$850 M (4.6% of TAM / 16.3% of SAM)</span>
            </div>
            <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400" style={{ width: '4.6%' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Growth Trends */}
        <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800/80">
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-400" /> Key Growth Drivers in India
          </h3>
          <div className="space-y-4">
            {marketResearch.trends.map((trend, i) => (
              <div key={i} className="border-l-2 border-indigo-500 pl-4 py-1">
                <h4 className="text-sm font-semibold text-white">{trend.title}</h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">{trend.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Opportunity Scoring Table */}
        <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800/80">
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-400" /> High-Opportunity Segments
          </h3>
          <div className="space-y-3">
            {marketResearch.opportunities.map((opp, idx) => (
              <div key={idx} className="flex items-start justify-between bg-slate-950/60 p-3 rounded-lg border border-gray-800/60">
                <div className="max-w-[75%]">
                  <span className="text-sm font-semibold text-white block">{opp.industry}</span>
                  <span className="text-xs text-gray-400 mt-1 block leading-tight">{opp.reason}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-500 block uppercase font-mono">Score</span>
                  <span className="text-md font-bold text-indigo-400 font-mono">{opp.score}/10</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Digital Maturity Grid */}
      <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
        <h3 className="text-white font-bold text-lg mb-4">Adoption & Segmentation Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 font-mono uppercase">
                <th className="pb-3">SME Segment</th>
                <th className="pb-3">Digital Adoption Status</th>
                <th className="pb-3">CAGR Growth</th>
                <th className="pb-3">Strategic Potential</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {marketResearch.marketMaturity.map((mat, i) => (
                <tr key={i} className="text-gray-300">
                  <td className="py-4 font-semibold text-white">{mat.segment}</td>
                  <td className="py-4">{mat.adoption}</td>
                  <td className="py-4 font-mono text-green-400">{mat.growthRate}</td>
                  <td className="py-4 text-gray-400">{mat.potential}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
