import React from 'react';
import { TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { successProbability } from '../data/blueprint';

export default function SuccessProbability() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 11 — Success Probability</span>
        <h1 className="text-3xl font-extrabold text-white">ARR Milestones & Probabilities</h1>
        <p className="text-gray-400 mt-2">
          An objective, evidence-based assessment of Souvina reaching scaling milestones, analyzing core blockers and requirements.
        </p>
      </div>

      {/* Milestones Gauges Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {successProbability.milestones.map((ms, idx) => (
          <div key={idx} className="bg-slate-900/50 p-6 rounded-xl border border-gray-800 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-bold text-white font-mono">{ms.target}</span>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${ms.probability >= 60 ? 'bg-green-500/10 text-green-400' :
                    ms.probability >= 30 ? 'bg-yellow-500/10 text-yellow-400' : 'bg-red-500/10 text-red-400'
                  }`}>
                  {ms.probability}% Probability
                </span>
              </div>

              {/* Custom percentage bar */}
              <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                <div className={`h-full ${ms.probability >= 60 ? 'bg-green-500' :
                    ms.probability >= 30 ? 'bg-yellow-500' : 'bg-red-500'
                  }`} style={{ width: `${ms.probability}%` }}></div>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed border-t border-gray-800 pt-4">
              {ms.criteria}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
