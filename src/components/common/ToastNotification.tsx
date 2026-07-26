'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Sparkles } from 'lucide-react';

export default function ToastNotification() {
  const { toast } = useApp();

  if (!toast) return null;

  return (
    <div className="fixed top-20 right-6 z-50 animate-fade-in">
      <div className="glass-panel bg-slate-900/90 text-white border border-slate-700/80 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-xl">
        <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold">{toast}</span>
      </div>
    </div>
  );
}
