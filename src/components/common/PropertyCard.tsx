'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Heart, 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  Layers,
  Sparkles,
  ArrowUpRight,
  Compass,
  CheckCircle2
} from 'lucide-react';
import { Property, formatIndianPrice } from '@/types';
import { useApp } from '@/context/AppContext';

interface PropertyCardProps {
  property: Property;
  layout?: 'grid' | 'list';
}

export default function PropertyCard({ property, layout = 'grid' }: PropertyCardProps) {
  const { isWishlisted, toggleWishlist, isInCompare, addToCompare, removeFromCompare } = useApp();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const wishlisted = isWishlisted(property.id);
  const inCompare = isInCompare(property.id);

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeFromCompare(property.id);
    } else {
      addToCompare(property.id);
    }
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(property.id);
  };

  const formattedPrice = formatIndianPrice(property.price, property.listingType === 'rent');

  if (layout === 'list') {
    return (
      <div className="glass-card rounded-3xl overflow-hidden hover-lift flex flex-col md:flex-row group border border-slate-200/80 dark:border-slate-800">
        {/* Image Section */}
        <div className="relative w-full md:w-80 h-64 md:h-auto overflow-hidden shrink-0">
          <img
            src={property.images[currentImageIndex] || property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {property.isReraVerified && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/95 text-white backdrop-blur-md shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" /> RERA
              </span>
            )}
            {property.isOwnerListing && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/95 text-white backdrop-blur-md">
                Zero Brokerage
              </span>
            )}
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-600/95 text-white uppercase backdrop-blur-md">
              For {property.listingType}
            </span>
          </div>

          {/* Wishlist Heart */}
          <button
            onClick={handleWishlistClick}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-700 dark:text-slate-200 hover:scale-110 transition-all z-10"
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* Content Section */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {property.bhk && (
                    <span className="px-2 py-0.5 rounded-md text-xs font-extrabold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                      {property.bhk}
                    </span>
                  )}
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {property.propertyType}
                  </span>
                  {property.isVastuCompliant && (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <Compass className="w-3 h-3" /> Vastu
                    </span>
                  )}
                </div>

                <Link href={`/properties/${property.id}`}>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-1">
                    {property.title}
                  </h3>
                </Link>

                <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{property.address.street}, {property.address.neighborhood}, {property.address.city}</span>
                </p>
              </div>

              <div className="text-right shrink-0">
                <div className="text-2xl font-black text-slate-900 dark:text-white">
                  {formattedPrice}
                </div>
                <div className="text-xs text-slate-400">
                  ₹{property.pricePerSqft.toLocaleString('en-IN')}/sq.ft
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-3 leading-relaxed">
              {property.description}
            </p>
          </div>

          {/* Metrics & Actions */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {property.bedrooms > 0 && (
                <span className="flex items-center gap-1">
                  <Bed className="w-4 h-4 text-blue-500" /> {property.bedrooms} Beds
                </span>
              )}
              <span className="flex items-center gap-1">
                <Bath className="w-4 h-4 text-emerald-500" /> {property.bathrooms} Baths
              </span>
              <span className="flex items-center gap-1">
                <Maximize2 className="w-4 h-4 text-amber-500" /> {property.sqft.toLocaleString('en-IN')} sqft
              </span>
              {property.furnishing && (
                <span className="text-[11px] font-bold text-slate-400">
                  • {property.furnishing}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleCompare}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  inCompare
                    ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-400 text-blue-600'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{inCompare ? 'Comparing' : 'Compare'}</span>
              </button>

              <Link
                href={`/properties/${property.id}`}
                className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-3xl overflow-hidden hover-lift flex flex-col group border border-slate-200/80 dark:border-slate-800 relative">
      
      {/* Image Carousel Section */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <img
          src={property.images[currentImageIndex] || property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20 pointer-events-none" />

        {/* Carousel Prev/Next Controls */}
        {property.images.length > 1 && (
          <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <button
              onClick={handlePrevImage}
              className="p-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 hover:bg-white transition-all shadow-md"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextImage}
              className="p-1.5 rounded-full bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-100 hover:bg-white transition-all shadow-md"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {property.isReraVerified && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/95 text-white backdrop-blur-md shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" /> RERA
            </span>
          )}
          {property.isOwnerListing && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/95 text-white backdrop-blur-md shadow-sm">
              Zero Brokerage
            </span>
          )}
          {property.isTrending && (
            <span className="flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold bg-blue-600/90 text-white backdrop-blur-md">
              <Sparkles className="w-3 h-3" /> Trending
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-700 dark:text-slate-200 hover:scale-110 transition-all z-10 shadow-sm"
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Price Overlay on Image Bottom Left */}
        <div className="absolute bottom-3 left-3 z-10 text-white">
          <div className="text-2xl font-black tracking-tight drop-shadow-md">
            {formattedPrice}
          </div>
          <div className="text-[11px] opacity-90 font-semibold drop-shadow">
            ₹{property.pricePerSqft.toLocaleString('en-IN')}/sq.ft • {property.listingType.toUpperCase()}
          </div>
        </div>

        {/* Dot indicators */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 z-10">
            {property.images.map((_, idx) => (
              <span
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentImageIndex ? 'bg-white w-3' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Details Container */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <div className="flex items-center gap-2">
              {property.bhk && (
                <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                  {property.bhk}
                </span>
              )}
              <span className="text-slate-500 dark:text-slate-400">{property.propertyType}</span>
            </div>
            <span className="text-slate-400 font-normal">{property.postedDate}</span>
          </div>

          <Link href={`/properties/${property.id}`}>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-1">
              {property.title}
            </h3>
          </Link>

          <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>{property.address.neighborhood}, {property.address.city}</span>
          </p>
        </div>

        {/* Specs */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1">
              <Bed className="w-4 h-4 text-blue-500" /> {property.bedrooms} Beds
            </span>
          )}
          <span className="flex items-center gap-1">
            <Bath className="w-4 h-4 text-emerald-500" /> {property.bathrooms} Baths
          </span>
          <span className="flex items-center gap-1">
            <Maximize2 className="w-4 h-4 text-amber-500" /> {property.sqft.toLocaleString('en-IN')} sqft
          </span>
        </div>

        {/* Bottom Compare & Details Actions */}
        <div className="pt-2 flex items-center justify-between gap-2">
          <button
            onClick={handleToggleCompare}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              inCompare
                ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-400 text-blue-600 dark:text-blue-400'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{inCompare ? 'Selected' : '+ Compare'}</span>
          </button>

          <Link
            href={`/properties/${property.id}`}
            className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:bg-blue-600 dark:hover:bg-blue-400 hover:text-white transition-colors"
          >
            <span>View</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

    </div>
  );
}
