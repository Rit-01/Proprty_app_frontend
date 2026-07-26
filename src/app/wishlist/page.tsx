'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Building2, ArrowRight } from 'lucide-react';
import PropertyCard from '@/components/common/PropertyCard';
import { useApp } from '@/context/AppContext';

export default function WishlistPage() {
  const { wishlist, properties } = useApp();
  const wishlistedProperties = properties.filter(p => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-rose-500 uppercase tracking-widest flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 fill-rose-500" /> Saved Collection
          </span>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Your Favorite Properties ({wishlistedProperties.length})
          </h1>
        </div>

        <Link
          href="/compare"
          className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md"
        >
          Side-by-Side Compare Tool →
        </Link>
      </div>

      {wishlistedProperties.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center space-y-4 border border-slate-200 dark:border-slate-800">
          <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Your wishlist is currently empty</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Explore our curated luxury listings and click the heart icon to save homes for future reference.
          </p>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 text-white font-bold text-xs shadow-md"
          >
            <span>Browse Properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistedProperties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>
      )}

    </div>
  );
}
