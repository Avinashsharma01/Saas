import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  FileText,
  Globe,
  Building2,
  Layers,
  BookOpen,
  Layout,
  Code,
  Sparkles,
  Database,
  Cpu,
  Calculator,
  TrendingUp,
  Compass,
  AlertTriangle,
  Lock
} from 'lucide-react';

const sidebarItems = [
  { id: 'overview', path: '/', label: 'Executive Summary', icon: FileText, category: 'Main' },
  { id: 'market', path: '/market', label: 'Market Research', icon: Globe, category: 'Analysis' },
  { id: 'customers', path: '/customers', label: 'Customer Workflows', icon: Building2, category: 'Analysis' },
  { id: 'product', path: '/product', label: 'Product Ecosystem', icon: Layers, category: 'Product' },
  { id: 'naming', path: '/naming', label: 'Naming Strategy', icon: BookOpen, category: 'Product' },
  { id: 'website', path: '/website', label: 'Website & Sitemap', icon: Layout, category: 'Marketing' },
  { id: 'landing', path: '/landing', label: 'Landing Page Copy', icon: Code, category: 'Marketing' },
  { id: 'uiux', path: '/uiux', label: 'UI/UX Design', icon: Sparkles, category: 'Design' },
  { id: 'architecture', path: '/architecture', label: 'Technical Stack', icon: Database, category: 'Engineering' },
  { id: 'ai', path: '/ai', label: 'AI Integration', icon: Cpu, category: 'Engineering' },
  { id: 'financials', path: '/financials', label: 'Financial Projections', icon: Calculator, category: 'Finance' },
  { id: 'success', path: '/success', label: 'Success Probability', icon: TrendingUp, category: 'Strategy' },
  { id: 'gtm', path: '/gtm', label: 'GTM Strategy', icon: Compass, category: 'Strategy' },
  { id: 'risks', path: '/risks', label: 'Risk Analysis', icon: AlertTriangle, category: 'Strategy' },
  { id: 'investor', path: '/investor', label: 'Investor Readiness', icon: Lock, category: 'Strategy' },
];

export default function Sidebar() {
  const { themeClasses } = useTheme();

  return (
    <aside className="w-80 border-r border-gray-800 bg-[#0f172a]/45 overflow-y-auto hidden md:block select-none shrink-0">
      <div className="p-4">
        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-2 font-mono px-3">
          Strategic Blueprint Sections
        </div>

        {['Main', 'Analysis', 'Product', 'Marketing', 'Design', 'Engineering', 'Finance', 'Strategy'].map((cat) => {
          const items = sidebarItems.filter(item => item.category === cat);
          if (items.length === 0) return null;

          return (
            <div key={cat} className="mb-4">
              <div className="text-[10px] text-gray-400/60 font-semibold uppercase tracking-wider mb-1 px-3">
                {cat}
              </div>
              <nav className="space-y-1">
                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      className={({ isActive }) =>
                        `w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-all text-left group ${
                          isActive
                            ? `bg-gradient-to-r ${themeClasses.gradient} text-white font-medium shadow-md ${themeClasses.glow}`
                            : 'text-gray-400 hover:text-white hover:bg-gray-800/40'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : themeClasses.primary}`} />
                          <span className="truncate">{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
export { sidebarItems };
