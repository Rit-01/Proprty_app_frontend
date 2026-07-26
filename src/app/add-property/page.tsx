'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Building2, 
  MapPin, 
  UploadCloud, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Sparkles, 
  Compass,
  Award
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Property, formatIndianPrice } from '@/types';

export default function AddPropertyPage() {
  const router = useRouter();
  const { addProperty } = useApp();

  const [currentStep, setCurrentStep] = useState(1);

  // Form Fields State
  const [formData, setFormData] = useState({
    title: 'The Riviera Coastal Suite',
    tagline: 'Sea-Facing Luxury Flat with Private Balcony',
    description: 'An exceptional sea-facing home in Bandra West featuring floor-to-ceiling double-glazed windows, private sun deck, custom Italian marble, Vastu compliant East facing layout, and 24/7 security.',
    price: '24500000', // ₹2.45 Cr
    listingType: 'buy' as 'buy' | 'rent' | 'commercial',
    propertyType: 'Apartment / Flat' as any,
    bhk: '3 BHK' as any,
    furnishing: 'Fully Furnished' as any,
    possessionStatus: 'Ready to Move' as any,
    reraId: 'MHA/RERA/P51900045612',
    isReraVerified: true,
    isOwnerListing: true, // Zero Brokerage
    isVastuCompliant: true,
    facingDirection: 'East' as any,
    street: '15 Carter Road Promenade',
    neighborhood: 'Bandra West',
    city: 'Mumbai' as any,
    state: 'Maharashtra',
    pincode: '400050',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2200,
    garages: 2,
    amenities: ['Private Swimming Pool', 'Smart Home Automation', 'Concierge Service', '100% Power Backup'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ]
  });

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

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleNextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1);
  };

  const handlePrevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    const newProp: Property = {
      id: `prop-${Date.now()}`,
      title: formData.title,
      tagline: formData.tagline,
      description: formData.description,
      price: Number(formData.price),
      pricePerSqft: Math.round(Number(formData.price) / formData.sqft),
      listingType: formData.listingType,
      propertyType: formData.propertyType,
      bhk: formData.bhk,
      furnishing: formData.furnishing,
      possessionStatus: formData.possessionStatus,
      reraId: formData.reraId,
      isReraVerified: formData.isReraVerified,
      isOwnerListing: formData.isOwnerListing,
      isVastuCompliant: formData.isVastuCompliant,
      facingDirection: formData.facingDirection,
      address: {
        street: formData.street,
        neighborhood: formData.neighborhood,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        coordinates: { lat: 19.05, lng: 72.82 }
      },
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      sqft: Number(formData.sqft),
      garages: Number(formData.garages),
      yearBuilt: 2026,
      isVerified: true,
      isFeatured: true,
      isTrending: true,
      status: 'Available',
      images: formData.images,
      amenities: formData.amenities,
      nearbyPlaces: [
        { name: 'St. Mary High School', category: 'School', distance: '1.0 km', time: '4 mins drive' },
        { name: 'Lilavati Hospital', category: 'Hospital', distance: '1.5 km', time: '6 mins drive' }
      ],
      floorPlans: [],
      agent: {
        id: 'agent-me',
        name: 'Aarav Mehta',
        role: 'Verified Property Owner',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
        rating: 5.0,
        reviewsCount: 12,
        phone: '+91 98765 43210',
        email: 'aarav@example.com',
        agency: 'Direct Owner (Zero Brokerage)',
        experienceYears: 5,
        activeListings: 2
      },
      viewsCount: 1,
      inquiriesCount: 0,
      postedDate: 'Just now'
    };

    addProperty(newProp);
    router.push('/properties');
  };

  const steps = [
    { num: 1, title: 'Basic Info' },
    { num: 2, title: 'Location' },
    { num: 3, title: 'Specs & Vastu' },
    { num: 4, title: 'Media & RERA' },
    { num: 5, title: 'Preview & Publish' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
          <Sparkles className="w-3.5 h-3.5" /> Post Property on ApexEstate
        </span>
        <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          List Your Property in 5 Easy Steps
        </h1>
        <p className="text-sm text-slate-500">Reach 100,000+ verified buyers across Mumbai, Bengaluru, Delhi NCR & Hyderabad</p>
      </div>

      {/* Stepper Progress Bar */}
      <div className="glass-card rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between overflow-x-auto">
        {steps.map((step) => (
          <div key={step.num} className="flex items-center gap-2 shrink-0">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
              currentStep === step.num
                ? 'bg-blue-600 text-white shadow-md'
                : currentStep > step.num
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
            }`}>
              {currentStep > step.num ? <CheckCircle2 className="w-4 h-4" /> : step.num}
            </div>
            <span className={`text-xs font-bold ${currentStep === step.num ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
              {step.title}
            </span>
            {step.num < 5 && <div className="w-8 h-[2px] bg-slate-200 dark:bg-slate-800 hidden sm:block mx-1"></div>}
          </div>
        ))}
      </div>

      {/* Step Form Container */}
      <div className="glass-card rounded-3xl p-6 lg:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6">
        
        {/* STEP 1: BASIC INFO */}
        {currentStep === 1 && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
              Step 1: Basic Information
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Property Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Listing Purpose</label>
                <select
                  value={formData.listingType}
                  onChange={(e) => setFormData({ ...formData, listingType: e.target.value as any })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="buy">For Sale</option>
                  <option value="rent">For Rent</option>
                  <option value="commercial">Commercial Lease</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Property Category</label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Apartment / Flat">Apartment / Flat</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Independent Villa">Independent Villa</option>
                  <option value="Builder Floor">Builder Floor</option>
                  <option value="Commercial Office">Commercial Space</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">BHK Configuration</label>
                <select
                  value={formData.bhk}
                  onChange={(e) => setFormData({ ...formData, bhk: e.target.value as any })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="5+ BHK">5+ BHK</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Expected Price (in ₹ Rupees)</label>
                <span className="text-xs font-bold text-emerald-600">
                  Formatted: {formatIndianPrice(Number(formData.price) || 0)}
                </span>
              </div>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="24500000 (₹2.45 Cr)"
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Description</label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* STEP 2: LOCATION */}
        {currentStep === 2 && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
              Step 2: Location Details
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Street / Building Address</label>
              <input
                type="text"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Neighborhood / Locality (Bandra West, Indiranagar...)</label>
                <input
                  type="text"
                  value={formData.neighborhood}
                  onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">City</label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value as any })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Goa">Goa</option>
                  <option value="Pune">Pune</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: SPECIFICATIONS */}
        {currentStep === 3 && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
              Step 3: Specifications, Vastu & Furnishing
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Bedrooms</label>
                <input
                  type="number"
                  value={formData.bedrooms}
                  onChange={(e) => setFormData({ ...formData, bedrooms: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Bathrooms</label>
                <input
                  type="number"
                  value={formData.bathrooms}
                  onChange={(e) => setFormData({ ...formData, bathrooms: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Carpet Area (sqft)</label>
                <input
                  type="number"
                  value={formData.sqft}
                  onChange={(e) => setFormData({ ...formData, sqft: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Garage Spaces</label>
                <input
                  type="number"
                  value={formData.garages}
                  onChange={(e) => setFormData({ ...formData, garages: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Furnishing Status</label>
                <select
                  value={formData.furnishing}
                  onChange={(e) => setFormData({ ...formData, furnishing: e.target.value as any })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Fully Furnished">Fully Furnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Possession Status</label>
                <select
                  value={formData.possessionStatus}
                  onChange={(e) => setFormData({ ...formData, possessionStatus: e.target.value as any })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Ready to Move">Ready to Move</option>
                  <option value="Under Construction">Under Construction</option>
                  <option value="New Launch">New Launch</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-purple-500" /> Vastu Compliant Facing
              </span>
              <input
                type="checkbox"
                checked={formData.isVastuCompliant}
                onChange={(e) => setFormData({ ...formData, isVastuCompliant: e.target.checked })}
                className="w-4 h-4 rounded text-purple-600 border-slate-300"
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Amenities</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {availableAmenities.map((amenity) => (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => handleAmenityToggle(amenity)}
                    className={`py-2 px-3 rounded-2xl text-xs font-semibold border text-left flex items-center justify-between ${
                      formData.amenities.includes(amenity)
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-600 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <span>{amenity}</span>
                    {formData.amenities.includes(amenity) && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: MEDIA & RERA */}
        {currentStep === 4 && (
          <div className="space-y-4 animate-fade-in text-center">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800 text-left">
              Step 4: RERA Certificate & Photos
            </h2>

            <div className="text-left space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">State RERA Registration Number</label>
              <input
                type="text"
                value={formData.reraId}
                onChange={(e) => setFormData({ ...formData, reraId: e.target.value })}
                placeholder="MHA/RERA/P51900045612"
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-10 space-y-3 bg-slate-50/50 dark:bg-slate-900/50">
              <UploadCloud className="w-12 h-12 text-blue-500 mx-auto" />
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Drag & Drop High-Res Property Photos
              </div>
              <p className="text-xs text-slate-400">Supports JPG, PNG, WEBP up to 20MB per photo</p>
              <button
                type="button"
                className="px-4 py-2 rounded-full bg-blue-600 text-white font-bold text-xs"
              >
                Browse Files
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: PREVIEW & PUBLISH */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
              Step 5: Review & Publish Listing
            </h2>

            <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{formData.title}</h3>
              <p className="text-xs text-blue-600 font-bold">
                {formatIndianPrice(Number(formData.price))} • {formData.bhk} • {formData.propertyType}
              </p>
              <p className="text-xs text-slate-500">{formData.street}, {formData.neighborhood}, {formData.city}</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">{formData.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" required defaultChecked className="rounded border-slate-300 text-blue-600" />
              <span className="text-xs text-slate-500">I confirm that all property RERA certificates and ownership documents are accurate.</span>
            </div>
          </div>
        )}

        {/* Wizard Controls */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 disabled:opacity-40"
          >
            <ArrowLeft className="w-4 h-4" /> Previous
          </button>

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePublish}
              className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold text-sm shadow-xl shadow-blue-500/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publish Property</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
