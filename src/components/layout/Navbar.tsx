'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Building2, 
  Search, 
  Heart, 
  Layers, 
  User, 
  Sun, 
  Moon, 
  PlusCircle, 
  Menu, 
  X, 
  MessageSquare,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const pathname = usePathname();
  const { wishlist, compareList, userRole, setUserRole, user, openAuthModal } = useApp();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Explore Properties', href: '/properties' },
    { name: 'Compare', href: '/compare', badge: compareList.length },
    { name: 'Wishlist', href: '/wishlist', badge: wishlist.length },
    { name: 'Messages', href: '/messages' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      <div className="glass-panel border-b border-slate-200/80 dark:border-slate-800/80 px-4 lg:px-8 py-3.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-slate-900 to-emerald-600 dark:from-blue-400 dark:via-white dark:to-emerald-400">
                ApexEstate
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase -mt-1">
                Luxury & Living
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-full border border-slate-200/60 dark:border-slate-700/60">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-700/50'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {link.name}
                    {link.badge !== undefined && link.badge > 0 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-blue-600 text-white">
                        {link.badge}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Add Property Button */}
            <Link
              href="/add-property"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white text-sm font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all hover:scale-[1.02]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List Property</span>
            </Link>

            {/* Role Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title="Switch Workspace View"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                <span className="capitalize">{userRole} Workspace</span>
                <ChevronDown className="w-3 h-3 text-slate-600 dark:text-slate-300" />
              </button>

              {roleMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-fade-in">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    Switch Workspace Mode
                  </div>
                  <button
                    onClick={() => { setUserRole('buyer'); setRoleMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-xl flex items-center justify-between ${userRole === 'buyer' ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
                  >
                    <span>Buyer Dashboard</span>
                    {userRole === 'buyer' && <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>}
                  </button>
                  <button
                    onClick={() => { setUserRole('agent'); setRoleMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-xl flex items-center justify-between ${userRole === 'agent' ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
                  >
                    <span>Agent Sales Portal</span>
                    {userRole === 'agent' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>}
                  </button>
                  <button
                    onClick={() => { setUserRole('admin'); setRoleMenuOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-xl flex items-center justify-between ${userRole === 'admin' ? 'bg-purple-50 dark:bg-purple-950/50 text-purple-600 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
                  >
                    <span>Admin Control Center</span>
                    {userRole === 'admin' && <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>}
                  </button>
                </div>
              )}
            </div>

            {/* Dashboard shortcut link */}
            <Link
              href={userRole === 'admin' ? '/admin' : userRole === 'agent' ? '/agent' : '/dashboard'}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Dashboard"
            >
              <Building2 className="w-5 h-5" />
            </Link>

            {/* Theme Switcher Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600" />
              )}
            </button>

            {/* User Profile Shortcut / Login CTA */}
            <Link
              href="/profile"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold transition-all hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <img src={user.avatar} alt="" className="w-6 h-6 rounded-full object-cover" />
              <span className="truncate max-w-[100px]">{user.name.split(' ')[0]}</span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-slate-200 dark:border-slate-800 px-4 py-4 animate-fade-in space-y-3">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <span>{link.name}</span>
                {link.badge !== undefined && link.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-blue-600 text-white">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
            <Link
              href={userRole === 'admin' ? '/admin' : userRole === 'agent' ? '/agent' : '/dashboard'}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              My Dashboard ({userRole})
            </Link>
            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              My Profile Settings
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
            <Link
              href="/add-property"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-semibold text-sm"
            >
              <PlusCircle className="w-4 h-4" />
              List Property
            </Link>
            <button
              onClick={() => { setMobileMenuOpen(false); openAuthModal('login'); }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-sm"
            >
              <User className="w-4 h-4" />
              Sign In / Register
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
