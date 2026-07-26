'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, X, Plus, CheckCircle2, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare, properties } = useApp();
  const selectedProps = properties.filter(p => compareList.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> Analytical Side-by-Side
          </span>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Compare Properties ({selectedProps.length}/4)
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/properties"
            className="flex items-center gap-1.5 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Add More Properties
          </Link>
          {selectedProps.length > 0 && (
            <button
              onClick={clearCompare}
              className="px-4 py-2 rounded-2xl border border-rose-200 dark:border-rose-900 text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50"
            >
              Clear Comparison Table
            </button>
          )}
        </div>
      </div>

      {selectedProps.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center space-y-4 border border-slate-200 dark:border-slate-800">
          <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-500 flex items-center justify-center mx-auto">
            <Layers className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">No properties selected for comparison</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Click &ldquo;+ Compare&rdquo; on any property card to compare price per sqft, amenities, and layout specs side-by-side.
          </p>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 text-white font-bold text-xs shadow-md"
          >
            <span>Explore Properties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div className="glass-card rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 min-w-[750px]">
            
            <div className={`grid grid-cols-${selectedProps.length + 1} gap-4`}>
              
              {/* Row Header Labels */}
              <div className="font-bold text-xs text-slate-400 uppercase tracking-wider space-y-12 pt-4">
                <div className="h-32 flex items-end font-extrabold text-slate-900 dark:text-white pb-2">Property Overview</div>
                <div>Listing Purpose</div>
                <div>Asking Price</div>
                <div>Price / Sqft</div>
                <div>Bedrooms</div>
                <div>Bathrooms</div>
                <div>Total Sqft</div>
                <div>Garage Spaces</div>
                <div>RERA Verified</div>
                <div>Smart Automation</div>
                <div>Swimming Pool</div>
              </div>

              {/* Property Columns */}
              {selectedProps.map((prop) => (
                <div key={prop.id} className="space-y-6 text-center border-l border-slate-100 dark:border-slate-800/80 pl-4 relative">
                  <button
                    onClick={() => removeFromCompare(prop.id)}
                    className="absolute top-0 right-0 p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  <div className="space-y-2">
                    <img src={prop.images[0]} alt="" className="w-full h-32 rounded-2xl object-cover" />
                    <h3 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{prop.title}</h3>
                    <p className="text-[10px] text-slate-400">{prop.address.city}</p>
                  </div>

                  <div className="text-xs font-bold uppercase text-blue-600 dark:text-blue-400">{prop.listingType}</div>
                  <div className="text-base font-black text-slate-900 dark:text-white">${prop.price.toLocaleString()}</div>
                  <div className="text-xs font-semibold text-slate-500">${prop.pricePerSqft}/sqft</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{prop.bedrooms} Beds</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{prop.bathrooms} Baths</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{prop.sqft.toLocaleString()} sqft</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{prop.garages} Cars</div>
                  <div className="text-xs font-bold text-emerald-500">{prop.isVerified ? 'Yes ✅' : 'No'}</div>
                  <div className="text-xs font-bold">{prop.amenities.includes('Smart Home Automation') ? 'Yes ✅' : 'No'}</div>
                  <div className="text-xs font-bold">{prop.amenities.includes('Private Swimming Pool') ? 'Yes ✅' : 'No'}</div>

                  <div className="pt-2">
                    <Link
                      href={`/properties/${prop.id}`}
                      className="w-full py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-[11px] block hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
