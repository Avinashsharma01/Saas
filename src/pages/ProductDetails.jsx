import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Cpu, Terminal, User, Sparkles, Database, BarChart3 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { productDetailsData } from '../data/productDetails';

export default function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { themeClasses } = useTheme();

  // Find product by id (slug)
  const productInfo = productDetailsData[productId];

  if (!productInfo) {
    return (
      <div className="text-center py-16 space-y-4">
        <h2 className="text-2xl font-black text-white">Module Details Not Found</h2>
        <p className="text-gray-400">The product module slug '{productId}' does not exist in the Syntra OS specification.</p>
        <button
          onClick={() => navigate('/product')}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-lg text-sm transition"
        >
          Return to Product Ecosystem
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Breadcrumb / Back Navigation */}
      <div>
        <Link
          to="/product"
          className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition group mb-4"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Product Ecosystem
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-mono block">
              Syntra OS Module Specification
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-1">
              {productInfo.name}
            </h1>
            <p className="text-indigo-300 font-mono text-sm mt-1">{productInfo.tagline}</p>
          </div>
          <div className="bg-[#1e293b] px-4 py-2 rounded-lg border border-gray-800 shrink-0">
            <span className="text-[10px] text-gray-500 uppercase font-mono block">Primary Target Persona</span>
            <span className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
              <User className="h-3.5 w-3.5 text-indigo-400" /> {productInfo.personas[0]}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Description & Features */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Details & Code Schema */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* WHAT THIS SOFTWARE DOES */}
          <div className="glass-panel p-6 rounded-xl border border-gray-800/80 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-full blur-2xl"></div>
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-400" /> What This Software Does
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              {productInfo.description}
            </p>

            {/* Core Action Points */}
            <div className="space-y-4">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider font-mono block">
                Key Operations & Capabilities
              </span>
              <div className="grid sm:grid-cols-1 gap-3">
                {productInfo.features.map((feat, i) => {
                  const [title, desc] = feat.split(':');
                  return (
                    <div key={i} className="flex items-start gap-3 bg-[#0b0f19]/80 p-3 rounded-lg border border-gray-850">
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-sm text-white block">{title.trim()}</strong>
                        {desc && <span className="text-xs text-gray-400 block mt-1 leading-relaxed">{desc.trim()}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Database Schema Panel */}
          <div className="bg-slate-950 rounded-xl border border-gray-850 overflow-hidden">
            <div className="bg-[#0f172a] px-4 py-2.5 border-b border-gray-800 flex items-center justify-between text-xs">
              <span className="font-mono text-gray-400 flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-indigo-400" /> Database Schema Concept
              </span>
              <span className="text-gray-500 font-mono text-[10px] uppercase">PostgreSQL DDL</span>
            </div>
            <pre className="p-4 overflow-x-auto text-[11px] font-mono text-indigo-200 leading-relaxed bg-[#0b0f19]/60">
              <code>{productInfo.schema}</code>
            </pre>
          </div>
        </div>

        {/* Right Col: Targets & Roadmap */}
        <div className="space-y-6">
          {/* Target Audience & Metrics */}
          <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800 space-y-4">
            <h4 className="text-xs text-gray-500 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-indigo-400" /> Targets & Metrics
            </h4>
            
            <div className="space-y-3">
              <div>
                <span className="text-[10px] text-gray-500 font-mono block uppercase">Target Personas</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {productInfo.personas.map((pers, i) => (
                    <span key={i} className="bg-[#1e293b] text-gray-300 text-[10px] px-2 py-0.5 rounded border border-gray-800">
                      {pers}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-gray-800">
                <span className="text-[10px] text-gray-500 font-mono block uppercase">Key Success Metrics</span>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed flex items-start gap-1">
                  <BarChart3 className="h-3.5 w-3.5 text-indigo-400 shrink-0 mt-0.5" />
                  <span>{productInfo.metrics}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Technical Environment */}
          <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800">
            <h4 className="text-xs text-gray-500 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5 mb-3">
              <Terminal className="h-3.5 w-3.5 text-indigo-400" /> Technical Environment
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed font-mono bg-[#0b0f19] p-3 rounded border border-gray-850">
              {productInfo.techStack}
            </p>
          </div>

          {/* Launch Roadmap */}
          <div className="bg-slate-900/40 p-6 rounded-xl border border-gray-800 space-y-4">
            <h4 className="text-xs text-gray-500 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-purple-400" /> Launch Strategy
            </h4>
            <div className="space-y-3 text-xs">
              <div className="border-l-2 border-indigo-500 pl-3">
                <span className="font-bold text-white block uppercase text-[10px]">MVP Release Target</span>
                <p className="text-gray-400 mt-0.5">{productInfo.roadmap.mvp}</p>
              </div>
              <div className="border-l-2 border-purple-500 pl-3">
                <span className="font-bold text-white block uppercase text-[10px]">Post-MVP Roadmap</span>
                <p className="text-gray-400 mt-0.5">{productInfo.roadmap.future}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
