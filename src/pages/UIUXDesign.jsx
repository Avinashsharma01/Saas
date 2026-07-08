import React from 'react';
import { Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function UIUXDesign() {
  const { colorTheme, themeClasses } = useTheme();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 7 — UI/UX Design</span>
        <h1 className="text-3xl font-extrabold text-white">Design Token System</h1>
        <p className="text-gray-400 mt-2">
          Souvina's design language focuses on dark mode hierarchy, high contrast borders, clear typography, and subtle gradients that highlight critical metrics.
        </p>
      </div>

      {/* Design Language Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-850">
          <h3 className="text-white font-bold text-lg mb-4">Typography & Styling Guidelines</h3>
          <div className="space-y-4 text-sm text-gray-300">
            <div>
              <span className="text-xs text-gray-500 font-mono block uppercase">Base Font Family</span>
              <span className="text-white font-semibold">Plus Jakarta Sans / Inter</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 font-mono block uppercase">Data & Monospace Font</span>
              <span className="text-white font-semibold font-mono">JetBrains Mono</span>
            </div>
            <div>
              <span className="text-xs text-gray-500 font-mono block uppercase">Border Philosophy</span>
              <span className="text-white font-semibold">1px fine border lines (`border-gray-800/80` or `border-indigo-500/20` matching Dark Theme dashboards)</span>
            </div>
          </div>
        </div>

        {/* Color Swatch Simulator */}
        <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
          <h3 className="text-white font-bold text-lg mb-4">Brand Color Palette (Simulate Active Accent)</h3>
          <div className="grid grid-cols-4 gap-3">
            <div className="flex flex-col gap-1 items-center">
              <div className="h-10 w-full rounded bg-[#0b0f19] border border-gray-800"></div>
              <span className="text-[10px] text-gray-500 font-mono">Canvas</span>
            </div>
            <div className="flex flex-col gap-1 items-center">
              <div className="h-10 w-full rounded bg-[#0f172a] border border-gray-700"></div>
              <span className="text-[10px] text-gray-500 font-mono">Panel</span>
            </div>
            <div className="flex flex-col gap-1 items-center">
              <div className={`h-10 w-full rounded bg-indigo-500 transition shadow ${colorTheme === 'indigo' ? 'ring-2 ring-white' : ''}`}></div>
              <span className="text-[10px] text-gray-500 font-mono">Indigo</span>
            </div>
            <div className="flex flex-col gap-1 items-center">
              <div className={`h-10 w-full rounded bg-emerald-500 transition shadow ${colorTheme === 'emerald' ? 'ring-2 ring-white' : ''}`}></div>
              <span className="text-[10px] text-gray-500 font-mono">Emerald</span>
            </div>
          </div>

          <div className="bg-[#0b0f19] p-3 rounded mt-4 border border-gray-850 text-xs text-gray-400 font-mono">
            Active Accent Token CSS: <code className="text-indigo-400">var(--accent-color: {themeClasses.accent === 'indigo' ? '#6366f1' : themeClasses.accent === 'emerald' ? '#10b981' : '#06b6d4'})</code>
          </div>
        </div>
      </div>

      {/* Dashboard Layout Strategy */}
      <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
        <h3 className="text-white font-bold text-lg mb-4">Responsive Wireframe Architecture</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-400">
          <div className="bg-slate-950 p-4 rounded border border-gray-800">
            <span className="text-white font-semibold block mb-1">Mobile Viewport</span>
            Single column, persistent bottom sheet for bar-code trigger scans, compact header, optimized for cheap Android mobile devices.
          </div>
          <div className="bg-slate-950 p-4 rounded border border-gray-800">
            <span className="text-white font-semibold block mb-1">Tablet Layout</span>
            Split-pane navigation, master list view (for order logs/tables), billing layout with side-drawer panel summary receipts.
          </div>
          <div className="bg-slate-950 p-4 rounded border border-gray-800">
            <span className="text-white font-semibold block mb-1">Desktop Layout</span>
            Full-height multi-app dashboard, left persistent control pane, canvas panels for widgets, multi-window report tables.
          </div>
        </div>
      </div>
    </div>
  );
}
