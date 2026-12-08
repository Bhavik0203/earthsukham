"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Landmark, FileText, Users, Check, X } from 'lucide-react';
import FAQ from '../components/FAQ';

const benefits = [
  {
    icon: Landmark,
    title: 'Principal Repayment Deduction',
    limit: 'Up to ₹1.5 Lakh / year',
    section: 'Section 80C (Section 123 under the Income-tax Act, 2025)',
    description:
      'The principal portion of your home loan EMI qualifies for a deduction, within the overall annual limit that applies to this section. Available under the old tax regime.',
  },
  {
    icon: Home,
    title: 'Home Loan Interest Deduction',
    limit: 'Up to ₹2 Lakh / year',
    section: 'Section 24(b) (Section 22 under the Income-tax Act, 2025)',
    description:
      'Interest paid on a home loan for a self-occupied property can be deducted from your taxable income, up to the annual limit. Rules differ for let-out properties.',
  },
  {
    icon: FileText,
    title: 'Stamp Duty & Registration',
    limit: 'Within the same limit',
    section: 'Section 80C (Section 123 under the Income-tax Act, 2025)',
    description:
      'Stamp duty and registration charges paid when buying a property can be claimed in the year of payment, within the same overall deduction limit as principal repayment.',
  },
  {
    icon: Users,
    title: 'Joint Home Loan Benefits',
    limit: 'Claimed by each co-owner',
    section: 'Co-owner and co-borrower',
    description:
      'When a property is jointly owned and the loan is taken jointly, each co-owner who is also a co-borrower can claim the deductions for their own share, up to their individual limits.',
  },
];

const comparison = [
  { item: 'Principal repayment (₹1.5 Lakh limit)', old: true, newRegime: false },
  { item: 'Stamp duty & registration', old: true, newRegime: false },
  { item: 'Interest on self-occupied property (₹2 Lakh limit)', old: true, newRegime: false },
  { item: 'Interest on let-out property', old: true, newRegime: true },
];

const points = [
  'Claim the interest deduction only for the interest actually due for the financial year.',
  'Keep your lender’s annual interest and principal certificate for filing.',
  'Which tax regime gives you the better result depends on your income and loan size.',
  'The Income-tax Act, 2025 applies from 1 April 2026, so section numbers have changed.',
];

export default function TaxBenefitsPage() {
  return (
    <div className="min-h-screen bg-[#FBF9F4] font-sans">

      {/* --- HERO BANNER --- */}
      <section className="relative overflow-hidden rounded-2xl m-2">
        <div className="relative h-[260px] w-full md:h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&auto=format&fit=crop&q=80"
            alt="Tax Benefits Background"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="w-full px-6">
            <div className="mx-auto w-full max-w-7xl">
              <div className="max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-sm font-semibold tracking-[0.2em] text-[#ffffff] font-sans uppercase"
                >
                  Home / Tax Benefits
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl font-sans"
                >
                  Tax Benefits
                </motion.h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <div className="text-sm font-semibold tracking-[0.2em] text-[#C19B54] uppercase">
            Save More
          </div>
          <h2 className="mt-4 text-[32px] md:text-5xl font-serif leading-snug text-gray-900">
            Tax Benefits on Your <span className="text-[#C19B54]">Home Purchase.</span>
          </h2>
          <p className="mt-6 text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
            Buying a home with a loan can reduce your taxable income. Here is a simple
            overview of the main deductions available to home buyers in India.
          </p>
        </motion.div>

        {/* Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (index % 2) * 0.15 }}
                className="group flex flex-col bg-white border border-gray-200 hover:border-[#C19B54] rounded-2xl p-6 md:p-8 shadow-sm transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-full bg-[#f0e8d5] flex items-center justify-center text-[#C19B54] group-hover:bg-[#C19B54] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="border border-[#C19B54] bg-[#f0e8d5] text-[#C19B54] text-xs font-bold tracking-wide px-3 py-1 rounded-full">
                    {benefit.limit}
                  </span>
                </div>

                <h3 className="mt-6 text-xl md:text-2xl font-serif text-gray-900 leading-snug group-hover:text-[#C19B54] transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-xs font-semibold tracking-[0.15em] text-[#C19B54] uppercase">
                  {benefit.section}
                </p>

                <div className="mt-4 pl-5 border-l-2 md:border-l-[3px] border-[#C19B54]">
                  <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Regime Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24"
        >
          <div className="text-center mb-10">
            <div className="text-sm font-semibold tracking-[0.2em] text-[#C19B54] uppercase">
              Choose Wisely
            </div>
            <h2 className="mt-4 text-[28px] md:text-4xl font-serif leading-snug text-gray-900">
              Old Regime vs <span className="text-[#C19B54]">New Regime.</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left">
                <thead>
                  <tr className="bg-[#f0e8d5]">
                    <th className="px-6 py-4 text-sm font-bold uppercase tracking-wide text-gray-900">Deduction</th>
                    <th className="px-6 py-4 text-sm font-bold uppercase tracking-wide text-[#C19B54] text-center">Old Regime</th>
                    <th className="px-6 py-4 text-sm font-bold uppercase tracking-wide text-[#C19B54] text-center">New Regime</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.item} className="border-t border-gray-200">
                      <td className="px-6 py-4 text-[13px] md:text-[14px] text-gray-500 font-medium">{row.item}</td>
                      <td className="px-6 py-4 text-center">
                        {row.old ? (
                          <Check className="w-5 h-5 mx-auto text-[#C19B54]" />
                        ) : (
                          <X className="w-5 h-5 mx-auto text-gray-300" />
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.newRegime ? (
                          <Check className="w-5 h-5 mx-auto text-[#C19B54]" />
                        ) : (
                          <X className="w-5 h-5 mx-auto text-gray-300" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500 font-medium max-w-3xl mx-auto">
            Under the new regime, the interest deduction on a let-out property is limited to the
            income from that house property, and any loss cannot be carried forward.
          </p>
        </motion.div>

        {/* Key Points */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24 max-w-4xl mx-auto"
        >
          <h2 className="text-[28px] md:text-3xl font-serif text-[#C19B54] mb-6 leading-snug">
            Things to Keep in Mind
          </h2>
          <div className="pl-5 md:pl-6 border-l-2 md:border-l-[3px] border-[#C19B54]">
            <ul className="list-disc space-y-2 pl-5 text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Disclaimer + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24 bg-[#f0e8d5] rounded-2xl px-6 py-12 md:py-16 text-center"
        >
          <div className="text-sm font-semibold tracking-[0.2em] text-[#C19B54] uppercase">
            Need Guidance?
          </div>
          <h2 className="mt-4 text-[28px] md:text-4xl font-serif leading-snug text-gray-900">
            Plan Your Purchase <span className="text-[#C19B54]">With Confidence.</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
            This page is general information, not tax advice. Tax rules and limits can change,
            so please confirm your eligibility with a qualified tax professional.
          </p>
          <Link
            href="/contact-us"
            className="mt-8 inline-block bg-[#C19B54] hover:bg-gray-900 text-white text-sm font-bold uppercase tracking-wide px-8 py-4 rounded-full transition-colors duration-300"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>

      <FAQ />
    </div>
  );
}