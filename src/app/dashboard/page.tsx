'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  Heart, 
  MessageSquare, 
  Calendar, 
  User, 
  Settings, 
  TrendingUp, 
  Bell, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  PlusCircle
} from 'lucide-react';
import PropertyCard from '@/components/common/PropertyCard';
import { useApp } from '@/context/AppContext';

export default function UserDashboardPage() {
  const { wishlist, userRole, properties, appointments, user, updateUser, showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'wishlist' | 'settings'>('overview');

  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);
  const [editPhone, setEditPhone] = useState(user.phone);

  const savedProps = properties.filter(p => wishlist.includes(p.id));

  const sidebarLinks = [
    { id: 'overview', label: 'Dashboard Overview', icon: Building2 },
    { id: 'appointments', label: 'Booked Site Visits', icon: Calendar, badge: appointments.length },
    { id: 'wishlist', label: 'Saved Wishlist', icon: Heart, badge: wishlist.length },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name: editName, email: editEmail, phone: editPhone });
    showToast('Profile information updated & saved to local storage! 👤');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-500 shadow-md"
          />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Welcome back, {user.name} 👋
            </h1>
            <p className="text-xs text-slate-500">
              {user.email} • Member since {user.joinedDate}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/properties"
            className="px-4 py-2 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md"
          >
            Explore Listings
          </Link>
          <Link
            href="/add-property"
            className="flex items-center gap-1 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <PlusCircle className="w-4 h-4 text-emerald-500" />
            <span>List Property</span>
          </Link>
        </div>
      </div>

      {/* Main Layout: Sidebar + Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar */}
        <aside className="space-y-2 glass-card p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 h-fit">
          <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Navigation Menu
          </div>
          {sidebarLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveTab(link.id as any)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                activeTab === link.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </div>
              {link.badge !== undefined && link.badge > 0 && (
                <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded-full ${
                  activeTab === link.id ? 'bg-white text-blue-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {link.badge}
                </span>
              )}
            </button>
          ))}
          
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-1">
            <Link
              href="/agent"
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
            >
              <span>Switch to Agent Dashboard</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/admin"
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-semibold text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/50"
            >
              <span>Switch to Admin Control</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </aside>

        {/* Tab Content Area */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              
              {/* Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center font-bold">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">{wishlist.length}</div>
                  <div className="text-xs text-slate-400 font-medium">Saved Favorite Homes</div>
                </div>

                <div className="glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center font-bold">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">{appointments.length}</div>
                  <div className="text-xs text-slate-400 font-medium">Booked Site Visits</div>
                </div>

                <div className="glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2">
                  <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center font-bold">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">2</div>
                  <div className="text-xs text-slate-400 font-medium">Active Inquiries</div>
                </div>
              </div>

              {/* Upcoming Appointments Widget */}
              <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-emerald-500" /> Upcoming Site Visits ({appointments.length})
                  </h3>
                  <button onClick={() => setActiveTab('appointments')} className="text-xs text-blue-600 font-bold hover:underline">
                    View All →
                  </button>
                </div>

                {appointments.length === 0 ? (
                  <div className="text-center py-6 text-xs text-slate-400">
                    No site visits booked yet. Explore properties to book a tour.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {appointments.map((apt) => (
                      <div key={apt.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img src={apt.propertyImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80'} alt="" className="w-12 h-12 rounded-xl object-cover" />
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white">{apt.propertyTitle}</h4>
                            <p className="text-[11px] text-slate-500">Agent: {apt.agentName} ({apt.agentPhone})</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                            {apt.date} • {apt.timeSlot}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 2: APPOINTMENTS */}
          {activeTab === 'appointments' && (
            <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 animate-fade-in">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Site Visit Schedule</h2>
              <div className="space-y-3">
                {appointments.map((apt) => (
                  <div key={apt.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={apt.propertyImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80'} alt="" className="w-16 h-16 rounded-2xl object-cover" />
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">{apt.propertyTitle}</h4>
                        <p className="text-xs text-slate-500">Format: {apt.tourType} Tour</p>
                        <p className="text-xs text-emerald-600 font-semibold mt-1">Status: {apt.status}</p>
                      </div>
                    </div>
                    <div className="text-right text-xs">
                      <div className="font-bold text-slate-900 dark:text-white">{apt.date}</div>
                      <div className="text-slate-400">{apt.timeSlot}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-4 animate-fade-in">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Saved Properties ({savedProps.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedProps.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 animate-fade-in">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Account Settings</h2>
              <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Name</label>
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Email</label>
                  <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Phone</label>
                  <input type="tel" value={editPhone} onChange={(e) => setEditPhone(e.target.value)} className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold" />
                </div>
                <button type="submit" className="px-6 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md">
                  Save Changes
                </button>
              </form>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
