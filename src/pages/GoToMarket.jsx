import React from 'react';
import { Compass } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { goToMarket } from '../data/blueprint';

export default function GoToMarket() {
  const { themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 12 — Go-to-Market Strategy</span>
        <h1 className="text-3xl font-extrabold text-white">Scaling Acquisition Channels</h1>
        <p className="text-gray-400 mt-2">
          Phased channels structured to capture early client validation and scale rapidly via product loops.
        </p>
      </div>

      {/* Phased Approach Accordions */}
      <div className="space-y-4">
        {goToMarket.map((gtm, i) => (
          <div key={i} className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
            <span className="text-[10px] text-indigo-400 uppercase font-mono font-bold block mb-1">Phase {i + 1}</span>
            <h3 className="text-lg font-bold text-white mb-4">{gtm.phase}</h3>
            <ul className="space-y-3">
              {gtm.methods.map((method, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded font-mono shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{method}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
