'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  SlidersHorizontal, 
  RotateCcw, 
  ShieldCheck, 
  Building2,
  Compass,
  Award
} from 'lucide-react';
import PropertyCard from '@/components/common/PropertyCard';
import { useApp } from '@/context/AppContext';
import { formatIndianPrice } from '@/types';

function PropertiesContent() {
  const searchParams = useSearchParams();
  const { properties } = useApp();

  // Initial filter values from URL params
  const initialCity = searchParams.get('city') || '';
  const initialListing = searchParams.get('listing') || '';
  const initialType = searchParams.get('type') || '';
  const initialBhk = searchParams.get('bhk') || '';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [listingType, setListingType] = useState(initialListing);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialType ? [initialType] : []);
  const [selectedBhks, setSelectedBhks] = useState<string[]>(initialBhk ? [initialBhk] : []);
  const [selectedFurnishing, setSelectedFurnishing] = useState<string[]>([]);
  const [selectedPossession, setSelectedPossession] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(50000000); // Default ₹5 Cr
  const [reraOnly, setReraOnly] = useState(false);
  const [ownerOnly, setOwnerOnly] = useState(false);
  const [vastuOnly, setVastuOnly] = useState(false);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);

  const availableAmenities = [
    'Private Swimming Pool',
    'Smart Home Automation',
    'Concierge Service',
    'Clubhouse & Gym',
    'Solar Power Roof',
    'Private Elevator',
    '100% Power Backup',
    '24/7 Multi-Tier Security'
  ];

  const handleToggle = (arr: string[], val: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(prev => prev.includes(val) ? prev.filter(item => item !== val) : [...prev, val]);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCity('');
    setListingType('');
    setSelectedTypes([]);
    setSelectedBhks([]);
    setSelectedFurnishing([]);
    setSelectedPossession([]);
    setMaxPrice(50000000);
    setReraOnly(false);
    setOwnerOnly(false);
    setVastuOnly(false);
    setSelectedAmenities([]);
  };

  // Filter & Sort Logic
  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase()) && !p.address.neighborhood.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (selectedCity && p.address.city !== selectedCity) return false;
      if (listingType && p.listingType !== listingType) return false;
      if (selectedTypes.length > 0 && !selectedTypes.includes(p.propertyType)) return false;
      if (selectedBhks.length > 0 && !selectedBhks.includes(p.bhk)) return false;
      if (selectedFurnishing.length > 0 && !selectedFurnishing.includes(p.furnishing)) return false;
      if (selectedPossession.length > 0 && !selectedPossession.includes(p.possessionStatus)) return false;
      if (p.price > maxPrice) return false;
      if (reraOnly && !p.isReraVerified) return false;
      if (ownerOnly && !p.isOwnerListing) return false;
      if (vastuOnly && !p.isVastuCompliant) return false;
      if (selectedAmenities.length > 0 && !selectedAmenities.every(a => p.amenities.includes(a))) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [properties, searchQuery, selectedCity, listingType, selectedTypes, selectedBhks, selectedFurnishing, selectedPossession, maxPrice, reraOnly, ownerOnly, vastuOnly, selectedAmenities, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      
      {/* Top Header & Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Explore Indian Properties
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Showing <span className="font-bold text-slate-900 dark:text-white">{filteredProperties.length}</span> verified RERA listings
            </p>
          </div>

          {/* Quick Search & Mobile Filter Button */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search neighborhood (Bandra, Indiranagar...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-blue-500 shadow-sm"
              />
            </div>

            <button
              onClick={() => setIsFilterSidebarOpen(!isFilterSidebarOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 text-white font-bold text-xs shadow-md"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Top Active Filters Bar & Controls */}
        <div className="glass-card rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-200/80 dark:border-slate-800">
          
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto py-1">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0">
              Listing:
            </span>
            {['', 'buy', 'rent', 'commercial'].map((t) => (
              <button
                key={t}
                onClick={() => setListingType(t)}
                className={`px-3 py-1 rounded-full text-xs font-bold capitalize transition-all shrink-0 ${
                  listingType === t
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {t === '' ? 'All Types' : t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full md:w-auto justify-end">
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-bold rounded-xl px-3 py-2 focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : 'text-slate-500'}`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm' : 'text-slate-500'}`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Main Listing Layout: Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* FILTER SIDEBAR */}
        <aside className={`lg:block ${isFilterSidebarOpen ? 'block' : 'hidden'} space-y-6 glass-card p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 h-fit sticky top-24`}>
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Filter className="w-4 h-4 text-blue-600" /> Refine Search
            </h3>
            <button
              onClick={resetFilters}
              className="text-xs text-slate-500 hover:text-blue-600 font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* City Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">City / Region</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none"
            >
              <option value="">All Indian Cities</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bengaluru">Bengaluru</option>
              <option value="Delhi NCR">Delhi NCR</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Goa">Goa</option>
              <option value="Pune">Pune</option>
            </select>
          </div>

          {/* BHK Configurations */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">BHK Configuration</label>
            <div className="grid grid-cols-3 gap-1.5">
              {['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'].map((bhk) => (
                <button
                  key={bhk}
                  type="button"
                  onClick={() => handleToggle(selectedBhks, bhk, setSelectedBhks)}
                  className={`py-1.5 rounded-xl text-[11px] font-bold border transition-all ${
                    selectedBhks.includes(bhk)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {bhk}
                </button>
              ))}
            </div>
          </div>

          {/* Property Types */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Property Category</label>
            <div className="space-y-1.5">
              {['Apartment / Flat', 'Penthouse', 'Independent Villa', 'Builder Floor', 'Commercial Office'].map((type) => (
                <label key={type} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() => handleToggle(selectedTypes, type, setSelectedTypes)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-700 dark:text-slate-300">Max Budget</span>
              <span className="text-blue-600 dark:text-blue-400">{formatIndianPrice(maxPrice)}</span>
            </div>
            <input
              type="range"
              min={2000000}
              max={100000000}
              step={1000000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Indian Badges Toggles */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> RERA Verified Only
              </span>
              <input
                type="checkbox"
                checked={reraOnly}
                onChange={(e) => setReraOnly(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 border-slate-300 focus:ring-emerald-500"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500" /> Zero Brokerage (Owner)
              </span>
              <input
                type="checkbox"
                checked={ownerOnly}
                onChange={(e) => setOwnerOnly(e.target.checked)}
                className="w-4 h-4 rounded text-amber-600 border-slate-300 focus:ring-amber-500"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-purple-500" /> Vastu Compliant
              </span>
              <input
                type="checkbox"
                checked={vastuOnly}
                onChange={(e) => setVastuOnly(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 border-slate-300 focus:ring-purple-500"
              />
            </label>
          </div>

          {/* Amenities */}
          <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Amenities</label>
            <div className="space-y-1.5">
              {availableAmenities.map((amenity) => (
                <label key={amenity} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedAmenities.includes(amenity)}
                    onChange={() => handleToggle(selectedAmenities, amenity, setSelectedAmenities)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>{amenity}</span>
                </label>
              ))}
            </div>
          </div>

        </aside>

        {/* PROPERTY LISTINGS */}
        <div className="lg:col-span-3 space-y-6">
          
          {filteredProperties.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center space-y-4 border border-slate-200 dark:border-slate-800">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">No properties match your filter criteria</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try clearing selected amenities, adjusting your budget slider, or searching another city location.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-bold text-xs shadow-md"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-4'}>
              {filteredProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} layout={viewMode} />
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default function PropertiesListingPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500">
        Loading Indian properties search engine...
      </div>
    }>
      <PropertiesContent />
    </Suspense>
  );
}
