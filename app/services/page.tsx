"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import FAQ from '../components/FAQ';

const services = [
  {
    id: 'service-1',
    title: 'Residential Property Consulting',
    image: '/images/service.png',
    description:
      "We know the difficulties of selling a home, because that is what our job is. To increase visibility and spark interest in our customers' properties, we provide a variety of sales and marketing services through traditional as well as digital marketing channels. Our team of marketing specialists design customized marketing strategies and provide skilled negotiating services so that we can help you receive the highest potential price for your homes.",
  },
  {
    id: 'service-2',
    title: 'Commercial Property Consulting',
    image: '/images/service1.png',
    description:
      "Our consulting services for commercial real estate are specifically designed to satisfy the demands of companies based in Pune. We collaborate closely with company owners to ascertain their demands in order to locate locations that can satisfy their needs. Our team of professionals supports organizations with site selection, lease negotiations, property management, and asset disposition to find the perfect space for companies to conduct their operations.",
  },
  {
    id: 'service-3',
    title: 'Real Estate Sales and Marketing',
    image: '/images/service2.png',
    description:
      "We know the difficulties of selling a home, because that is what our job is. To increase visibility and spark interest in our customers' properties, we provide a variety of sales and marketing services through traditional as well as digital marketing channels. Our team of marketing specialists design customized marketing strategies and provide skilled negotiating services so that we can help you receive the highest potential price for your homes.",
  },
  {
    id: 'service-4',
    title: 'Projects Under Contract',
    image: '/images/service.png',
    description:
      "With the projects we take under contract we provide thorough and clear project management services to our clients. It includes feasibility studies, site analyses, design and planning, construction management, and post-construction services. We help you manage your project from beginning to end, ensuring that it is completed as it was planned and within your budget.",
  },
  {
    id: 'service-5',
    title: 'Projects on Mandate',
    image: '/images/service1.png',
    description:
      "Even when we take on projects on mandate, we leave no stone unturned to provide our client with best services. Like projects under contract, it also includes feasibility studies for projects, site analyses, design and planning, construction management, and post-construction services. Our team of experts can supervise your project, assuring it is concluded to the highest standards, on schedule, and within the allocated budget.",
  },
  {
    id: 'service-6',
    title: 'Property Management',
    image: '/images/service2.png',
    description:
      "Being a real estate company, we very well know how time consuming and stress-intensive real estate management can be. For this exact reason, we provide full property management as one of our services. It consists of tenant vetting and placement, rent collecting, maintenance and repair, and financial reporting. Your rental revenue is increased while your properties are maintained in excellent shape.",
  },
];

export default function ServicesPage() {
  const [activeSection, setActiveSection] = useState(services[0].id);

  useEffect(() => {
    const handleScroll = () => {
      let current = services[0].id;

      for (const { id } of services) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 300) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4] font-sans">
      
      {/* --- HERO BANNER --- */}
      <section className="relative overflow-hidden rounded-2xl m-2">
        <div className="relative h-[260px] w-full md:h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&auto=format&fit=crop&q=80" 
            alt="Services Background"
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
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                  className="text-sm font-semibold tracking-[0.2em] text-[#ffffff] font-sans uppercase">
                  Home / Services
                </motion.div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                  className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl font-sans">
                  Our Services
                </motion.h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4 relative">
            <div className="sticky top-32 flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
              {services.map((service, index) => {
                const isActive = activeSection === service.id;
                return (
                  <div
                    key={service.id}
                    onClick={() => scrollToSection(service.id)}
                    className={`min-w-[220px] lg:min-w-0 border rounded-2xl p-5 cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-[#f0e8d5] border-transparent shadow-sm'
                        : 'bg-white border-gray-200 hover:border-[#C19B54]'
                    }`}
                  >
                    <div className={`font-bold text-sm mb-1 ${isActive ? 'text-[#C19B54]' : 'text-gray-900'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className={`font-bold text-sm ${isActive ? 'text-[#C19B54]' : 'text-gray-900'}`}>
                      {service.title}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Content Areas */}
          <div className="lg:w-3/4 space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } gap-8 lg:gap-12 items-center`}
              >
                <div className="w-full md:w-1/2 h-[260px] md:h-[320px] relative rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="w-full md:w-1/2">
                  <h2 className="text-[28px] md:text-3xl font-serif text-[#C19B54] mb-6 leading-snug">
                    {service.title}
                  </h2>
                  <div className="pl-5 md:pl-6 border-l-2 md:border-l-[3px] border-[#C19B54]">
                    <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
      
      <FAQ />
    </div>
  );
}