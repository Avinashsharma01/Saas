import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { productEcosystem } from '../data/blueprint';

const getProductSlug = (name) => {
  const mapping = {
    "Souvina CoreOS": "Souvina-coreos",
    "Souvina Ledger": "Souvina-ledger",
    "Souvina StockFlow": "Souvina-stockflow",
    "Souvina Omni": "Souvina-omni",
    "Souvina POS": "Souvina-pos",
    "Souvina GST": "Souvina-gst",
    "Souvina People": "Souvina-people",
    "Souvina Marketing": "Souvina-marketing",
    "Souvina Analytics": "Souvina-analytics",
    "Aether AI Assistant": "aether-ai-assistant",
    "Souvina Projects": "Souvina-projects",
    "Souvina Documents": "Souvina-documents",
    "Souvina Chat": "Souvina-chat",
    "Souvina Nexus (Marketplace)": "Souvina-nexus",
    "Souvina DevForge": "Souvina-devforge",
    "Souvina Customer Portal": "Souvina-customer-portal",
    "Souvina Vendor Portal": "Souvina-vendor-portal",
    "Souvina Partner Portal": "Souvina-partner-portal"
  };
  return mapping[name] || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
};

export default function ProductEcosystem() {
  const { themeClasses } = useTheme();
  const [productFilter, setProductFilter] = useState('all');

  const filteredProducts = useMemo(() => {
    if (productFilter === 'all') return productEcosystem.products;
    return productEcosystem.products.filter(p => p.priority.toLowerCase().includes(productFilter) || p.category.toLowerCase().includes(productFilter));
  }, [productFilter]);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest block mb-2">Part 3 — Product Ecosystem</span>
          <h1 className="text-3xl font-extrabold text-white">Souvina Integrated Modules</h1>
          <p className="text-gray-400 mt-1">{productEcosystem.coreConcept}</p>
        </div>

        {/* Interactive Filter Control */}
        <div className="flex items-center gap-2 bg-[#1e293b] p-1 rounded-md border border-gray-800 text-xs self-start lg:self-center">
          <button
            onClick={() => setProductFilter('all')}
            className={`px-3 py-1.5 rounded transition ${productFilter === 'all' ? 'bg-indigo-600 text-white font-semibold' : 'text-gray-400'}`}
          >
            All Modules
          </button>
          <button
            onClick={() => setProductFilter('p0')}
            className={`px-3 py-1.5 rounded transition ${productFilter === 'p0' ? 'bg-indigo-600 text-white font-semibold' : 'text-gray-400'}`}
          >
            Priority P0
          </button>
          <button
            onClick={() => setProductFilter('core')}
            className={`px-3 py-1.5 rounded transition ${productFilter === 'core' ? 'bg-indigo-600 text-white font-semibold' : 'text-gray-400'}`}
          >
            Core Apps
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((prod, idx) => {
          const slug = getProductSlug(prod.name);
          return (
            <Link
              key={idx}
              to={`/product/${slug}`}
              className="bg-slate-900/60 rounded-xl border border-gray-800 p-6 flex flex-col justify-between hover:border-indigo-500/50 hover:bg-slate-900/90 transition-all group duration-300 transform hover:-translate-y-1 block cursor-pointer"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs uppercase font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                    {prod.priority}
                  </span>
                  <span className="text-[10px] text-gray-500 uppercase font-mono font-bold">
                    {prod.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-400 transition">{prod.name}</h3>
                <p className="text-xs text-gray-400 mb-4 leading-relaxed">{prod.purpose}</p>

                <div className="border-t border-gray-800/80 pt-4 mb-4">
                  <span className="text-[10px] uppercase font-semibold text-gray-500 block mb-1">Key Scope</span>
                  <p className="text-xs text-gray-300 leading-relaxed font-mono">{prod.features}</p>
                </div>
              </div>

              <div className="bg-[#0b0f19]/80 p-3 rounded-lg border border-gray-800/80 flex justify-between items-center">
                <div>
                  <span className="text-[10px] uppercase font-bold text-indigo-400 block mb-0.5">MVP Release Target</span>
                  <p className="text-xs text-gray-400">{prod.mvp}</p>
                </div>
                <span className="text-indigo-400 text-xs font-semibold group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
