'use client';

import React, { useState } from 'react';
import { Calculator, DollarSign, Percent, Calendar, PieChart, ShieldAlert, Award, Building } from 'lucide-react';
import { BANK_PARTNERS } from '@/data/mockData';
import { formatIndianPrice } from '@/types';

interface MortgageCalculatorProps {
  initialPrice?: number;
}

export default function MortgageCalculator({ initialPrice = 25000000 }: MortgageCalculatorProps) {
  const [homePrice, setHomePrice] = useState(initialPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  const downPaymentAmount = (homePrice * downPaymentPercent) / 100;
  const loanAmount = homePrice - downPaymentAmount;

  // Monthly EMI Calculation in INR
  const monthlyRate = interestRate / 100 / 12;
  const totalMonths = tenureYears * 12;

  const monthlyEMI = monthlyRate > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1)
    : loanAmount / totalMonths;

  // Indian Property Tax & Stamp Duty Estimate (~6% stamp duty + reg)
  const stampDutyAmount = Math.round(homePrice * 0.06);
  const propertyTaxMonthly = Math.round((homePrice * 0.005) / 12);
  const totalMonthlyPayment = Math.round(monthlyEMI + propertyTaxMonthly);

  return (
    <div className="glass-card rounded-3xl p-6 lg:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Indian Home Loan & EMI Estimator</h3>
            <p className="text-xs text-slate-500">Calculate monthly EMI, down payment, and state stamp duty</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {BANK_PARTNERS.map(b => (
            <button
              key={b.name}
              onClick={() => { setSelectedBank(b.name); setInterestRate(parseFloat(b.rate)); }}
              className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold border transition-all ${
                selectedBank === b.name
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              {b.name.split(' ')[0]} ({b.rate})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Sliders Column */}
        <div className="space-y-5">
          
          {/* Property Price */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-700 dark:text-slate-300">Property Cost</span>
              <span className="text-blue-600 dark:text-blue-400 text-sm font-extrabold">
                {formatIndianPrice(homePrice)}
              </span>
            </div>
            <input
              type="range"
              min={2000000} // 20 Lakhs
              max={100000000} // 10 Crores
              step={500000}
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Down Payment % */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-700 dark:text-slate-300">Down Payment ({downPaymentPercent}%)</span>
              <span className="text-emerald-600 dark:text-emerald-400 text-sm font-extrabold">
                {formatIndianPrice(downPaymentAmount)}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={60}
              step={5}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-700 dark:text-slate-300">Home Loan Interest Rate</span>
              <span className="text-amber-500 text-sm font-extrabold">{interestRate}% p.a.</span>
            </div>
            <input
              type="range"
              min={7.5}
              max={13.0}
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Tenure Years */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-700 dark:text-slate-300">Loan Tenure</span>
              <span className="text-purple-600 dark:text-purple-400 text-sm font-extrabold">
                {tenureYears} Years
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[10, 15, 20, 25, 30].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setTenureYears(yr)}
                  className={`py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    tenureYears === yr
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {yr} Yrs
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Results Column */}
        <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Estimated Monthly EMI ({selectedBank})
            </span>
            <div className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white mt-1">
              ₹{Math.round(monthlyEMI).toLocaleString('en-IN')}
              <span className="text-xs font-semibold text-slate-400">/month</span>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                <span className="text-slate-600 dark:text-slate-300 font-medium">Principal & Bank Interest</span>
              </div>
              <span className="font-bold text-slate-900 dark:text-white">
                ₹{Math.round(monthlyEMI).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="text-slate-600 dark:text-slate-300 font-medium">Est. Stamp Duty & Reg (6% One-Time)</span>
              </div>
              <span className="font-bold text-slate-900 dark:text-white">
                {formatIndianPrice(stampDutyAmount)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="text-slate-600 dark:text-slate-300 font-medium">Annual Property Maintenance</span>
              </div>
              <span className="font-bold text-slate-900 dark:text-white">
                ₹{propertyTaxMonthly.toLocaleString('en-IN')}/mo
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
            <span>Loan Principal: {formatIndianPrice(loanAmount)}</span>
            <button className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
              Get Pre-Approved via {selectedBank} →
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
