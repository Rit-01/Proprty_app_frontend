'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  MapPin, 
  Home, 
  Bed, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Building2, 
  Star, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Compass, 
  Award,
  DollarSign
} from 'lucide-react';
import PropertyCard from '@/components/common/PropertyCard';
import { POPULAR_CITIES, TESTIMONIALS, BANK_PARTNERS } from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import { formatIndianPrice } from '@/types';

export default function LandingPage() {
  const router = useRouter();
  const { properties } = useApp();

  // Search Bar state
  const [activeListingTab, setActiveListingTab] = useState<'buy' | 'rent' | 'commercial'>('buy');
  const [searchCity, setSearchCity] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchBhk, setSearchBhk] = useState('');
  const [searchBudget, setSearchBudget] = useState('');

  // Featured Properties filter tab
  const [featuredTab, setFeaturedTab] = useState<'all' | 'buy' | 'rent' | 'villa'>('all');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (searchCity) queryParams.set('city', searchCity);
    if (searchType) queryParams.set('type', searchType);
    if (searchBhk) queryParams.set('bhk', searchBhk);
    if (searchBudget) queryParams.set('maxPrice', searchBudget);
    queryParams.set('listing', activeListingTab);
    router.push(`/properties?${queryParams.toString()}`);
  };

  const filteredProperties = properties.filter((p) => {
    if (featuredTab === 'buy') return p.listingType === 'buy';
    if (featuredTab === 'rent') return p.listingType === 'rent';
    if (featuredTab === 'villa') return p.propertyType === 'Independent Villa' || p.propertyType === 'Penthouse';
    return true;
  });

  return (
    <div className="space-y-20 pb-20">
      
      {/* ------------------------------------------------------- */}
      {/* HERO SECTION */}
      {/* ------------------------------------------------------- */}
      <section className="relative min-h-[88vh] flex items-center justify-center pt-8 pb-16 px-4 lg:px-8 overflow-hidden">
        {/* Background Luxury House Image with Overlay Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85"
            alt="Luxury Architecture"
            className="w-full h-full object-cover object-center scale-105 animate-pulse-glow"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/65 to-slate-950/95" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center text-white space-y-8 animate-fade-in">
          
          {/* Tag Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold tracking-wide text-emerald-300 shadow-lg">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>RERA Approved & Zero Brokerage Real Estate Portal</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
            India’s Premier Property Platform <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-300 to-amber-300">
              Outperforming 99acres & Housing
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Discover verified sea-facing penthouses, eco-villas, and builder floors in Mumbai, Bengaluru, Delhi NCR, and Hyderabad with instant site visit booking.
          </p>

          {/* Combined Search Bar Card */}
          <div className="max-w-4xl mx-auto glass-panel bg-white/90 dark:bg-slate-900/90 p-4 lg:p-6 rounded-3xl shadow-2xl border border-white/40 dark:border-slate-700/80 backdrop-blur-2xl text-slate-900 dark:text-white">
            
            {/* Search Category Tabs */}
            <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-3 mb-4 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                {[
                  { id: 'buy', label: 'Buy Property' },
                  { id: 'rent', label: 'Rent Flat / Loft' },
                  { id: 'commercial', label: 'Commercial' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveListingTab(tab.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeListingTab === tab.id
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% RERA Verified
              </div>
            </div>

            {/* Form Inputs */}
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              
              {/* City Input */}
              <div className="flex flex-col text-left px-3 py-2 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-blue-500" /> City Location
                </label>
                <select
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-900 dark:text-white focus:outline-none mt-1"
                >
                  <option value="">All Indian Cities</option>
                  <option value="Mumbai">Mumbai (Bandra/Worli)</option>
                  <option value="Bengaluru">Bengaluru (Indiranagar)</option>
                  <option value="Delhi NCR">Delhi NCR (Golf Course Rd)</option>
                  <option value="Hyderabad">Hyderabad (Jubilee Hills)</option>
                  <option value="Goa">Goa (Candolim Beach)</option>
                  <option value="Pune">Pune (Koregaon Park)</option>
                </select>
              </div>

              {/* Property Type */}
              <div className="flex flex-col text-left px-3 py-2 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <Home className="w-3 h-3 text-emerald-500" /> Property Type
                </label>
                <select
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-900 dark:text-white focus:outline-none mt-1"
                >
                  <option value="">All Categories</option>
                  <option value="Apartment / Flat">Apartment / Flat</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Independent Villa">Independent Villa</option>
                  <option value="Builder Floor">Builder Floor</option>
                  <option value="Commercial Office">Commercial Space</option>
                </select>
              </div>

              {/* BHK Configuration */}
              <div className="flex flex-col text-left px-3 py-2 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <Bed className="w-3 h-3 text-purple-500" /> BHK Config
                </label>
                <select
                  value={searchBhk}
                  onChange={(e) => setSearchBhk(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-900 dark:text-white focus:outline-none mt-1"
                >
                  <option value="">Any BHK</option>
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="5+ BHK">5+ BHK</option>
                </select>
              </div>

              {/* Budget */}
              <div className="flex flex-col text-left px-3 py-2 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <DollarSign className="w-3 h-3 text-amber-500" /> Max Budget
                </label>
                <select
                  value={searchBudget}
                  onChange={(e) => setSearchBudget(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-slate-900 dark:text-white focus:outline-none mt-1"
                >
                  <option value="">Any Budget</option>
                  <option value="5000000">Up to ₹50 Lakh</option>
                  <option value="10000000">Up to ₹1 Crore</option>
                  <option value="30000000">Up to ₹3 Crore</option>
                  <option value="50000000">Up to ₹5 Crore+</option>
                </select>
              </div>

              {/* CTA Submit Button */}
              <button
                type="submit"
                className="h-full py-3 sm:py-0 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-700 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-bold text-sm shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <Search className="w-4 h-4" />
                <span>Search Homes</span>
              </button>

            </form>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 text-left">
            {[
              { label: 'Active RERA Verified Listings', value: '14,200+' },
              { label: 'Annual Indian Volume', value: '₹4,200 Cr+' },
              { label: 'Client Satisfaction Rating', value: '4.95 / 5★' },
              { label: 'Major Indian Cities', value: '35+ Cities' },
            ].map((stat, i) => (
              <div key={i} className="glass-panel bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-md">
                <div className="text-xl sm:text-2xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ------------------------------------------------------- */}
      {/* BANK PARTNERS TRUST BANNER */}
      {/* ------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">Instant Home Loan Approvals</span>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Partnered with Premier Indian Banks</h3>
          </div>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            {BANK_PARTNERS.map((bank) => (
              <div key={bank.name} className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700">
                <span className="font-extrabold text-xs text-slate-900 dark:text-white">{bank.name}</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                  {bank.rate} p.a.
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- */}
      {/* FEATURED PROPERTIES */}
      {/* ------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Handpicked Indian Portfolio
            </span>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Properties
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              100% RERA registered listings verified by legal counsel.
            </p>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-full border border-slate-200 dark:border-slate-700">
            {[
              { id: 'all', label: 'All Featured' },
              { id: 'buy', label: 'For Sale' },
              { id: 'rent', label: 'For Rent' },
              { id: 'villa', label: 'Villas & Penthouses' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setFeaturedTab(t.id as any)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  featuredTab === t.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.slice(0, 6).map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm hover:bg-blue-600 dark:hover:bg-blue-400 hover:text-white transition-all shadow-md"
          >
            <span>Explore All {properties.length} Listings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </section>

      {/* ------------------------------------------------------- */}
      {/* POPULAR CITIES */}
      {/* ------------------------------------------------------- */}
      <section className="bg-slate-100/60 dark:bg-slate-900/40 py-16 border-y border-slate-200/60 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              Top Indian Real Estate Hubs
            </span>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Popular Destination Cities
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Browse residential hubs, IT corridors, and coastal retreats across India.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {POPULAR_CITIES.map((city) => (
              <Link
                key={city.id}
                href={`/properties?city=${encodeURIComponent(city.name)}`}
                className="group relative h-64 rounded-3xl overflow-hidden shadow-md hover-lift border border-slate-200/60 dark:border-slate-800"
              >
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-extrabold text-lg group-hover:text-blue-400 transition-colors">
                    {city.name}
                  </h3>
                  <p className="text-xs text-slate-300 font-medium">
                    {city.propertiesCount} Listings
                  </p>
                  <div className="text-[10px] text-emerald-400 font-bold mt-1">
                    From {formatIndianPrice(city.startingPrice)}
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* ------------------------------------------------------- */}
      {/* WHY CHOOSE US */}
      {/* ------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Competing With 99acres & Housing.com
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why Indian Buyers & Sellers Prefer Us
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Reinventing real estate transactions with RERA verification, Zero Brokerage options, and Vastu compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: '100% RERA Title Verification',
              desc: 'Every property on ApexEstate includes official state RERA registration numbers and verified encumbrance certificates.'
            },
            {
              icon: Award,
              title: 'Zero Brokerage Owner Homes',
              desc: 'Connect directly with verified property owners without paying any brokerage or commission fees.'
            },
            {
              icon: Compass,
              title: 'Vastu Compliant Layouts',
              desc: 'Filter properties by East/North-East facing orientations and certified Vastu architectural designs.'
            },
            {
              icon: TrendingUp,
              title: 'Instant Bank Home Loan Approvals',
              desc: 'Pre-approved loan processing with SBI, HDFC, ICICI, and Axis Bank with lowest interest rates.'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-card rounded-3xl p-6 space-y-4 hover-lift border border-slate-200/80 dark:border-slate-800"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </section>

      {/* ------------------------------------------------------- */}
      {/* TESTIMONIALS */}
      {/* ------------------------------------------------------- */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              Verified Client Stories
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              What Homeowners Say Across India
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testi) => (
            <div
              key={testi.id}
              className="glass-card rounded-3xl p-6 space-y-4 flex flex-col justify-between border border-slate-200/80 dark:border-slate-800"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: testi.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  &ldquo;{testi.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <img
                  src={testi.avatar}
                  alt={testi.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{testi.name}</h4>
                  <p className="text-[10px] text-slate-500">{testi.role} • {testi.propertyBought}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
