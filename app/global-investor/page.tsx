"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Building2,
  FileSignature,
  Clock,
  Banknote,
  MonitorPlay,
  Users,
} from 'lucide-react';
import FAQ from '../components/FAQ';

const offers = [
  {
    icon: Building2,
    title: 'Exclusive Property Listings',
    description:
      "Gain access to a handpicked selection of premium properties across India. Whether you're looking for residential, commercial, or investment-grade real estate, our listings are tailored specifically for Non-Resident Indians (NRIs), ensuring you find the perfect property that matches your goals and preferences.",
  },
  {
    icon: FileSignature,
    title: 'Power of Attorney (POA) Assistance',
    description:
      'Navigating legal processes from abroad can be challenging. We provide end-to-end support in drafting, notarizing, and registering a Power of Attorney (POA) so you can authorize a trusted person in India to complete transactions on your behalf—legally and smoothly.',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description:
      "Time zones shouldn't be a barrier. Our dedicated NRI service team is available 24/7 to accommodate your schedule and answer any queries you may have, ensuring a seamless communication experience no matter where you are.",
  },
  {
    icon: Banknote,
    title: 'Easy Loan Assistance',
    description:
      'Our financial consultants help you connect with trusted Indian banks and financial institutions that offer NRI home loans. We guide you through documentation, eligibility criteria, and approval processes—making financing easy and stress-free.',
  },
  {
    icon: MonitorPlay,
    title: 'Virtual Property Tours',
    description:
      "Can't visit in person? No problem. Experience real-time video walkthroughs and 360-degree virtual tours of shortlisted properties from the comfort of your home. We bring the property experience to your screen so you can make confident decisions remotely.",
  },
  {
    icon: Users,
    title: 'Dedicated NRI Support Team',
    description:
      'From property search to paperwork, our NRI support team is with you every step of the way. With in-depth knowledge of NRI-specific concerns, taxation, legalities, and investment trends, we ensure a customized and informed experience.',
  },
];

export default function GlobalInvestorPage() {
  return (
    <div className="min-h-screen bg-[#FBF9F4] font-sans">

      {/* --- HERO BANNER --- */}
      <section className="relative overflow-hidden rounded-2xl m-2">
        <div className="relative h-[260px] w-full md:h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&auto=format&fit=crop&q=80"
            alt="Global Investor Background"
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
                  Home / Global Investor
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl font-sans"
                >
                  Global Investor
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
            What We Offer
          </div>
          <h2 className="mt-4 text-[32px] md:text-5xl font-serif leading-snug text-gray-900">
            Property Services for <span className="text-[#C19B54]">NRIs.</span>
          </h2>
        </motion.div>

        {/* Offer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.15 }}
                className="group flex flex-col bg-white border border-gray-200 hover:border-[#C19B54] rounded-2xl p-6 md:p-8 shadow-sm transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="w-14 h-14 rounded-full bg-[#f0e8d5] flex items-center justify-center text-[#C19B54] group-hover:bg-[#C19B54] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-sm text-[#C19B54]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 text-xl md:text-2xl font-serif text-gray-900 leading-snug group-hover:text-[#C19B54] transition-colors duration-300">
                  {offer.title}
                </h3>

                <div className="mt-4 pl-5 border-l-2 md:border-l-[3px] border-[#C19B54]">
                  <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
                    {offer.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24 bg-[#f0e8d5] rounded-2xl px-6 py-12 md:py-16 text-center"
        >
          <div className="text-sm font-semibold tracking-[0.2em] text-[#C19B54] uppercase">
            Invest From Anywhere
          </div>
          <h2 className="mt-4 text-[28px] md:text-4xl font-serif leading-snug text-gray-900">
            Ready to Invest in <span className="text-[#C19B54]">Indian Real Estate?</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
            Talk to our NRI support team and get guidance on listings, paperwork, loans and virtual tours, all from wherever you are.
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