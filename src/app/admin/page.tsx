'use client';

import React from 'react';
import { 
  Users, 
  Building2, 
  ShieldCheck, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  TrendingUp
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function AdminDashboardPage() {
  const { properties, updatePropertyStatus, showToast } = useApp();

  // Pending properties queue
  const pendingProps = properties.filter(p => p.status === 'Pending' || p.isVerified === false);

  const handleApprove = (id: string) => {
    updatePropertyStatus(id, 'Available', true);
    showToast('Listing approved & published to live index! Saved to local storage ✅');
  };

  const handleReject = (id: string) => {
    updatePropertyStatus(id, 'Sold', false);
    showToast('Listing request rejected & seller notified.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest">
            System Administration
          </span>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            ApexAdmin Control Center
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => showToast('Generated monthly audit compliance report PDF 📄')}
            className="px-4 py-2 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md"
          >
            Export Compliance Report
          </button>
        </div>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total Platform Users', value: '48,290', change: '+14% mo/mo', icon: Users, color: 'text-blue-500' },
          { label: 'Verified Agents', value: '1,420', change: '+8% mo/mo', icon: ShieldCheck, color: 'text-emerald-500' },
          { label: 'Active Properties', value: properties.length.toString(), change: '+22% mo/mo', icon: Building2, color: 'text-amber-500' },
          { label: 'Pending Approvals', value: pendingProps.length.toString(), change: 'Requires Action', icon: Clock, color: 'text-purple-500' },
          { label: 'Total Commission Rev', value: '$840,500', change: '+18.4%', icon: DollarSign, color: 'text-rose-500' },
        ].map((card, i) => (
          <div key={i} className="glass-card p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-semibold">{card.label}</span>
              <card.icon className={`w-5 h-5 ${card.color}`} />
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">{card.value}</div>
            <div className="text-[10px] font-bold text-emerald-500">{card.change}</div>
          </div>
        ))}
      </div>

      {/* Approval Queue Table */}
      <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" /> Pending Property Approval Queue
          </h2>
          <span className="text-xs font-bold text-slate-400">{pendingProps.length} Requests Pending</span>
        </div>

        {pendingProps.length === 0 ? (
          <div className="text-center py-8 text-xs text-emerald-600 font-bold">
            All property submissions have been reviewed and approved! 🎉
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Property</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Submitted By</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {pendingProps.map((prop) => (
                  <tr key={prop.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white flex items-center gap-3">
                      <img src={prop.images[0]} alt="" className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <div className="font-bold">{prop.title}</div>
                        <div className="text-[10px] text-slate-400">{prop.address.city}</div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-blue-600">{prop.propertyType}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">${prop.price.toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{prop.agent.name}</td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => handleApprove(prop.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(prop.id)}
                        className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px]"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
