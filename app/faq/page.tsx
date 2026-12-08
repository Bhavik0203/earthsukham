"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

// NOTE: Placeholder answers. Edit them to match your actual services and policies.
const categories = ['All', 'Buying', 'Selling', 'Services', 'NRI'] as const;
type Category = (typeof categories)[number];

const faqs: { category: Exclude<Category, 'All'>; question: string; answer: string }[] = [
  {
    category: 'Buying',
    question: 'How do I find the right property for my budget?',
    answer:
      'Share your budget, preferred location, property type and timeline with our team. We shortlist suitable projects, arrange site visits and guide you through the decision-making process.',
  },
  {
    category: 'Buying',
    question: 'Do you help with home loan assistance?',
    answer:
      'Yes. We can connect you with trusted banks and financial institutions and guide you through documentation, eligibility and approval steps.',
  },
  {
    category: 'Buying',
    question: 'Can I schedule a site visit before deciding?',
    answer:
      'Absolutely. Contact us with your preferred date and time and we will coordinate the visit with the developer or owner.',
  },
  {
    category: 'Selling',
    question: 'How do you help me sell my property?',
    answer:
      'We assess your property, suggest a market-based price range, promote it through traditional and digital channels, and coordinate buyer enquiries and negotiations.',
  },
  {
    category: 'Selling',
    question: 'What documents are needed to sell a property?',
    answer:
      'Typically ownership papers, identity proof, recent tax receipts and any society or developer documents. Our team will give you a checklist based on your property.',
  },
  {
    category: 'Services',
    question: 'What services does Earth Sukham offer?',
    answer:
      'We offer residential and commercial property consulting, real estate sales and marketing, projects under contract and on mandate, and property management.',
  },
  {
    category: 'Services',
    question: 'Do you offer property management?',
    answer:
      'Yes. This includes tenant vetting and placement, rent collection, maintenance and repairs, and financial reporting.',
  },
  {
    category: 'NRI',
    question: 'Can NRIs invest through Earth Sukham?',
    answer:
      'Yes. We have a dedicated NRI support team that helps with property listings, Power of Attorney assistance, loan support and virtual property tours.',
  },
  {
    category: 'NRI',
    question: 'Can I view properties remotely?',
    answer:
      'Yes. We offer real-time video walkthroughs and 360-degree virtual tours of shortlisted properties.',
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filtered = faqs.filter(
    (f) => activeCategory === 'All' || f.category === activeCategory
  );

  const handleCategory = (cat: Category) => {
    setActiveCategory(cat);
    setOpenIndex(0);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4] font-sans">

      {/* --- HERO BANNER --- */}
      <section className="relative overflow-hidden rounded-2xl m-2">
        <div className="relative h-[260px] w-full md:h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop&q=80"
            alt="FAQ Background"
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
                  className="text-sm font-semibold tracking-[0.2em] text-[#ffee50] font-sans uppercase"
                >
                  Home / FAQ
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl font-sans"
                >
                  Frequently Asked Questions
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
          className="max-w-3xl mx-auto text-center mb-10"
        >
          <div className="text-sm font-semibold tracking-[0.2em] text-[#C19B54] uppercase">
            Got Questions?
          </div>
          <h2 className="mt-4 text-[32px] md:text-5xl font-serif leading-snug text-gray-900">
            Answers to Help You <span className="text-[#C19B54]">Decide.</span>
          </h2>
          <p className="mt-6 text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
            Find quick answers about buying, selling, our services and NRI investment support.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`px-6 py-3 rounded-full border text-sm font-bold uppercase tracking-wide transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#C19B54] border-[#C19B54] text-white'
                  : 'bg-white border-gray-200 text-gray-900 hover:border-[#C19B54] hover:text-[#C19B54]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filtered.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
                className={`bg-white border rounded-2xl shadow-sm transition-all duration-300 ${
                  isOpen ? 'border-[#C19B54]' : 'border-gray-200 hover:border-[#C19B54]'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-4 text-left p-6 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-lg md:text-xl font-serif leading-snug transition-colors duration-300 ${
                      isOpen ? 'text-[#C19B54]' : 'text-gray-900'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors duration-300 ${
                      isOpen ? 'bg-[#C19B54] text-white' : 'bg-[#f0e8d5] text-[#C19B54]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <div className="pl-5 md:pl-6 border-l-2 md:border-l-[3px] border-[#C19B54]">
                          <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
            Still Have Questions?
          </div>
          <h2 className="mt-4 text-[28px] md:text-4xl font-serif leading-snug text-gray-900">
            We&apos;re Happy to <span className="text-[#C19B54]">Help.</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
            Can&apos;t find what you&apos;re looking for? Reach out and our team will get back to you.
          </p>
          <Link
            href="/contact-us"
            className="mt-8 inline-block bg-[#C19B54] hover:bg-gray-900 text-white text-sm font-bold uppercase tracking-wide px-8 py-4 rounded-full transition-colors duration-300"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </div>
  );
}