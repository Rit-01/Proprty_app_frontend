'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Clock, CheckCircle2, ShieldCheck, ArrowLeft, ArrowRight, Building2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function BookSiteVisitPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast, properties, addAppointment } = useApp();

  const propertyId = params.id as string;
  const property = properties.find(p => p.id === propertyId) || properties[0];

  const [visitDate, setVisitDate] = useState('2026-07-29');
  const [selectedSlot, setSelectedSlot] = useState('11:00 AM - 12:00 PM');
  const [tourType, setTourType] = useState<'In-Person' | 'Video Call'>('In-Person');
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!property) return null;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const newApt = {
      id: `apt-${Date.now()}`,
      propertyId: property.id,
      propertyTitle: property.title,
      propertyImage: property.images[0] || '',
      agentName: property.agent.name,
      agentPhone: property.agent.phone,
      date: visitDate,
      timeSlot: selectedSlot,
      tourType,
      status: 'Confirmed' as const,
      buyerName: 'Aarav Mehta',
      buyerEmail: 'aarav.mehta@example.com',
      buyerPhone: '+91 98765 43210'
    };

    addAppointment(newApt);
    setIsConfirmed(true);
    showToast('Site visit confirmed! You will receive SMS & WhatsApp reminders. Saved to Dashboard 📅');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-8 py-10 space-y-8">
      
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Link href={`/properties/${property.id}`} className="hover:text-slate-900 flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Property Details
        </Link>
      </div>

      <div className="glass-card rounded-3xl p-6 lg:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
          <img src={property.images[0]} alt="" className="w-20 h-20 rounded-2xl object-cover" />
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Site Visit Booking</span>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">{property.title}</h1>
            <p className="text-xs text-slate-500">{property.address.street}, {property.address.city}</p>
          </div>
        </div>

        {!isConfirmed ? (
          <form onSubmit={handleBooking} className="space-y-6">
            
            {/* Tour Type */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Choose Tour Format</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'In-Person', label: 'In-Person Private Tour', desc: 'Guided walkthrough with senior agent' },
                  { id: 'Video Call', label: 'Live 3D Video Walkthrough', desc: 'Virtual HD tour from anywhere' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTourType(t.id as any)}
                    className={`p-4 rounded-2xl border text-left space-y-1 transition-all ${
                      tourType === t.id
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-600 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <div className="text-xs font-bold">{t.label}</div>
                    <div className="text-[10px] opacity-70 font-normal">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Date</label>
              <input
                type="date"
                required
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full py-3 px-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold focus:outline-none"
              />
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Available Time Slots</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  '10:00 AM - 11:00 AM',
                  '11:00 AM - 12:00 PM',
                  '02:00 PM - 03:00 PM',
                  '04:00 PM - 05:00 PM',
                  '05:30 PM - 06:30 PM'
                ].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2.5 px-3 rounded-2xl text-xs font-bold border transition-all text-center ${
                      selectedSlot === slot
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold text-sm shadow-xl shadow-blue-500/20"
            >
              Confirm Appointment Booking
            </button>

          </form>
        ) : (
          <div className="text-center py-8 space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Site Visit Scheduled Successfully!</h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Your tour for <span className="font-bold text-slate-900 dark:text-white">{property.title}</span> is scheduled for <span className="font-bold text-emerald-600">{visitDate}</span> during <span className="font-bold text-emerald-600">{selectedSlot}</span>.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <Link
                href="/dashboard"
                className="px-6 py-2.5 rounded-2xl bg-blue-600 text-white font-bold text-xs shadow-md"
              >
                Go to My Dashboard
              </Link>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
