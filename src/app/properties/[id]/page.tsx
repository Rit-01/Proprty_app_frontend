'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Bed, 
  Bath, 
  Maximize2, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  Share2, 
  Calendar, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  School, 
  Hospital, 
  Train, 
  ShoppingBag, 
  ArrowLeft, 
  Car,
  X,
  Compass,
  Award,
  FileCheck
} from 'lucide-react';
import MortgageCalculator from '@/components/common/MortgageCalculator';
import PropertyCard from '@/components/common/PropertyCard';
import { useApp } from '@/context/AppContext';
import { formatIndianPrice } from '@/types';
import { BANK_PARTNERS } from '@/data/mockData';

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isWishlisted, toggleWishlist, showToast, properties, addAppointment } = useApp();

  const propertyId = params.id as string;
  const property = properties.find(p => p.id === propertyId) || properties[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeFloorPlanIndex, setActiveFloorPlanIndex] = useState(0);
  const [showPhone, setShowPhone] = useState(false);
  const [isBookVisitModalOpen, setIsBookVisitModalOpen] = useState(false);
  
  // Book site visit state
  const [selectedVisitDate, setSelectedVisitDate] = useState('2026-07-29');
  const [selectedVisitSlot, setSelectedVisitSlot] = useState('11:00 AM - 12:00 PM');
  const [tourType, setTourType] = useState<'In-Person' | 'Video Call'>('In-Person');

  if (!property) return null;

  const wishlisted = isWishlisted(property.id);
  const formattedPrice = formatIndianPrice(property.price, property.listingType === 'rent');

  const handleBookVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newApt = {
      id: `apt-${Date.now()}`,
      propertyId: property.id,
      propertyTitle: property.title,
      propertyImage: property.images[0] || '',
      agentName: property.agent.name,
      agentPhone: property.agent.phone,
      date: selectedVisitDate,
      timeSlot: selectedVisitSlot,
      tourType,
      status: 'Confirmed' as const,
      buyerName: 'Aarav Mehta',
      buyerEmail: 'aarav.mehta@example.com',
      buyerPhone: '+91 98765 43210'
    };

    addAppointment(newApt);
    setIsBookVisitModalOpen(false);
    showToast(`Site visit confirmed for ${selectedVisitDate} at ${selectedVisitSlot}! Saved to Dashboard 📅`);
  };

  const relatedProps = properties.filter(p => p.id !== property.id && (p.propertyType === property.propertyType || p.address.city === property.address.city)).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-10">
      
      {/* Top Breadcrumbs & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link href="/properties" className="hover:text-slate-900 dark:hover:text-white flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Search
          </Link>
          <span>/</span>
          <span>{property.address.city}</span>
          <span>/</span>
          <span className="text-slate-900 dark:text-white font-bold truncate max-w-[200px]">{property.title}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: property.title, url: window.location.href });
              } else {
                showToast('Link copied to clipboard! 📋');
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>

          <button
            onClick={() => toggleWishlist(property.id)}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              wishlisted
                ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-600'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{wishlisted ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* ------------------------------------------------------- */}
      {/* IMAGE GALLERY GRID */}
      {/* ------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 dark:border-slate-800">
        
        {/* Main Large Image */}
        <div className="lg:col-span-2 relative h-[380px] lg:h-[480px]">
          <img
            src={property.images[activeImageIndex] || property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          
          <div className="absolute bottom-4 left-4 z-10 text-white flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600/90 backdrop-blur-md">
              For {property.listingType.toUpperCase()}
            </span>
            {property.isReraVerified && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/90 backdrop-blur-md">
                <ShieldCheck className="w-3.5 h-3.5" /> RERA Verified ({property.reraId || 'P51900018920'})
              </span>
            )}
            {property.isOwnerListing && (
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/90 backdrop-blur-md">
                Zero Brokerage
              </span>
            )}
          </div>
        </div>

        {/* Thumbnail Stack */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 h-full">
          {property.images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className={`relative h-24 lg:h-full rounded-2xl overflow-hidden border-2 transition-all ${
                activeImageIndex === idx ? 'border-blue-500 scale-[0.98]' : 'border-transparent opacity-80 hover:opacity-100'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

      </div>

      {/* ------------------------------------------------------- */}
      {/* MAIN CONTENT + AGENT SIDEBAR */}
      {/* ------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Details & Amenities */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Header Info */}
          <div className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {property.bhk && (
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                      {property.bhk}
                    </span>
                  )}
                  <span className="text-xs font-bold text-slate-500">{property.propertyType}</span>
                  {property.isVastuCompliant && (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <Compass className="w-3.5 h-3.5" /> Vastu Compliant ({property.facingDirection || 'East'} Facing)
                    </span>
                  )}
                </div>
                <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {property.title}
                </h1>
              </div>

              <div className="text-3xl font-black text-blue-600 dark:text-blue-400 shrink-0">
                {formattedPrice}
              </div>
            </div>

            <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{property.address.street}, {property.address.neighborhood}, {property.address.city}, {property.address.state}</span>
            </p>

            <div className="flex items-center gap-4 text-xs font-semibold text-slate-400 pt-1">
              <span>₹{property.pricePerSqft.toLocaleString('en-IN')}/sq.ft</span>
              <span>•</span>
              <span>Possession: <strong className="text-slate-900 dark:text-white">{property.possessionStatus || 'Ready to Move'}</strong></span>
              <span>•</span>
              <span>Furnishing: <strong className="text-slate-900 dark:text-white">{property.furnishing || 'Fully Furnished'}</strong></span>
            </div>
          </div>

          {/* Key Specs Highlights Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-card p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="flex items-center gap-2 text-blue-500 text-xs font-bold">
                <Bed className="w-4 h-4" /> Bedrooms
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{property.bedrooms} Beds</div>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold">
                <Bath className="w-4 h-4" /> Bathrooms
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{property.bathrooms} Baths</div>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="flex items-center gap-2 text-amber-500 text-xs font-bold">
                <Maximize2 className="w-4 h-4" /> Total Area
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{property.sqft.toLocaleString('en-IN')} sqft</div>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-1">
              <div className="flex items-center gap-2 text-purple-500 text-xs font-bold">
                <Car className="w-4 h-4" /> Garage Parking
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{property.garages} Cars</div>
            </div>
          </div>

          {/* RERA Legal Verification Box */}
          {property.isReraVerified && (
            <div className="bg-emerald-50 dark:bg-emerald-950/40 p-5 rounded-3xl border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <FileCheck className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-extrabold text-sm text-emerald-900 dark:text-emerald-300">
                    Official RERA Certified Listing
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">
                    Registration No: <span className="font-bold">{property.reraId || 'P51900018920'}</span> • Title deeds verified by high court advocate.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Description */}
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">About Property</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
              {property.description}
            </p>
          </div>

          {/* Amenities Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Luxury Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {property.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Nearby Places */}
          {property.nearbyPlaces && property.nearbyPlaces.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Neighborhood & Nearby</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.nearbyPlaces.map((place, idx) => (
                  <div key={idx} className="glass-card p-3.5 rounded-2xl flex items-center justify-between border border-slate-200/80 dark:border-slate-800 text-xs">
                    <div className="flex items-center gap-2.5">
                      {place.category === 'School' && <School className="w-4 h-4 text-blue-500" />}
                      {place.category === 'Hospital' && <Hospital className="w-4 h-4 text-rose-500" />}
                      {place.category === 'Metro' && <Train className="w-4 h-4 text-emerald-500" />}
                      {place.category === 'Shopping' && <ShoppingBag className="w-4 h-4 text-amber-500" />}
                      <span className="font-bold text-slate-900 dark:text-white">{place.name}</span>
                    </div>
                    <span className="text-slate-400 font-medium">{place.distance} • {place.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Floor Plans Section */}
          {property.floorPlans && property.floorPlans.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Architectural Floor Plans</h2>
              <div className="glass-card p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4">
                <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-100 dark:border-slate-800 pb-3">
                  {property.floorPlans.map((fp, i) => (
                    <button
                      key={fp.id}
                      onClick={() => setActiveFloorPlanIndex(i)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        activeFloorPlanIndex === i
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {fp.title} ({fp.sqft} sqft)
                    </button>
                  ))}
                </div>

                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-4">
                  <img
                    src={property.floorPlans[activeFloorPlanIndex]?.image || property.images[0]}
                    alt="Floorplan"
                    className="max-h-full object-contain rounded-xl"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Mortgage Calculator Widget */}
          <MortgageCalculator initialPrice={property.price} />

          {/* Related Properties */}
          {relatedProps.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Similar Properties You May Like</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedProps.map(rProp => (
                  <PropertyCard key={rProp.id} property={rProp} />
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Agent Information & Actions */}
        <div className="space-y-6">
          
          {/* Agent Card */}
          <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-6 sticky top-24">
            
            <div className="flex items-center gap-4">
              <img
                src={property.agent.avatar}
                alt={property.agent.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-500 shadow-md"
              />
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{property.agent.name}</h3>
                <p className="text-xs text-slate-500">{property.agent.role}</p>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-0.5">
                  ★ {property.agent.rating} ({property.agent.reviewsCount} reviews)
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex justify-between">
                <span>Agency:</span>
                <span className="font-bold text-slate-900 dark:text-white">{property.agent.agency}</span>
              </div>
              <div className="flex justify-between">
                <span>Experience:</span>
                <span className="font-bold text-slate-900 dark:text-white">{property.agent.experienceYears} Years</span>
              </div>
              <div className="flex justify-between">
                <span>Active Listings:</span>
                <span className="font-bold text-slate-900 dark:text-white">{property.agent.activeListings} Properties</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => setIsBookVisitModalOpen(true)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Site Visit / Tour</span>
              </button>

              <button
                onClick={() => setShowPhone(!showPhone)}
                className="w-full py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-emerald-500" />
                <span>{showPhone ? property.agent.phone : 'Click to Reveal Agent Phone'}</span>
              </button>

              <Link
                href={`/messages?agent=${property.agent.id}`}
                className="w-full py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-2 text-center"
              >
                <MessageSquare className="w-4 h-4 text-blue-500" />
                <span>Direct Message Agent</span>
              </Link>
            </div>

          </div>

        </div>

      </div>

      {/* ------------------------------------------------------- */}
      {/* BOOK SITE VISIT MODAL */}
      {/* ------------------------------------------------------- */}
      {isBookVisitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 lg:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-extrabold text-xl text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" /> Schedule Property Tour
              </h3>
              <button
                onClick={() => setIsBookVisitModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBookVisitSubmit} className="space-y-4">
              
              {/* Tour Type */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Tour Format</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['In-Person', 'Video Call'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTourType(t)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        tourType === t
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Date</label>
                <input
                  type="date"
                  required
                  value={selectedVisitDate}
                  onChange={(e) => setSelectedVisitDate(e.target.value)}
                  className="w-full py-2.5 px-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none"
                />
              </div>

              {/* Time Slot */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Time Slot</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    '10:00 AM - 11:00 AM',
                    '11:00 AM - 12:00 PM',
                    '02:00 PM - 03:00 PM',
                    '04:30 PM - 05:30 PM'
                  ].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedVisitSlot(slot)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedVisitSlot === slot
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-bold text-sm shadow-lg shadow-blue-500/20"
              >
                Confirm Appointment Request
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
