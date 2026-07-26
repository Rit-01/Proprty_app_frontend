'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Building2, 
  Users, 
  DollarSign, 
  Calendar, 
  PlusCircle, 
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function AgentDashboardPage() {
  const { properties, appointments } = useApp();

  const leads = [
    { id: 'lead-1', name: 'Dr. Sameer Roy', phone: '+91 98200 88990', property: 'The Skyview Penthouse', budget: '$3.5M', status: 'Site Visit Booked', date: '28 July' },
    { id: 'lead-2', name: 'Natasha Kapoor', phone: '+91 98770 12345', property: 'Botanical Glass Villa', budget: '$2.9M', status: 'Offer Received', date: '29 July' },
    { id: 'lead-3', name: 'Kabir Mehta', phone: '+91 98110 54321', property: 'Minimalist Urban Loft', budget: '$4,500/mo', status: 'New Inquiry', date: 'Today' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
            Licensed Agent Workspace
          </span>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Agent Sales Portal
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/add-property"
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold text-xs shadow-md"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Listing</span>
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Active Listings</span>
            <Building2 className="w-5 h-5 text-blue-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{properties.length}</div>
          <div className="text-xs text-emerald-500 font-bold">2 Sold This Month</div>
        </div>

        <div className="glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Total Verified Leads</span>
            <Users className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">142</div>
          <div className="text-xs text-emerald-500 font-bold">+18 New Today</div>
        </div>

        <div className="glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Commission Earned YTD</span>
            <DollarSign className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">$145,800</div>
          <div className="text-xs text-blue-500 font-bold">Avg 2.5% Commission</div>
        </div>

        <div className="glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Site Visits Scheduled</span>
            <Calendar className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{appointments.length}</div>
          <div className="text-xs text-purple-500 font-bold">This Week</div>
        </div>
      </div>

      {/* Leads Pipeline Table */}
      <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-500" /> Active Lead Pipeline
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Client Name</th>
                <th className="py-3 px-4">Property Interested</th>
                <th className="py-3 px-4">Budget</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">{lead.name}</td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 font-medium">{lead.property}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600">{lead.budget}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-600 border border-blue-500/20">
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <Link
                      href="/messages"
                      className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px]"
                    >
                      Chat
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
