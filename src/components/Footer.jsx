import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-850 bg-[#0b0f19]/90 px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-mono mt-auto">
      <div>
        © 2026 Souvina Technologies Private Limited. All rights reserved.
      </div>
      <div className="flex gap-4 mt-2 sm:mt-0">
        <a href="#privacy" className="hover:text-gray-300">Privacy Strategy</a>
        <span>•</span>
        <a href="#terms" className="hover:text-gray-300">Security Architecture</a>
      </div>
    </footer>
  );
}
