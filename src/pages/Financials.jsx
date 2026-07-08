import React, { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { financialProjections } from '../data/blueprint';

export default function Financials() {
  const { themeClasses } = useTheme();
  const [financialYear, setFinancialYear] = useState('Year 3');
  const [financialScenario, setFinancialScenario] = useState('expected');

  // Custom calculator states
  const [customACV, setCustomACV] = useState(15000); // ₹15,000 avg ACV
  const [customCustomers, setCustomCustomers] = useState(2500); // 2,500 active SMEs
  const [customMargin, setCustomMargin] = useState(35); // 35% margin

  // Custom UI calculator calculation
  const customARR = useMemo(() => {
    return customACV * customCustomers;
  }, [customACV, customCustomers]);

  const customProfit = useMemo(() => {
    return (customARR * (customMargin / 100));
  }, [customARR, customMargin]);

  const selectedYearData = useMemo(() => {
    return financialProjections.stages.find(stage => stage.year === financialYear)?.scenario[financialScenario];
  }, [financialYear, financialScenario]);

  const formatCurrency = (val) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    }
    if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakhs`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 10 — Financial Analysis</span>
        <h1 className="text-3xl font-extrabold text-white">Dynamic Financial Projections</h1>
        <p className="text-gray-400 mt-2">{financialProjections.assumptions}</p>
      </div>

      {/* Interactive Forecast Selector */}
      <div className="glass-panel p-6 rounded-xl border border-gray-850 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="text-xs uppercase text-gray-500 font-mono block mb-2">Select Target Timeline</label>
            <div className="flex rounded-lg bg-slate-950 p-1 border border-gray-800">
              {['Year 1', 'Year 3', 'Year 5', 'Year 10'].map((y) => (
                <button
                  key={y}
                  onClick={() => setFinancialYear(y)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${financialYear === y ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-200'}`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase text-gray-500 font-mono block mb-2">Scenario Model</label>
            <div className="flex rounded-lg bg-slate-950 p-1 border border-gray-800">
              {['conservative', 'expected', 'optimistic'].map((scen) => (
                <button
                  key={scen}
                  onClick={() => setFinancialScenario(scen)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition capitalize ${financialScenario === scen ? 'bg-indigo-600 text-white shadow-md' : 'text-gray-400 hover:text-gray-200'}`}
                >
                  {scen}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Readout Cards */}
        <div className="bg-[#0b0f19] p-4 rounded-xl border border-gray-800 text-right min-w-[200px]">
          <span className="text-[10px] text-gray-500 uppercase font-mono block">RUN-RATE ARR TARGET</span>
          <span className={`text-2xl font-black font-mono block mt-1 ${themeClasses.primary}`}>
            {selectedYearData?.arr}
          </span>
          <span className="text-xs text-gray-400 mt-1 block">Active SME Customers: {selectedYearData?.customers}</span>
        </div>
      </div>

      {/* Selected Projections Summary */}
      <div className="grid sm:grid-cols-3 gap-6">
        <div className="bg-slate-900/40 p-5 rounded-xl border border-gray-800">
          <span className="text-xs uppercase text-gray-500 font-mono block">Acquisition Goal</span>
          <span className="text-2xl font-bold text-white mt-1 block font-mono">{selectedYearData?.customers} SMEs</span>
          <span className="text-xs text-gray-400 mt-2 block leading-relaxed">Representing verified paying tenant workspace profiles.</span>
        </div>
        <div className="bg-slate-900/40 p-5 rounded-xl border border-gray-800">
          <span className="text-xs uppercase text-gray-500 font-mono block">Projected Cash Burn</span>
          <span className="text-2xl font-bold text-red-400 mt-1 block font-mono">{selectedYearData?.cost}</span>
          <span className="text-xs text-gray-400 mt-2 block leading-relaxed">Includes product engineering, database scaling, and customer success teams.</span>
        </div>
        <div className="bg-slate-900/40 p-5 rounded-xl border border-gray-800">
          <span className="text-xs uppercase text-gray-500 font-mono block">Operational EBITDA Margin</span>
          <span className={`text-2xl font-bold mt-1 block font-mono ${selectedYearData?.margin.includes('Negative') ? 'text-orange-400' : 'text-green-400'}`}>
            {selectedYearData?.margin}
          </span>
          <span className="text-xs text-gray-400 mt-2 block leading-relaxed">Expected efficiency margins under SaaS volume leverage.</span>
        </div>
      </div>

      {/* Interactive Target Sandbox Calculator */}
      <div className="glass-panel p-6 rounded-xl border border-indigo-500/20">
        <h3 className="text-md font-bold text-white mb-4 flex items-center gap-2">
          <Calculator className="h-5 w-5 text-indigo-400" /> Interactive Unit-Economic Sandbox (Build Your Scenario)
        </h3>
        <p className="text-xs text-gray-400 mb-6">
          Adjust average contract values and volume metrics to calculate run-rate outcomes.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="text-xs uppercase text-gray-400 font-mono flex justify-between mb-2">
              <span>Avg annual Contract Value (ACV)</span>
              <span className="text-indigo-400 font-semibold">{formatCurrency(customACV)}</span>
            </label>
            <input
              type="range"
              min="5000"
              max="100000"
              step="5000"
              value={customACV}
              onChange={(e) => setCustomACV(Number(e.target.value))}
              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
              <span>₹5k (Base Invoicing)</span>
              <span>₹100k (Global ERP Suite)</span>
            </div>
          </div>

          <div>
            <label className="text-xs uppercase text-gray-400 font-mono flex justify-between mb-2">
              <span>Active Paying Customers</span>
              <span className="text-indigo-400 font-semibold">{customCustomers.toLocaleString()} SMEs</span>
            </label>
            <input
              type="range"
              min="100"
              max="100000"
              step="100"
              value={customCustomers}
              onChange={(e) => setCustomCustomers(Number(e.target.value))}
              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
              <span>100 Shops</span>
              <span>100k+ Large Scale Network</span>
            </div>
          </div>

          <div>
            <label className="text-xs uppercase text-gray-400 font-mono flex justify-between mb-2">
              <span>Estimated Profit Margin</span>
              <span className="text-indigo-400 font-semibold">{customMargin}%</span>
            </label>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={customMargin}
              onChange={(e) => setCustomMargin(Number(e.target.value))}
              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
              <span>5% (Heavy CAC)</span>
              <span>60% (Mature Scale)</span>
            </div>
          </div>
        </div>

        {/* Calculation Outputs */}
        <div className="bg-[#0b0f19] p-5 rounded-lg border border-gray-850 mt-6 grid sm:grid-cols-3 gap-4 text-center">
          <div>
            <span className="text-[10px] text-gray-500 font-mono block">RUN-RATE ARR OUTCOME</span>
            <span className="text-xl font-bold text-white font-mono mt-1 block">
              {formatCurrency(customARR)}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-mono block">MONTHLY REVENUE (MRR)</span>
            <span className="text-xl font-bold text-white font-mono mt-1 block">
              {formatCurrency(customARR / 12)}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-mono block">ESTIMATED NET OPERATING PROFIT</span>
            <span className="text-xl font-bold text-green-400 font-mono mt-1 block">
              {formatCurrency(customProfit)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
