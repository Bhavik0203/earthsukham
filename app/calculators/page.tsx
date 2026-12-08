"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calculator, TrendingUp } from 'lucide-react';
import Calculators from '../components/Calculators';

const highlights = [
  {
    icon: Calculator,
    title: 'EMI Calculator',
    text: 'Estimate your monthly home loan instalments based on amount, interest rate and tenure.',
  },
  {
    icon: TrendingUp,
    title: 'ROI Calculator',
    text: 'Check the potential return on your property investment before you decide.',
  },
];

export default function CalculatorsPage() {
  return (
    <div
      className="min-h-screen bg-[#FBF9F4] flex flex-col font-sans"
      style={{ fontFamily: 'Lato, sans-serif' }}
    >

      {/* --- HERO BANNER --- */}
      <section className="relative overflow-hidden rounded-2xl m-2">
        <div className="relative h-[260px] w-full md:h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&auto=format&fit=crop&q=80"
            alt="Financial Calculators Background"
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
                  className="text-sm font-semibold tracking-[0.2em] text-[#ffffff] uppercase"
                >
                  Home / Calculators
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl"
                >
                  Financial Calculators
                </motion.h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-16 md:py-24">

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <div className="text-sm font-semibold tracking-[0.2em] text-[#C19B54] uppercase">
            Plan Smarter
          </div>
          <h2 className="mt-4 text-[32px] md:text-5xl font-serif leading-snug text-gray-900">
            Calculate Your <span className="text-[#C19B54]">Property Finances.</span>
          </h2>
          <p className="mt-6 text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
            Use our interactive financial calculators to estimate your monthly loan EMIs
            or calculate the Return on Investment (ROI) for your property investments.
          </p>
          <div className="mt-4 inline-block bg-[#f0e8d5] border border-[#C19B54] rounded-lg px-4 py-2">
            <span className="text-[14px] font-semibold text-[#C19B54]">Rate start from ₹25,00,000</span>
          </div>
        </motion.div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto mb-12">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="group flex items-start gap-5 bg-white border border-gray-200 hover:border-[#C19B54] rounded-2xl p-6 shadow-sm transition-all duration-300"
              >
                <div className="w-14 h-14 shrink-0 rounded-full bg-[#f0e8d5] flex items-center justify-center text-[#C19B54] group-hover:bg-[#C19B54] group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-gray-900 leading-snug group-hover:text-[#C19B54] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Calculators */}
       {/* Calculators */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.8 }}
  className="max-w-4xl mx-auto"
>
  <Calculators />
</motion.div>
      </div>

    </div>
  );
}