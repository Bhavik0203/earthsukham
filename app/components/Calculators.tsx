'use client';

import React, { useState } from 'react';
import { Calculator, TrendingUp, IndianRupee, Clock, Percent } from 'lucide-react';

export default function Calculators() {
  const [activeTab, setActiveTab] = useState<'emi' | 'roi'>('emi');

  // EMI State
  const [principal, setPrincipal] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  // ROI State
  const [investment, setInvestment] = useState(5000000);
  const [expectedValue, setExpectedValue] = useState(8000000);
  const [roiYears, setRoiYears] = useState(5);

  // EMI Calculation
  const calculateEMI = () => {
    const p = principal;
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;

    if (p === 0 || r === 0 || n === 0) return { emi: 0, totalInterest: 0, totalAmount: 0 };

    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalAmount = emi * n;
    const totalInterest = totalAmount - p;

    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalAmount: Math.round(totalAmount),
    };
  };

  // ROI Calculation
  const calculateROI = () => {
    if (investment === 0 || expectedValue === 0 || roiYears === 0)
      return { totalRoi: 0, annualizedRoi: 0, profit: 0 };

    const profit = expectedValue - investment;
    const totalRoi = (profit / investment) * 100;
    const annualizedRoi = (Math.pow(expectedValue / investment, 1 / roiYears) - 1) * 100;

    return {
      totalRoi: totalRoi.toFixed(2),
      annualizedRoi: annualizedRoi.toFixed(2),
      profit: Math.round(profit),
    };
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const emiResult = calculateEMI();
  const roiResult = calculateROI();

  const labelClass =
    'flex items-center justify-between text-[13px] md:text-[14px] font-medium text-gray-500 mb-3';
  const valueClass = 'font-bold text-[#C19B54]';
  const sliderClass =
    'w-full h-2 bg-[#f0e8d5] rounded-lg appearance-none cursor-pointer accent-[#C19B54]';
  const iconClass = 'text-[#C19B54]';

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('emi')}
          className={`flex-1 py-4 px-6 text-center font-bold text-sm uppercase tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer
            ${activeTab === 'emi' ? 'bg-[#C19B54] text-white' : 'text-gray-900 hover:bg-[#f0e8d5] hover:text-[#C19B54]'}`}
        >
          <Calculator size={18} />
          Loan EMI Calculator
        </button>
        <button
          onClick={() => setActiveTab('roi')}
          className={`flex-1 py-4 px-6 text-center font-bold text-sm uppercase tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer
            ${activeTab === 'roi' ? 'bg-[#C19B54] text-white' : 'text-gray-900 hover:bg-[#f0e8d5] hover:text-[#C19B54]'}`}
        >
          <TrendingUp size={18} />
          ROI Calculator
        </button>
      </div>

      <div className="p-6 md:p-8">
        {activeTab === 'emi' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Inputs */}
            <div className="space-y-8">
              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <IndianRupee size={16} className={iconClass} /> Principal Amount
                  </span>
                  <span className={valueClass}>{formatCurrency(principal)}</span>
                </label>
                <input
                  type="range"
                  min="100000"
                  max="50000000"
                  step="100000"
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className={sliderClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <Percent size={16} className={iconClass} /> Interest Rate (p.a)
                  </span>
                  <span className={valueClass}>{interestRate}%</span>
                </label>
                <input
                  type="range"
                  min="5"
                  max="15"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className={sliderClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <Clock size={16} className={iconClass} /> Loan Tenure (Years)
                  </span>
                  <span className={valueClass}>{tenureYears} Yrs</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className={sliderClass}
                />
              </div>
            </div>

            {/* Results */}
            <div className="bg-[#FBF9F4] rounded-2xl p-6 flex flex-col justify-center border border-[#f0e8d5]">
              <div className="text-center mb-6 pb-6 border-b border-[#f0e8d5]">
                <p className="text-[#C19B54] text-sm font-semibold tracking-[0.2em] uppercase mb-2">
                  Monthly EMI
                </p>
                <h3 className="text-4xl md:text-5xl font-serif text-gray-900">
                  {formatCurrency(emiResult.emi)}
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-[13px] md:text-[14px] font-medium">Principal Amount</span>
                  <span className="font-bold text-gray-900 text-sm">{formatCurrency(principal)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-[13px] md:text-[14px] font-medium">Total Interest</span>
                  <span className="font-bold text-gray-900 text-sm">{formatCurrency(emiResult.totalInterest)}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-[#f0e8d5]">
                  <span className="text-gray-900 font-bold text-sm uppercase tracking-wide">Total Payable</span>
                  <span className="font-bold text-[#C19B54]">{formatCurrency(emiResult.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'roi' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Inputs */}
            <div className="space-y-8">
              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <IndianRupee size={16} className={iconClass} /> Initial Investment
                  </span>
                  <span className={valueClass}>{formatCurrency(investment)}</span>
                </label>
                <input
                  type="range"
                  min="100000"
                  max="100000000"
                  step="100000"
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value))}
                  className={sliderClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <TrendingUp size={16} className={iconClass} /> Expected Final Value
                  </span>
                  <span className={valueClass}>{formatCurrency(expectedValue)}</span>
                </label>
                <input
                  type="range"
                  min={investment}
                  max="200000000"
                  step="100000"
                  value={expectedValue}
                  onChange={(e) => setExpectedValue(Number(e.target.value))}
                  className={sliderClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  <span className="flex items-center gap-2">
                    <Clock size={16} className={iconClass} /> Time Period (Years)
                  </span>
                  <span className={valueClass}>{roiYears} Yrs</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={roiYears}
                  onChange={(e) => setRoiYears(Number(e.target.value))}
                  className={sliderClass}
                />
              </div>
            </div>

            {/* Results */}
            <div className="bg-[#FBF9F4] rounded-2xl p-6 flex flex-col justify-center border border-[#f0e8d5]">
              <div className="text-center mb-6 pb-6 border-b border-[#f0e8d5]">
                <p className="text-[#C19B54] text-sm font-semibold tracking-[0.2em] uppercase mb-2">
                  Annualized ROI (CAGR)
                </p>
                <h3 className="text-4xl md:text-5xl font-serif text-gray-900">
                  {roiResult.annualizedRoi}%
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-[13px] md:text-[14px] font-medium">Total Profit</span>
                  <span className="font-bold text-green-600 text-sm">+{formatCurrency(roiResult.profit)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-[13px] md:text-[14px] font-medium">Absolute ROI</span>
                  <span className="font-bold text-gray-900 text-sm">{roiResult.totalRoi}%</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-[#f0e8d5]">
                  <span className="text-gray-900 font-bold text-sm uppercase tracking-wide">Final Value</span>
                  <span className="font-bold text-[#C19B54]">{formatCurrency(expectedValue)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}