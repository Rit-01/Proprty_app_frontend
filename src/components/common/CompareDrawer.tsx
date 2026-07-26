'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, X, ArrowRight, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare, properties } = useApp();

  if (compareList.length === 0) return null;

  const compareProps = properties.filter(p => compareList.includes(p.id));

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-2xl animate-fade-in">
      <div className="glass-panel bg-slate-900/90 dark:bg-slate-950/90 text-white rounded-3xl p-3.5 sm:p-4 shadow-2xl border border-slate-700/80 flex items-center justify-between gap-4 backdrop-blur-xl">
        <div className="flex items-center gap-3 overflow-x-auto py-1">
          <div className="flex items-center gap-2 shrink-0 pr-3 border-r border-slate-700">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
              {compareList.length}
            </div>
            <div className="hidden sm:block text-xs font-bold text-slate-200">
              Compare Mode
            </div>
          </div>

          <div className="flex items-center gap-2">
            {compareProps.map((prop) => (
              <div
                key={prop.id}
                className="relative group flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-slate-800/90 border border-slate-700 text-xs shrink-0"
              >
                <img
                  src={prop.images[0]}
                  alt={prop.title}
                  className="w-7 h-7 rounded-xl object-cover"
                />
                <span className="max-w-[110px] truncate font-medium text-slate-200">
                  {prop.title}
                </span>
                <button
                  onClick={() => removeFromCompare(prop.id)}
                  className="p-1 rounded-full hover:bg-slate-700 text-slate-400 hover:text-rose-400 transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={clearCompare}
            className="p-2 rounded-2xl hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
            title="Clear all comparison items"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          
          <Link
            href="/compare"
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02]"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
