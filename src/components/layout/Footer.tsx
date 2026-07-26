'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, Mail, Phone, MapPin, Send, ArrowRight, ShieldCheck, Award, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        
        {/* Top Newsletter CTA Banner */}
        <div className="bg-gradient-to-r from-blue-900/60 via-slate-800 to-emerald-900/60 rounded-3xl p-8 lg:p-12 mb-16 border border-slate-700/60 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center lg:text-left space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                <Award className="w-3.5 h-3.5" /> VIP Exclusive Updates
              </span>
              <h3 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                Subscribe to Off-Market Luxury Listings
              </h3>
              <p className="text-sm text-slate-400">
                Receive curated property recommendations, market intelligence reports, and price drop notifications directly to your inbox.
              </p>
            </div>

            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
              <div className="relative w-full sm:w-80">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <button className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2">
                <span>Join Now</span>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white shadow-md">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                ApexEstate
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Inspired by the seamless booking of Airbnb, the intelligence of Zillow, and local trust of MagicBricks. Elevating property discovery across India and global luxury markets.
            </p>
            <div className="flex items-center gap-4 text-slate-400 pt-2">
              <div className="flex items-center gap-2 text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>RERA Approved Platform</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Award className="w-4 h-4 text-blue-400" />
                <span>Top Luxury Broker 2026</span>
              </div>
            </div>
          </div>

          {/* Column 2: Popular Cities */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Popular Cities
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/properties?city=Mumbai" className="hover:text-white transition-colors">Mumbai Properties</Link></li>
              <li><Link href="/properties?city=Bengaluru" className="hover:text-white transition-colors">Bengaluru Luxury Lofts</Link></li>
              <li><Link href="/properties?city=Delhi+NCR" className="hover:text-white transition-colors">Delhi NCR Estates</Link></li>
              <li><Link href="/properties?city=Hyderabad" className="hover:text-white transition-colors">Hyderabad Villas</Link></li>
              <li><Link href="/properties?city=Goa" className="hover:text-white transition-colors">Goa Beachfront Homes</Link></li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/properties" className="hover:text-white transition-colors">Explore All Listings</Link></li>
              <li><Link href="/add-property" className="hover:text-white transition-colors">Sell Your Property</Link></li>
              <li><Link href="/compare" className="hover:text-white transition-colors">Compare Properties</Link></li>
              <li><Link href="/wishlist" className="hover:text-white transition-colors">Saved Homes</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">User Portal</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Support & Legal
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Help & FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Agent Verification</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mortgage Guidance</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 ApexEstate Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Crafted with <Heart className="w-3.5 h-3.5 inline text-rose-500 fill-rose-500" /> for modern real estate</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
