import React from 'react';
import { Layers } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { marketResearch, namingStrategy } from '../data/blueprint';

export default function Header() {
  const { colorTheme, setColorTheme, themeClasses } = useTheme();

  return (
    <header className="border-b border-gray-800 bg-[#0f172a]/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-gradient-to-tr ${themeClasses.gradient} text-white shadow-lg`}>
          <Layers className="h-6 w-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-xl tracking-tight text-white font-mono">Souvina</span>
            <span className="bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded font-medium border border-indigo-500/30">
              BUSINESS OS BLUEPRINT
            </span>
          </div>
          <p className="text-[10px] text-gray-400 tracking-wider font-mono">CONFIDENTIAL STRATEGIC PLAN • 2026</p>
        </div>
      </div>

      {/* Global Key Metrics Overview Panel */}
      <div className="hidden lg:flex items-center gap-6 text-xs border-l border-gray-800 pl-6">
        <div className="flex flex-col">
          <span className="text-gray-400">GLOBAL TAM</span>
          <span className="text-white font-bold font-mono text-sm">{marketResearch.metrics.tam.value}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-gray-400">CAGR FORECAST</span>
          <span className="text-white font-bold font-mono text-sm text-green-400">{marketResearch.metrics.cagr.value}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-gray-400">PROPOSED BRAND</span>
          <span className="text-white font-bold font-mono text-sm text-indigo-400">{namingStrategy.companyName}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-gray-400">AI CORE</span>
          <span className="text-white font-bold font-mono text-sm text-purple-400">Aether AI</span>
        </div>
      </div>

      {/* Theme Control */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 bg-[#1e293b] p-1 rounded-md border border-gray-800 text-xs">
          <button
            onClick={() => setColorTheme('indigo')}
            className={`px-2 py-1 rounded transition ${colorTheme === 'indigo' ? 'bg-indigo-600 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
          >
            Classic Blue
          </button>
          <button
            onClick={() => setColorTheme('emerald')}
            className={`px-2 py-1 rounded transition ${colorTheme === 'emerald' ? 'bg-emerald-600 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
          >
            Sleek Green
          </button>
          <button
            onClick={() => setColorTheme('cyan')}
            className={`px-2 py-1 rounded transition ${colorTheme === 'cyan' ? 'bg-cyan-600 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
          >
            Cyber Cyan
          </button>
        </div>
      </div>
    </header>
  );
}
